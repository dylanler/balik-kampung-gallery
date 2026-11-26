"""
Cinema-grade bespoke stereo soundtrack & foley synthesizer for the
Balik Kampung 9:16 Launch Promo (48kHz, 32-bit float stereo -> FFmpeg EBU R128 master).

Instruments & Design:
- Physically-modeled warm Felt Piano (stretched inharmonic partials, soft low-pass
  hammer thump, woody body warmth, natural stereo spread) in D major
  (Dmaj9 -> Bm11 -> Gmaj9 -> A13sus4).
- Delicate Celesta / Nusantara pentatonic bell harmonics (D-E-F#-A-B).
- Velvet Bowed Cello & Warm String Ensemble Pad (band-limited additive formant
  sculpting, zero harsh digital buzz, delayed vibrato, stereo ensemble detuning).
- Warm cinematic Sub-Pulses / soft frame-drum accents locked to Act I cuts & 125 BPM Act III.
- Crisp tactile mechanical keystrokes synced to Act II silence typing & Act IV live code.
- Whisper-subtle paper brush swishes & vintage shutter ticks on Act III rapid cuts.
- Enveloping filtered pink-noise tropical evening rain in Act IV and Act VI fade-out.
- Deep 55 Hz sub-boom + authentic Malaysian bronze gong/gamelan shimmer on 53.25s reveal.
- True FFT stereo algorithmic concert-hall convolution reverb on the musical bus!
"""

from __future__ import annotations

import json
import math
import os
import re
import struct
import subprocess
from typing import List, Tuple

import numpy as np

from timeline import (
    ACT1_END,
    ACT1_SHOTS,
    ACT2_END,
    ACT2_KEYSTROKES,
    ACT2_START,
    ACT3_END,
    ACT3_MOSAIC_START,
    ACT3_SHOTS,
    ACT3_START,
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
    DURATION,
    FFMPEG_BIN,
    MASTER_AUDIO_PATH,
    PROMO_DIR,
    RAW_AUDIO_PATH,
)

SR = 48000
N_SAMPLES = int(round(DURATION * SR))

NOTE_OFFSETS = {
    "C": -9, "C#": -8, "Db": -8, "D": -7, "D#": -6, "Eb": -6,
    "E": -5, "F": -4, "F#": -3, "Gb": -3, "G": -2, "G#": -1, "Ab": -1,
    "A": 0, "A#": 1, "Bb": 1, "B": 2,
}


def note_hz(name: str) -> float:
    if len(name) >= 3 and name[1] in ("#", "b"):
        pitch, octave = name[:2], int(name[2:])
    else:
        pitch, octave = name[0], int(name[1:])
    semis = NOTE_OFFSETS[pitch] + 12 * (octave - 4)
    return 440.0 * (2.0 ** (semis / 12.0))


def _mix(buf: np.ndarray, sig: np.ndarray, start_s: float, pan: float = 0.0, gain: float = 1.0) -> None:
    idx = int(round(start_s * SR))
    if idx >= buf.shape[0]:
        return
    src_start = 0
    if idx < 0:
        src_start = -idx
        idx = 0
    n = min(sig.shape[0] - src_start, buf.shape[0] - idx)
    if n <= 0:
        return
    seg = sig[src_start : src_start + n]
    if seg.ndim == 2:
        buf[idx : idx + n, 0] += seg[:, 0] * gain
        buf[idx : idx + n, 1] += seg[:, 1] * gain
    else:
        angle = (np.clip(pan, -1.0, 1.0) + 1.0) * 0.25 * math.pi
        buf[idx : idx + n, 0] += seg * (math.cos(angle) * gain)
        buf[idx : idx + n, 1] += seg * (math.sin(angle) * gain)


def _lowpass(x: np.ndarray, cutoff_hz: float) -> np.ndarray:
    n = x.shape[0]
    freqs = np.fft.rfftfreq(n, d=1.0 / SR)
    spec = np.fft.rfft(x, axis=0)
    resp = 1.0 / np.sqrt(1.0 + (freqs / max(cutoff_hz, 1.0)) ** 4)
    if x.ndim == 2:
        resp = resp[:, None]
    return np.fft.irfft(spec * resp, n=n, axis=0).astype(np.float32)


def _bandpass(x: np.ndarray, lo_hz: float, hi_hz: float) -> np.ndarray:
    n = x.shape[0]
    freqs = np.fft.rfftfreq(n, d=1.0 / SR)
    spec = np.fft.rfft(x, axis=0)
    lp = 1.0 / np.sqrt(1.0 + (freqs / max(hi_hz, 1.0)) ** 4)
    hp = 1.0 / np.sqrt(1.0 + (max(lo_hz, 1.0) / np.maximum(freqs, 1e-3)) ** 4)
    resp = lp * hp
    if x.ndim == 2:
        resp = resp[:, None]
    return np.fft.irfft(spec * resp, n=n, axis=0).astype(np.float32)


def _smooth_env(n: int, attack_s: float, release_s: float) -> np.ndarray:
    env = np.ones(n, dtype=np.float32)
    na = min(int(attack_s * SR), n // 2)
    nr = min(int(release_s * SR), n - na)
    if na > 0:
        env[:na] = 0.5 * (1.0 - np.cos(np.linspace(0.0, math.pi, na, dtype=np.float32)))
    if nr > 0:
        env[-nr:] *= 0.5 * (1.0 + np.cos(np.linspace(0.0, math.pi, nr, dtype=np.float32)))
    return env


# ---------------------------------------------------------------------------
# Acoustic Instruments
# ---------------------------------------------------------------------------
def synth_felt_piano(freq: float, dur: float, vel: float = 0.75, rng: np.random.Generator | None = None) -> np.ndarray:
    if rng is None:
        rng = np.random.default_rng(42)
    n = int((dur + 1.5) * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros(n, dtype=np.float32)

    inharm = 0.00016
    base_decay = 1.05 + (freq / 600.0) * 0.9
    max_k = min(8, int(6500.0 / max(freq, 40.0)))
    for k in range(1, max_k + 1):
        fk = freq * k * math.sqrt(1.0 + inharm * k * k)
        amp = (1.0 / (k ** 2.05)) * (0.85 + 0.30 * vel)
        if k == 2:
            amp *= 0.72
        elif k == 3:
            amp *= 0.45
        decay = base_decay * (k ** 1.38)
        phase = float(rng.uniform(0.0, 2.0 * math.pi))
        if k <= 2:
            sig = 0.62 * np.sin(2.0 * math.pi * fk * t + phase) + 0.38 * np.sin(
                2.0 * math.pi * (fk * 1.00065) * t + phase * 0.7
            )
        else:
            sig = np.sin(2.0 * math.pi * fk * t + phase)
        out += amp * sig * np.exp(-t * decay)

    nh = int(0.032 * SR)
    hammer = _lowpass(rng.standard_normal(nh).astype(np.float32), 420.0 + vel * 240.0)
    hammer *= np.exp(-np.arange(nh, dtype=np.float32) / (0.008 * SR))
    out[:nh] += hammer * 0.08 * vel

    attack_n = int(0.0075 * SR)
    out[:attack_n] *= np.linspace(0.0, 1.0, attack_n, dtype=np.float32) ** 1.4
    rel_idx = int(dur * SR)
    if rel_idx < n:
        rem = n - rel_idx
        out[rel_idx:] *= np.exp(-np.arange(rem, dtype=np.float32) / (0.28 * SR))
    return (out * (0.24 * vel)).astype(np.float32)


def synth_celesta(freq: float, dur: float, vel: float = 0.55) -> np.ndarray:
    n = int((dur + 1.2) * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = (
        1.00 * np.sin(2.0 * math.pi * freq * t) * np.exp(-t * 1.45)
        + 0.24 * np.sin(2.0 * math.pi * (freq * 2.002) * t + 0.4) * np.exp(-t * 2.8)
        + 0.09 * np.sin(2.0 * math.pi * (freq * 3.98) * t + 1.1) * np.exp(-t * 5.2)
    )
    na = int(0.006 * SR)
    out[:na] *= np.linspace(0.0, 1.0, na, dtype=np.float32)
    return (out * (0.11 * vel)).astype(np.float32)


def synth_warm_string(
    freq: float,
    dur: float,
    attack: float = 0.55,
    release: float = 0.80,
    gain: float = 0.16,
    is_cello: bool = False,
) -> np.ndarray:
    n = int(round(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    vib_depth = 0.0024 if is_cello else 0.0030
    vib_rate = 4.9 if is_cello else 5.4
    vib_ramp = np.clip((t - 0.28) / 0.75, 0.0, 1.0)
    vib_phase = (vib_depth * vib_ramp / vib_rate) * (-np.cos(2.0 * math.pi * vib_rate * t))

    voices_l = np.zeros(n, dtype=np.float32)
    voices_r = np.zeros(n, dtype=np.float32)
    detunes = [(-0.0024, 0.72, 0.28), (0.0, 0.50, 0.50), (0.0027, 0.28, 0.72)]
    max_h = 8 if is_cello else 6
    for det, wl, wr in detunes:
        f_det = freq * (1.0 + det)
        v = np.zeros(n, dtype=np.float32)
        for h in range(1, max_h + 1):
            fh = f_det * h
            if fh > 2600.0:
                break
            formant = (
                1.0
                + 0.55 * math.exp(-((fh - 260.0) / 160.0) ** 2)
                + 0.35 * math.exp(-((fh - 560.0) / 240.0) ** 2)
            )
            rolloff = 1.0 / (h ** (1.42 if is_cello else 1.65))
            v += (rolloff * formant) * np.sin(2.0 * math.pi * fh * (t + vib_phase) + h * 0.7 + det * 900.0)
        voices_l += v * wl
        voices_r += v * wr

    env = _smooth_env(n, attack, release)
    stereo = np.stack([voices_l * env, voices_r * env], axis=1)
    stereo = _lowpass(stereo, 1850.0 if is_cello else 2400.0)
    return (stereo * (gain * 0.32)).astype(np.float32)


def synth_sub_pulse(punch: float = 0.55, pitch_lo: float = 48.0, decay_s: float = 0.25, rng=None) -> np.ndarray:
    if rng is None:
        rng = np.random.default_rng(7)
    n = int((decay_s + 0.25) * SR)
    t = np.arange(n, dtype=np.float32) / SR
    inst_f = pitch_lo + 60.0 * np.exp(-t / 0.042)
    phase = 2.0 * math.pi * np.cumsum(inst_f) / SR
    body = np.sin(phase) * np.exp(-t / decay_s)
    nt = int(0.025 * SR)
    skin = _bandpass(rng.standard_normal(nt).astype(np.float32), 95.0, 290.0)
    skin *= np.exp(-np.arange(nt, dtype=np.float32) / (0.007 * SR))
    body[:nt] += skin * 0.16
    na = int(0.004 * SR)
    body[:na] *= np.linspace(0.0, 1.0, na, dtype=np.float32)
    return (body * (0.28 * punch)).astype(np.float32)


def synth_keystroke(rng: np.random.Generator, loud: float = 0.42) -> np.ndarray:
    n = int(0.036 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    pitch_jit = float(rng.uniform(0.90, 1.12))
    click = _bandpass(noise, 1600.0 * pitch_jit, 4300.0 * pitch_jit) * np.exp(-t / 0.0038)
    thock = np.sin(2.0 * math.pi * 340.0 * pitch_jit * t) * np.exp(-t / 0.0065)
    sig = click * 0.65 + thock * 0.35
    na = int(0.0008 * SR)
    sig[:na] *= np.linspace(0.0, 1.0, na, dtype=np.float32)
    return (sig * loud).astype(np.float32)


def synth_brush_shutter(rng: np.random.Generator, level: float = 0.13) -> np.ndarray:
    """Whisper-subtle archival paper brush swish + muted vintage leaf-shutter tick (NaN-safe!)."""
    n = int(0.055 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    swish = _bandpass(noise, 1100.0, 3400.0)
    swish_env = np.maximum(np.sin(np.clip(t / 0.048, 0.0, 1.0) * math.pi), 0.0) ** 1.6
    swish *= swish_env
    tick_t = np.maximum(t - 0.006, 0.0)
    tick = _bandpass(rng.standard_normal(n).astype(np.float32), 2100.0, 4800.0) * np.exp(-tick_t / 0.0022)
    tick[t < 0.006] = 0.0
    return ((swish * 0.72 + tick * 0.38) * level).astype(np.float32)


def synth_tropical_rain(dur: float, rng: np.random.Generator, level: float = 0.050) -> np.ndarray:
    n = int(round(dur * SR))
    freqs = np.fft.rfftfreq(n, d=1.0 / SR)
    pink_shape = 1.0 / np.maximum(freqs, 25.0) ** 0.52
    pink_shape[0] = 0.0
    rain_eq = (
        (1.0 / np.sqrt(1.0 + (320.0 / np.maximum(freqs, 1.0)) ** 2))
        * (1.0 / np.sqrt(1.0 + (freqs / 4100.0) ** 3))
    )
    shape = pink_shape * rain_eq

    ch = []
    for _ in range(2):
        w = rng.standard_normal(n).astype(np.float32)
        s = np.fft.irfft(np.fft.rfft(w) * shape, n=n).astype(np.float32)
        s /= max(float(np.std(s)), 1e-6)
        t = np.arange(n, dtype=np.float32) / SR
        swell = 0.84 + 0.16 * np.sin(2.0 * math.pi * 0.17 * t + float(rng.uniform(0, 6.28)))
        ch.append(s * swell)
    stereo = np.stack(ch, axis=1)

    n_drops = int(dur * 3.5)
    for _ in range(n_drops):
        td = float(rng.uniform(0.3, max(dur - 0.3, 0.4)))
        idx = int(td * SR)
        dn = int(0.028 * SR)
        if idx + dn >= n:
            continue
        dt = np.arange(dn, dtype=np.float32) / SR
        f0 = float(rng.uniform(720.0, 1550.0))
        drop = np.sin(2.0 * math.pi * f0 * (1.0 + 0.45 * dt / 0.028) * dt) * np.exp(-dt / 0.0065)
        pan = float(rng.uniform(-0.7, 0.7))
        stereo[idx : idx + dn, 0] += drop * (0.045 * (1.0 - 0.4 * pan))
        stereo[idx : idx + dn, 1] += drop * (0.045 * (1.0 + 0.4 * pan))

    env = _smooth_env(n, min(1.0, dur * 0.22), min(1.5, dur * 0.28))
    return (stereo * env[:, None] * level).astype(np.float32)


def synth_reveal_sub_and_gong() -> np.ndarray:
    """Grand Reveal at ACT6_REVEAL: Deep 55Hz sub-bass bloom + Malaysian bronze gong shimmer."""
    dur = ACT6_END - ACT6_REVEAL
    n = int(round(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR

    f_sub = 55.0 + 21.0 * np.exp(-t / 0.13)
    ph_sub = 2.0 * math.pi * np.cumsum(f_sub) / SR
    sub = (
        0.86 * np.sin(ph_sub) * np.exp(-t / 3.2)
        + 0.28 * np.sin(2.0 * math.pi * 73.42 * t) * np.exp(-t / 3.6)
    )
    na = int(0.026 * SR)
    sub[:na] *= 0.5 * (1.0 - np.cos(np.linspace(0.0, math.pi, na, dtype=np.float32)))

    gong_l = np.zeros(n, dtype=np.float32)
    gong_r = np.zeros(n, dtype=np.float32)
    partials = [
        (146.83, 0.55, 0.34, 4.4, -0.15),
        (220.00, 0.72, 0.24, 4.0, +0.20),
        (293.66, 0.85, 0.19, 3.6, -0.28),
        (369.99, 1.05, 0.15, 3.1, +0.32),
        (440.00, 1.15, 0.12, 2.7, -0.35),
        (659.25, 1.45, 0.085, 2.2, +0.42),
        (1174.66, 1.90, 0.042, 1.6, -0.45),
    ]
    for f0, beat, amp, dec, sp in partials:
        s1 = np.sin(2.0 * math.pi * (f0 - beat * 0.5) * t)
        s2 = np.sin(2.0 * math.pi * (f0 + beat * 0.5) * t + 0.6)
        env_p = np.exp(-t / dec) * (1.0 - np.exp(-t / 0.052))
        gong_l += amp * (0.62 * s1 + 0.38 * s2) * env_p * (1.0 - 0.35 * sp)
        gong_r += amp * (0.38 * s1 + 0.62 * s2) * env_p * (1.0 + 0.35 * sp)

    rng = np.random.default_rng(108)
    nm = int(0.085 * SR)
    mallet = _bandpass(rng.standard_normal(nm).astype(np.float32), 65.0, 260.0)
    mallet *= np.exp(-np.arange(nm, dtype=np.float32) / (0.024 * SR))

    out_l = sub * 0.46 + gong_l * 0.36
    out_r = sub * 0.46 + gong_r * 0.36
    out_l[:nm] += mallet * 0.22
    out_r[:nm] += mallet * 0.22

    tail_env = _smooth_env(n, 0.005, 1.6)
    return np.stack([out_l * tail_env, out_r * tail_env], axis=1).astype(np.float32)


def apply_hall_reverb(stereo: np.ndarray, wet: float = 0.32, decay_s: float = 2.4) -> np.ndarray:
    rng = np.random.default_rng(2026)
    ir_len = int(round((decay_s + 0.4) * SR))
    t = np.arange(ir_len, dtype=np.float32) / SR
    pre_n = int(0.022 * SR)

    ir = np.zeros((ir_len, 2), dtype=np.float32)
    for ch in range(2):
        noise = rng.standard_normal(ir_len).astype(np.float32)
        for ti, td in enumerate([0.022, 0.031, 0.043, 0.058, 0.074, 0.095]):
            idx = int((td + ch * 0.0037) * SR)
            ir[idx : idx + 64, ch] += rng.standard_normal(64) * (0.24 / (ti + 1.5))
        tail = noise * np.exp(-np.maximum(t - 0.022, 0.0) / (decay_s * 0.38))
        tail[:pre_n] = 0.0
        tail = _lowpass(tail, 3300.0)
        ramp_n = int(0.045 * SR)
        tail[pre_n : pre_n + ramp_n] *= np.linspace(0.0, 1.0, ramp_n, dtype=np.float32)
        ir[:, ch] += tail * 0.32

    rms_ir = math.sqrt(float(np.mean(ir ** 2)) * ir_len)
    ir /= max(rms_ir, 1e-6)

    n_sig = stereo.shape[0]
    n_fft = 1 << int(math.ceil(math.log2(n_sig + ir_len)))
    out = np.zeros_like(stereo)
    for ch in range(2):
        S = np.fft.rfft(stereo[:, ch], n=n_fft)
        H = np.fft.rfft(ir[:, ch], n=n_fft)
        conv = np.fft.irfft(S * H, n=n_fft)[:n_sig].astype(np.float32)
        out[:, ch] = stereo[:, ch] * (1.0 - wet * 0.35) + conv * wet
    return out


# Nostalgic D major progression: Dmaj9 -> Bm11 -> Gmaj9 -> A13sus4
CHORDS = [
    ("D2", ["D3", "F#3", "A3", "C#4", "E4"]),
    ("B1", ["B2", "D3", "F#3", "A3", "E4"]),
    ("G1", ["G2", "B2", "D3", "F#3", "A3"]),
    ("A1", ["A2", "D3", "E3", "G3", "B3"]),
]


def _add_arpeggio_bar(
    music: np.ndarray,
    t0: float,
    bar_dur: float,
    chord_idx: int,
    vel: float,
    rng: np.random.Generator,
    pattern: List[int],
    add_celesta: bool = False,
) -> None:
    bass, notes = CHORDS[chord_idx % len(CHORDS)]
    _mix(music, synth_felt_piano(note_hz(bass), bar_dur * 0.96, vel * 0.92, rng), t0, pan=-0.28)
    step = bar_dur / len(pattern)
    for idx, note_i in enumerate(pattern):
        nt = notes[note_i % len(notes)]
        f = note_hz(nt) * (2.0 if note_i >= len(notes) else 1.0)
        t_note = t0 + idx * step
        pan = -0.18 + 0.44 * (idx / max(len(pattern) - 1, 1))
        _mix(music, synth_felt_piano(f, step * 2.4, vel * (0.85 if idx % 2 else 1.0), rng), t_note, pan=pan)
        if add_celesta and idx in (0, 3, 5):
            _mix(music, synth_celesta(f * 2.0, step * 3.0, vel * 0.62), t_note, pan=-pan * 0.8)


def compose_soundtrack() -> Tuple[str, str]:
    os.makedirs(PROMO_DIR, exist_ok=True)
    rng = np.random.default_rng(1997)

    act1_music = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    act3_5_music = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    act6_music = np.zeros((N_SAMPLES, 2), dtype=np.float32)
    dry_foley = np.zeros((N_SAMPLES, 2), dtype=np.float32)

    # =======================================================================
    # ACT I (0.00s -> 16.00s)
    # =======================================================================
    act1_bars = [
        (0.20, 4.00, 0, 0.36, 0.14),   # Dmaj9 emergence + "Some memories"
        (4.20, 2.60, 1, 0.52, 0.22),   # Bm11 "never fade."
        (6.80, 2.50, 2, 0.64, 0.28),   # Gmaj9 "They wait"
        (9.30, 2.30, 3, 0.74, 0.34),   # A13sus4 "for you to come"
        (11.60, 2.20, 0, 0.84, 0.40),  # Dmaj9 "home." swell 1
        (13.80, 2.20, 3, 0.90, 0.45),  # A13sus4 -> climax right to 16.00s!
    ]
    for t0, dur, ci, p_vel, s_gain in act1_bars:
        bass, notes = CHORDS[ci]
        _mix(act1_music, synth_warm_string(note_hz(bass), dur + 0.35, attack=min(0.95, dur * 0.32), release=0.45, gain=s_gain, is_cello=True), t0)
        _mix(act1_music, synth_warm_string(note_hz(notes[2]), dur + 0.35, attack=min(0.90, dur * 0.32), release=0.45, gain=s_gain * 0.65), t0)
        _mix(act1_music, synth_warm_string(note_hz(notes[4]), dur + 0.35, attack=min(0.95, dur * 0.32), release=0.45, gain=s_gain * 0.55), t0)

    _mix(act1_music, synth_felt_piano(note_hz("D3"), 2.2, 0.48, rng), 0.45, pan=-0.15)
    _mix(act1_music, synth_felt_piano(note_hz("A3"), 2.0, 0.52, rng), 1.40, pan=+0.10)
    _mix(act1_music, synth_felt_piano(note_hz("F#4"), 2.1, 0.56, rng), 2.30, pan=+0.22)
    _mix(act1_music, synth_felt_piano(note_hz("E4"), 1.6, 0.54, rng), 3.30, pan=+0.14)
    _add_arpeggio_bar(act1_music, 4.20, 2.60, 1, 0.60, rng, [0, 2, 3, 4, 2, 3, 4, 5], add_celesta=True)
    _add_arpeggio_bar(act1_music, 6.80, 2.50, 2, 0.68, rng, [0, 1, 2, 4, 3, 2, 4, 5], add_celesta=True)
    _add_arpeggio_bar(act1_music, 9.30, 2.30, 3, 0.76, rng, [0, 2, 3, 4, 5, 4, 3, 5], add_celesta=True)
    _add_arpeggio_bar(act1_music, 11.60, 2.20, 0, 0.84, rng, [0, 2, 4, 5, 4, 6, 5, 7], add_celesta=True)
    _add_arpeggio_bar(act1_music, 13.80, 2.20, 3, 0.90, rng, [0, 2, 4, 5, 6, 5, 7, 8], add_celesta=True)

    for i, shot in enumerate(ACT1_SHOTS):
        if i == 0:
            continue
        if shot.start < 11.60:
            is_phrase = any(abs(shot.start - p) < 0.02 for p in (1.40, 4.20, 6.80, 9.30))
            punch = 0.68 if is_phrase else (0.28 + 0.22 * (shot.start / 11.60))
            _mix(act1_music, synth_sub_pulse(punch=punch, pitch_lo=50.0, decay_s=0.22, rng=rng), shot.start)
        else:
            rel_idx = i - 22
            if rel_idx % 2 == 0 or shot.duration >= 0.28:
                punch = min(0.84, 0.48 + 0.022 * rel_idx)
                _mix(act1_music, synth_sub_pulse(punch=punch, pitch_lo=48.0, decay_s=0.14, rng=rng), shot.start)

    act1_wet = apply_hall_reverb(act1_music, wet=0.34, decay_s=2.2)
    cut_idx = int(round(ACT1_END * SR))
    fade_n = int(0.016 * SR)
    act1_wet[cut_idx - fade_n : cut_idx] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)[:, None]
    act1_wet[cut_idx:] = 0.0

    # =======================================================================
    # ACT II (16.00s -> 19.60s): Total Musical Silence Drop + Tactile Keystrokes
    # =======================================================================
    for ti, (t_char, ch) in enumerate(ACT2_KEYSTROKES):
        pan = -0.14 + 0.28 * (ti / max(len(ACT2_KEYSTROKES) - 1, 1))
        lvl = 0.28 if ch == " " else 0.36
        _mix(dry_foley, synth_keystroke(rng, loud=lvl), t_char, pan=pan)

    # Whisper-subtle breath swell in last 0.20s of black hold leading into Act III
    n_riser = int(0.20 * SR)
    riser_noise = _bandpass(rng.standard_normal(n_riser).astype(np.float32), 180.0, 1100.0)
    riser_env = (np.linspace(0.0, 1.0, n_riser, dtype=np.float32) ** 2.6) * 0.085
    _mix(dry_foley, riser_noise * riser_env, ACT3_START - 0.20)

    # =======================================================================
    # ACT III (19.60s -> 34.40s): 125 BPM Escalation & 5x20 Living Mosaic
    # =======================================================================
    act3_chords = [
        (19.60, 1.92, 0, 0.72),  # Dmaj9
        (21.52, 1.92, 1, 0.76),  # Bm11
        (23.44, 1.92, 2, 0.80),  # Gmaj9
        (25.36, 1.92, 3, 0.84),  # A13sus4
        (27.28, 1.92, 0, 0.88),  # Dmaj9
        (29.20, 2.40, 1, 0.92),  # Bm11 -> G climax into mosaic at 31.60s
        (31.60, 2.80, 0, 0.78),  # Dmaj9 grand mosaic pull-back!
    ]
    for t0, dur, ci, vel in act3_chords:
        bass, notes = CHORDS[ci]
        pat = [0, 2, 4, 2, 3, 4, 5, 4] if t0 < ACT3_MOSAIC_START else [0, 1, 2, 3, 4, 5, 6, 7]
        _add_arpeggio_bar(act3_5_music, t0, dur, ci, vel, rng, pat, add_celesta=(t0 >= 23.44))
        sg = 0.22 + 0.22 * min(1.0, (t0 - ACT3_START) / 12.0)
        _mix(act3_5_music, synth_warm_string(note_hz(bass), dur + 0.35, attack=0.25, release=0.45, gain=sg, is_cello=True), t0)
        _mix(act3_5_music, synth_warm_string(note_hz(notes[3]), dur + 0.35, attack=0.28, release=0.45, gain=sg * 0.62), t0)
        if t0 >= 27.0:
            _mix(act3_5_music, synth_warm_string(note_hz(notes[4]) * 2.0, dur + 0.35, attack=0.35, release=0.45, gain=sg * 0.42), t0)

    for i, shot in enumerate(ACT3_SHOTS):
        if shot.phase in ("slow", "beat"):
            _mix(act3_5_music, synth_sub_pulse(punch=0.72, pitch_lo=48.0, decay_s=0.22, rng=rng), shot.start)
        elif shot.phase == "eighth":
            if i % 2 == 0:
                _mix(act3_5_music, synth_sub_pulse(punch=0.60, pitch_lo=50.0, decay_s=0.16, rng=rng), shot.start)
            pan = -0.34 if (i % 2 == 0) else +0.34
            _mix(dry_foley, synth_brush_shutter(rng, level=0.12), shot.start, pan=pan)
        else:
            if i % 2 == 0:
                _mix(act3_5_music, synth_sub_pulse(punch=0.76, pitch_lo=46.0, decay_s=0.14, rng=rng), shot.start)
            _mix(dry_foley, synth_brush_shutter(rng, level=0.14), shot.start, pan=(-0.3 if i % 2 else 0.3))

    # Grand warm impact when Mosaic zooms out at 31.60s
    _mix(act3_5_music, synth_sub_pulse(punch=0.92, pitch_lo=45.0, decay_s=0.55, rng=rng), ACT3_MOSAIC_START)
    _mix(act3_5_music, synth_celesta(note_hz("D6"), 2.2, 0.70), ACT3_MOSAIC_START, pan=0.0)

    # =======================================================================
    # ACT IV (34.40s -> 42.40s): Intimate Felt Piano Breath + Rain + Live Code
    # =======================================================================
    act4_bars = [
        (34.55, 1.95, 0),
        (36.50, 1.95, 1),
        (38.45, 1.95, 2),
        (40.40, 2.00, 3),
    ]
    for t0, dur, ci in act4_bars:
        bass, _ = CHORDS[ci]
        _add_arpeggio_bar(act3_5_music, t0, dur, ci, 0.44, rng, [0, 2, 3, 4], add_celesta=False)
        _mix(act3_5_music, synth_warm_string(note_hz(bass), dur + 0.45, attack=0.55, release=0.55, gain=0.13, is_cello=True), t0)

    _mix(dry_foley, synth_tropical_rain(8.3, rng, level=0.045), ACT4_START - 0.15)

    for k_idx, (t_ch, li, ci) in enumerate(ACT4_TYPING):
        if k_idx % 2 == 0:
            pan = -0.18 + 0.36 * ((ci % 30) / 30.0)
            _mix(dry_foley, synth_keystroke(rng, loud=0.10), t_ch, pan=pan)

    # =======================================================================
    # ACT V (42.40s -> 52.40s): Sumptuous Grand Emotional Hero Showcase
    # =======================================================================
    act5_bars = [
        (42.40, 2.50, 0, 0.76, 0.38),  # Dmaj9
        (44.90, 2.50, 1, 0.80, 0.42),  # Bm11
        (47.40, 2.50, 2, 0.84, 0.46),  # Gmaj9
        (49.90, 2.45, 3, 0.78, 0.44),  # A13sus4 -> yearning suspension before 52.4s hush
    ]
    for t0, dur, ci, p_vel, s_gain in act5_bars:
        bass, notes = CHORDS[ci]
        _add_arpeggio_bar(act3_5_music, t0, dur, ci, p_vel, rng, [0, 2, 3, 4, 2, 5, 4, 3], add_celesta=True)
        _mix(act3_5_music, synth_warm_string(note_hz(bass), dur + 0.22, attack=0.45, release=0.40, gain=s_gain, is_cello=True), t0)
        _mix(act3_5_music, synth_warm_string(note_hz(notes[1]), dur + 0.22, attack=0.50, release=0.40, gain=s_gain * 0.62), t0)
        _mix(act3_5_music, synth_warm_string(note_hz(notes[3]), dur + 0.22, attack=0.55, release=0.40, gain=s_gain * 0.58), t0)
        _mix(act3_5_music, synth_warm_string(note_hz(notes[4]) * 2.0, dur + 0.22, attack=0.65, release=0.40, gain=s_gain * 0.36), t0)

    # Lyrical upper felt-piano melody aligned to the 7 hero moments
    melody = [
        (42.48, "F#5", 1.15, 0.74),
        (43.78, "A5", 1.20, 0.76),
        (45.16, "F#5", 0.90, 0.72),
        (46.08, "E5", 0.55, 0.66),
        (46.54, "D5", 1.25, 0.74),
        (47.92, "B4", 1.20, 0.72),
        (49.34, "E5", 1.30, 0.78),
        (50.78, "F#5", 1.45, 0.76),
    ]
    for tm, nname, mdur, mvel in melody:
        _mix(act3_5_music, synth_felt_piano(note_hz(nname), mdur, mvel, rng), tm, pan=+0.16)

    for shot in ACT5_SHOTS:
        _mix(act3_5_music, synth_sub_pulse(punch=0.48, pitch_lo=48.0, decay_s=0.32, rng=rng), shot.start)

    act3_5_wet = apply_hall_reverb(act3_5_music, wet=0.35, decay_s=2.5)
    hush_start = int(round((ACT6_START - 0.08) * SR))
    hush_end = int(round((ACT6_START + 0.24) * SR))
    hush_n = hush_end - hush_start
    act3_5_wet[hush_start:hush_end] *= (0.5 * (1.0 + np.cos(np.linspace(0.0, math.pi, hush_n, dtype=np.float32))))[:, None]
    act3_5_wet[hush_end:] = 0.0

    # =======================================================================
    # ACT VI (52.40s -> 60.40s): 0.85s Sacred Hush -> 53.25s GRAND REVEAL BLOOM
    # =======================================================================
    _mix(act6_music, synth_reveal_sub_and_gong(), ACT6_REVEAL)
    for nname, g, cello in [("D2", 0.34, True), ("A2", 0.24, True), ("F#3", 0.22, False), ("A3", 0.20, False), ("E4", 0.17, False)]:
        _mix(act6_music, synth_warm_string(note_hz(nname), 6.9, attack=0.60, release=2.4, gain=g, is_cello=cello), ACT6_REVEAL + 0.05)

    for t_p, nname, v in [(53.45, "D5", 0.60), (55.05, "A4", 0.50), (56.85, "F#5", 0.56), (57.75, "E5", 0.48), (58.65, "D5", 0.52)]:
        _mix(act6_music, synth_felt_piano(note_hz(nname), 2.2, v, rng), t_p, pan=+0.12)
        _mix(act6_music, synth_celesta(note_hz(nname) * 2.0, 2.0, v * 0.45), t_p, pan=-0.16)

    act6_wet = apply_hall_reverb(act6_music, wet=0.38, decay_s=2.6)
    rev_guard = int(round((ACT6_REVEAL - 0.02) * SR))
    act6_wet[:rev_guard] = 0.0

    # Gentle evening rain whispering through final invitation & fade-out
    _mix(dry_foley, synth_tropical_rain(4.1, rng, level=0.042), 56.30)

    master = act1_wet + act3_5_wet + act6_wet + dry_foley
    assert np.all(np.isfinite(master)), "Non-finite samples detected in master audio!"

    end_fade_n = int(1.3 * SR)
    master[-end_fade_n:] *= (0.5 * (1.0 + np.cos(np.linspace(0.0, math.pi, end_fade_n, dtype=np.float32))))[:, None]

    peak = float(np.max(np.abs(master)))
    if peak > 0.72:
        master = master * (0.72 / peak)

    _write_wav_float32(RAW_AUDIO_PATH, master, SR)
    _master_with_ffmpeg(RAW_AUDIO_PATH, MASTER_AUDIO_PATH)
    stats = _verify_audio_dynamics(MASTER_AUDIO_PATH)
    return RAW_AUDIO_PATH, MASTER_AUDIO_PATH


def _write_wav_float32(path: str, data: np.ndarray, sr: int) -> None:
    arr = np.ascontiguousarray(data, dtype="<f4")
    n_frames, n_ch = arr.shape
    byte_rate = sr * n_ch * 4
    block_align = n_ch * 4
    data_bytes = arr.tobytes()
    chunk_size = 36 + len(data_bytes)
    with open(path, "wb") as f:
        f.write(b"RIFF")
        f.write(struct.pack("<I", chunk_size))
        f.write(b"WAVE")
        f.write(b"fmt ")
        f.write(struct.pack("<IHHIIHH", 16, 3, n_ch, sr, byte_rate, block_align, 32))
        f.write(b"data")
        f.write(struct.pack("<I", len(data_bytes)))
        f.write(data_bytes)


def _master_with_ffmpeg(in_wav: str, out_wav: str) -> None:
    base_chain = (
        "highpass=f=26,"
        "equalizer=f=85:t=q:w=1.2:g=1.4,"
        "equalizer=f=280:t=q:w=1.3:g=-1.2,"
        "equalizer=f=3200:t=q:w=1.5:g=-1.0,"
        "highshelf=f=9000:g=1.6,"
        "acompressor=threshold=-16dB:ratio=2.2:attack=18:release=180:makeup=1.2"
    )
    cmd1 = [
        FFMPEG_BIN, "-y", "-hide_banner", "-i", in_wav,
        "-af", f"{base_chain},loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json",
        "-f", "null", "-",
    ]
    res1 = subprocess.run(cmd1, capture_output=True, text=True, check=True)
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", res1.stderr, re.S)
    if m:
        stats = json.loads(m.group(0))
        ln = (
            f"loudnorm=I=-14:TP=-1.5:LRA=9:"
            f"measured_I={stats['input_i']}:measured_LRA={stats['input_lra']}:"
            f"measured_TP={stats['input_tp']}:measured_thresh={stats['input_thresh']}:"
            f"offset={stats['target_offset']}:linear=true"
        )
    else:
        ln = "loudnorm=I=-14:TP=-1.5:LRA=9"

    cmd2 = [
        FFMPEG_BIN, "-y", "-hide_banner", "-i", in_wav,
        "-af", f"{base_chain},{ln}",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le",
        out_wav,
    ]
    subprocess.run(cmd2, capture_output=True, text=True, check=True)


def _verify_audio_dynamics(master_wav: str) -> dict:
    cmd = [FFMPEG_BIN, "-hide_banner", "-i", master_wav, "-af", "volumedetect", "-f", "null", "-"]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    print("=== FFmpeg volumedetect ===")
    for line in res.stderr.splitlines():
        if "mean_volume" in line or "max_volume" in line or "histogram_0db" in line:
            print(" ", line.strip())

    cmd_pcm = [
        FFMPEG_BIN, "-hide_banner", "-v", "error", "-i", master_wav,
        "-f", "f32le", "-acodec", "pcm_f32le", "-ar", str(SR), "-ac", "2", "pipe:1",
    ]
    raw = subprocess.run(cmd_pcm, capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, dtype="<f4").reshape(-1, 2)
    print("=== Key Dramatic RMS Profile (dBFS) ===")
    checkpoints = [
        ("Act I open (0.8s)", 0.8),
        ("Act I mid (8.0s)", 8.0),
        ("Act I climax (15.2s)", 15.2),
        ("Act II silence drop (16.02s)", 16.02),
        ("Act II typing (17.4s)", 17.4),
        ("Act II black hold (19.0s)", 19.0),
        ("Act III escalation (26.5s)", 26.5),
        ("Act III mosaic (32.2s)", 32.2),
        ("Act IV code breath (37.5s)", 37.5),
        ("Act V hero peak (47.5s)", 47.5),
        ("Act VI sacred hush (52.72s)", 52.72),
        ("Act VI reveal boom (53.30s)", 53.30),
        ("Act VI outro fade (59.5s)", 59.5),
    ]
    out_stats = {}
    for label, ts in checkpoints:
        i0 = int(ts * SR)
        seg = audio[i0 : min(i0 + int(0.42 * SR), audio.shape[0])]
        rms = float(np.sqrt(np.mean(seg ** 2)))
        db = 20.0 * math.log10(max(rms, 1e-6))
        out_stats[label] = round(db, 1)
        print(f"  {label:30s}: {db:6.1f} dB")
    return out_stats


if __name__ == "__main__":
    _, master_p = compose_soundtrack()
    print(f"Mastered stereo audio saved to: {master_p}")
