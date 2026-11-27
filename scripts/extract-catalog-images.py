"""Crop category imagery from the catalogue page renders in the temp extract folder.

The catalog PDFs are image-only; this script takes hand-picked crops from the
highest-resolution page renders and writes web-ready JPGs into
public/images/categories/. Adjust the fractional crop boxes below if a source
page changes.
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SRC = Path(r"C:\Users\KIIT\AppData\Local\Temp\opencode\pdf_extract\images")
OUT = ROOT / "public" / "images" / "categories"
SHEET = ROOT / "scripts" / "out" / "category-crops.jpg"

# name: (source file, left, top, right, bottom) — fractions of the source page
CROPS = {
    "fabrics-yarn": ("all-types-febrics-yarn-ists-tgpl__p02_00_557x1011.jpeg", 0.04, 0.16, 0.96, 0.44),
    "apparel-footwear": ("ready-made-dresses-shoes-girls-and-boys-male__p08_00_553x1011.jpeg", 0.04, 0.16, 0.96, 0.55),
    "indian-food-grocery": ("indian-grocery-items-ists-tgpl__p06_00_1011x1517.jpeg", 0.04, 0.20, 0.96, 0.51),
    "spices-masala": ("indian-spices-ists-tgpl__p05_00_1010x1514.jpeg", 0.04, 0.17, 0.96, 0.52),
    "fresh-produce": ("indian-vegitable-ists-tgpl__p06_00_1011x1517.jpeg", 0.04, 0.19, 0.96, 0.52),
    "halal-foods": ("tricord-global-private-limited-1__p01_00_1024x1536.jpeg", 0.03, 0.38, 0.97, 0.82),
    "organic-herbal": ("organic-herbal-product-ists-tgpl__p02_00_1136x1352.jpeg", 0.04, 0.18, 0.96, 0.55),
    "farm-machinery": ("agriculture-ists-tgpl__p04_00_1011x1517.jpeg", 0.55, 0.65, 0.95, 0.95),
    "agro-chemicals": ("agriculture-ists-tgpl__p05_00_1011x1517.jpeg", 0.04, 0.19, 0.96, 0.52),
    "industrial-chemicals": ("chemicals-ists-tgpl__p02_00_1011x1517.jpeg", 0.04, 0.15, 0.96, 0.45),
    "textile-dyes": ("chemicals-ists-tgpl__p03_00_1011x1517.jpeg", 0.04, 0.18, 0.96, 0.42),
    "food-pharma-lab": ("chemicals-ists-tgpl__p06_00_1011x1517.jpeg", 0.04, 0.18, 0.96, 0.42),
    "minerals-metals": ("indian-minerals-export-ists-thpl__p05_00_1011x1517.jpeg", 0.04, 0.15, 0.96, 0.50),
    "scrap-recycling": ("scrap-ists-tgpl__p02_00_1011x1517.jpeg", 0.04, 0.18, 0.96, 0.50),
    "wood-furniture": ("all-types-wood-ists-tgpl__p01_00_993x1006.jpeg", 0.00, 0.32, 0.60, 0.72),
    "automotive-parts": ("indian-automobiles-parts-ists-tgpl__p01_00_1011x1517.jpeg", 0.00, 0.08, 0.62, 0.44),
    "medical-healthcare": ("indian-medical-solution-ists-tgpl__p01_00_1011x1517.jpeg", 0.00, 0.08, 0.60, 0.50),
    "crockery": ("crockery-ists-tgpl__p03_00_1011x1514.jpeg", 0.04, 0.15, 0.96, 0.52),
    "glassware": ("glassware-ists-tgpl__p01_00_1011x1517.jpeg", 0.00, 0.18, 0.55, 0.62),
    "jewellery": ("artificial-jewellery-ists-tgpl__p03_00_978x1089.jpeg", 0.04, 0.15, 0.96, 0.55),
    "confectionery": ("confectionery-ists-tgpl__p03_00_1011x1517.jpeg", 0.00, 0.28, 0.55, 0.65),
}

WIDE = {
    "global-trade": ("indian-grocery-items-ists-tgpl__p11_00_1011x1517.jpeg", 0.00, 0.58, 1.00, 0.86),
    "export-logistics": ("tricord-global-private-limited-1__p09_00_1024x1536.jpeg", 0.00, 0.24, 0.72, 0.55),
}

TARGET = (1600, 1200)
WIDE_TARGET = (2000, 1125)


def crop(src_name: str, box: tuple[float, float, float, float], target: tuple[int, int]) -> Image.Image:
    src = Image.open(SRC / src_name).convert("RGB")
    w, h = src.size
    left, top, right, bottom = box
    region = src.crop((round(left * w), round(top * h), round(right * w), round(bottom * h)))
    return ImageOps_fit(region, target)


def ImageOps_fit(image: Image.Image, target: tuple[int, int]) -> Image.Image:
    tw, th = target
    scale = max(tw / image.width, th / image.height)
    resized = image.resize((round(image.width * scale), round(image.height * scale)), Image.LANCZOS)
    left = (resized.width - tw) // 2
    top = (resized.height - th) // 2
    return resized.crop((left, top, left + tw, top + th))


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    SHEET.parent.mkdir(parents=True, exist_ok=True)

    thumbs = []
    for name, (src, *box) in CROPS.items():
        img = crop(src, tuple(box), TARGET)
        img.save(OUT / f"{name}.jpg", quality=88, optimize=True, progressive=True)
        thumbs.append((name, img))

    for name, (src, *box) in WIDE.items():
        img = crop(src, tuple(box), WIDE_TARGET)
        img.save(OUT / f"{name}.jpg", quality=88, optimize=True, progressive=True)
        thumbs.append((name, img))

    cols, thumb_w, thumb_h = 4, 360, 270
    rows = (len(thumbs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * thumb_w, rows * (thumb_h + 28)), "#f3f0e8")
    draw = ImageDraw.Draw(sheet)
    for i, (name, img) in enumerate(thumbs):
        x = (i % cols) * thumb_w
        y = (i // cols) * (thumb_h + 28)
        sheet.paste(img.resize((thumb_w, thumb_h), Image.LANCZOS), (x, y))
        draw.text((x + 8, y + thumb_h + 6), name, fill="#0a1b2d")
    sheet.save(SHEET, quality=85)

    print(f"Wrote {len(thumbs)} images to {OUT}")
    print(f"Contact sheet: {SHEET}")


if __name__ == "__main__":
    main()
