#!/usr/bin/env python3
"""Get a concept / reference image from Pollinations (free, no API key).

The image is only a DRAFT: use it as reference for pixel-art cleanup
(pixel-art MCP, tools/gen_textures.py, proper-pixel-art) before putting
anything into the resource pack.

Examples:
  python3 tools/gen_image_ai.py "bay horse head, side view, flat pixel art" --out out/ai/bay_head.png
  python3 tools/gen_image_ai.py "brown horse coat fur texture" --out out/ai/coat.png --width 64 --height 64 --pixel 64
  python3 tools/gen_image_ai.py "dapple grey horse" --out out/ai/grey.png --seed 7 --width 512 --height 512

Notes:
  - Free route allows about one image per 45 seconds per IP.
  - --pixel N turns the result into an N x N palette-limited pixel image (Pillow).
"""
from __future__ import annotations

import argparse
import pathlib
import sys
import time
import urllib.parse
import urllib.request

ENDPOINT = "https://image.pollinations.ai/prompt/"


def fetch(prompt: str, width: int, height: int, seed: int | None, model: str | None) -> bytes:
    params = {"width": str(width), "height": str(height), "nologo": "true"}
    if seed is not None:
        params["seed"] = str(seed)
    if model:
        params["model"] = model
    url = ENDPOINT + urllib.parse.quote(prompt, safe="") + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "Horse-AQ/0.1 (asset draft tool)"})
    last = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                ctype = r.headers.get("Content-Type", "")
                data = r.read()
            if not data:
                raise RuntimeError("empty response")
            if "image" not in ctype and not data[:4].startswith(b"\x89PNG") and not data[:2] == b"\xff\xd8":
                raise RuntimeError(f"not an image: {ctype}: {data[:120]!r}")
            return data
        except Exception as e:  # network / rate limit
            last = e
            if attempt < 2:
                time.sleep(10)
    raise SystemExit(f"image request failed: {last}")


def main() -> None:
    ap = argparse.ArgumentParser(description="Pollinations draft image -> local PNG/JPEG")
    ap.add_argument("prompt", help="what to draw")
    ap.add_argument("--out", required=True, help="output file (png or jpg)")
    ap.add_argument("--width", type=int, default=512)
    ap.add_argument("--height", type=int, default=512)
    ap.add_argument("--seed", type=int, default=None)
    ap.add_argument("--model", default=None, help="optional Pollinations model name")
    ap.add_argument("--pixel", type=int, default=0, help="snap to N x N pixel art (uses Pillow)")
    args = ap.parse_args()

    out = pathlib.Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    data = fetch(args.prompt, args.width, args.height, args.seed, args.model)

    if args.pixel > 0:
        try:
            from PIL import Image
        except ImportError:
            sys.exit("--pixel needs Pillow: pip install pillow")
        import io

        img = Image.open(io.BytesIO(data)).convert("RGB")
        n = args.pixel
        img = img.resize((n, n), Image.Resampling.LANCZOS)
        img = img.quantize(colors=max(2, min(64, n)), method=Image.Quantize.MEDIANCUT).convert("RGBA")
        out = out.with_suffix(".png")
        img.save(out)
    else:
        out.write_bytes(data)
    print(f"image: {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
