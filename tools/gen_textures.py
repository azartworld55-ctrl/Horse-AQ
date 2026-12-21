#!/usr/bin/env python3
"""Demo texture pipeline for Horse-AQ.

1. Reads the vanilla horse_brown.png reference (64x64) and makes a new coat
   by hue-shifting only the opaque pixels -> packs/resource_pack/textures/entity/horse/horse_aq_bay.png.
2. Generates a 16x16 item icon (horse treat) procedurally -> packs/resource_pack/textures/items/horse_treat.png.

Run: python3 tools/gen_textures.py
"""
import colorsys
import pathlib

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
REF = ROOT / "docs/reference/resource_pack/textures/entity/horse2/horse_brown.png"
OUT_COAT = ROOT / "packs/resource_pack/textures/entity/horse/horse_aq_bay.png"
OUT_ICON = ROOT / "packs/resource_pack/textures/items/horse_treat.png"


def recolor(src: Image.Image, hue_shift: float, sat_mul: float, val_mul: float) -> Image.Image:
    img = src.convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            hh, ss, vv = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            hh = (hh + hue_shift) % 1.0
            ss = min(1.0, ss * sat_mul)
            vv = min(1.0, vv * val_mul)
            rr, gg, bb = colorsys.hsv_to_rgb(hh, ss, vv)
            px[x, y] = (int(rr * 255), int(gg * 255), int(bb * 255), a)
    return img


def make_item_icon() -> Image.Image:
    grid = [
        "................",
        "......AAAA......",
        ".....AAAAAA.....",
        "....AABBBAAA....",
        "...AABBBBBAAA...",
        "...ABBBCCBBBA...",
        "..AABBBCCBBAA...",
        "..ABBBBBBBBBBA..",
        "..ABBBBBBBBBBA..",
        "...ABBBBBBBBB...",
        "...AABBBBBBAA...",
        "....AABBBBAA....",
        ".....AAAAAA.....",
        "......AAAA......",
        "................",
        "................",
    ]
    palette = {"A": (92, 58, 30, 255), "B": (196, 140, 70, 255), "C": (240, 205, 130, 255)}
    img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    px = img.load()
    for y, row in enumerate(grid):
        for x, ch in enumerate(row):
            if ch in palette:
                px[x, y] = palette[ch]
    return img


def main() -> None:
    if not REF.is_file():
        raise SystemExit(f"reference texture missing: {REF}")
    OUT_COAT.parent.mkdir(parents=True, exist_ok=True)
    src = Image.open(REF)
    coat = recolor(src, hue_shift=-0.06, sat_mul=1.15, val_mul=0.95)
    coat.save(OUT_COAT)
    print(f"coat: {OUT_COAT.relative_to(ROOT)} {coat.size}")

    OUT_ICON.parent.mkdir(parents=True, exist_ok=True)
    icon = make_item_icon()
    icon.save(OUT_ICON)
    print(f"icon: {OUT_ICON.relative_to(ROOT)} {icon.size}")


if __name__ == "__main__":
    main()
