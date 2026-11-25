"""Generate favicon.ico, icon.png and apple-icon.png in src/app from the logo mark.
Run: python scripts/make-icons.py  (re-run after replacing public/images/site/logo-mark.png)."""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
logo = Image.open(os.path.join(ROOT, "public/images/site/logo-mark.png")).convert("RGBA")

# Square, transparent canvas with the round mark centred.
side = max(logo.size)
square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
square.paste(logo, ((side - logo.width) // 2, (side - logo.height) // 2), logo)

app = os.path.join(ROOT, "src/app")
square.save(os.path.join(app, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
square.resize((192, 192), Image.LANCZOS).save(os.path.join(app, "icon.png"))

# Apple touch icon: opaque white tile with padding (iOS ignores transparency).
apple = Image.new("RGB", (180, 180), "white")
mark = square.resize((150, 150), Image.LANCZOS)
apple.paste(mark, (15, 15), mark)
apple.save(os.path.join(app, "apple-icon.png"))

# 512px icon for the web app manifest.
square.resize((512, 512), Image.LANCZOS).save(os.path.join(ROOT, "public/icon-512.png"))
print("icons written")
