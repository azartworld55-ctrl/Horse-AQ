#!/usr/bin/env python3
"""Zips packs/behavior_pack and packs/resource_pack into dist/HorseAQ-<version>.mcaddon."""
import json
import pathlib
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
PACKS = ROOT / "packs"
DIST = ROOT / "dist"


def header_version(path: pathlib.Path) -> str:
    data = json.loads(path.read_text(encoding="utf-8"))
    return ".".join(str(x) for x in data["header"]["version"])


def main() -> None:
    bp = PACKS / "behavior_pack"
    rp = PACKS / "resource_pack"
    for pack in (bp, rp):
        if not (pack / "manifest.json").is_file():
            raise SystemExit(f"missing manifest: {pack / 'manifest.json'}")
    version = header_version(bp / "manifest.json")
    for pack in (bp, rp):
        if not (pack / "pack_icon.png").is_file():
            print(f"warning: no pack_icon.png in {pack.name}")

    DIST.mkdir(exist_ok=True)
    out = DIST / f"HorseAQ-{version}.mcaddon"
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for pack in (bp, rp):
            for file in sorted(pack.rglob("*")):
                if file.is_file():
                    z.write(file, file.relative_to(PACKS).as_posix())
    print(f"packed: {out.relative_to(ROOT)} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
