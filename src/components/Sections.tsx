import Image from "next/image";
import { Boxes, CircleCheck, Factory, Globe, Headset } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { site } from "@/lib/site";

const reasons = [
  { icon: CircleCheck, title: "Genuine Parts", text: "Quality and reliable textile spares." },
  { icon: Boxes, title: "Wide Range", text: "Extensive product portfolio." },
  { icon: Globe, title: "Global Reach", text: "Serving customers worldwide." },
  { icon: Headset, title: "Dedicated Support", text: "Quick and professional assistance." },
];

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <SectionHeading title="Why" highlight="Choose Us?" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-slate-100 p-5 transition-colors hover:border-brand-100 hover:bg-brand-50/50 lg:rounded-none lg:border-0 lg:px-6 lg:py-2 lg:hover:bg-transparent"
            >
              <Icon className="size-10 shrink-0 text-brand-500" strokeWidth={1.5} />
              <div>
                <h3 className="text-lg font-bold text-navy-900">{title}</h3>
                <p className="mt-1 text-base text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GlobalNetworkSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0d2540]">
      <div className="container-x grid items-center gap-8 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
        <div>
          <span className="block h-1 w-10 rounded-full bg-brand-500" />
          <p className="eyebrow mt-4">A Global Supply Network</p>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-5xl">
            Serving the Textile Industry <span className="text-brand-500">Worldwide</span>
          </h2>
          <p className="mt-5 max-w-md text-base text-slate-300 sm:text-lg">
            Exporting high-quality textile spares &amp; components to clients across major markets.
          </p>
        </div>
        <div className="relative aspect-[12/5] w-full">
          <Image
            src="/images/site/world-map.jpg"
            alt="World map showing export routes from India"
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_75%)]"
          />
        </div>
      </div>
    </section>
  );
}

export function CompaniesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-20 sm:py-24">
      <Image src="/images/site/gallery-hero.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/70" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Group"
          title="Our Companies"
          subtitle="Two specialized entities, serving the global textile industry."
          dark
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {site.companies.map((c) => {
            const Icon = c.icon === "factory" ? Factory : Globe;
            return (
              <article
                key={c.gst}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-2xl transition-transform hover:-translate-y-1 sm:p-8"
              >
                <span className="absolute right-0 bottom-0 size-24 bg-brand-500 [clip-path:polygon(100%_0,100%_100%,0_100%)] transition-all group-hover:size-28" />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                  <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand-50">
                    <Icon className="size-9 text-brand-500" strokeWidth={1.6} />
                  </span>
                  <div className="pr-10">
                    <h3 className="text-lg font-extrabold tracking-tight text-navy-900 uppercase sm:text-xl">{c.name}</h3>
                    <p className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold tracking-wide text-navy-900 sm:text-base">
                      <span className="text-slate-500">GST:</span> {c.gst}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">{c.description}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
