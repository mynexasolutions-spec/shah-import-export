import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck, ChevronRight, Globe, Headset, ShieldCheck } from "lucide-react";
import BuyBox from "@/components/BuyBox";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import {
  categoryName,
  getProduct,
  productDescription,
  products,
  similarProducts,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const title = `${product.name} – OEM ${product.oem.join(" / ")}`;
  const description = productDescription(product);
  return {
    title,
    description,
    openGraph: { type: "website", siteName: "Shah Global Trade", title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

const assurances = [
  { icon: ShieldCheck, title: "Reference details", text: "OEM and application listed" },
  { icon: Globe, title: "Export enquiry", text: "Discuss destination and shipment" },
  { icon: Headset, title: "Direct contact", text: "Reach our team on WhatsApp" },
];

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const similar = similarProducts(product, 4);
  const specs = [
    { label: "Product", value: product.name },
    { label: "OEM Part No.", value: product.oem.join(" / ") },
    { label: "Category", value: categoryName(product.category) },
    { label: "Application", value: product.applications.join(", ") },
    { label: "Type", value: product.tags.join(", ") },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-slate-100 bg-slate-50">
        <nav
          aria-label="Breadcrumb"
          className="container-x no-scrollbar flex items-center gap-1.5 overflow-x-auto py-4 text-sm whitespace-nowrap text-slate-500 sm:text-base"
        >
          <Link href="/" className="hover:text-brand-600">
            Home
          </Link>
          <ChevronRight className="size-4 shrink-0" />
          <Link href="/products" className="hover:text-brand-600">
            Products
          </Link>
          <ChevronRight className="size-4 shrink-0" />
          <Link href={`/products?category=${product.category}`} className="hover:text-brand-600">
            {categoryName(product.category)}
          </Link>
          <ChevronRight className="size-4 shrink-0" />
          <span className="font-semibold text-navy-900">{product.name}</span>
        </nav>
      </div>

      {/* Product */}
      <section className="py-10 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Image */}
          <div>
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-slate-100 bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#eef2f6_75%)] shadow-card lg:sticky lg:top-24">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className={product.cover ? "object-cover" : "object-contain p-8 mix-blend-multiply sm:p-12"}
              />
              <span className="absolute top-4 left-4 rounded-full bg-navy-900 px-4 py-1.5 text-sm font-bold text-white">
                {categoryName(product.category)}
              </span>
            </div>
          </div>

          {/* Details */}
          <div>
            <p className="eyebrow">Textile Machinery Spare</p>
            <h1 className="mt-2 text-3xl leading-tight font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-slate-700">
              OEM: <span className="text-brand-600">{product.oem.join(" / ")}</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.applications.map((a) => (
                <span key={a} className="rounded-full bg-brand-50 px-3 py-1.5 text-sm font-bold text-brand-600">
                  {a}
                </span>
              ))}
            </div>

            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">{productDescription(product)}</p>

            <div className="mt-6">
              <BuyBox product={product} />
            </div>

            <h2 className="mt-8 text-xl font-extrabold text-navy-900">Product Details</h2>
            <dl className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100">
              {specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[130px_1fr] gap-3 px-4 py-3.5 text-base odd:bg-slate-50 sm:grid-cols-[170px_1fr] sm:px-5">
                  <dt className="font-semibold text-slate-500">{s.label}</dt>
                  <dd className="font-semibold text-navy-900">{s.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {assurances.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 sm:flex-col sm:text-center">
                  <Icon className="size-8 shrink-0 text-brand-500" strokeWidth={1.6} />
                  <span>
                    <span className="block text-base font-bold text-navy-900">{title}</span>
                    <span className="block text-sm text-slate-500">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-brand-600 hover:text-brand-500"
            >
              <ArrowLeft className="size-4" /> Back to all products
            </Link>
          </div>
        </div>
      </section>

      {/* Similar products */}
      {similar.length > 0 && (
        <section className="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-20">
          <div className="container-x">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="You may also need" title="Similar" highlight="Products" />
              <Link href="/products" className="btn-outline shrink-0 self-start sm:self-auto">
                View All Products <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-4">
              {similar.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Help strip */}
      <section className="py-14">
        <div className="container-x">
          <div className="flex flex-col items-start gap-5 rounded-3xl bg-navy-900 p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex items-start gap-4">
              <BadgeCheck className="size-10 shrink-0 text-brand-500" strokeWidth={1.5} />
              <div>
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  Need a different part or <span className="text-brand-500">bulk quantity?</span>
                </h2>
                <p className="mt-2 text-base text-slate-300">
                  Share the OEM number, machine model, quantity or a photo so we can review the requirement.
                </p>
              </div>
            </div>
            <Link href="/contact" className="btn-primary shrink-0 px-7 py-3.5 text-base">
              Send Enquiry <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
