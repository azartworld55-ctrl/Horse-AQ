#!/usr/bin/env python3
"""Convert WAV/FLAC/OGG files to Minecraft Bedrock ready OGG Vorbis.

Uses the `soundfile` package (libsndfile), so no ffmpeg binary is needed.
Output: mono, 44.1 kHz, OGG Vorbis (see AGENTS.md rule 6).

Install once: pip install soundfile numpy

Examples:
  python3 tools/wav_to_ogg.py out/neigh.wav
  python3 tools/wav_to_ogg.py out/neigh.wav out/trot.wav -o packs/resource_pack/sounds/horse_aq
  python3 tools/wav_to_ogg.py sounds_src/ -o packs/resource_pack/sounds/horse_aq
"""
from __future__ import annotations

import argparse
import pathlib
import sys

try:
    import numpy as np
    import soundfile as sf
except ImportError:
    sys.exit("need soundfile and numpy: pip install soundfile numpy")

TARGET_RATE = 44100
IN_EXT = {".wav", ".flac", ".ogg", ".aiff", ".aif"}


def convert(src: pathlib.Path, out_dir: pathlib.Path) -> pathlib.Path:
    data, rate = sf.read(src, always_2d=True)
    mono = data.mean(axis=1)
    if rate != TARGET_RATE:
        n = max(1, int(round(len(mono) * TARGET_RATE / rate)))
        x_old = np.linspace(0.0, 1.0, len(mono), endpoint=False)
        x_new = np.linspace(0.0, 1.0, n, endpoint=False)
        mono = np.interp(x_new, x_old, mono)
    peak = float(np.max(np.abs(mono))) if len(mono) else 0.0
    if peak > 0.99:
        mono = mono * (0.99 / peak)
    out_dir.mkdir(parents=True, exist_ok=True)
    dst = out_dir / (src.stem + ".ogg")
    sf.write(dst, mono, TARGET_RATE, format="OGG", subtype="VORBIS")
    return dst


def main() -> None:
    ap = argparse.ArgumentParser(description="Convert sound files to mono 44.1 kHz OGG Vorbis")
    ap.add_argument("inputs", nargs="+", help="sound files or folders")
    ap.add_argument("-o", "--out", default="out/ogg", help="output folder (default: out/ogg)")
    args = ap.parse_args()

    files: list[pathlib.Path] = []
    for raw in args.inputs:
        p = pathlib.Path(raw)
        if p.is_dir():
            files.extend(sorted(f for f in p.rglob("*") if f.suffix.lower() in IN_EXT))
        elif p.is_file():
            files.append(p)
        else:
            sys.exit(f"not found: {p}")
    if not files:
        sys.exit("no sound files found")

    out_dir = pathlib.Path(args.out)
    for f in files:
        if f.suffix.lower() == ".ogg" and f.resolve().parent == out_dir.resolve():
            print(f"skip (already in output): {f}")
            continue
        dst = convert(f, out_dir)
        print(f"ogg: {dst} ({dst.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
