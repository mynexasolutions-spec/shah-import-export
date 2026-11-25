"""Extract product photos and backgrounds from the design mockups in /design.
Run: python scripts/crop-assets.py  (replace with real photos when available)."""
from PIL import Image, ImageFilter, ImageEnhance
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = Image.open(os.path.join(ROOT, "design", "Shah Import Export Product Gallery.png")).convert("RGB")
H = Image.open(os.path.join(ROOT, "design", "Shah Import Export Textile Supply Website.png")).convert("RGB")

def up(img, scale):
    w, h = img.size
    img = img.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
    img = img.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    return ImageEnhance.Contrast(img).enhance(1.03)

products = {
    "picking-shoe": (219, 578, 348, 671),
    "projectile-returner": (390, 572, 515, 674),
    "brake-lining": (555, 578, 692, 671),
    "projectile-gripper": (220, 770, 350, 850),
    "guide-rail": (382, 770, 525, 847),
    "picking-shoe-set": (552, 771, 699, 849),
    "slide-piece": (220, 952, 350, 1027),
    "feeder-opener-plate": (397, 952, 512, 1027),
    "projectile-scissors": (552, 953, 700, 1026),
    "torsion-rod-cam-disc": (220, 1125, 350, 1210),
    "projectile-body": (390, 1125, 522, 1210),
    "guide-tooth": (556, 1128, 698, 1205),
    "roller-lever": (216, 1325, 352, 1404),
    "rh-lever": (382, 1327, 525, 1397),
}
for name, box in products.items():
    up(G.crop(box), 4).save(os.path.join(ROOT, "public/images/products", f"{name}.jpg"), quality=92)

site = {
    "hero-loom": (H, (355, 52, 727, 363), 3),
    "about-mill": (H, (384, 407, 692, 606), 3),
    "gallery-hero": (G, (300, 47, 724, 258), 3),
    "custom-part": (G, (440, 1856, 690, 1978), 3),
    "world-map": (H, (292, 1668, 727, 1850), 3),
    "companies-bg": (H, (360, 1318, 727, 1405), 3),
}
for name, (src, box, s) in site.items():
    up(src.crop(box), s).save(os.path.join(ROOT, "public/images/site", f"{name}.jpg"), quality=90)
# Circular logo mark with transparent corners
from PIL import ImageDraw
logo = up(H.crop((33, 3, 81, 48)), 6).convert("RGBA")
mask = Image.new("L", logo.size, 0)
ImageDraw.Draw(mask).ellipse((2, 2, logo.size[0] - 3, logo.size[1] - 3), fill=255)
logo.putalpha(mask)
logo.save(os.path.join(ROOT, "public/images/site", "logo-mark.png"))
print("done")
