import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import Logo from "./Logo";
import { site } from "@/lib/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Business Lines" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_1.4fr]">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-xs text-base leading-relaxed text-slate-400">
            An India-based sourcing and export partner connecting buyers with organised product catalogues across sectors.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-base">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition-colors hover:text-brand-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold text-white">Our Companies</h3>
          <ul className="mt-4 space-y-4 text-base">
            {site.companies.map((c) => (
              <li key={c.gst}>
                <p className="font-semibold text-brand-400">{c.name}</p>
                <p className="mt-0.5 text-sm tracking-wide text-slate-400">GST: {c.gst}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold text-white">Contact Us</h3>
          <ul className="mt-4 space-y-3 text-base">
            {site.contacts.map((c) => (
              <li key={c.tel}>
                <a href={`tel:${c.tel}`} className="flex items-start gap-3 hover:text-brand-400">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-500" />
                  <span>
                    {c.phone} <span className="text-slate-500">({c.role} – {c.name})</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-brand-400">
                <Mail className="size-4 shrink-0 text-brand-500" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 pt-5 pb-40 text-sm sm:pr-24 sm:pb-5 lg:pr-28 text-slate-500 sm:flex-row">
          <p>© 2026 Shah Global Trade. All rights reserved.</p>
          <p className="flex flex-wrap justify-center gap-x-3 gap-y-1">
            <span>Import</span>
            <span className="text-slate-700">|</span>
            <span>Export</span>
            <span className="text-slate-700">|</span>
            <span>Food &amp; Agriculture</span>
            <span className="text-slate-700">|</span>
            <span>Industrial &amp; Consumer Goods</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
