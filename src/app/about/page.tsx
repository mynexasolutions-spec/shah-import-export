import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  Handshake,
  PackageCheck,
  Phone,
  Search,
  Settings,
  Target,
  Truck,
  User,
} from "lucide-react";
import CategoryGrid from "@/components/CategoryCard";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { CompaniesSection, GlobalNetworkSection, WhyChooseSection } from "@/components/Sections";
import { categories, products } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

const pageDescription =
  "Shah Import Export – a trusted import-export house for textile machinery spares, components and assemblies. Group companies: India Shah Textile Spare and Tricord Global Private Limited.";

export const metadata: Metadata = pageMetadata("About Us", pageDescription);

const stats = [
  { value: `${products.length}+`, label: "Key Products" },
  { value: `${categories.length}+`, label: "Product Categories" },
  { value: `${site.companies.length}`, label: "Group Companies" },
  { value: "Global", label: "Export Supply" },
];

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To keep every loom running by supplying reliable, precisely matched spare parts – quickly and at fair prices.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be the first call for textile mills and OEMs worldwide when they need critical machinery spares.",
  },
  {
    icon: Handshake,
    title: "Our Values",
    text: "Honest dealing, genuine quality and long-term relationships with every customer we serve.",
  },
];

const process = [
  { icon: Search, title: "Source", text: "We identify the right part by OEM number, sample or drawing." },
  { icon: Settings, title: "Inspect", text: "Every part is checked for fit, finish and quality before dispatch." },
  { icon: PackageCheck, title: "Pack", text: "Parts are packed securely for safe domestic and export transit." },
  { icon: Truck, title: "Deliver", text: "On-time delivery to mills and manufacturers across markets." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Trusted Partner for"
        highlight="Textile Spares"
        subtitle="Shah Import Export supplies critical textile machinery spares, components and assemblies to manufacturers, mills and OEMs – backed by two group companies."
        image="/images/site/hero-loom.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      >
        <Link href="/products" className="btn-primary px-6 py-3">
          Explore Products <ArrowRight className="size-4" />
        </Link>
        <Link href="/contact" className="btn-ghost px-6 py-3">
          Contact Us
        </Link>
      </PageHero>

      {/* ───── Who we are ───── */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-xl pr-4 pb-4 sm:pr-6 sm:pb-6 lg:order-none">
            <div className="absolute right-0 bottom-0 h-3/5 w-3/5 rounded-3xl bg-brand-500" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
              <Image
                src="/images/site/about-mill.jpg"
                alt="Textile mill with fabric roll on a loom"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-2 left-4 rounded-2xl bg-white px-5 py-4 shadow-xl sm:left-8">
              <p className="text-3xl font-extrabold text-brand-500">{products.length}+</p>
              <p className="text-sm font-semibold text-slate-600">Loom spares in range</p>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Who We Are" title="About" highlight="Shah Import Export" />
            <span className="mt-4 block h-1 w-14 rounded-full bg-brand-500" />
            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
              Shah Import Export is a trusted import-export house specializing in textile machinery spares,
              components and assemblies. With a focus on quality, reliability and timely delivery, we support
              textile manufacturers, mills and OEMs with a wide range of critical spares.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              From picking shoes and projectile grippers to brake linings, guide rails, levers and complete
              assemblies – we source, inspect and ship the parts that keep your looms running.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {site.contacts.map((c) => (
                <li key={c.tel}>
                  <a
                    href={`tel:${c.tel}`}
                    className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:border-brand-100 hover:bg-brand-50"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
                      <User className="size-5" />
                    </span>
                    <span>
                      <span className="block text-base font-bold text-navy-900">{c.name}</span>
                      <span className="flex items-center gap-1.5 text-sm text-slate-600">
                        {c.role} · <Phone className="size-3.5 text-brand-500" /> {c.phone}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-x mt-16">
          <dl className="grid grid-cols-2 gap-6 rounded-3xl bg-navy-900 p-6 sm:p-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-extrabold text-brand-500 sm:text-5xl">{s.value}</dd>
                <dd className="mt-2 text-sm font-medium text-slate-300 sm:text-base">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───── Mission / Vision / Values ───── */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="What Drives Us" title="Mission, Vision" highlight="& Values" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <article
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-xl sm:p-8"
              >
                <span className="absolute top-4 right-6 text-5xl font-black text-slate-100 transition-colors group-hover:text-brand-100">
                  0{i + 1}
                </span>
                <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-500 text-white">
                  <Icon className="size-7" />
                </span>
                <h3 className="relative mt-5 text-xl font-extrabold text-navy-900 sm:text-2xl">{title}</h3>
                <p className="relative mt-3 text-base leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CompaniesSection />

      {/* ───── How we work ───── */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="How We Work"
              title="From Enquiry to"
              highlight="Your Mill"
              subtitle="A simple, transparent process for every order – big or small."
            />
            <ol className="mt-8 space-y-4">
              {process.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="flex items-start gap-4 rounded-2xl border border-slate-100 p-4 sm:p-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-500">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy-900">
                      <span className="text-brand-500">0{i + 1}.</span> {title}
                    </h3>
                    <p className="mt-1 text-base text-slate-600">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-3xl">
              <Image src="/images/site/custom-part.jpg" alt="Warp beam on a weaving machine" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl">
              <Image src="/images/site/gallery-hero.jpg" alt="Warp threads on a loom" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#eef2f6_75%)]">
              <Image src="/images/products/projectile-gripper.jpg" alt="Projectile gripper" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-contain p-6 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* ───── What we supply ───── */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="What We Supply" title="Product" highlight="Categories" />
            <Link href="/products" className="btn-outline shrink-0 self-start sm:self-auto">
              View All Products <ArrowRight className="size-4" />
            </Link>
          </div>
          <CategoryGrid />
        </div>
      </section>

      <WhyChooseSection />
      <GlobalNetworkSection />

      {/* ───── CTA ───── */}
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-3xl bg-brand-500 p-8 text-white sm:p-12">
            <span className="absolute -top-20 -right-20 -z-10 size-72 rounded-full border-[40px] border-white/10" />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Let&apos;s keep your looms running.</h2>
                <p className="mt-2 max-w-xl text-base text-white/90 sm:text-lg">
                  Share your requirement and our team will get back to you with the right part.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn bg-white px-7 py-3.5 text-base text-navy-900 hover:bg-navy-900 hover:text-white">
                  Contact Us <ArrowRight className="size-4" />
                </Link>
                <a href={whatsappLink()} target="_blank" rel="noopener" className="btn border border-white px-7 py-3.5 text-base text-white hover:bg-white hover:text-brand-600">
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
