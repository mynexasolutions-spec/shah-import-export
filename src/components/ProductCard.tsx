import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { productHref, type Product } from "@/lib/products";

type Props = {
  product: Product;
  layout?: "grid" | "list";
  showOemLabel?: boolean;
};

const tile = "relative aspect-square overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#eef2f6_75%)]";

/** Whole card links to the product detail page. */
export default function ProductCard({ product, layout = "grid", showOemLabel = true }: Props) {
  const fit = product.cover ? "object-cover" : "object-contain p-4 mix-blend-multiply";
  const href = productHref(product);

  if (layout === "list") {
    return (
      <Link
        href={href}
        className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-3 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-100 sm:gap-6 sm:p-4"
      >
        <div className={`${tile} w-28 shrink-0 sm:w-44`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 640px) 176px, 112px"
            className={`${fit} transition-transform duration-500 group-hover:scale-105`}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <h3 className="text-lg font-bold text-navy-900 group-hover:text-brand-600 sm:text-xl">{product.name}</h3>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">OEM: {product.oem.join(" / ")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {product.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
        <span className="hidden size-10 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition-all group-hover:translate-x-0.5 group-hover:bg-navy-900 min-[480px]:grid">
          <ArrowRight className="size-5" />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-3 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-100 hover:shadow-xl sm:p-4"
    >
      <div className={tile}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 520px) 50vw, 100vw"
          className={`${fit} transition-transform duration-500 group-hover:scale-105`}
        />
      </div>
      <h3 className="mt-4 text-lg leading-snug font-bold text-navy-900 transition-colors group-hover:text-brand-600">
        {product.name}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
        {showOemLabel && "OEM: "}
        {product.oem.join(" / ")}
      </p>
      <div className="mt-auto flex items-end justify-between gap-2 pt-3">
        <div className="flex min-w-0 flex-wrap gap-1">
          {product.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition-all group-hover:translate-x-0.5 group-hover:bg-navy-900">
          <ArrowRight className="size-5" />
        </span>
      </div>
    </Link>
  );
}
