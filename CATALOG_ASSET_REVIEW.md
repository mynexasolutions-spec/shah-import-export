# Catalog and asset review

## Content extraction

The PDFs in `public/pdfs` are image-led catalogues with no usable text layer, so the website treats them as reference documents and keeps commercial details enquiry-led. The current catalogue map captures the visible ranges and the company profile information already supplied in the project:

- Textiles: loom spares, fabrics and yarn (voile, poplin, cambric, oxford, muslin, twill and sateen), ready-made apparel and footwear, and textile processing auxiliaries.
- Agriculture: rotavators, cultivators, disc harrows, ploughs, seed drills, irrigation equipment, plant nutrition, micronutrients, herbicides, insecticides and fungicides.
- Food: fresh vegetables, Indian grocery and pantry staples, grains and nuts, spices and masala, confectionery, and the Tricord Global buffalo halal offal profile.
- Industrial materials: industrial chemicals, minerals and metals, wood products, and scrap/recyclable materials. The chemicals reference includes soda ash at a stated minimum of 99.2% purity and hydrochloric acid at 33–35%; confirm every grade and packing format before publishing or quoting.
- Other ranges: automotive parts, medical and healthcare products, organic and herbal products, glassware, crockery and artificial jewellery.

The two supplied Meta reference catalogues were not accessible to the browsing connector, so no additional claims were added from those pages. The local PDFs and the supplied screenshots remain the source of truth for this pass.

## Visuals now used

The home cards and business-line directory now use clean photography from `public/new_images`, with three or four curated images per line. The extracted PDF tiles remain available in `public/images/catalog` for future product-level detail but are no longer used as the primary business-line imagery where a cleaner supplied asset exists.

## Remaining image gaps

These should be regenerated before a final production photography pass:

1. `food/buffalo-offal-clean-export.jpg` — a clean, export-grade cold-chain or packaged product image; avoid a retail-market counter scene.
2. `agriculture/crop-protection-packaging.jpg` — neutral pack shots for vegetable and field-crop inputs with no invented brand labels.
3. `chemicals/industrial-chemicals-packaging.jpg` — clean drums, carboys, bags or IBCs without large poster text.
4. `chemicals/textile-auxiliaries-clean.jpg` — textile dyes and auxiliaries shown as products, not as a low-resolution catalogue crop.
5. `textiles/fabric-swatches-and-yarn.jpg` — a crisp studio image of fabric rolls, swatches and yarn cones; this should replace the generic fallback if the catalogue needs a more exact textile presentation.
6. `food/vegetable-export-packhouse.jpg` — export-ready vegetables in sorted cartons or a clean packhouse, rather than a market-only image.
7. `healthcare/medical-supplies-clean.jpg` — supplier-verified medical products or diagnostic equipment without invented screen copy or labels.
8. `home/clear-glassware-studio.jpg` — a clean studio set for glassware and crockery if the category needs product-specific detail pages.

For consistency, supply these as 1:1 or 4:3 images at 1600px or larger, with neutral backgrounds, no embedded marketing text, no invented logos, and enough negative space for responsive crops. Put them under `public/new_images/<line>/` and update the matching entry in `src/lib/catalog.ts`.

## PDF CTA coverage

All PDF-backed categories in the directory use `See Full Catalog` and open the matching local PDF in a new tab. The only non-PDF route is textile machinery spares, which links to the structured OEM product catalogue on the site.
