"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { categories, categoryCount, type Category } from "@/lib/products";

/** Smoothly bring the product list into view (used on /products). */
export function scrollToProducts() {
  document.getElementById("all-products")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function CategoryCard({ category, onProductsPage }: { category: Category; onProductsPage: boolean }) {
  const count = categoryCount(category.slug);
  return (
    <Link
      href={`/products?category=${category.slug}`}
      scroll={!onProductsPage}
      onClick={onProductsPage ? scrollToProducts : undefined}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-2.5 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-100 hover:shadow-xl sm:p-3"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#eef2f6_75%)]">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
          className="object-contain p-4 mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute top-2 left-2 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-brand-600 shadow-sm sm:text-sm">
          {count} {count === 1 ? "Item" : "Items"}
        </span>
      </div>
      <div className="flex flex-1 items-center justify-between gap-2 px-1 pt-3 pb-1">
        <h3 className="text-[15px] leading-snug font-bold text-navy-900 transition-colors group-hover:text-brand-600 sm:text-base">
          {category.name}
        </h3>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition-all group-hover:translate-x-0.5 group-hover:bg-navy-900">
          <ArrowRight className="size-4" />
        </span>
      </div>
      <span className="absolute bottom-0 left-0 h-1 w-0 bg-brand-500 transition-all duration-500 group-hover:w-full" />
    </Link>
  );
}

export default function CategoryGrid() {
  const pathname = usePathname();
  const onProductsPage = pathname === "/products";
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
      {categories.map((c) => (
        <CategoryCard key={c.slug} category={c} onProductsPage={onProductsPage} />
      ))}
    </div>
  );
}
