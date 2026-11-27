"""Split catalogue grid pages into individual product tiles.

Each grid is defined by the page render, the fractional area that holds the
product photos, and the row/column count. Labels below each photo are trimmed
with `keep` (fraction of cell height to keep from the top). Output goes to
public/images/catalog/ and a contact sheet is written for review.
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SRC = Path(r"C:\Users\KIIT\AppData\Local\Temp\opencode\pdf_extract\images")
OUT = ROOT / "public" / "images" / "catalog"
SHEET = ROOT / "scripts" / "out" / "catalog-tiles.jpg"

# name: (source, (left, top, right, bottom), rows, cols, keep)
GRIDS = {
    "fabrics-yarn": ("all-types-febrics-yarn-ists-tgpl__p02_00_557x1011.jpeg", (0.10, 0.17, 0.98, 0.62), 3, 3, 0.80, 0.00),
    "apparel-footwear": ("ready-made-dresses-shoes-girls-and-boys-male__p08_00_553x1011.jpeg", (0.04, 0.19, 0.98, 0.82), 3, 2, 0.82, 0.00),
    "indian-food-grocery": ("indian-grocery-items-ists-tgpl__p06_00_1011x1517.jpeg", (0.03, 0.25, 0.97, 0.66), 2, 4, 0.86, 0.02),
    "spices-masala": ("indian-spices-ists-tgpl__p05_00_1010x1514.jpeg", (0.03, 0.22, 0.97, 0.67), 2, 3, 0.88, 0.02),
    "fresh-produce": ("indian-vegitable-ists-tgpl__p06_00_1011x1517.jpeg", (0.04, 0.19, 0.96, 0.62), 3, 3, 0.72, 0.01),
    "halal-foods": ("tricord-global-private-limited-1__p05_00_1024x1536.jpeg", (0.04, 0.14, 0.96, 0.60), 3, 3, 0.72, 0.01),
    "organic-herbal": ("organic-herbal-product-ists-tgpl__p02_00_1136x1352.jpeg", (0.04, 0.18, 0.96, 0.55), 2, 3, 0.72, 0.01),
    "farm-machinery": ("agriculture-ists-tgpl__p02_00_1010x1517.jpeg", (0.01, 0.12, 0.98, 0.46), 2, 4, 0.74, 0.02),
    "agro-chemicals": ("agriculture-ists-tgpl__p05_00_1011x1517.jpeg", (0.04, 0.18, 0.96, 0.60), 3, 4, 0.72, 0.01),
    "industrial-chemicals": ("chemicals-ists-tgpl__p02_00_1011x1517.jpeg", (0.03, 0.12, 0.97, 0.46), 2, 4, 0.76, 0.02),
    "textile-dyes": ("chemicals-ists-tgpl__p03_00_1011x1517.jpeg", (0.03, 0.22, 0.96, 0.36), 1, 4, 0.90, 0.00),
    "food-pharma-lab": ("chemicals-ists-tgpl__p06_00_1011x1517.jpeg", (0.04, 0.18, 0.96, 0.38), 1, 3, 0.80, 0.00),
    "minerals-metals": ("indian-minerals-export-ists-thpl__p05_00_1011x1517.jpeg", (0.02, 0.11, 0.98, 0.47), 2, 3, 0.74, 0.02),
    "scrap-recycling": ("scrap-ists-tgpl__p02_00_1011x1517.jpeg", (0.04, 0.18, 0.96, 0.50), 2, 4, 0.72, 0.01),
    "wood-furniture": ("all-types-wood-ists-tgpl__p02_00_978x1011.jpeg", (0.04, 0.15, 0.96, 0.50), 2, 4, 0.72, 0.01),
    "automotive-parts": ("indian-automobiles-parts-ists-tgpl__p04_00_1011x1517.jpeg", (0.03, 0.23, 0.98, 0.60), 3, 5, 0.78, 0.00),
    "medical-healthcare": ("indian-medical-solution-ists-tgpl__p02_00_1011x1517.jpeg", (0.02, 0.12, 0.98, 0.52), 2, 5, 0.72, 0.02),
    "crockery": ("crockery-ists-tgpl__p03_00_1011x1514.jpeg", (0.01, 0.11, 0.50, 0.40), 3, 3, 0.75, 0.00),
    "glassware": ("glassware-ists-tgpl__p04_00_1010x1517.jpeg", (0.03, 0.60, 0.98, 0.74), 1, 6, 0.75, 0.00),
    "jewellery": ("artificial-jewellery-ists-tgpl__p03_00_978x1089.jpeg", (0.03, 0.25, 0.98, 0.78), 2, 3, 0.84, 0.01),
    "confectionery": ("confectionery-ists-tgpl__p03_00_1011x1517.jpeg", (0.04, 0.15, 0.96, 0.45), 2, 4, 0.72, 0.01),
}

TILE = (900, 900)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    SHEET.parent.mkdir(parents=True, exist_ok=True)

    tiles: list[tuple[str, Image.Image]] = []
    for name, (src_name, box, rows, cols, keep, inset_top) in GRIDS.items():
        src = Image.open(SRC / src_name).convert("RGB")
        w, h = src.size
        left, top, right, bottom = box
        x0, y0 = round(left * w), round(top * h)
        x1, y1 = round(right * w), round(bottom * h)
        cell_w = (x1 - x0) / cols
        cell_h = (y1 - y0) / rows
        pad_x, pad_y = cell_w * 0.04, cell_h * 0.04
        for r in range(rows):
            for c in range(cols):
                cx0 = round(x0 + c * cell_w + pad_x)
                cy0 = round(y0 + r * cell_h + cell_h * inset_top + pad_y)
                cx1 = round(x0 + (c + 1) * cell_w - pad_x)
                cy1 = round(y0 + r * cell_h + cell_h * keep - pad_y)
                tile = src.crop((cx0, cy0, cx1, cy1))
                scale = max(TILE[0] / tile.width, TILE[1] / tile.height)
                tile = tile.resize((round(tile.width * scale), round(tile.height * scale)), Image.LANCZOS)
                l = (tile.width - TILE[0]) // 2
                t = (tile.height - TILE[1]) // 2
                tile = tile.crop((l, t, l + TILE[0], t + TILE[1]))
                idx = r * cols + c + 1
                path = OUT / f"{name}-{idx:02d}.jpg"
                tile.save(path, quality=86, optimize=True, progressive=True)
                tiles.append((f"{name}-{idx:02d}", tile))

    cols, thumb_w, thumb_h = 6, 220, 220
    rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * thumb_w, rows * (thumb_h + 22)), "#f3f0e8")
    draw = ImageDraw.Draw(sheet)
    for i, (name, img) in enumerate(tiles):
        x = (i % cols) * thumb_w
        y = (i // cols) * (thumb_h + 22)
        sheet.paste(img.resize((thumb_w, thumb_h), Image.LANCZOS), (x, y))
        draw.text((x + 5, y + thumb_h + 4), name, fill="#0a1b2d")
    sheet.save(SHEET, quality=85)

    print(f"Wrote {len(tiles)} tiles to {OUT}")
    print(f"Contact sheet: {SHEET}")


if __name__ == "__main__":
    main()
