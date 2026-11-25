import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CircleCheck,
  Download,
  FileText,
  Globe,
  Layers,
  Send,
  Settings,
  ShieldCheck,
  Tag,
  Truck,
} from "lucide-react";
import CategoryGrid from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import ProductExplorer from "@/components/ProductExplorer";
import SectionHeading from "@/components/SectionHeading";
import { categories, products } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

const pageDescription =
  "Browse textile machinery spares: picking shoes, projectile grippers, brake linings, guide rails, levers, tappets and complete assemblies.";

export const metadata: Metadata = pageMetadata("Products", pageDescription);

const stats = [
  { icon: Boxes, title: `${products.length}+`, text: "Key Products" },
  { icon: Settings, title: `${categories.length}+`, text: "Product Categories" },
  { icon: Globe, title: "Global Supply", text: "Export & Import" },
  { icon: BadgeCheck, title: "Quality Assured", text: "Reliable & Durable" },
];

const trust = [
  { icon: ShieldCheck, title: "Genuine Parts", text: "Assured Quality" },
  { icon: Layers, title: "Wide Range", text: "Multiple Applications" },
  { icon: Truck, title: "On-Time", text: "Global Delivery" },
];

const steps = [
  { icon: FileText, title: "Send Requirement", text: "Share part details, OEM or sample." },
  { icon: Tag, title: "Get a Quote", text: "Receive a competitive and quick quotation." },
  { icon: CircleCheck, title: "Confirm Order", text: "Finalize specifications and place your order." },
  { icon: Truck, title: "Worldwide Delivery", text: "We pack and deliver globally, on time." },
];

export default function ProductsPage() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 -z-20 lg:left-auto lg:w-[65%]">
          <Image
            src="/images/site/gallery-hero.jpg"
            alt="Close-up of warp threads on a loom"
            fill
            priority
            sizes="(min-width: 1024px) 65vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900/85 to-navy-900/95 lg:bg-gradient-to-r lg:from-navy-900 lg:from-35% lg:via-navy-900/75 lg:to-navy-900/10" />
        <div className="container-x flex min-h-[460px] flex-col justify-center py-16 sm:min-h-[500px]">
          <div className="max-w-xl animate-fade-up">
            <p className="eyebrow flex items-center gap-3">
              Our Products <span className="h-px w-16 bg-brand-500" />
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Our <span className="text-brand-500">Products</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Complete range of textile machinery spares, components and assemblies for weaving,
              knitting and processing machines.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-primary px-6 py-3">
                Request a Quote <Send className="size-4" />
              </a>
              <a
                href={whatsappLink("Hello Shah Import Export, please share your complete product catalogue.")}
                target="_blank"
                rel="noopener"
                className="btn-ghost px-6 py-3"
              >
                Get Catalogue <Download className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Stats strip ───────── */}
      <section className="border-b border-slate-100 bg-slate-50">
        <ul className="container-x grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
          {stats.map(({ icon: Icon, title, text }) => (
            <li key={text} className="flex items-center gap-3 sm:gap-4 lg:justify-center lg:px-4">
              <Icon className="size-9 shrink-0 text-brand-500 sm:size-11" strokeWidth={1.5} />
              <div>
                <p className="text-base font-extrabold text-navy-900 sm:text-lg">{title}</p>
                <p className="text-sm text-slate-600 sm:text-base">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── Browse by category ───────── */}
      <section className="pt-16 pb-8 sm:pt-20 sm:pb-10">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              title="Browse by"
              highlight="Product Category"
              subtitle="Jump straight to the range you need."
            />
            <Link href="#all-products" className="btn-outline shrink-0 self-start sm:self-auto">
              View All Products <ArrowRight className="size-4" />
            </Link>
          </div>
          <CategoryGrid />
        </div>
      </section>

      {/* ───────── Explorer (filters + grid) ───────── */}
      <section id="all-products" className="scroll-mt-20 border-t border-slate-100 bg-slate-50/60 pt-8 pb-20 sm:pt-10 sm:pb-24">
        <div className="container-x">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:ml-[292px] xl:grid-cols-3">
                {products.slice(0, 9).map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            }
          >
            <ProductExplorer />
          </Suspense>
        </div>
      </section>

      {/* ───────── Quality band ───────── */}
      <section className="relative isolate overflow-hidden bg-navy-900">
        <Image
          src="/images/site/companies-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />
        <div className="container-x grid items-center gap-10 py-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:border-r lg:border-white/15 lg:pr-10">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Quality <span className="text-brand-500">You Can Trust</span>
            </h2>
            <p className="mt-3 text-slate-300">
              Precision-engineered textile spares that ensure better performance, longer life and
              minimal downtime.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-4 sm:divide-x sm:divide-white/15">
            {trust.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col items-center text-center sm:px-4">
                <Icon className="size-10 text-brand-500 sm:size-12" strokeWidth={1.4} />
                <p className="mt-3 text-base font-bold text-white sm:text-base">{title}</p>
                <p className="text-sm text-slate-300 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── How it works ───────── */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading title="How" highlight="It Works?" />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className="relative rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition-transform hover:-translate-y-1"
              >
                <Icon className="size-10 text-brand-500" strokeWidth={1.5} />
                <div className="mt-4 flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-500 text-base font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="font-bold text-navy-900">{title}</h3>
                </div>
                <p className="mt-2 text-base text-slate-600">{text}</p>
                {i < steps.length - 1 && (
                  <ArrowRight className="absolute top-1/2 -right-7 hidden size-6 -translate-y-1/2 text-brand-500 lg:block" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Custom part CTA ───────── */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <div className="relative grid overflow-hidden rounded-3xl bg-slate-50 shadow-card lg:grid-cols-2">
            <span className="absolute top-0 left-0 size-16 bg-brand-500 [clip-path:polygon(0_0,100%_0,0_100%)]" />
            <div className="relative p-8 sm:p-12">
              <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Don&apos;t Find Your Part?
              </h2>
              <p className="mt-4 max-w-md text-slate-600">
                We can source a wide range of textile machinery spares as per your requirement. Share
                the OEM number, drawing or a photo of the part.
              </p>
              <a
                href={whatsappLink("Hello Shah Import Export, I am looking for a part that is not listed in your gallery.")}
                target="_blank"
                rel="noopener"
                className="btn-primary mt-8 px-6 py-3"
              >
                Request a Custom Quote <Send className="size-4" />
              </a>
            </div>
            <div className="relative min-h-60 lg:min-h-full lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
              <Image
                src="/images/site/custom-part.jpg"
                alt="Warp beam on a weaving machine"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <span className="absolute right-0 bottom-0 size-14 bg-brand-500 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
