import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import PageHero from "@/components/PageHero";
import { CompaniesSection } from "@/components/Sections";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { site, whatsappLink } from "@/lib/site";

const pageDescription =
  "Contact Shah Global Trade about textiles, food, agricultural products, chemicals, machinery and other catalogue lines.";

export const metadata: Metadata = pageMetadata("Contact Us", pageDescription);

const cards = [
  ...site.contacts.map((c) => ({
    icon: Phone,
    title: `${c.role} – ${c.name}`,
    value: c.phone,
    href: `tel:${c.tel}`,
    action: "Call now",
    external: false,
  })),
  {
    icon: Mail,
    title: "Email Us",
    value: site.email,
    href: `mailto:${site.email}`,
    action: "Send email",
    external: false,
  },
  {
    icon: WhatsAppIcon,
    title: "WhatsApp",
    value: site.contacts[0].phone,
    href: whatsappLink(),
    action: "Start chat",
    external: true,
  },
  {
    icon: MapPin,
    title: "Office",
    value: site.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
    action: "View location",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk"
        highlight="Trade"
        subtitle="Contact us about product catalogues, specifications, quantities, sourcing and export enquiries across our business lines."
        image="/images/site/world-map.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      {/* Quick contact cards */}
      <section className="relative z-10 -mt-14 pb-4">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {cards.map(({ icon: Icon, title, value, href, action, external }) => (
            <a
              key={title}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener" } : {})}
              className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-500 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                <Icon className="size-7" />
              </span>
              <span className="mt-5 text-base font-semibold text-slate-500">{title}</span>
              <span className="mt-1 text-lg font-extrabold break-all text-navy-900">{value}</span>
              <span className="mt-4 text-base font-bold text-brand-600">{action} →</span>
            </a>
          ))}
        </div>
      </section>

      <ContactSection
        id="enquiry"
        title="Send Us an"
        highlight="Enquiry"
        subtitle="Tell us which category you are interested in, along with quantity and destination. The form prepares a message to our team on WhatsApp."
      />

      <CompaniesSection />
    </>
  );
}
