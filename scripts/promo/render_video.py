"""
High-speed 9:16 cinema video renderer (1080x1920, 30fps, ~60.4s) for
"Balik Kampung — 100 Malaysian JS Scenes".

Pipes raw RGB24 frames directly to FFmpeg (zero temp frame disk I/O),
muxes mastered 48kHz stereo audio, and extracts a 16-frame QA contact sheet
covering all 6 acts.
"""

from __future__ import annotations

import math
import os
import subprocess
import time
from functools import lru_cache
from typing import Dict, List, Tuple

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

from timeline import (
    ACT1_END,
    ACT1_PHRASES,
    ACT1_SHOTS,
    ACT2_END,
    ACT2_HOLD_BLACK_START,
    ACT2_KEYSTROKES,
    ACT2_PROMPT_TEXT,
    ACT2_START,
    ACT3_END,
    ACT3_MOSAIC_ANCHOR_ID,
    ACT3_MOSAIC_START,
    ACT3_SHOTS,
    ACT3_START,
    ACT4_CODE_LINES,
    ACT4_END,
    ACT4_START,
    ACT4_TYPING,
    ACT5_END,
    ACT5_SHOTS,
    ACT5_START,
    ACT6_CTA,
    ACT6_END,
    ACT6_REVEAL,
    ACT6_START,
    ARTWORKS_DIR,
    CONTACT_SHEET_PATH,
    DURATION,
    FFMPEG_BIN,
    FINAL_VIDEO_PATH,
    FONTS_DIR,
    FPS,
    HEIGHT,
    MASTER_AUDIO_PATH,
    PROMO_DIR,
    SHORT_STYLE_TAGS,
    TOTAL_FRAMES,
    WIDTH,
    load_gallery_metadata,
)

# ---------------------------------------------------------------------------
# Color Palette (Malaysian Urban Retro 90s Archival Museum)
# ---------------------------------------------------------------------------
IVORY = (250, 246, 238)
DEEP_INK = (24, 21, 18)
OBSIDIAN = (11, 10, 9)
PARCHMENT = (239, 229, 212)
TERRACOTTA = (200, 90, 43)
MILO_EMERALD = (30, 91, 58)
BATA_BLUE = (40, 82, 122)
BRASS = (196, 158, 96)
MUTED_SAND = (212, 198, 174)


# ---------------------------------------------------------------------------
# Font Helpers
# ---------------------------------------------------------------------------
@lru_cache(maxsize=64)
def get_font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(os.path.join(FONTS_DIR, name), size)


def draw_centered_text(
    draw: ImageDraw.ImageDraw,
    y: int,
    text: str,
    font: ImageFont.FreeTypeFont,
    fill: Tuple[int, ...],
    cx: int = WIDTH // 2,
) -> Tuple[int, int, int, int]:
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    x = int(cx - tw / 2 - bbox[0])
    draw.text((x, y - bbox[1]), text, font=font, fill=fill)
    return (x, y, x + tw, y + th)


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_w: int) -> List[str]:
    words = text.split()
    lines: List[str] = []
    cur = ""
    for w in words:
        cand = f"{cur} {w}".strip()
        if draw.textbbox((0, 0), cand, font=font)[2] <= max_w or not cur:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def ease_in_out_cubic(u: float) -> float:
    u = max(0.0, min(1.0, u))
    return 4.0 * u * u * u if u < 0.5 else 1.0 - ((-2.0 * u + 2.0) ** 3) / 2.0


def ease_out_cubic(u: float) -> float:
    u = max(0.0, min(1.0, u))
    return 1.0 - (1.0 - u) ** 3


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    u = max(0.0, min(1.0, (x - edge0) / max(edge1 - edge0, 1e-6)))
    return u * u * (3.0 - 2.0 * u)


# ---------------------------------------------------------------------------
# Asset Loading & Procedural Film Grain / Masks
# ---------------------------------------------------------------------------
@lru_cache(maxsize=110)
def load_art_rgb(scene_id: int, size: int) -> np.ndarray:
    p = os.path.join(ARTWORKS_DIR, f"{scene_id:03d}.png")
    im = Image.open(p).convert("RGB")
    if im.size != (size, size):
        im = im.resize((size, size), Image.LANCZOS)
    return np.asarray(im, dtype=np.uint8)


def hex_to_rgb(h: str) -> Tuple[int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


class PromoCompositor:
    def __init__(self) -> None:
        self.scenes, self.styles, self.chapters = load_gallery_metadata()

        # Subtle anti-banding micro-grain textures (clean H.264 compression, zero banding)
        rng = np.random.default_rng(909)
        self.grain_bank = [
            rng.integers(-2, 3, size=(HEIGHT, WIDTH, 1), dtype=np.int16) for _ in range(4)
        ]

        # Precompute Act I curved-horizon geometry (apex at y=960, gentle planetary curve)
        self._init_act1_geometry()
        # Precompute Act III 5x20 living tapestry & miniature 5x20 mark for Act VI
        self._init_mosaics()
        # Precompute Act IV OpenCV progressive reveal stages of #001 Nasi Lemak
        self._init_act4_nasi_lemak_stages()
        # Precompute Act VI starry deep-indigo Malaysian twilight sky + firefly seeds
        self._init_act6_twilight()

        # Lightweight caches for per-shot plates
        self._act1_cache: Dict[int, Tuple[np.ndarray, np.ndarray, float]] = {}
        self._act3_cache: Dict[int, np.ndarray] = {}
        self._act5_cache: Dict[int, Tuple[np.ndarray, np.ndarray]] = {}

    # -----------------------------------------------------------------------
    # Precomputations
    # -----------------------------------------------------------------------
    def _init_act1_geometry(self) -> None:
        yy, xx = np.mgrid[0:HEIGHT, 0:WIDTH].astype(np.float32)
        cx, cy, R = WIDTH / 2.0, 2660.0, 1700.0
        arc_y = cy - np.sqrt(np.maximum(R * R - (xx - cx) ** 2, 1.0))
        dist_from_arc = yy - arc_y  # > 0 inside lower curved dome, < 0 in upper sky

        # Anti-aliased dome mask [H, W, 1]
        self.dome_mask = np.clip((dist_from_arc + 1.5) / 3.0, 0.0, 1.0)[..., None]

        # Crisp warm rim glow along the curved horizon + gentle upward atmospheric bloom
        rim_sharp = np.exp(-((dist_from_arc / 3.2) ** 2))
        rim_soft_up = np.exp(-((np.minimum(dist_from_arc, 0.0) / 36.0) ** 2)) * (dist_from_arc <= 4.0)
        rim_soft_dn = np.exp(-((np.maximum(dist_from_arc, 0.0) / 14.0) ** 2)) * (dist_from_arc >= -2.0)
        self.horizon_rim = np.clip(rim_sharp * 0.85 + rim_soft_up * 0.28 + rim_soft_dn * 0.16, 0.0, 1.0)[..., None]

        # Opening gold-amber horizon glow used during 0.0s -> 1.4s velvet emergence
        self.intro_arc_glow = np.clip(
            np.exp(-((dist_from_arc / 6.0) ** 2)) * 0.95
            + np.exp(-((dist_from_arc / 55.0) ** 2)) * 0.42,
            0.0,
            1.0,
        )[..., None]

        # Subtle radial top vignette for Act I sky zone
        nx = (xx - cx) / (WIDTH * 0.55)
        ny = (yy - 680.0) / 960.0
        self.sky_vig = np.clip(1.0 - 0.24 * (nx * nx + ny * ny), 0.72, 1.0)[..., None]

        # Pre-render Act I phrase text overlays as pre-split NumPy RGB + Alpha for blazing fast compositing
        self.act1_text_np: Dict[Tuple[str, bool], Tuple[np.ndarray, np.ndarray]] = {}
        for _, _, phrase in ACT1_PHRASES:
            is_home = phrase == "home."
            fsize = 130 if is_home else 86
            font = get_font("pala.ttf", fsize)
            y_pos = 762 if is_home else 792
            for use_ivory in (True, False):
                layer = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
                halo = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
                dh = ImageDraw.Draw(halo)
                halo_col = (8, 7, 6, 138) if use_ivory else (250, 246, 238, 150)
                draw_centered_text(dh, y_pos, phrase, font, halo_col)
                halo = halo.filter(ImageFilter.GaussianBlur(radius=15))
                layer = Image.alpha_composite(layer, halo)
                dl = ImageDraw.Draw(layer)
                fg = (*IVORY, 255) if use_ivory else (*DEEP_INK, 255)
                draw_centered_text(dl, y_pos, phrase, font, fg)
                arr = np.asarray(layer, dtype=np.float32)
                self.act1_text_np[(phrase, use_ivory)] = (arr[..., :3], arr[..., 3:4] / 255.0)

    def _init_mosaics(self) -> None:
        """Build 5x20 living tapestry (Act III) & delicate glowing 5x20 emblem (Act VI)."""
        # 1. High-res 5x20 tapestry for Act III zoom-out (1800px wide so 0.6x = exact 1080px!)
        cols, rows = 5, 20
        tile = 332
        gap = 22
        pad_x = (1800 - (cols * tile + (cols - 1) * gap)) // 2  # 26px
        pad_y = 60
        tap_w = 1800
        tap_h = rows * tile + (rows - 1) * gap + 2 * pad_y
        tapestry = np.full((tap_h, tap_w, 3), (18, 16, 14), dtype=np.uint8)

        # Anchor tile #028 is at row=5, col=2 (0-indexed)
        for idx in range(100):
            sid = idx + 1
            r, c = divmod(idx, cols)
            x0 = pad_x + c * (tile + gap)
            y0 = pad_y + r * (tile + gap)
            # Subtle warm archival mat border (4px) around every tile
            tapestry[y0 - 4 : y0 + tile + 4, x0 - 4 : x0 + tile + 4] = (232, 222, 205)
            art = load_art_rgb(sid, tile)
            tapestry[y0 : y0 + tile, x0 : x0 + tile] = art

        self.tapestry = tapestry
        self.tap_tile = tile
        self.tap_gap = gap
        self.tap_pad_x = pad_x
        self.tap_pad_y = pad_y
        # Center of anchor tile #028 in tapestry coords
        ar, ac = divmod(ACT3_MOSAIC_ANCHOR_ID - 1, cols)
        self.anchor_cx = pad_x + ac * (tile + gap) + tile / 2.0
        self.anchor_cy = pad_y + ar * (tile + gap) + tile / 2.0

        # 2. Delicate glowing miniature 5x20 mosaic mark for Act VI CTA
        mt = 26
        mg = 3
        mw = cols * mt + (cols - 1) * mg + 12  # 154px
        mh = rows * mt + (rows - 1) * mg + 12  # 589px
        mini = Image.new("RGBA", (mw + 40, mh + 40), (0, 0, 0, 0))
        # Soft warm amber halo behind the miniature 5x20 monolith
        glow = Image.new("RGBA", (mw + 40, mh + 40), (0, 0, 0, 0))
        dg = ImageDraw.Draw(glow)
        dg.rounded_rectangle([18, 18, 22 + mw, 22 + mh], radius=8, fill=(235, 186, 108, 72))
        glow = glow.filter(ImageFilter.GaussianBlur(radius=14))
        mini = Image.alpha_composite(mini, glow)

        dm = ImageDraw.Draw(mini)
        dm.rounded_rectangle([20, 20, 20 + mw, 20 + mh], radius=5, fill=(18, 22, 34, 245), outline=(216, 178, 114, 210), width=2)
        for idx in range(100):
            sid = idx + 1
            r, c = divmod(idx, cols)
            thumb = Image.fromarray(load_art_rgb(sid, mt))
            mini.paste(thumb, (26 + c * (mt + mg), 26 + r * (mt + mg)))
        self.mini_mosaic_rgba = mini

    def _init_act4_nasi_lemak_stages(self) -> None:
        """Build 4 real OpenCV/NumPy progressive painting layers from 001.png (840x840)."""
        sz = 840
        full = load_art_rgb(1, sz)
        self.act4_size = sz
        self.act4_full = full.astype(np.float32)

        # Stage 0: Warm aged Gongbi silk paper with delicate horizontal silk weave lines
        silk = np.full((sz, sz, 3), (245, 233, 211), dtype=np.float32)
        for y in range(12, sz, 16):
            silk[y : y + 1, :, :] *= 0.965
        self.act4_silk = silk

        # Stage 1: Fine Gongbi iron-wire sepia ink contours via OpenCV multi-scale edge detection
        gray = cv2.cvtColor(full, cv2.COLOR_RGB2GRAY)
        blur_fine = cv2.GaussianBlur(gray, (3, 3), 0.8)
        blur_wide = cv2.GaussianBlur(gray, (7, 7), 1.8)
        # Difference of Gaussians + Canny captures delicate gongbi iron-wire ink lines!
        dog = np.clip((blur_wide.astype(np.float32) - blur_fine.astype(np.float32)) * 5.2, 0.0, 255.0)
        edges_canny = cv2.Canny(blur_fine, 45, 130).astype(np.float32)
        edges_soft = cv2.GaussianBlur(edges_canny, (3, 3), 0.6)
        ink_strength = np.clip((edges_soft * 0.72 + dog * 0.58) / 255.0, 0.0, 1.0)[..., None]
        ink_col = np.array([46.0, 39.0, 33.0], dtype=np.float32)
        self.act4_ink = silk * (1.0 - ink_strength * 0.88) + ink_col * (ink_strength * 0.88)

        # Stage 2: Soft translucent mineral watercolor under-wash (bilateral smoothed + airy pastel)
        wash = full.copy()
        for _ in range(3):
            wash = cv2.bilateralFilter(wash, 9, 55, 55)
        wash_f = wash.astype(np.float32)
        # Blend 42% toward warm silk ground + keep delicate ink lines crisp on top!
        wash_soft = wash_f * 0.62 + silk * 0.38
        self.act4_wash = wash_soft * (1.0 - ink_strength * 0.45) + ink_col * (ink_strength * 0.45)

        # Organic watercolor radial + multi-octave noise reveal field (0 at center -> 1 at outer corners)
        yy, xx = np.mgrid[0:sz, 0:sz].astype(np.float32)
        rad = np.sqrt(((xx - sz * 0.5) / (sz * 0.52)) ** 2 + ((yy - sz * 0.5) / (sz * 0.52)) ** 2)
        rng = np.random.default_rng(101)
        n1 = cv2.resize(rng.random((14, 14), dtype=np.float32), (sz, sz), interpolation=cv2.INTER_CUBIC)
        n2 = cv2.resize(rng.random((36, 36), dtype=np.float32), (sz, sz), interpolation=cv2.INTER_CUBIC)
        organic = 0.65 * n1 + 0.35 * n2
        self.act4_reveal_map = np.clip(rad * 0.72 + organic * 0.34 - 0.08, 0.0, 1.15)
        # Clockwise angular sweep map for ink sketching
        ang = (np.arctan2(yy - sz * 0.5, xx - sz * 0.5) + math.pi) / (2.0 * math.pi)
        self.act4_ink_map = np.clip(rad * 0.62 + ang * 0.25 + organic * 0.18, 0.0, 1.12)

        # Precompute Act IV warm parchment base with archival border & empty code card
        base = Image.new("RGB", (WIDTH, HEIGHT), PARCHMENT)
        # Subtle warm radial paper lighting
        b_arr = np.asarray(base, dtype=np.float32)
        gy, gx = np.mgrid[0:HEIGHT, 0:WIDTH].astype(np.float32)
        pv = 1.0 - 0.06 * (((gx - WIDTH / 2) / 700.0) ** 2 + ((gy - HEIGHT / 2) / 1100.0) ** 2)
        b_arr = np.clip(b_arr * pv[..., None], 0, 255).astype(np.uint8)
        base = Image.fromarray(b_arr)
        dr = ImageDraw.Draw(base)

        # Subtle Buku Latihan archival double rule at very top & bottom
        dr.line([(68, 56), (WIDTH - 68, 56)], fill=(192, 174, 146), width=2)
        dr.line([(68, 63), (WIDTH - 68, 63)], fill=(192, 174, 146), width=1)
        dr.line([(68, HEIGHT - 63), (WIDTH - 68, HEIGHT - 63)], fill=(192, 174, 146), width=1)
        dr.line([(68, HEIGHT - 56), (WIDTH - 68, HEIGHT - 56)], fill=(192, 174, 146), width=2)

        # Code card shadow + crisp archival linen box (x=64..1016, y=118..752)
        dr.rounded_rectangle([70, 126, 1022, 760], radius=14, fill=(214, 200, 178))
        dr.rounded_rectangle([64, 118, 1016, 752], radius=14, fill=(249, 244, 234), outline=(206, 190, 165), width=2)
        # Card header dots & filename
        for di, dcol in enumerate([TERRACOTTA, BRASS, MILO_EMERALD]):
            dr.ellipse([92 + di * 22, 142, 104 + di * 22, 154], fill=dcol)
        hdr_font = get_font("consolab.ttf", 21)
        dr.text((174, 137), "public/sketches/001.js  ·  p5.brush  ·  WEBGL", font=hdr_font, fill=(116, 102, 84))
        dr.line([(88, 176), (992, 176)], fill=(224, 212, 192), width=2)

        # Lower archival canvas frame shadow & bevel mat around 840x840 artwork (x=120..960, y=804..1644)
        dr.rectangle([108, 794, 976, 1662], fill=(208, 194, 172))
        dr.rectangle([102, 786, 978, 1662], fill=(252, 248, 240), outline=(196, 180, 155), width=2)

        # Fixed museum caption beneath the canvas
        draw_centered_text(dr, 1702, "#001 · Peeling Open a Nasi Lemak", get_font("pala.ttf", 38), DEEP_INK)
        draw_centered_text(dr, 1756, "Chinese Gongbi Silk-Wash  ·  Live JavaScript Canvas", get_font("palai.ttf", 26), (110, 94, 76))
        self.act4_base_pil = base

    def _init_act6_twilight(self) -> None:
        """Build velvety starry deep-indigo Malaysian twilight sky + golden horizon glow."""
        yy, xx = np.mgrid[0:HEIGHT, 0:WIDTH].astype(np.float32)
        yn = yy / HEIGHT
        # Smooth deep indigo twilight gradient (#050814 -> #0F1A34 -> #232A46)
        top = np.array([5.0, 8.0, 20.0], dtype=np.float32)
        mid = np.array([15.0, 26.0, 52.0], dtype=np.float32)
        bot = np.array([34.0, 38.0, 62.0], dtype=np.float32)
        sky = np.where(
            yn[..., None] < 0.65,
            top + (mid - top) * (yn[..., None] / 0.65),
            mid + (bot - mid) * ((yn[..., None] - 0.65) / 0.35),
        )

        # Sweeping golden-amber curved horizon glow along lower edge (full-circle echo of Act I!)
        cx, cy, R = WIDTH / 2.0, 3420.0, 1700.0
        arc_y = cy - np.sqrt(np.maximum(R * R - (xx - cx) ** 2, 1.0))  # apex at y = 1720
        d = yy - arc_y
        horizon_glow = (
            np.exp(-((np.minimum(d, 0.0) / 170.0) ** 2)) * (d <= 20.0) * 0.68
            + np.exp(-((d / 28.0) ** 2)) * 0.55
            + np.clip(d / 200.0, 0.0, 1.0) * 0.25
        )
        # Taper softly toward left/right corners for cinematic dome look
        x_falloff = np.exp(-(((xx - cx) / 720.0) ** 2))
        glow_w = np.clip(horizon_glow * (0.45 + 0.55 * x_falloff), 0.0, 1.0)[..., None]
        amber = np.array([232.0, 152.0, 74.0], dtype=np.float32)
        terracotta = np.array([158.0, 76.0, 44.0], dtype=np.float32)
        glow_col = np.where(d[..., None] < 0, amber, terracotta)
        sky = np.clip(sky + glow_col * glow_w * 0.72, 0, 255)
        # Crisp delicate horizon rim hairline
        rim = np.exp(-((d / 3.2) ** 2))[..., None] * (0.35 + 0.65 * x_falloff[..., None])
        sky = np.clip(sky + np.array([252.0, 214.0, 146.0]) * rim * 0.55, 0, 255)
        self.act6_sky_base = sky.astype(np.float32)

        # Stars & fireflies
        rng = np.random.default_rng(777)
        self.stars = []
        for _ in range(155):
            sx = int(rng.integers(12, WIDTH - 12))
            sy = int(rng.integers(18, 1560))
            rad = float(rng.choice([1.0, 1.0, 1.5, 2.0]))
            phase = float(rng.uniform(0, 6.28))
            speed = float(rng.uniform(1.4, 3.6))
            bright = float(rng.uniform(0.45, 1.0))
            self.stars.append((sx, sy, rad, phase, speed, bright))

        self.fireflies = []
        for _ in range(26):
            fx = float(rng.uniform(70, WIDTH - 70))
            fy = float(rng.uniform(1180, 1840))
            vy = float(rng.uniform(14.0, 32.0))
            vx = float(rng.uniform(-10.0, 10.0))
            ph = float(rng.uniform(0, 6.28))
            self.fireflies.append((fx, fy, vx, vy, ph))

        # Pre-render crisp Act VI Title overlay & CTA overlay (RGBA)
        title_rgba = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        t_glow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        dtg = ImageDraw.Draw(t_glow)
        f_title = get_font("pala.ttf", 112)
        draw_centered_text(dtg, 808, "Balik Kampung", f_title, (242, 198, 128, 145))
        t_glow = t_glow.filter(ImageFilter.GaussianBlur(radius=24))
        title_rgba = Image.alpha_composite(title_rgba, t_glow)
        dt = ImageDraw.Draw(title_rgba)
        draw_centered_text(dt, 808, "Balik Kampung", f_title, (*IVORY, 255))
        dt.line([(WIDTH // 2 - 78, 956), (WIDTH // 2 + 78, 956)], fill=(*BRASS, 225), width=2)
        draw_centered_text(
            dt, 992, "100 Malaysian Memories · 100 JavaScript Styles", get_font("palai.ttf", 36), (238, 222, 192, 250)
        )
        self.act6_title_rgba = title_rgba

        cta_rgba = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
        # Paste delicate glowing miniature 5x20 mosaic mark centered at y=350..979
        mx = (WIDTH - self.mini_mosaic_rgba.width) // 2
        cta_rgba.alpha_composite(self.mini_mosaic_rgba, (mx, 350))
        dc = ImageDraw.Draw(cta_rgba)
        draw_centered_text(dc, 1028, "Walk the 5×20 gallery.", get_font("pala.ttf", 62), (*IVORY, 255))
        draw_centered_text(
            dc, 1122, "View the art  ·  Inspect the code  ·  Come home", get_font("palai.ttf", 33), (232, 214, 184, 245)
        )
        # Subtle glowing URL pill
        url_font = get_font("consolab.ttf", 27)
        url_txt = "balik-kampung-gallery.vercel.app"
        ub = dc.textbbox((0, 0), url_txt, font=url_font)
        uw = ub[2] - ub[0]
        px0, px1 = WIDTH // 2 - uw // 2 - 38, WIDTH // 2 + uw // 2 + 38
        py0, py1 = 1208, 1274
        dc.rounded_rectangle([px0, py0, px1, py1], radius=33, fill=(22, 30, 52, 192), outline=(238, 196, 122, 210), width=2)
        draw_centered_text(dc, 1226, url_txt, url_font, (250, 220, 156, 255))
        self.act6_cta_rgba = cta_rgba

    # -----------------------------------------------------------------------
    # ACT I Renderer (0.00s -> 16.00s): Curved Horizon + Auto-Contrast Serif
    # -----------------------------------------------------------------------
    def _get_act1_plate(self, scene_id: int) -> Tuple[np.ndarray, np.ndarray, float]:
        if scene_id in self._act1_cache:
            return self._act1_cache[scene_id]
        art = load_art_rgb(scene_id, 1080)
        # Build silk-smooth painterly upper sky from ground color + soft atmospheric blur (zero vertical streaking!)
        g_rgb = np.array(hex_to_rgb(self.styles[scene_id]["groundColor"]), dtype=np.float32)
        top_strip = art[:240, :, :]
        top_blur = cv2.resize(top_strip, (12, 8), interpolation=cv2.INTER_AREA)
        top_blur = cv2.resize(top_blur, (WIDTH, HEIGHT), interpolation=cv2.INTER_CUBIC).astype(np.float32)
        sky = top_blur * 0.28 + g_rgb[None, None, :] * 0.72

        # Enhance clean sky contrast for razor-sharp serif legibility (mirroring ref dark/cream skies)
        sky_luma = float(0.299 * sky[780:880, :, 0].mean() + 0.587 * sky[780:880, :, 1].mean() + 0.114 * sky[780:880, :, 2].mean())
        if sky_luma < 126.0:
            # Deep velvety nocturnal sky
            sky = sky * 0.48 + np.array([9.0, 10.0, 16.0], dtype=np.float32) * 0.52
        else:
            # Luminous warm silk/parchment sky
            sky = sky * 0.72 + np.array([245.0, 238.0, 224.0], dtype=np.float32) * 0.28

        sky = np.clip(sky * self.sky_vig, 0, 255).astype(np.float32)
        final_luma = float(0.299 * sky[780:880, :, 0].mean() + 0.587 * sky[780:880, :, 1].mean() + 0.114 * sky[780:880, :, 2].mean())

        if len(self._act1_cache) > 24:
            self._act1_cache.clear()
        self._act1_cache[scene_id] = (sky, art, final_luma)
        return sky, art, final_luma

    def render_act1(self, t: float, fi: int) -> np.ndarray:
        shot = ACT1_SHOTS[-1]
        for s in ACT1_SHOTS:
            if s.start <= t < s.end:
                shot = s
                break
        u = (t - shot.start) / max(shot.duration, 1e-4)
        sky, art, sky_luma = self._get_act1_plate(shot.scene_id)

        # Place 1080x1080 artwork gracefully inside the curved lower dome with gentle vertical lift
        frame_art = np.zeros((HEIGHT, WIDTH, 3), dtype=np.float32)
        y_off = int(round(882 - 22.0 * u))  # subtle slow upward breathing drift
        y_end = min(HEIGHT, y_off + 1080)
        src_h = y_end - y_off
        frame_art[y_off:y_end, :, :] = art[:src_h, :, :]
        if y_end < HEIGHT:
            frame_art[y_end:, :, :] = art[src_h - 1 : src_h, :, :]

        # Composite sky + curved dome artwork + warm glowing horizon rim
        rim_col = np.array([252.0, 224.0, 172.0], dtype=np.float32) if sky_luma < 126.0 else np.array([255.0, 250.0, 240.0], dtype=np.float32)
        rim_gain = 0.52 if sky_luma < 126.0 else 0.34
        comp = sky * (1.0 - self.dome_mask) + frame_art * self.dome_mask
        comp = np.clip(comp + rim_col[None, None, :] * self.horizon_rim * rim_gain, 0, 255)

        # Opening 0.00s -> 1.40s velvet darkness emergence with glowing golden curved horizon!
        if t < 1.40:
            reveal = ease_out_cubic(t / 1.40)
            arc_in = smoothstep(0.05, 0.72, t) * (1.0 - 0.55 * smoothstep(0.85, 1.40, t))
            velvet = np.array([8.0, 7.0, 7.0], dtype=np.float32)
            gold_arc = np.array([235.0, 152.0, 78.0], dtype=np.float32) * self.intro_arc_glow * arc_in * 0.92
            comp = velvet * (1.0 - reveal) + comp * reveal + gold_arc
            comp = np.clip(comp, 0, 255)

        # Add subtle fine film grain
        out = np.clip(comp.astype(np.int16) + self.grain_bank[fi % 4], 0, 255).astype(np.uint8)

        # Locked-Center Editorial Serif Typography
        active_phrase = None
        phrase_alpha = 1.0
        for ps, pe, ptxt in ACT1_PHRASES:
            if ps <= t < pe:
                active_phrase = ptxt
                # Crisp gentle 0.16s entrance fade on phrases 1-4; instant punch on "home."!
                if ptxt != "home.":
                    phrase_alpha = smoothstep(ps, ps + 0.18, t)
                break

        if active_phrase is not None:
            use_ivory = sky_luma < 128.0
            t_rgb, t_a = self.act1_text_np[(active_phrase, use_ivory)]
            a = t_a * phrase_alpha
            # Fast pure-NumPy alpha blend on ONLY the narrow vertical text band (y=700..960)!
            y0, y1 = 700, 960
            band = out[y0:y1].astype(np.float32)
            ab = a[y0:y1]
            out[y0:y1] = np.clip(band * (1.0 - ab) + t_rgb[y0:y1] * ab, 0, 255).astype(np.uint8)
        return out

    # -----------------------------------------------------------------------
    # ACT II Renderer (16.00s -> 19.60s): Silence Drop & Typing Prompt
    # -----------------------------------------------------------------------
    def render_act2(self, t: float, fi: int) -> np.ndarray:
        frame = np.full((HEIGHT, WIDTH, 3), OBSIDIAN, dtype=np.int16)
        frame = np.clip(frame + self.grain_bank[fi % 4] // 2, 0, 255).astype(np.uint8)

        # 0.65s dramatic black hold before Act III drops at 19.60s!
        if t >= ACT2_HOLD_BLACK_START:
            return frame

        # Count typed characters up to t
        n_chars = 0
        for tc, _ in ACT2_KEYSTROKES:
            if t >= tc:
                n_chars += 1
            else:
                break
        shown = ACT2_PROMPT_TEXT[:n_chars]

        im = Image.fromarray(frame)
        dr = ImageDraw.Draw(im)
        font = get_font("pala.ttf", 55)
        # Anchor full sentence horizontally so text types cleanly left-to-right centered!
        full_box = dr.textbbox((0, 0), ACT2_PROMPT_TEXT, font=font)
        full_w = full_box[2] - full_box[0]
        full_h = full_box[3] - full_box[1]
        x0 = (WIDTH - full_w) // 2
        y0 = (HEIGHT - full_h) // 2 - 20

        if shown:
            dr.text((x0 - full_box[0], y0 - full_box[1]), shown, font=font, fill=IVORY)
            cur_box = dr.textbbox((0, 0), shown, font=font)
            cx = x0 + (cur_box[2] - full_box[0]) + 5
        else:
            cx = x0

        # Blinking warm terracotta cursor "|" (steady while typing, gentle blink while waiting)
        is_typing = 0 < n_chars < len(ACT2_PROMPT_TEXT)
        cursor_on = is_typing or (int((t - ACT2_START) * 2.8) % 2 == 0)
        if cursor_on:
            dr.rectangle([cx, y0 - 4, cx + 4, y0 + full_h + 8], fill=TERRACOTTA)
        return np.asarray(im, dtype=np.uint8)

    # -----------------------------------------------------------------------
    # ACT III Renderer (19.60s -> 34.40s): 920x920 Museum Frame + 5x20 Mosaic
    # -----------------------------------------------------------------------
    def _render_act3_card(self, shot_idx: int) -> np.ndarray:
        if shot_idx in self._act3_cache:
            return self._act3_cache[shot_idx]

        shot = ACT3_SHOTS[shot_idx]
        sid = shot.scene_id
        scene = self.scenes[sid]
        chap = self.chapters[scene["chapterIndex"]]

        # Harmonious dark museum wall softly tinted 15% toward the painting's ground color
        g_rgb = np.array(hex_to_rgb(self.styles[sid]["groundColor"]), dtype=np.float32)
        wall_rgb = np.clip(np.array([18.0, 16.0, 14.0]) * 0.86 + g_rgb * 0.14, 10, 44).astype(np.uint8)
        canvas = Image.new("RGB", (WIDTH, HEIGHT), tuple(int(v) for v in wall_rgb))
        dr = ImageDraw.Draw(canvas)

        # Delicate 90s Malaysian Kopitiam antique-brass top & bottom exhibition hairlines
        dr.line([(80, 142), (WIDTH - 80, 142)], fill=(140, 114, 72), width=1)
        dr.line([(80, HEIGHT - 142), (WIDTH - 80, HEIGHT - 142)], fill=(140, 114, 72), width=1)

        # Subtle top exhibition header stamp
        dr.text((80, 106), "BALIK KAMPUNG  ·  100 JS STYLES", font=get_font("consola.ttf", 20), fill=(154, 140, 118))
        prog_txt = f"{shot_idx + 1:02d} / {len(ACT3_SHOTS):02d}  ·  100 WORKS"
        pb = dr.textbbox((0, 0), prog_txt, font=get_font("consola.ttf", 20))
        dr.text((WIDTH - 80 - pb[2], 106), prog_txt, font=get_font("consola.ttf", 20), fill=(154, 140, 118))

        # Monospace catalog tag ticking cleanly above the locked-center frame (y=424)
        tag_font = get_font("consolab.ttf", 28)
        draw_centered_text(dr, 422, shot.label, tag_font, IVORY)

        # LOCKED IDENTICAL CENTER SQUARE GEOMETRY: 920x920 at x=80..1000, y=500..1420
        # Crisp warm archival museum bevel mat around the 920x920 print
        dr.rectangle([62, 482, 1018, 1438], fill=(238, 230, 214), outline=(176, 152, 114), width=2)
        dr.rectangle([78, 498, 1002, 1422], outline=(40, 36, 32), width=2)

        art_im = Image.fromarray(load_art_rgb(sid, 920))
        canvas.paste(art_im, (80, 500))

        # Clean gallery placard beneath the frame (y=1474..1580)
        title_str = scene["title"]
        t_font = get_font("pala.ttf", 34)
        if dr.textbbox((0, 0), title_str, font=t_font)[2] > 920:
            t_font = get_font("pala.ttf", 30)
        draw_centered_text(dr, 1474, title_str, t_font, (238, 228, 210))
        chap_str = f"BAB {chap['number']:02d}  ·  {chap['name'].upper()}"
        draw_centered_text(dr, 1530, chap_str, get_font("consola.ttf", 20), (168, 154, 132))

        arr = np.asarray(canvas, dtype=np.uint8)
        if len(self._act3_cache) > 12:
            self._act3_cache.clear()
        self._act3_cache[shot_idx] = arr
        return arr

    def render_act3(self, t: float, fi: int) -> np.ndarray:
        if t < ACT3_MOSAIC_START:
            idx = len(ACT3_SHOTS) - 1
            for i, s in enumerate(ACT3_SHOTS):
                if s.start <= t < s.end:
                    idx = i
                    break
            return self._render_act3_card(idx)

        # 31.60s -> 34.40s: Seamless Living 5x20 Mosaic Zoom-Out & Upward Glide!
        u = (t - ACT3_MOSAIC_START) / (ACT3_END - ACT3_MOSAIC_START)
        ue = ease_in_out_cubic(u)

        # Zoom scale: start locked on #028 at exact 920px width -> zoom cleanly to 1080/1800 = 0.60x (all 5 cols!)
        s0 = 920.0 / self.tap_tile  # 2.7711
        s1 = WIDTH / float(self.tapestry.shape[1])  # 0.6000
        # Exponential zoom curve feels optically linear to the human eye!
        scale = s0 * ((s1 / s0) ** ease_out_cubic(min(1.0, u * 1.18)))

        # Camera center X starts at anchor tile #028 (middle col = 900.0) and stays dead-center!
        cam_x = self.anchor_cx
        # Camera center Y starts at anchor tile #028 (row 5) and glides smoothly down through row 15
        # so the entire radiant 5x20 gallery tapestry sweeps upward across the screen!
        y_start = self.anchor_cy
        y_end = self.tapestry.shape[0] - (HEIGHT / (2.0 * s1)) - 120.0
        cam_y = y_start + (y_end - y_start) * ue

        # Crop exact viewport in tapestry coordinates and resize cleanly via OpenCV
        view_w = WIDTH / scale
        view_h = HEIGHT / scale
        x0 = cam_x - view_w / 2.0
        y0 = cam_y - view_h / 2.0

        # Affine warp directly from tapestry -> 1080x1920 (subpixel smooth, zero jitter!)
        M = np.array(
            [[scale, 0.0, -x0 * scale], [0.0, scale, -y0 * scale]],
            dtype=np.float32,
        )
        out = cv2.warpAffine(
            self.tapestry,
            M,
            (WIDTH, HEIGHT),
            flags=cv2.INTER_AREA if scale < 1.0 else cv2.INTER_LINEAR,
            borderMode=cv2.BORDER_CONSTANT,
            borderValue=(16, 14, 12),
        )

        # Gentle museum vignette on zoomed-out mosaic for depth & grandeur
        vig_strength = 0.24 * smoothstep(0.08, 0.55, u)
        if vig_strength > 0.01:
            out = np.clip(out.astype(np.float32) * (1.0 - vig_strength * (1.0 - self.sky_vig)), 0, 255).astype(np.uint8)

        # Subtle cross-fade out in last 0.28s into Act IV warm parchment
        if t > ACT3_END - 0.28:
            f = smoothstep(ACT3_END - 0.28, ACT3_END, t)
            parch = np.array(PARCHMENT, dtype=np.float32)[None, None, :]
            out = np.clip(out.astype(np.float32) * (1.0 - f) + parch * f, 0, 255).astype(np.uint8)
        return out

    # -----------------------------------------------------------------------
    # ACT IV Renderer (34.40s -> 42.40s): Live JS Code-to-Canvas Materialization
    # -----------------------------------------------------------------------
    def _draw_syntax_line(
        self, dr: ImageDraw.ImageDraw, x: int, y: int, full_line: str, visible_chars: int, font: ImageFont.FreeTypeFont
    ) -> int:
        """Render syntax-tinted JS line and return cursor X position."""
        vis = full_line[:visible_chars]
        if full_line.startswith("//"):
            dr.text((x, y), vis, font=font, fill=(138, 124, 104))
            return x + dr.textbbox((0, 0), vis, font=font)[2]

        # Lightweight character-level syntax coloring (comments, strings, numbers, functions)
        cx = x
        in_str = False
        i = 0
        while i < len(vis):
            ch = vis[i]
            if ch == '"':
                # Consume string token up to closing quote or end of visible slice
                j = i + 1
                while j < len(vis) and vis[j] != '"':
                    j += 1
                if j < len(vis):
                    j += 1
                tok = vis[i:j]
                dr.text((cx, y), tok, font=font, fill=MILO_EMERALD)
                cx += dr.textbbox((0, 0), tok, font=font)[2]
                i = j
            elif ch.isdigit() or (ch == "." and i + 1 < len(vis) and vis[i + 1].isdigit()):
                j = i + 1
                while j < len(vis) and (vis[j].isdigit() or vis[j] == "."):
                    j += 1
                tok = vis[i:j]
                dr.text((cx, y), tok, font=font, fill=BATA_BLUE)
                cx += dr.textbbox((0, 0), tok, font=font)[2]
                i = j
            elif ch.isalpha() or ch == "_":
                j = i + 1
                while j < len(vis) and (vis[j].isalnum() or vis[j] == "_"):
                    j += 1
                tok = vis[i:j]
                # Function call or API keyword highlight
                is_fn = (j < len(full_line) and full_line[j] == "(") or tok in ("brush", "WEBGL")
                col = TERRACOTTA if is_fn else (38, 33, 28)
                dr.text((cx, y), tok, font=font, fill=col)
                cx += dr.textbbox((0, 0), tok, font=font)[2]
                i = j
            else:
                dr.text((cx, y), ch, font=font, fill=(92, 82, 70))
                cx += dr.textbbox((0, 0), ch, font=font)[2]
                i += 1
        return cx

    def render_act4(self, t: float, fi: int) -> np.ndarray:
        canvas = self.act4_base_pil.copy()
        dr = ImageDraw.Draw(canvas)
        code_font = get_font("consola.ttf", 30)

        # Determine how many characters of each JS line are typed at time t
        vis_counts = [0] * len(ACT4_CODE_LINES)
        cur_line = 0
        for tc, li, ci in ACT4_TYPING:
            if t >= tc:
                vis_counts[li] = ci
                cur_line = li
            else:
                break

        line_y0 = 200
        line_h = 52
        cursor_xy = (132, line_y0)
        for li, line in enumerate(ACT4_CODE_LINES):
            vc = vis_counts[li]
            if vc > 0:
                ly = line_y0 + li * line_h
                # Line number subtle gutter
                dr.text((86, ly + 4), f"{li + 1:02d}", font=get_font("consola.ttf", 21), fill=(180, 165, 144))
                end_x = self._draw_syntax_line(dr, 134, ly, line, vc, code_font)
                if li == cur_line:
                    cursor_xy = (end_x + 4, ly)
            elif li == 0 and t < 34.70:
                cursor_xy = (134, line_y0)

        # Warm terracotta typing cursor
        if t < 41.45 or (int(t * 2.5) % 2 == 0):
            cx, cy = cursor_xy
            dr.rectangle([cx, cy + 2, cx + 4, cy + 34], fill=TERRACOTTA)

        # Progressive Real-Time Materialization of #001 Nasi Lemak (840x840)
        p_ink = smoothstep(35.15, 37.55, t)
        m_ink = np.clip((p_ink * 1.25 - self.act4_ink_map) / 0.14, 0.0, 1.0)[..., None]

        p_wash = smoothstep(37.20, 39.65, t)
        m_wash = np.clip((p_wash * 1.28 - self.act4_reveal_map) / 0.22, 0.0, 1.0)[..., None]

        p_full = smoothstep(39.15, 41.35, t)
        m_full = np.clip((p_full * 1.28 - self.act4_reveal_map) / 0.20, 0.0, 1.0)[..., None]

        art_stage = self.act4_silk * (1.0 - m_ink) + self.act4_ink * m_ink
        art_stage = art_stage * (1.0 - m_wash) + self.act4_wash * m_wash
        art_stage = art_stage * (1.0 - m_full) + self.act4_full * m_full
        art_u8 = np.clip(art_stage, 0, 255).astype(np.uint8)

        out = np.asarray(canvas, dtype=np.uint8).copy()
        out[804 : 804 + self.act4_size, 120 : 120 + self.act4_size, :] = art_u8

        stage_lbl = (
            "01 · SILK GROUND" if t < 35.4 else
            "02 · GONGBI INK CONTOURS" if t < 37.4 else
            "03 · MINERAL WATERCOLOUR WASH" if t < 39.4 else
            "04 · FINISHED CANVAS"
        )
        im_out = Image.fromarray(out)
        dr2 = ImageDraw.Draw(im_out)
        sf = get_font("consolab.ttf", 19)
        sb = dr2.textbbox((0, 0), stage_lbl, font=sf)
        dr2.text((978 - sb[2], 760), stage_lbl, font=sf, fill=(130, 112, 88))
        out = np.asarray(im_out, dtype=np.uint8)

        # Gentle fade-in from mosaic (0.28s) and gentle fade-out into Act V (0.30s)
        if t < ACT4_START + 0.28:
            a = smoothstep(ACT4_START, ACT4_START + 0.28, t)
            parch = np.array(PARCHMENT, dtype=np.float32)[None, None, :]
            out = np.clip(parch * (1.0 - a) + out.astype(np.float32) * a, 0, 255).astype(np.uint8)
        elif t > ACT4_END - 0.30:
            a = smoothstep(ACT4_END - 0.30, ACT4_END, t)
            dark = np.array([16.0, 14.0, 12.0], dtype=np.float32)[None, None, :]
            out = np.clip(out.astype(np.float32) * (1.0 - a) + dark * a, 0, 255).astype(np.uint8)
        return out

    # -----------------------------------------------------------------------
    # ACT V Renderer (42.40s -> 52.40s): Grand Emotional Hero Showcase
    # -----------------------------------------------------------------------
    def _get_act5_hero_assets(self, scene_id: int) -> Tuple[np.ndarray, np.ndarray]:
        if scene_id in self._act5_cache:
            return self._act5_cache[scene_id]
        # Full 1200x1200 artwork for silky subpixel Ken-Burns gliding
        art_hi = load_art_rgb(scene_id, 1200)
        # Soft dark velvet atmospheric backdrop tinted from the artwork
        small = cv2.resize(art_hi, (48, 48), interpolation=cv2.INTER_AREA)
        bg = cv2.resize(small, (WIDTH, HEIGHT), interpolation=cv2.INTER_CUBIC).astype(np.float32)
        bg = bg * 0.24 + np.array([14.0, 12.0, 11.0], dtype=np.float32) * 0.76
        bg = np.clip(bg * self.sky_vig, 0, 255).astype(np.uint8)

        # Pre-draw static gallery caption overlay onto the backdrop so every frame is lightning fast!
        scene = self.scenes[scene_id]
        chap = self.chapters[scene["chapterIndex"]]
        im = Image.fromarray(bg)
        dr = ImageDraw.Draw(im)

        # Subtle exhibition header top accent
        dr.line([(60, 178), (WIDTH - 60, 178)], fill=(120, 98, 66), width=1)
        dr.text((60, 140), "BALIK KAMPUNG  ·  EXHIBITION HIGHLIGHTS", font=get_font("consola.ttf", 20), fill=(176, 152, 116))
        num_str = f"#{scene_id:03d} / 100"
        nb = dr.textbbox((0, 0), num_str, font=get_font("consola.ttf", 20))
        dr.text((WIDTH - 60 - nb[2], 140), num_str, font=get_font("consola.ttf", 20), fill=(176, 152, 116))

        # Subtle ambient drop shadow & antique-brass frame around hero window (x=60..1020, y=268..1228, 960x960)
        dr.rectangle([68, 278, 1028, 1238], fill=(6, 5, 5))
        dr.rectangle([57, 265, 1023, 1231], outline=BRASS, width=2)

        # Gallery caption beneath (y=1294..1600)
        tag = f"BAB {chap['number']:02d}  ·  #{scene_id:03d}  ·  {SHORT_STYLE_TAGS[scene_id]}"
        draw_centered_text(dr, 1294, tag, get_font("consolab.ttf", 23), BRASS)

        f_title = get_font("pala.ttf", 46)
        lines = wrap_text(dr, scene["title"], f_title, 920)
        ty = 1352
        for ln in lines:
            draw_centered_text(dr, ty, ln, f_title, IVORY)
            ty += 56

        draw_centered_text(dr, ty + 14, scene["localTitle"], get_font("palai.ttf", 31), MUTED_SAND)
        rule_y = ty + 78
        dr.line([(WIDTH // 2 - 56, rule_y), (WIDTH // 2 + 56, rule_y)], fill=(178, 134, 78), width=2)

        bg_baked = np.asarray(im, dtype=np.uint8)
        self._act5_cache[scene_id] = (bg_baked, art_hi)
        return bg_baked, art_hi

    def _render_act5_single(self, shot_idx: int, t: float) -> np.ndarray:
        shot = ACT5_SHOTS[shot_idx]
        bg, art_hi = self._get_act5_hero_assets(shot.scene_id)
        u = max(0.0, min(1.0, (t - shot.start) / max(shot.duration, 1e-4)))

        # Silky slow Ken-Burns glide (zoom 1.00 -> 1.08 + gentle alternate drift)
        zoom = 1.00 + 0.08 * u
        pan_dir = 1.0 if (shot_idx % 2 == 0) else -1.0
        cx = 600.0 + pan_dir * (-16.0 + 32.0 * u)
        cy = 600.0 + (-10.0 + 20.0 * u)
        crop_s = 1200.0 / zoom
        scale = 960.0 / crop_s
        M = np.array(
            [[scale, 0.0, 480.0 - cx * scale], [0.0, scale, 480.0 - cy * scale]],
            dtype=np.float32,
        )
        hero_960 = cv2.warpAffine(art_hi, M, (960, 960), flags=cv2.INTER_LINEAR)

        out = bg.copy()
        out[268 : 268 + 960, 60 : 60 + 960, :] = hero_960
        return out

    def render_act5(self, t: float, fi: int) -> np.ndarray:
        idx = len(ACT5_SHOTS) - 1
        for i, s in enumerate(ACT5_SHOTS):
            if s.start <= t < s.end:
                idx = i
                break

        frame = self._render_act5_single(idx, t)

        # Silky 0.26s cross-dissolve between hero canvases
        shot = ACT5_SHOTS[idx]
        if idx > 0 and (t - shot.start) < 0.26:
            prev = self._render_act5_single(idx - 1, t)
            a = smoothstep(shot.start, shot.start + 0.26, t)
            frame = np.clip(prev.astype(np.float32) * (1.0 - a) + frame.astype(np.float32) * a, 0, 255).astype(np.uint8)

        # Fade in softly at start of Act V (0.30s), fade to velvet black at end of Act V (0.32s)
        if t < ACT5_START + 0.30:
            a = smoothstep(ACT5_START, ACT5_START + 0.30, t)
            frame = np.clip(frame.astype(np.float32) * a, 0, 255).astype(np.uint8)
        elif t > ACT5_END - 0.32:
            a = 1.0 - smoothstep(ACT5_END - 0.32, ACT5_END, t)
            frame = np.clip(frame.astype(np.float32) * a, 0, 255).astype(np.uint8)
        return frame

    # -----------------------------------------------------------------------
    # ACT VI Renderer (52.40s -> 60.40s): Sacred Hush & Starry Twilight Reveal
    # -----------------------------------------------------------------------
    def render_act6(self, t: float, fi: int) -> np.ndarray:
        # 52.40s -> 53.25s: Sacred 0.85s hush on near-black velvet!
        if t < ACT6_REVEAL:
            # Tiny hint of velvet night sky barely breathing in last 0.15s
            dark = np.full((HEIGHT, WIDTH, 3), (5, 7, 13), dtype=np.int16)
            return np.clip(dark + self.grain_bank[fi % 4] // 2, 0, 255).astype(np.uint8)

        dt = t - ACT6_REVEAL
        sky_reveal = ease_out_cubic(min(1.0, dt / 1.15))
        # Subtle breathing pulse on golden horizon bloom
        horizon_pulse = 1.0 + 0.04 * math.sin(dt * 1.4)
        bg = np.clip(self.act6_sky_base * sky_reveal * horizon_pulse, 0, 255).astype(np.uint8)

        im = Image.fromarray(bg).convert("RGBA")
        dr = ImageDraw.Draw(im)

        # Twinkling stars across the velvety deep-indigo Malaysian night sky
        for sx, sy, rad, ph, sp, br in self.stars:
            tw = (0.45 + 0.55 * math.sin(dt * sp + ph)) * br * sky_reveal
            alpha = int(max(0, min(255, tw * 220)))
            if alpha < 12:
                continue
            r = int(round(rad))
            dr.ellipse([sx - r, sy - r, sx + r, sy + r], fill=(246, 240, 224, alpha))

        # Drifting warm golden kampung fireflies near lower horizon
        for fx, fy, vx, vy, ph in self.fireflies:
            px = (fx + vx * dt + 14.0 * math.sin(dt * 0.9 + ph)) % WIDTH
            py = fy - vy * dt
            if py < 600 or py > HEIGHT - 20:
                continue
            glow = (0.45 + 0.55 * math.sin(dt * 2.4 + ph)) * sky_reveal
            a_outer = int(glow * 75)
            a_core = int(glow * 235)
            dr.ellipse([px - 7, py - 7, px + 7, py + 7], fill=(248, 202, 108, a_outer))
            dr.ellipse([px - 2.5, py - 2.5, px + 2.5, py + 2.5], fill=(255, 242, 198, a_core))

        # Phase A (53.25s -> 56.85s): "Balik Kampung" Grand Title Card
        title_in = smoothstep(ACT6_REVEAL, ACT6_REVEAL + 0.80, t)
        title_out = 1.0 - smoothstep(ACT6_CTA - 0.45, ACT6_CTA + 0.10, t)
        title_alpha = title_in * title_out
        if title_alpha > 0.01:
            t_arr = np.asarray(self.act6_title_rgba, dtype=np.float32)
            # Gentle upward float (18px -> 0px) as it blooms in
            y_shift = int(round(18.0 * (1.0 - ease_out_cubic(min(1.0, dt / 0.95)))))
            layer = np.zeros_like(t_arr)
            if y_shift > 0:
                layer[y_shift:, :, :] = t_arr[:-y_shift, :, :]
            else:
                layer = t_arr
            base_arr = np.asarray(im.convert("RGB"), dtype=np.float32)
            a = (layer[..., 3:4] / 255.0) * title_alpha
            comp = np.clip(base_arr * (1.0 - a) + layer[..., :3] * a, 0, 255).astype(np.uint8)
            im = Image.fromarray(comp).convert("RGBA")

        # Phase B (56.85s -> 60.40s): Glowing Miniature 5x20 Mosaic Mark & Warm Invitation
        cta_in = smoothstep(ACT6_CTA - 0.15, ACT6_CTA + 0.50, t)
        if cta_in > 0.01:
            c_arr = np.asarray(self.act6_cta_rgba, dtype=np.float32)
            y_shift = int(round(16.0 * (1.0 - ease_out_cubic(min(1.0, max(0.0, t - (ACT6_CTA - 0.15)) / 0.65)))))
            layer = np.zeros_like(c_arr)
            if y_shift > 0:
                layer[y_shift:, :, :] = c_arr[:-y_shift, :, :]
            else:
                layer = c_arr
            base_arr = np.asarray(im.convert("RGB"), dtype=np.float32)
            a = (layer[..., 3:4] / 255.0) * cta_in
            comp = np.clip(base_arr * (1.0 - a) + layer[..., :3] * a, 0, 255).astype(np.uint8)
            im = Image.fromarray(comp).convert("RGBA")

        out = np.asarray(im.convert("RGB"), dtype=np.float32)
        # Graceful final fade to velvet black over last 1.25s (59.15s -> 60.40s)
        if t > ACT6_END - 1.25:
            fade = 1.0 - smoothstep(ACT6_END - 1.25, ACT6_END, t)
            out *= fade

        return np.clip(out.astype(np.int16) + self.grain_bank[fi % 4] // 2, 0, 255).astype(np.uint8)

    # -----------------------------------------------------------------------
    # Master Frame Dispatch
    # -----------------------------------------------------------------------
    def render_frame(self, fi: int) -> np.ndarray:
        t = fi / FPS
        if t < ACT1_END:
            return self.render_act1(t, fi)
        elif t < ACT2_END:
            return self.render_act2(t, fi)
        elif t < ACT3_END:
            return self.render_act3(t, fi)
        elif t < ACT4_END:
            return self.render_act4(t, fi)
        elif t < ACT5_END:
            return self.render_act5(t, fi)
        else:
            return self.render_act6(t, fi)


def render_promo_video(audio_path: str = MASTER_AUDIO_PATH, output_path: str = FINAL_VIDEO_PATH) -> str:
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    t0 = time.time()
    print(f"Initializing Balik Kampung 9:16 compositor ({WIDTH}x{HEIGHT} @ {FPS}fps, {TOTAL_FRAMES} frames = {DURATION:.2f}s)...")
    comp = PromoCompositor()
    print(f"Precomputation ready in {time.time() - t0:.1f}s. Streaming RGB24 frames into FFmpeg...")

    cmd = [
        FFMPEG_BIN,
        "-y",
        "-hide_banner",
        "-loglevel", "warning",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-pix_fmt", "rgb24",
        "-s", f"{WIDTH}x{HEIGHT}",
        "-r", str(FPS),
        "-i", "pipe:0",
        "-i", audio_path,
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "18",
        "-maxrate", "10M",
        "-bufsize", "20M",
        "-pix_fmt", "yuv420p",
        "-color_primaries", "bt709",
        "-color_trc", "bt709",
        "-colorspace", "bt709",
        "-c:a", "aac",
        "-b:a", "256k",
        "-ar", "48000",
        "-movflags", "+faststart",
        "-shortest",
        output_path,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    assert proc.stdin is not None

    t_render = time.time()
    try:
        for fi in range(TOTAL_FRAMES):
            frame = comp.render_frame(fi)
            proc.stdin.write(frame.tobytes())
            if (fi + 1) % 300 == 0 or fi == TOTAL_FRAMES - 1:
                elapsed = time.time() - t_render
                fps_eff = (fi + 1) / max(elapsed, 1e-3)
                print(f"  Rendered {fi + 1:4d} / {TOTAL_FRAMES} frames ({(fi + 1) / FPS:5.1f}s / {DURATION:.1f}s) — {fps_eff:5.1f} fps")
    finally:
        proc.stdin.close()
        ret = proc.wait()
        if ret != 0:
            raise RuntimeError(f"FFmpeg exited with code {ret}")

    size_mb = os.path.getsize(output_path) / (1024 * 1024)
    print(f"Finished video: {output_path} ({size_mb:.2f} MB) in {time.time() - t0:.1f}s total!")
    return output_path


def extract_qa_contact_sheet(video_path: str = FINAL_VIDEO_PATH, out_path: str = CONTACT_SHEET_PATH) -> str:
    """Extract a 16-frame 9:16 contact sheet covering all 6 acts for visual QA."""
    # 16 strategic timestamps covering every beat of Acts I -> VI
    timestamps = [
        0.55,   # Act I: velvet emergence + golden curved horizon
        2.40,   # Act I: "Some memories" (ivory on dark)
        5.10,   # Act I: "never fade." (ink on light)
        8.00,   # Act I: "They wait" (ink on light)
        12.00,  # Act I: "home." light strobe (ink on cream)
        12.40,  # Act I: "home." dark strobe (ivory on night)
        18.20,  # Act II: silence drop + nearly finished typing prompt
        20.00,  # Act III: locked-center #001 Gongbi frame
        25.80,  # Act III: locked-center rapid style cut
        33.40,  # Act III: 5x20 living mosaic zoom-out
        36.60,  # Act IV: live JS code + Gongbi ink contours
        40.80,  # Act IV: live JS code + finished Nasi Lemak bloom
        44.50,  # Act V: hero showcase Batu Seremban
        51.40,  # Act V: hero showcase #100 Coming Home Dinner Table
        55.00,  # Act VI: starry twilight "Balik Kampung" reveal
        58.10,  # Act VI: miniature 5x20 mosaic mark + CTA
    ]

    cols, rows = 8, 2
    cw, ch = 270, 480  # Crisp 9:16 thumbnails (total sheet 2160 x 960)
    sheet = Image.new("RGB", (cols * cw, rows * ch), (12, 12, 12))
    dr = ImageDraw.Draw(sheet)
    lbl_font = get_font("consolab.ttf", 17)

    for idx, ts in enumerate(timestamps):
        cmd = [
            FFMPEG_BIN, "-hide_banner", "-v", "error",
            "-ss", f"{ts:.2f}", "-i", video_path,
            "-frames:v", "1", "-vf", f"scale={cw}:{ch}",
            "-f", "rawvideo", "-pix_fmt", "rgb24", "pipe:1",
        ]
        raw = subprocess.run(cmd, capture_output=True, check=True).stdout
        tile = Image.frombytes("RGB", (cw, ch), raw)
        r, c = divmod(idx, cols)
        x0, y0 = c * cw, r * ch
        sheet.paste(tile, (x0, y0))
        # Subtle timestamp pill tucked in bottom-right corner so top headers stay 100% unobstructed!
        dr.rectangle([x0 + cw - 86, y0 + ch - 28, x0 + cw - 4, y0 + ch - 4], fill=(10, 10, 10))
        dr.text((x0 + cw - 80, y0 + ch - 25), f"{ts:05.2f}s", font=lbl_font, fill=(250, 244, 232))

    sheet.save(out_path, quality=92)
    print(f"Extracted 16-frame 9:16 QA contact sheet: {out_path}")
    return out_path


if __name__ == "__main__":
    vid = render_promo_video()
    extract_qa_contact_sheet(vid)
