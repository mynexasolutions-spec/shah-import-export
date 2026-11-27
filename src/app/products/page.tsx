import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Send } from "lucide-react";
import { BusinessLinesDirectory } from "@/components/BusinessLines";
import ProductCard from "@/components/ProductCard";
import ProductExplorer from "@/components/ProductExplorer";
import SectionHeading from "@/components/SectionHeading";
import { businessLines } from "@/lib/catalog";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

const pageDescription =
  "Explore Shah Global Trade's product catalogues across textiles, food, agriculture, chemicals, machinery, healthcare and consumer goods.";

export const metadata: Metadata = pageMetadata("Business Lines", pageDescription);

export default function ProductsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <Image
          src="/images/site/world-map.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/65" />
        <div className="container-x py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow text-brand-400">Trade Portfolio</p>
            <h1 className="mt-4 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              A clearer route into <span className="text-brand-400">Indian supply.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Browse each business line by sector, review the reference catalogue, then send us the
              quantity, specification and destination needed for a focused quotation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3.5">
                Request a Quote <Send className="size-4" />
              </a>
              <Link href="/contact" className="btn-ghost px-6 py-3.5">
                Contact Us
              </Link>
            </div>
          </div>
          <nav className="mt-10 flex flex-wrap gap-2 border-t border-white/15 pt-5" aria-label="Explore business lines">
            {businessLines.map((line) => (
              <a
                key={line.slug}
                href={`#${line.slug}`}
                className="rounded-full border border-white/20 px-3.5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
              >
                {line.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <BusinessLinesDirectory />

      <section className="border-y border-slate-200 bg-slate-50 py-5">
        <div className="container-x">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            <strong className="text-navy-900">Catalogue note:</strong> Product examples and specifications
            are shown as published references. Confirm current grade, packing, certifications, availability
            and commercial terms with our team before ordering.
          </p>
        </div>
      </section>

      <section id="textile-spares" className="scroll-mt-24 border-t border-slate-200 py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Specialist Product Catalogue"
              title="Loom parts,"
              highlight="made easier to specify."
              subtitle="Search the listed textile components by product, OEM reference, category or machine application."
            />
            <Link href="/contact" className="btn-outline shrink-0 self-start sm:self-auto">
              Ask About a Part <ArrowRight className="size-4" />
            </Link>
          </div>
          <div id="all-products" className="scroll-mt-24 pt-9">
            <Suspense
              fallback={
                <div className="grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3">
                  {products.slice(0, 6).map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              }
            >
              <ProductExplorer />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-14 sm:py-16">
        <div className="container-x flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Looking for a category not shown here?</h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700">
              Send the product description, specification, quantity and destination so we can review the enquiry.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0 px-6 py-3.5">
            Send an Enquiry <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
