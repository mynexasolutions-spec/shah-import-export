import { Mail, Phone, User } from "lucide-react";
import ContactForm from "./ContactForm";
import { WhatsAppIcon } from "./WhatsAppFab";
import { site, whatsappLink } from "@/lib/site";

type Props = {
  id?: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
};

/** Contact details panel + WhatsApp enquiry form. Used at the end of Home and on /contact. */
export default function ContactSection({
  id = "contact",
  title = "Get",
  highlight = "in Touch",
  subtitle = "Have a requirement or inquiry? Fill in the form and it will reach our team on WhatsApp instantly.",
}: Props) {
  return (
    <section id={id} className="scroll-mt-20 bg-slate-50/70 py-20 sm:py-24">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-card lg:grid-cols-[0.85fr_1.15fr]">
          {/* Info panel */}
          <div className="relative isolate overflow-hidden bg-navy-900 p-7 text-white sm:p-10">
            <span className="absolute -top-16 -right-16 -z-10 size-56 rounded-full border-[28px] border-white/5" />
            <span className="absolute -bottom-20 -left-10 -z-10 size-48 rounded-full bg-brand-500/10" />
            <p className="eyebrow">Contact Us</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {title} <span className="text-brand-500">{highlight}</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">{subtitle}</p>

            <ul className="mt-8 space-y-4">
              {site.contacts.map((c) => (
                <li key={c.tel}>
                  <a
                    href={`tel:${c.tel}`}
                    className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-500">
                      <User className="size-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-slate-300">
                        {c.role} – {c.name}
                      </span>
                      <span className="flex items-center gap-2 text-lg font-bold">
                        <Phone className="size-4 text-brand-400" /> {c.phone}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-500">
                    <Mail className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-300">Email</span>
                    <span className="block text-base font-bold break-all sm:text-lg">{site.email}</span>
                  </span>
                </a>
              </li>
            </ul>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              className="btn mt-8 w-full bg-[#25D366] py-3.5 text-base text-white hover:bg-[#1ebe5b] sm:w-auto"
            >
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-10">
            <h3 className="text-2xl font-extrabold text-navy-900">Send an Enquiry</h3>
            <p className="mt-1 mb-6 text-base text-slate-600">Our team will get back to you on WhatsApp.</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
