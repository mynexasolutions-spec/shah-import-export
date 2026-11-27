import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { businessLines, type BusinessLine, type TradeCategory } from "@/lib/catalog";
import SectionHeading from "./SectionHeading";

const categoryActionClass =
  "mt-3 inline-flex min-h-10 max-w-full items-center justify-center gap-1.5 self-start rounded-lg bg-brand-700 px-2.5 py-2 text-xs font-bold whitespace-nowrap text-white shadow-sm transition-all hover:bg-brand-900 hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:mt-4 sm:min-h-11 sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm";

function Photo({
  image,
  alt,
  sizes,
  className = "",
}: {
  image: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      <Image src={image} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-500 hover:scale-[1.03]" />
    </div>
  );
}

function PreviewGallery({ line }: { line: BusinessLine }) {
  const gallery = line.gallery.slice(0, 3);
  return (
    <div className="grid aspect-[16/10] grid-cols-2 gap-1.5 overflow-hidden bg-slate-100">
      <Photo image={gallery[0].image} alt={gallery[0].imageAlt} sizes="(min-width: 1024px) 245px, 50vw" className="row-span-2" />
      <Photo image={gallery[1].image} alt={gallery[1].imageAlt} sizes="(min-width: 1024px) 122px, 25vw" />
      <Photo image={gallery[2].image} alt={gallery[2].imageAlt} sizes="(min-width: 1024px) 122px, 25vw" />
    </div>
  );
}

function CategoryAction({ category }: { category: TradeCategory }) {
  if (category.pdf) {
    return (
      <a
        href={category.pdf}
        target="_blank"
        rel="noopener noreferrer"
        className={categoryActionClass}
      >
        <FileText className="size-4" aria-hidden="true" />
        See Full Catalog
      </a>
    );
  }

  if (category.href) {
    return (
      <Link
        href={category.href}
        className={categoryActionClass}
      >
        {category.linkLabel ?? "Explore range"}
      </Link>
    );
  }

  return null;
}

export function BusinessLinesPreview() {
  return (
    <section id="business-lines" className="bg-[#f5f7f6] py-20 sm:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Supply"
          title="Sourcing, organised"
          highlight="by business line"
          subtitle="Explore a broader Indian trade portfolio across textiles, food, agriculture, industrial materials, healthcare and lifestyle goods."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businessLines.map((line, index) => (
            <Link
              key={line.slug}
              href={`/products#${line.slug}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              <PreviewGallery line={line} />
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-xl font-bold tracking-tight text-navy-900">{line.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{line.summary}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-sm font-semibold text-slate-500">
                  {line.categories.length} catalogue categories
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BusinessLinesDirectory() {
  return (
    <div>
      {businessLines.map((line, index) => (
        <section
          id={line.slug}
          key={line.slug}
          className={`scroll-mt-24 py-14 sm:py-18 ${index % 2 === 1 ? "bg-[#f5f7f6]" : "bg-white"}`}
        >
          <div className="container-x">
            <div
              className={`grid items-start gap-8 lg:gap-12 ${
                index % 2 === 0 ? "lg:grid-cols-[0.8fr_1.2fr]" : "lg:grid-cols-[1.2fr_0.8fr]"
              }`}
            >
              <div className={`lg:sticky lg:top-28 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <p className="mt-5 text-sm font-bold tracking-[0.15em] text-brand-700 uppercase">
                  Business line {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">{line.name}</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{line.summary}</p>
              </div>

              <div
                className={`grid grid-cols-2 divide-x divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                {line.categories.map((category) => (
                  <article
                    key={category.name}
                    className="group flex h-full min-w-0 flex-col gap-3 p-3 transition-colors duration-200 hover:bg-brand-50/35 active:bg-brand-50/60 sm:gap-4 sm:p-5"
                  >
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200/70 sm:aspect-[16/10] sm:rounded-2xl">
                      <Image
                        src={category.image}
                        alt={category.imageAlt}
                        fill
                        quality={90}
                        sizes="(min-width: 1024px) 280px, 45vw"
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] group-active:scale-[1.01]"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col sm:pt-0.5">
                      <h3 className="text-sm leading-snug font-bold text-navy-900 sm:text-lg">{category.name}</h3>
                      <CategoryAction category={category} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
