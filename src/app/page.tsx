import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Boxes,
  Globe,
  Handshake,
  Settings,
  Truck,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import CategoryGrid from "@/components/CategoryCard";
import ContactSection from "@/components/ContactSection";
import SectionHeading from "@/components/SectionHeading";
import { GlobalNetworkSection, WhyChooseSection } from "@/components/Sections";
import { products } from "@/lib/products";

const heroFeatures = [
  { icon: Award, label: "Quality Assured" },
  { icon: Boxes, label: "Wide Product Range" },
  { icon: Globe, label: "Global Supply" },
];

const aboutFeatures = [
  { icon: Handshake, label: "Trusted Partner" },
  { icon: Settings, label: "Quality Products" },
  { icon: Truck, label: "On-Time Delivery" },
];

const stats = [
  { value: "14+", label: "Key Products" },
  { value: "6+", label: "Product Categories" },
  { value: "2", label: "Group Companies" },
  { value: "Global", label: "Export Supply" },
];

export default function Home() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 -z-20 lg:left-auto lg:w-[62%]">
          <Image
            src="/images/site/hero-loom.jpg"
            alt="Weaving loom in a textile mill"
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900/85 via-navy-900/75 to-navy-900 lg:bg-gradient-to-r lg:from-navy-900 lg:from-40% lg:via-navy-900/80 lg:to-navy-900/10" />

        <div className="container-x flex min-h-[640px] flex-col justify-center py-20 sm:min-h-[680px] lg:min-h-[720px]">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-sm font-bold tracking-[0.25em] text-slate-200 uppercase sm:text-base">
              Global Supplier of
            </p>
            <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Textile Machinery Spares <span className="text-brand-500">&amp; Components</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Reliable import-export solutions for high-quality textile spare parts, components and
              assemblies. Serving textile manufacturers and mills worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary px-6 py-3">
                Explore Products <ArrowRight className="size-4" />
              </Link>
              <Link href="/contact" className="btn-ghost px-6 py-3">
                Contact Us
              </Link>
            </div>
            <ul className="mt-12 grid grid-cols-3 gap-3 sm:flex sm:gap-0 sm:divide-x sm:divide-white/15">
              {heroFeatures.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:px-6 sm:whitespace-nowrap sm:first:pl-0">
                  <Icon className="size-8 shrink-0 text-brand-500" strokeWidth={1.6} />
                  <span className="text-sm leading-tight font-semibold sm:text-base">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── About ───────── */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              About <span className="text-brand-500">Shah Import Export</span>
            </h2>
            <span className="mt-4 block h-1 w-14 rounded-full bg-brand-500" />
            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
              Shah Import Export is a trusted import-export house specializing in textile machinery
              spares, components and assemblies. With a focus on quality, reliability and timely
              delivery, we support textile manufacturers, mills and OEMs with a wide range of critical
              spares.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              From picking shoes and projectile grippers to brake linings, guide rails and complete
              assemblies — we source, inspect and ship parts that keep your looms running.
            </p>
            <Link href="/about" className="btn-primary mt-7">
              Know More About Us <ArrowRight className="size-4" />
            </Link>
            <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {aboutFeatures.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center rounded-2xl bg-brand-50 px-2 py-5 text-center transition-colors hover:bg-brand-100"
                >
                  <Icon className="size-9 text-brand-500" strokeWidth={1.7} />
                  <span className="mt-3 text-sm font-semibold text-navy-900 sm:text-base">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-xl pr-4 pb-4 sm:pr-6 sm:pb-6">
            <div className="absolute right-0 bottom-0 h-3/5 w-3/5 rounded-3xl bg-brand-500" />
            <div className="absolute -bottom-0 -left-0 h-24 w-24 rounded-2xl bg-brand-500/15" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
              <Image
                src="/images/site/about-mill.jpg"
                alt="Textile mill with fabric roll on a loom"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="container-x mt-16">
          <dl className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-6 shadow-card sm:p-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-extrabold text-brand-500 sm:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-sm font-medium text-slate-600 sm:text-base">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── Featured products ───────── */}
      <section className="relative isolate overflow-hidden bg-navy-900 py-20 sm:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(247,132,15,0.12),transparent_55%)]" />
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our Products"
              title="Featured"
              highlight="Products"
              subtitle="A wide range of critical textile machinery spares and components."
              dark
            />
            <Link href="/products" className="btn-ghost shrink-0 self-start sm:self-auto">
              View All Products <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 8).map((p) => (
              <ProductCard key={p.slug} product={p} showOemLabel={false} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Categories ───────── */}
      <section className="relative bg-slate-50/70 py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="What We Supply"
              title="Product"
              highlight="Categories"
              subtitle="Six focused ranges of loom spares – pick a category to see every part, OEM number and application."
            />
            <Link href="/products" className="btn-outline shrink-0 self-start sm:self-auto">
              Explore All Categories <ArrowRight className="size-4" />
            </Link>
          </div>
          <CategoryGrid />
        </div>
      </section>

      <WhyChooseSection />
      <GlobalNetworkSection />
      <ContactSection />
    </>
  );
}
