# Shah Import Export – Website

Next.js 16 (App Router) + Tailwind CSS v4 website for **Shah Import Export**
(India Shah Textile Spare & Tricord Global Private Limited).

## Pages

| Route              | What it is                                                                 |
| ------------------ | -------------------------------------------------------------------------- |
| `/`                | Home (design: `design/Shah Import Export Textile Supply Website.png`)      |
| `/products`        | All products with filters (design: `design/Shah Import Export Product Gallery.png`) |
| `/products/[slug]` | Product detail – image, OEM details, "Buy on WhatsApp", similar products   |
| `/about`           | About us, mission, group companies, process                                |
| `/contact`         | Contact cards + enquiry form                                               |

`/products?category=<slug>` pre-filters the list and scrolls to it.
The enquiry form (Home + Contact) opens WhatsApp with all filled details.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Favicon & link previews

- `src/app/favicon.ico`, `icon.png`, `apple-icon.png` – generated from the logo by
  `python scripts/make-icons.py`
- `src/app/opengraph-image.tsx` – preview image shown when any page link is shared
  (WhatsApp, Facebook, LinkedIn, X…)
- `src/app/products/[slug]/opengraph-image.tsx` – per-product preview (photo, name, OEM)
- **Set `NEXT_PUBLIC_SITE_URL`** (see `.env.example`) to the live domain when hosting anywhere
  other than Vercel – link previews need absolute image URLs.

## Where to edit

- `src/lib/site.ts` – company names, GST numbers, phone numbers, email, nav links
- `src/lib/products.ts` – product list (name, OEM numbers, category, application tags, image)
- `public/images/products/` – product photos (currently cropped from the design mockups,
  replace with original high-resolution photos using the same file names)
- `public/images/site/` – hero/background images and logo
- `scripts/crop-assets.py` – generates the placeholder images from `/design`
- `scripts/clean-backgrounds.py` – whitens grey/off-white photo backgrounds (run after cropping)
- Set `cover: true` on a product in `products.ts` when its photo has a real scene background

All WhatsApp links (Get a Quote, Buy on WhatsApp, enquiry form) go to the CEO number set in
`src/lib/site.ts`.
