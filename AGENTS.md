# Shah Import Export

Marketing site for a textile-machinery-spares supplier: Next.js 16 App Router, React 19, Tailwind v4. All content is static — no database, API routes, auth, or tests.

## Commands

- `npm run dev` — Next dev (Turbopack) at http://localhost:3000
- `npm run lint` — ESLint (flat config); the only lint/format step
- `npx next typegen && npx tsc --noEmit` — typecheck. Run `typegen` first on a fresh clone: `next-env.d.ts` and `.next/types` are gitignored/generated, and pages rely on generated globals (`LayoutProps<"/">`, `PageProps<"/products/[slug]">`).
- `npm run build` — production build; `npm start` serves it
- No test suite. Verify with lint, typecheck, build, and manual checks of affected pages.

## Next.js 16 specifics

- Read the bundled, version-matched docs in `node_modules/next/dist/docs/` before using framework APIs; this version differs from training data.
- `next.config.ts` enables `cacheComponents` + `partialPrefetching` (they must stay paired). Consequences:
  - Node runtime only. Do not export `runtime`, `dynamic`, `revalidate`, `fetchCache`, `dynamicParams`, or `experimental_ppr` from route segments — they error.
  - `generateStaticParams` must return at least one param.
  - Runtime data (`useSearchParams`, `cookies`, `headers`) must sit inside `<Suspense>`; see `src/app/products/page.tsx`.
  - Cache with `use cache` + `cacheLife` (`src/lib/og.ts`), not legacy route config.
- Tailwind v4 has no `tailwind.config.*`. Theme tokens and custom utilities (`container-x`, `btn*`, `eyebrow`, `chip`, `no-scrollbar`) live in `src/app/globals.css`; CSS is built by `@tailwindcss/turbopack` configured in `next.config.ts` (no PostCSS).

## Content and data

- `src/lib/site.ts` — company details, GST numbers, nav, and `whatsappLink()`. All quote/buy/enquiry actions go to `site.contacts[0]` (CEO) via WhatsApp; there is no server-side form handling.
- `src/lib/products.ts` — single source of truth for categories, applications, and products. A product entry drives cards, `/products/[slug]`, similar products, filtering, and its OG image. Add the image under `public/images/products/`; use an existing category slug; register new filter values in `applications`.
- `cover: true` means the photo has a real background → `object-cover`. Otherwise photos render `object-contain` with `mix-blend-multiply` on a light tile, so they need clean/white backgrounds. `scripts/clean-backgrounds.py` skips the `cover` slugs.
- Home-page stats are hardcoded; the products page derives counts from `products`. Update both when the catalog changes.
- Page metadata: use `pageMetadata()` from `src/lib/seo.ts` to keep the shared OG image. A page-level `openGraph` object replaces the parent's images.

## Images, OG, scripts

- `design/*.png` are the design mockups; images in `public/images/` are placeholder crops from them. Replace with real photos using the same filenames.
- Python scripts need Pillow (`crop-assets.py`, `make-icons.py`) or Pillow + numpy + scipy (`clean-backgrounds.py`). Run from repo root: `python scripts/crop-assets.py`, `python scripts/clean-backgrounds.py`, `python scripts/make-icons.py` (after changing `logo-mark.png`; also regenerates favicon/manifest icons).
- OG routes (`src/app/opengraph-image.tsx`, `src/app/products/[slug]/opengraph-image.tsx`) read images from `public/` and fonts from `src/assets/fonts/` at render time. Add any new OG asset directory to `outputFileTracingIncludes` in `next.config.ts`.
- Set `NEXT_PUBLIC_SITE_URL` for production link previews outside Vercel; otherwise `metadataBase` falls back to `http://localhost:3000`. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically.

## Conventions

- Pages are server components; only `Header`, `Logo`, `CategoryCard`, `ProductExplorer`, `BuyBox`, and `ContactForm` are client components.
- `src/lib/scroll.ts` is an iOS-safe scroll lock for the mobile menu; don't replace it with plain `overflow: hidden`.
- Keep the managed Next.js block below; `next dev` rewrites it if missing or stale.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
