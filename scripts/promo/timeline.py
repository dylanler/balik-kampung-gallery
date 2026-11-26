"""
Shared frame-accurate timeline & curated metadata for the
Balik Kampung 9:16 launch promotional video (1080x1920, 30fps, 60.4s).

Both compose_audio.py and render_video.py import this single source of truth
so every visual cut, typing keystroke, silence breath, and reveal bloom is
locked to sample-accurate synchronization.
"""

from __future__ import annotations

import json
import os
from dataclasses import dataclass
from typing import Dict, List, Tuple

PROJECT_ROOT = r"C:\Users\dylan\.gemini\antigravity\scratch\balik-kampung-gallery"
FFMPEG_BIN = r"C:\Users\dylan\AppData\Local\Programs\AdaL\resources\bin\ffmpeg.exe"
FONTS_DIR = r"C:\Windows\Fonts"

ARTWORKS_DIR = os.path.join(PROJECT_ROOT, "public", "artworks", "full")
SCENES_JSON = os.path.join(PROJECT_ROOT, "data", "scenes.json")
STYLES_JSON = os.path.join(PROJECT_ROOT, "data", "styles-mapped.json")
PROMO_DIR = os.path.join(PROJECT_ROOT, "promo")
FINAL_VIDEO_PATH = os.path.join(PROMO_DIR, "balik-kampung-promo-9x16.mp4")
RAW_AUDIO_PATH = os.path.join(PROMO_DIR, "master_raw.wav")
MASTER_AUDIO_PATH = os.path.join(PROMO_DIR, "master_audio.wav")
CONTACT_SHEET_PATH = os.path.join(PROMO_DIR, "qa_contact_sheet_16.jpg")

WIDTH = 1080
HEIGHT = 1920
FPS = 30
DURATION = 60.40
TOTAL_FRAMES = int(round(DURATION * FPS))  # 1812 frames (exact ~1 minute promo!)

BPM = 125.0
BEAT_SEC = 60.0 / BPM          # 0.48s
EIGHTH_SEC = BEAT_SEC / 2.0    # 0.24s

# Act boundaries (seconds) — tightened cleanly around 60.4s total!
ACT1_START, ACT1_END = 0.00, 16.00
ACT2_START, ACT2_END = 16.00, 19.60
ACT3_START, ACT3_MOSAIC_START, ACT3_END = 19.60, 31.60, 34.40
ACT4_START, ACT4_END = 34.40, 42.40
ACT5_START, ACT5_END = 42.40, 52.40
ACT6_START, ACT6_REVEAL, ACT6_CTA, ACT6_END = 52.40, 53.25, 56.85, 60.40


@dataclass(frozen=True)
class CutShot:
    start: float
    end: float
    scene_id: int
    label: str = ""
    phase: str = ""

    @property
    def duration(self) -> float:
        return self.end - self.start


# Crisp short catalog labels for Act III monospace ticking tag
SHORT_STYLE_TAGS: Dict[int, str] = {
    1: "GONGBI SILK-WASH",
    2: "PULLED-SUGAR GLAZE",
    3: "BEN-DAY HALFTONE",
    4: "FLOW-FIELD MURAL",
    5: "FADED POLAROID",
    6: "COBALT TRANSFERWARE",
    7: "COPPERPLATE BURIN",
    8: "TENANGO EMBROIDERY",
    9: "BROADSHEET ASCII",
    10: "HARVEST FRESCO",
    11: "ROTOSCOPE FILM",
    12: "BATIK QUILT",
    13: "BARRAGÁN COLOUR-FIELD",
    14: "VENETIAN MILLEFIORI",
    15: "HEAT-HAZE MIRAGE",
    16: "SOWING KNOT DIAGRAM",
    17: "FRAKTUR FOLK EMBLEM",
    18: "CHINOISERIE ROUNDEL",
    19: "SHŌJO SCREENTONE",
    20: "PRE-RAPHAELITE GLAZE",
    21: "MID-CENTURY POSTER",
    22: "EXPRESSIONIST NOIR",
    23: "INTAGLIO STAMP PRINT",
    24: "SKEUOMORPHIC GRID",
    25: "TONED-PAPER PENCIL",
    26: "SANDSTONE FRIEZE",
    27: "CELESTIAL SPHERE",
    28: "RETRO CEL ANIMATION",
    29: "PAPER-LACE KEEPSAKE",
    30: "16MM KODACHROME",
    31: "SHŌNEN MANGA",
    32: "MUSEUM DIORAMA",
    33: "FROSTED CRYSTAL",
    34: "ELECTRIC SPARK NOIR",
    35: "WINDOWS 95 DESKTOP",
    36: "CRT PHOSPHOR ASCII",
    37: "SUPERFLAT KAWAII",
    38: "PASTEL DIVISIONISM",
    39: "WOVEN IKAT LOOM",
    40: "BLEACH-BYPASS FILM",
    41: "CHIAROSCURO MONSOON",
    42: "WET-IN-WET FOG VEIL",
    43: "LICHTENBERG INK",
    44: "SOSAKU-HANGA WOODCUT",
    45: "RAINY-WINDOW POP",
    46: "BLUEPRINT VECTOR",
    47: "FRACTURED GOUACHE",
    48: "BATIK PATCHWORK",
    49: "TYNDALL SUNBREAKS",
    50: "AUTOCHROME NOCTURNE",
    51: "ANAMORPHIC 35MM",
    52: "CHARCOAL WOODCUT",
    53: "CHROME DINER AIRBRUSH",
    54: "CRAQUELURE CERAMIC",
    55: "COURTLY MINIATURE",
    56: "PETRYKIVKA LACQUER",
    57: "LEADED STAINED GLASS",
    58: "WASHI WOODBLOCK",
    59: "MEHNDI FILIGREE INK",
    60: "MINERAL GEODE WASH",
    61: "FUTURIST FORCE-LINES",
    62: "90S XEROX ZINE",
    63: "TOPOGRAPHIC CONTOUR",
    64: "KILN-GLAZE CHARGER",
    65: "CROSS-PROCESSED 35MM",
    66: "PIRANESIAN ENGRAVING",
    67: "EARTHENWARE NOCTURNE",
    68: "VIENNA SECESSION GILT",
    69: "FOLK LACQUER ENAMEL",
    70: "ACOUSTIC SPECTROGRAM",
    71: "CINNABAR LACQUER",
    72: "RIMPA GOLD-LEAF",
    73: "CHROME FISH-EYE",
    74: "BRUTALIST PAVILION",
    75: "QINGLU MINERAL WASH",
    76: "BANDED WATERCOLOUR",
    77: "INTAGLIO RIVER WAVE",
    78: "HYPSOMETRIC RELIEF",
    79: "PEARLESCENT CLOUD",
    80: "METALLIC BLEACH FILM",
    81: "ZHOSTOVO GOLD NOCTURNE",
    82: "RIBBON-WEAVE STENCIL",
    83: "DIFFRACTION SPARKLER",
    84: "KABUKI KUMADORI PRINT",
    85: "POLYCHROME BANQUET",
    86: "PRISMATIC CELLOPHANE",
    87: "KOLAM MANDALA",
    88: "ROSE-ENGINE ENGRAVING",
    89: "PUA KUMBU MUDCLOTH",
    90: "SUPER-8 FILM STRIP",
    91: "CELADON WOODBLOCK",
    92: "VORTEX FLOW-FIELD",
    93: "OCHRE TIMBER GOUACHE",
    94: "CHIAROSCURO STUDIO",
    95: "BANKNOTE GUILLOCHE",
    96: "FINE-FIBRE SILK WASH",
    97: "ILLUMINATED BATIK",
    98: "SHOT-SILK TWILIGHT",
    99: "EDO BOKASHI NOCTURNE",
    100: "3-STRIP TECHNICOLOR",
}


# ---------------------------------------------------------------------------
# ACT I: Exponentially accelerating hook (0.00s -> 16.00s, 480 frames)
# Strictly non-increasing frame counts from 42fr (1.40s) down to 5fr x 5 (0.167s)
# Every text phrase boundary lands on an exact image cut.
# ---------------------------------------------------------------------------
ACT1_PHRASES: List[Tuple[float, float, str]] = [
    (1.40, 4.20, "Some memories"),
    (4.20, 6.80, "never fade."),
    (6.80, 9.30, "They wait"),
    (9.30, 11.60, "for you to come"),
    (11.60, 16.00, "home."),
]

_ACT1_SPEC: List[Tuple[int, int, str]] = [
    # Opening rise from warm velvet black (42 frames = 1.40s)
    (42, 98, "intro"),
    # "Some memories" (84 frames = 2.80s)
    (36, 2, "p1"),
    (27, 1, "p1"),
    (21, 76, "p1"),
    # "never fade." (78 frames = 2.60s)
    (19, 81, "p2"),
    (17, 15, "p2"),
    (15, 51, "p2"),
    (14, 17, "p2"),
    (13, 41, "p2"),
    # "They wait" (75 frames = 2.50s)
    (13, 21, "p3"),
    (13, 71, "p3"),
    (13, 12, "p3"),
    (12, 14, "p3"),
    (12, 72, "p3"),
    (12, 86, "p3"),
    # "for you to come" (69 frames = 2.30s)
    (11, 11, "p4"),
    (11, 56, "p4"),
    (10, 31, "p4"),
    (10, 57, "p4"),
    (9, 8, "p4"),
    (9, 99, "p4"),
    (9, 93, "p4"),
    # "home." rapid strobe — 19 cuts alternating dark/light skies (132 frames = 4.40s)
    (9, 83, "home"),
    (9, 3, "home"),
    (9, 65, "home"),
    (9, 20, "home"),
    (8, 34, "home"),
    (8, 28, "home"),
    (8, 87, "home"),
    (8, 45, "home"),
    (7, 67, "home"),
    (7, 84, "home"),
    (7, 47, "home"),
    (6, 79, "home"),
    (6, 69, "home"),
    (6, 26, "home"),
    (5, 33, "home"),
    (5, 37, "home"),
    (5, 50, "home"),
    (5, 97, "home"),
    (5, 100, "home"),
]


def build_act1_shots() -> List[CutShot]:
    shots: List[CutShot] = []
    frame_cursor = 0
    for n_frames, sid, phase in _ACT1_SPEC:
        t0 = frame_cursor / FPS
        frame_cursor += n_frames
        t1 = frame_cursor / FPS
        shots.append(CutShot(start=t0, end=t1, scene_id=sid, phase=phase))
    assert frame_cursor == int(round(ACT1_END * FPS)), f"Act1 frames {frame_cursor}"
    return shots


# ---------------------------------------------------------------------------
# ACT II: Silence drop & typing prompt (16.00s -> 19.60s)
# ---------------------------------------------------------------------------
ACT2_PROMPT_TEXT = "Paint Malaysia, the way we grew up."
ACT2_HOLD_BLACK_START = 18.95  # 0.65s dramatic black hold before Act III at 19.60s


def build_act2_keystrokes() -> List[Tuple[float, str]]:
    """Return (timestamp, char) for each typed character in Act II."""
    events: List[Tuple[float, str]] = []
    t = 16.26
    for ch in ACT2_PROMPT_TEXT:
        events.append((t, ch))
        if ch == ",":
            dt = 0.19
        elif ch == " ":
            dt = 0.072
        elif ch == ".":
            dt = 0.065
        else:
            dt = 0.064
        t += dt
    # Last character lands cleanly around ~18.62s, visible until 18.95s black hold
    return events


# ---------------------------------------------------------------------------
# ACT III: 125 BPM Locked-Center Escalation (19.60s -> 31.60s, 38 cuts = 12.00s)
# 0.96s x 2 -> 0.72s x 2 -> 0.48s x 4 -> 0.24s x 24 -> 0.16s x 6 = 12.00s
# Followed by 31.60s -> 34.40s seamless zoom-out from final tile (#028, row 5, col 2)
# ---------------------------------------------------------------------------
ACT3_MOSAIC_ANCHOR_ID = 28  # Row 5 (0-indexed), Col 2 (exact center of 5 columns)

_ACT3_DURATIONS: List[float] = (
    [0.96] * 2
    + [0.72] * 2
    + [0.48] * 4
    + [0.24] * 24
    + [0.16] * 6  # Exact sum = 1.92 + 1.44 + 1.92 + 5.76 + 0.96 = 12.00s!
)

_ACT3_SCENE_IDS: List[int] = [
    # 0.96s x 2 (Signature openings)
    1, 11,
    # 0.72s x 2
    12, 31,
    # 0.48s x 4
    56, 87, 21, 71,
    # 0.24s x 24 (All 10 chapters & all 10 style families, rich visual contrast)
    3, 14, 17, 22, 23, 35, 36, 39,
    41, 44, 45, 47, 52, 57, 59, 61,
    64, 68, 72, 75, 78, 84, 90, 99,
    # 0.16s x 6 climax ending on anchor #028 for seamless mosaic zoom-out!
    2, 8, 13, 33, 86, ACT3_MOSAIC_ANCHOR_ID,
]


def build_act3_shots() -> List[CutShot]:
    assert len(_ACT3_DURATIONS) == len(_ACT3_SCENE_IDS) == 38
    shots: List[CutShot] = []
    t = ACT3_START
    for i, (dur, sid) in enumerate(zip(_ACT3_DURATIONS, _ACT3_SCENE_IDS)):
        t_next = ACT3_MOSAIC_START if i == len(_ACT3_DURATIONS) - 1 else round(t + dur, 4)
        phase = (
            "slow" if dur >= 0.70 else
            "beat" if dur >= 0.45 else
            "eighth" if dur >= 0.22 else
            "climax"
        )
        shots.append(
            CutShot(
                start=t,
                end=t_next,
                scene_id=sid,
                label=f"#{sid:03d} · {SHORT_STYLE_TAGS[sid]}",
                phase=phase,
            )
        )
        t = t_next
    return shots


# ---------------------------------------------------------------------------
# ACT IV: Live JavaScript Code-to-Canvas Breath (34.40s -> 42.40s, 8.00s)
# ---------------------------------------------------------------------------
ACT4_CODE_LINES: List[str] = [
    "// 001 · Peeling Open a Nasi Lemak",
    "createCanvas(1200, 1200, WEBGL);",
    'brush.add("gongbi", { weight: 0.45 });',
    'brush.fill("#2E6B3E", 165);',
    'brush.fillBleed(0.42, "in");',
    "drawSilkAndMarbleGround();",
    "drawBananaLeaf();",
    "drawCoconutRiceMound();",
    "drawSambal();",
    "drawPandanSteamWisps();",
]


def build_act4_typing_schedule() -> List[Tuple[float, int, int]]:
    """Return list of (time, line_idx, char_count_in_line) for code reveal 34.70s -> 41.10s."""
    total_chars = sum(len(line) for line in ACT4_CODE_LINES)
    t_start = 34.70
    t_end = 41.10
    span = t_end - t_start
    schedule: List[Tuple[float, int, int]] = []
    seen = 0
    for li, line in enumerate(ACT4_CODE_LINES):
        for ci in range(1, len(line) + 1):
            seen += 1
            frac = seen / total_chars
            t = t_start + frac * span
            schedule.append((t, li, ci))
    return schedule


# ---------------------------------------------------------------------------
# ACT V: Grand Emotional Hero Showcase (42.40s -> 52.40s, 10.00s)
# 7 sumptuous Ken-Burns hero canvases moving from golden afternoon -> starry home table!
# ---------------------------------------------------------------------------
_ACT5_SPEC: List[Tuple[float, int]] = [
    (1.38, 11),   # Plastic Bottle Soccer & Slipper Goalposts
    (1.38, 12),   # Playing Batu Seremban
    (1.38, 21),   # The Green Milo Truck at Sports Day
    (1.38, 31),   # Racing Tamiya Mini 4WD in Retro Shops
    (1.42, 51),   # Bare Bulbs & Canopies of the Pasar Malam
    (1.44, 81),   # Lighting Pelita & Panjut Before Raya
    (1.62, 100),  # Coming Home to Dinner on the Table
]


def build_act5_shots() -> List[CutShot]:
    shots: List[CutShot] = []
    t = ACT5_START
    for i, (dur, sid) in enumerate(_ACT5_SPEC):
        t_next = ACT5_END if i == len(_ACT5_SPEC) - 1 else round(t + dur, 4)
        shots.append(CutShot(start=t, end=t_next, scene_id=sid, phase="hero"))
        t = t_next
    return shots


def load_gallery_metadata() -> Tuple[Dict[int, dict], Dict[int, dict], Dict[int, dict]]:
    """Return (scenes_by_id, styles_by_id, chapters_by_number)."""
    with open(SCENES_JSON, "r", encoding="utf-8") as f:
        sdata = json.load(f)
    with open(STYLES_JSON, "r", encoding="utf-8") as f:
        mdata = json.load(f)
    chapters = {c["number"]: c for c in sdata["chapters"]}
    scenes = {s["id"]: s for s in sdata["scenes"]}
    styles = {m["sceneId"]: m for m in mdata["mappings"]}
    return scenes, styles, chapters


ACT1_SHOTS = build_act1_shots()
ACT2_KEYSTROKES = build_act2_keystrokes()
ACT3_SHOTS = build_act3_shots()
ACT4_TYPING = build_act4_typing_schedule()
ACT5_SHOTS = build_act5_shots()
