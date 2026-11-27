import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  ClipboardCheck,
  Factory,
  FileText,
  MessageCircle,
  PackageCheck,
  Sprout,
  Wheat,
} from "lucide-react";
import { BusinessLinesPreview } from "@/components/BusinessLines";
import ContactSection from "@/components/ContactSection";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { CompaniesSection, GlobalNetworkSection, WhyChooseSection } from "@/components/Sections";
import { products } from "@/lib/products";

const steps = [
  { icon: FileText, title: "Choose a range", text: "Browse business lines and their published catalogues." },
  { icon: MessageCircle, title: "Share the brief", text: "Send the product, quantity, destination and key specifications." },
  { icon: ClipboardCheck, title: "Confirm the details", text: "Discuss availability, commercial terms and any required documentation." },
  { icon: PackageCheck, title: "Plan fulfilment", text: "Review suitable packing and shipment options for the order." },
];

const supplyAreas = [
  { icon: Factory, label: "Textiles & apparel" },
  { icon: Wheat, label: "Food & ingredients" },
  { icon: Sprout, label: "Agri & crop inputs" },
  { icon: Boxes, label: "Industry & lifestyle" },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 -z-20 lg:left-auto lg:w-[58%]">
          <Image
            src="/images/site/world-map.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900/90 via-navy-900/85 to-navy-900 lg:bg-gradient-to-r lg:from-navy-900 lg:from-35% lg:via-navy-900/75 lg:to-navy-900/15" />
        <div className="container-x flex min-h-[600px] flex-col justify-center py-20 sm:min-h-[660px] lg:min-h-[700px]">
          <div className="max-w-3xl">
            <p className="eyebrow flex items-center gap-3 text-brand-400">
              India-based · Multi-category trade <span className="h-px w-12 bg-brand-400" />
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
              From Indian supply to <span className="text-brand-400">global opportunity.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Source textiles, foods, vegetable and crop inputs, industrial materials, healthcare products
              and lifestyle goods through one organised catalogue-led partner.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary px-6 py-3.5">
                Explore Business Lines <ArrowRight className="size-4" />
              </Link>
              <Link href="/contact" className="btn-ghost px-6 py-3.5">
                Request a Quote
              </Link>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-sm font-semibold text-slate-200 sm:gap-x-8">
              {supplyAreas.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="size-4 text-brand-400" /> {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <BusinessLinesPreview />

      <section className="py-20 sm:py-24" id="textile-spares">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Specialist Desk"
              title="Textile machinery"
              highlight="spares"
              subtitle="For loom teams that need a focused route to components, OEM references and direct enquiry support."
            />
            <Link href="/products?category=picking-parts#all-products" className="btn-outline shrink-0 self-start sm:self-auto">
              Browse Textile Spares <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.slug} product={product} showOemLabel={false} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="A Clear Enquiry Process"
            title="From catalogue"
            highlight="to conversation"
            subtitle="Start with a category, then share the information needed to discuss your order."
          />
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="size-5" />
                  </span>
                  <span className="text-sm font-bold tracking-widest text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyChooseSection />
      <GlobalNetworkSection />
      <CompaniesSection />
      <ContactSection
        title="Start a"
        highlight="Trade Enquiry"
        subtitle="Tell us what you are looking for, how much you need and where it needs to go. Our team will follow up to confirm the details."
      />
    </>
  );
}
