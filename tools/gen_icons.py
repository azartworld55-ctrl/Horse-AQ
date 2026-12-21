#!/usr/bin/env python3
"""Generates 256x256 pack icons procedurally with Pillow (no source images needed)."""
import pathlib
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parent.parent
SIZE = 256


def make_icon(bg_top: tuple[int, int, int], bg_bottom: tuple[int, int, int], accent: tuple[int, int, int], out: pathlib.Path) -> None:
    img = Image.new("RGBA", (SIZE, SIZE))
    px = img.load()
    for y in range(SIZE):
        t = y / (SIZE - 1)
        c = tuple(int(bg_top[i] * (1 - t) + bg_bottom[i] * t) for i in range(3)) + (255,)
        for x in range(SIZE):
            px[x, y] = c
    d = ImageDraw.Draw(img)
    # Simple pixel horse silhouette (head + neck + body + 4 legs + tail)
    s = 8  # pixel size
    shape = [
        "....XXXX........",
        "....XXXXXX......",
        "....XXXXXXXX....",
        "....XXXXX.......",
        ".....XXXX.......",
        "......XXXX......",
        "....XXXXXXXX....",
        "...XXXXXXXXXX...",
        "...XXXXXXXXXXX..",
        "...XXXXXXXXXXX.X",
        "...XXXXXXXXXXX..",
        "....XX.XX.XX....",
        "....XX.XX.XX....",
        "....XX.XX.XX....",
    ]
    ox, oy = 16 * s, 32 * 1
    off_x = (SIZE - len(shape[0]) * s) // 2
    for r, row in enumerate(shape):
        for c, ch in enumerate(row):
            if ch == "X":
                x0, y0 = off_x + c * s, oy + r * s
                d.rectangle([x0, y0, x0 + s - 1, y0 + s - 1], fill=accent + (255,))
    d.rectangle([0, SIZE - 16, SIZE, SIZE], fill=accent + (255,))
    img.save(out)
    print(f"icon: {out.relative_to(ROOT)}")


if __name__ == "__main__":
    make_icon((38, 70, 120), (20, 30, 60), (235, 225, 200), ROOT / "packs/behavior_pack/pack_icon.png")
    make_icon((90, 60, 30), (40, 25, 15), (245, 235, 215), ROOT / "packs/resource_pack/pack_icon.png")
