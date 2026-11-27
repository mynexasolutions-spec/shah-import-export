import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, FileText, Handshake, MessageCircle, PackageCheck } from "lucide-react";
import { BusinessLinesPreview } from "@/components/BusinessLines";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { CompaniesSection, GlobalNetworkSection, WhyChooseSection } from "@/components/Sections";
import ContactSection from "@/components/ContactSection";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const pageDescription =
  "Learn about Shah Global Trade, a multi-sector Indian trade partner with published catalogues across textiles, food, agriculture, industry and consumer goods.";

export const metadata: Metadata = pageMetadata("About Us", pageDescription);

const principles = [
  {
    icon: FileText,
    title: "Catalogue-led",
    text: "Product ranges and examples are presented by category so buyers can identify a relevant enquiry.",
  },
  {
    icon: ClipboardCheck,
    title: "Specification first",
    text: "Product grade, model, sizing, quantity and availability are confirmed for each requirement.",
  },
  {
    icon: Handshake,
    title: "Direct communication",
    text: "Buyers can contact the team by phone, email or WhatsApp to discuss a product or destination.",
  },
];

const enquirySteps = [
  {
    icon: MessageCircle,
    title: "Share your requirement",
    text: "Tell us the product category, quantity, destination and any specification you have.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm the details",
    text: "We discuss the relevant catalogue item and confirm the details needed for a quotation.",
  },
  {
    icon: PackageCheck,
    title: "Plan the order",
    text: "Packaging, documentation and shipment options are discussed against the order and destination.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Shah Global Trade"
        title="One group."
        highlight="Many trade lines."
        subtitle="Our published catalogues bring together textile supply, foods, agricultural products, industrial materials, healthcare and consumer goods."
        image="/images/site/world-map.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      >
        <Link href="/products" className="btn-primary px-6 py-3">
          Explore Business Lines <ArrowRight className="size-4" />
        </Link>
        <Link href="/contact" className="btn-ghost px-6 py-3">
          Talk to Our Team
        </Link>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A broader view"
              highlight="of Indian trade"
              subtitle="Shah Global Trade connects enquiries to a varied portfolio of products documented across the group's catalogues."
            />
            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
              The range spans fabrics and yarn, textile machinery spares, fresh vegetables, Indian grocery,
              spices, agricultural inputs, chemicals, machinery, minerals, healthcare products and home
              goods. Each line is organised separately so buyers can start with the category that fits
              their requirement.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              The group brings together India Shah Textile Spare, a textile-spares specialist, and Tricord
              Global Private Limited, whose company profile includes an export catalogue for buffalo
              halal offal. Product details and availability are confirmed for each enquiry.
            </p>
            <ul className="mt-6 space-y-3">
              {principles.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <strong className="block text-base font-bold text-navy-900">{title}</strong>
                    <span className="mt-0.5 block text-sm leading-relaxed text-slate-600">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-navy-900">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/site/world-map.jpg"
                alt="World map illustrating trade connections from India"
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 text-white sm:p-8">
              <p className="text-sm font-bold tracking-[0.16em] text-brand-400 uppercase">Based in Bhilwara</p>
              <p className="mt-2 text-xl font-bold">Rajasthan, India</p>
              <p className="mt-2 text-base leading-relaxed text-slate-300">{site.address}</p>
            </div>
          </div>
        </div>
      </section>

      <BusinessLinesPreview />

      <CompaniesSection />

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="How Enquiries Move"
            title="From product interest"
            highlight="to a clear quote"
            subtitle="A straightforward conversation helps align the selected catalogue line with the buyer's actual requirement."
          />
          <ol className="mt-9 grid gap-4 md:grid-cols-3">
            {enquirySteps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="size-6" />
                  </span>
                  <span className="text-sm font-bold tracking-[0.16em] text-slate-400">0{index + 1}</span>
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
      <ContactSection
        title="Discuss a"
        highlight="Requirement"
        subtitle="Tell us which business line, product, quantity and destination you have in mind. Our team can follow up on the details."
      />
    </>
  );
}
