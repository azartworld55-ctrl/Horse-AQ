#!/usr/bin/env python3
"""Generates own 16x16 menu icons for vanilla item names used in forms.

These are simple pixel-art pictures drawn here, not copied vanilla assets.
They live in the resource pack so every icon path used by the UI exists in
packs/resource_pack/textures/items/ as a valid PNG.

Run: python3 tools/gen_ui_icons.py
"""
import pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "packs/resource_pack/textures/items"

ICONS: dict[str, tuple[list[str], dict[str, tuple[int, int, int, int]]]] = {
    "ui_emerald": (
        [
            "................",
            "......llll......",
            ".....lggggl.....",
            "....lgGGGGgl....",
            "...lgGGwwGGgl...",
            "..lgGGwwwwGGgl..",
            "..lGGwwGGwwGGl..",
            "..lGGwGGGGwGGl..",
            "...lGGwGGwGGl...",
            "....lGGwwGGl....",
            ".....lgGGgl.....",
            "......lggl......",
            ".......ll.......",
        ],
        {"l": (20, 90, 55, 255), "g": (40, 160, 85, 255), "G": (60, 200, 110, 255), "w": (190, 255, 210, 255)},
    ),
    "ui_apple": (
        [
            ".......bb.......",
            "........b.......",
            "......ssss......",
            ".....sRRRRs.....",
            "....sRrRRRRs....",
            "...sRRrRRRRRs...",
            "...sRRRRRRRRs...",
            "...sRRRRRRRRs...",
            "...sRRRRRRRRs...",
            "....sRRRRRRs....",
            ".....sRRRRs.....",
            "......ssss......",
        ],
        {"b": (90, 55, 20, 255), "s": (130, 20, 20, 255), "R": (210, 40, 40, 255), "r": (255, 160, 150, 255)},
    ),
    "ui_golden_apple": (
        [
            ".......bb.......",
            ".......gb.......",
            "......ssss......",
            ".....sYYYYs.....",
            "....sYyYYYYs....",
            "...sYYyYYYYYs...",
            "...sYYYYYYYYs...",
            "...sYYYYYYYYs...",
            "...sYYYYYYYYs...",
            "....sYYYYYYs....",
            ".....sYYYYs.....",
            "......ssss......",
        ],
        {"b": (90, 55, 20, 255), "g": (70, 150, 60, 255), "s": (160, 110, 10, 255), "Y": (250, 210, 60, 255), "y": (255, 250, 190, 255)},
    ),
    "ui_carrot": (
        [
            "...........gg...",
            "..........ggg...",
            ".........gg.....",
            ".......oOo......",
            "......oOOo......",
            ".....oOOo.......",
            "....oOOo........",
            "...oOOo.........",
            "..oOOo..........",
            "..oOo...........",
            ".ooo............",
            ".o..............",
        ],
        {"g": (60, 160, 60, 255), "o": (170, 80, 15, 255), "O": (245, 140, 35, 255)},
    ),
    "ui_golden_carrot": (
        [
            "...........gg...",
            "..........ggg...",
            ".........gg.....",
            ".......oOo......",
            "......oYYo......",
            ".....oYYo.......",
            "....oYYo........",
            "...oYYo.........",
            "..oYYo..........",
            "..oYo...........",
            ".ooo............",
            ".o..............",
        ],
        {"g": (70, 160, 60, 255), "o": (160, 110, 10, 255), "Y": (255, 220, 70, 255)},
    ),
    "ui_bread": (
        [
            "................",
            "....bbbbbbbb....",
            "..bbBBBBBBBBbb..",
            ".bBBcBBcBBcBBb..",
            ".bBBBBBBBBBBBb..",
            ".bBBcBBcBBcBBb..",
            ".bBBBBBBBBBBBb..",
            "..bbBBBBBBBBbb..",
            "....bbbbbbbb....",
            "................",
        ],
        {"b": (120, 70, 25, 255), "B": (215, 160, 85, 255), "c": (250, 220, 150, 255)},
    ),
    "ui_wheat": (
        [
            ".......yy.......",
            "......yYYy......",
            "......yYYy......",
            ".....yYyYy......",
            "......yYYy......",
            ".....yYyYy......",
            "......yYYy......",
            ".....yYyYy......",
            "......yYYy......",
            ".......yy.......",
            ".......ss.......",
            ".......ss.......",
            ".......ss.......",
            "......sss.......",
        ],
        {"y": (170, 140, 30, 255), "Y": (245, 215, 80, 255), "s": (100, 130, 40, 255)},
    ),
    "ui_leather": (
        [
            "................",
            "...ll......ll...",
            "..lLLl....lLLl..",
            "..lLLLllllLLLl..",
            "...lLLLLLLLLl...",
            "...lLLdLLdLLl...",
            "...lLLLLLLLLl...",
            "...lLLdLLdLLl...",
            "...lLLLLLLLLl...",
            "..lLLLl..lLLLl..",
            "..lLLl....lLLl..",
            "...ll......ll...",
        ],
        {"l": (95, 55, 20, 255), "L": (175, 115, 55, 255), "d": (110, 65, 25, 255)},
    ),
    "ui_saddle": (
        [
            "................",
            "....ll....ll....",
            "...lLLl..lLLl...",
            "..lLLLLllLLLLl..",
            ".lLLdLLLLLLdLLl.",
            ".lLLLLLLLLLLLLl.",
            "..lLLLLLLLLLLl..",
            "...lLLddddLLl...",
            "...lLLl..lLLl...",
            "...lLLl..lLLl...",
            "....ll....ll....",
            "................",
        ],
        {"l": (80, 45, 18, 255), "L": (170, 110, 50, 255), "d": (60, 35, 15, 255)},
    ),
}


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (rows, palette) in ICONS.items():
        img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
        px = img.load()
        oy = (16 - len(rows)) // 2
        for y, row in enumerate(rows):
            ox = (16 - len(row)) // 2
            for x, ch in enumerate(row):
                if ch in palette:
                    px[ox + x, oy + y] = palette[ch]
        path = OUT / f"{name}.png"
        img.save(path)
        print(f"ui icon: {path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
