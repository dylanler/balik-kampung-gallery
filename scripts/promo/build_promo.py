"""
One-command build pipeline for the Balik Kampung 9:16 launch promo video.

Runs:
1. Bespoke 48kHz stereo cinema soundtrack & foley synthesis + EBU R128 mastering
2. High-speed 1080x1920 @ 30fps RGB24->FFmpeg video rendering + AAC muxing
3. 16-frame 9:16 QA contact sheet extraction & media probe verification
"""

from __future__ import annotations

import os
import subprocess
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from compose_audio import compose_soundtrack
from render_video import extract_qa_contact_sheet, render_promo_video
from timeline import CONTACT_SHEET_PATH, FFMPEG_BIN, FINAL_VIDEO_PATH, MASTER_AUDIO_PATH


def probe_video(path: str) -> None:
    cmd = [FFMPEG_BIN, "-hide_banner", "-i", path]
    res = subprocess.run(cmd, capture_output=True, text=True)
    print("=== Final MP4 Stream Summary ===")
    for line in res.stderr.splitlines():
        if any(k in line for k in ("Duration:", "Stream #0:", "Metadata:")):
            print(" ", line.strip())


def main() -> None:
    print("[1/3] Composing & mastering bespoke stereo soundtrack...")
    _, master_wav = compose_soundtrack()

    print("\n[2/3] Rendering 9:16 promotional video & muxing audio...")
    mp4_path = render_promo_video(audio_path=master_wav, output_path=FINAL_VIDEO_PATH)

    print("\n[3/3] Extracting 16-frame QA contact sheet & probing final MP4...")
    sheet_path = extract_qa_contact_sheet(video_path=mp4_path, out_path=CONTACT_SHEET_PATH)
    probe_video(mp4_path)
    print(f"\nDONE!\n  Video : {mp4_path}\n  Audio : {master_wav}\n  QA    : {sheet_path}")


if __name__ == "__main__":
    main()
