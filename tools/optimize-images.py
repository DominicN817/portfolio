"""Make the web-sized copies of the pictures in assets/images.

Run from the repository root after adding or changing a picture:

    pip install pillow
    python tools/optimize-images.py

Each original in assets/images gets a .webp in assets/web, at most 1600px wide,
plus an 800px "-800" copy for phones when the original is wide enough. The pages load the
assets/web copies. The originals are never changed.
"""
from pathlib import Path
from PIL import Image, ImageOps

SRC = Path("assets/images")
OUT = Path("assets/web")
# Line drawings and screenshots need sharp edges, so they are saved without loss.
DRAWINGS = {"BipedBlockDiagram", "SpiderCircuit", "ReducerCAD", "ReducerCrossCAD"}


def save(img, path, lossless):
    img.save(path, "WEBP", lossless=lossless, quality=100 if lossless else 80, method=6)


OUT.mkdir(exist_ok=True)
for src in sorted(SRC.iterdir()):
    if src.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
        continue
    img = ImageOps.exif_transpose(Image.open(src))
    img = img.convert("RGBA" if "A" in img.getbands() else "RGB")
    name = src.stem.replace(" ", "-")
    lossless = src.stem in DRAWINGS
    if img.width > 1600 and not lossless:
        img = img.resize((1600, round(img.height * 1600 / img.width)), Image.LANCZOS)
    save(img, OUT / f"{name}.webp", lossless)
    if img.width >= 1000 and not lossless:
        small = img.resize((800, round(img.height * 800 / img.width)), Image.LANCZOS)
        save(small, OUT / f"{name}-800.webp", False)
