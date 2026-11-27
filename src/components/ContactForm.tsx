"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppFab";
import { products } from "@/lib/products";
import { businessLines } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

const field =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-navy-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20";
const label = "mb-1.5 block text-sm font-semibold text-navy-900";

type Data = Record<"name" | "phone" | "email" | "company" | "product" | "quantity" | "message", string>;

function buildMessage(d: Data) {
  const lines = [
    "*New Enquiry – Shah Global Trade Website*",
    "",
    `*Name:* ${d.name}`,
    `*Phone:* ${d.phone}`,
    d.email && `*Email:* ${d.email}`,
    d.company && `*Company:* ${d.company}`,
    d.product && `*Product:* ${d.product}`,
    d.quantity && `*Quantity:* ${d.quantity}`,
    d.message && `\n*Message:*\n${d.message}`,
  ];
  return lines.filter(Boolean).join("\n");
}

/** Enquiry form: on submit opens WhatsApp with all filled details. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(
      ["name", "phone", "email", "company", "product", "quantity", "message"].map((k) => [
        k,
        String(form.get(k) ?? "").trim(),
      ]),
    ) as Data;
    window.open(whatsappLink(buildMessage(data)), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      <div>
        <label htmlFor="cf-name" className={label}>
          Full Name <span className="text-brand-500">*</span>
        </label>
        <input id="cf-name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-phone" className={label}>
          Phone / WhatsApp <span className="text-brand-500">*</span>
        </label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          pattern="[0-9+\-\s()]{7,}"
          title="Please enter a valid phone number"
          placeholder="+91 98765 43210"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          Email
        </label>
        <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
      </div>
      <div>
        <label htmlFor="cf-company" className={label}>
          Company / Organisation
        </label>
        <input id="cf-company" name="company" autoComplete="organization" placeholder="Company name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-product" className={label}>
          Product / Category
        </label>
        <select id="cf-product" name="product" defaultValue="" className={field}>
          <option value="">General enquiry</option>
          {businessLines.map((line) => (
            <optgroup key={line.slug} label={line.name}>
              {line.categories.map((category) => (
                <option key={category.name} value={`${line.name}: ${category.name}`}>
                  {category.name}
                </option>
              ))}
            </optgroup>
          ))}
          <optgroup label="Textile machinery spares">
            {products.map((product) => (
              <option key={product.slug} value={`${product.name} (OEM ${product.oem.join(" / ")})`}>
                {product.name}
              </option>
            ))}
          </optgroup>
          <option value="Other product (details in message)">Other / not listed</option>
        </select>
      </div>
      <div>
        <label htmlFor="cf-qty" className={label}>
          Quantity
        </label>
        <input id="cf-qty" name="quantity" type="number" min={1} inputMode="numeric" placeholder="e.g. 50" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={label}>
          Message <span className="text-brand-500">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={4}
          placeholder="Share the product name, specification, quantity, destination or other details…"
          className={`${field} resize-y`}
        />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">Submitting opens WhatsApp with your details filled in.</p>
        <button
          type="submit"
          className="btn w-full bg-[#25D366] px-7 py-3.5 text-base text-white shadow-lg shadow-[#25D366]/30 hover:-translate-y-0.5 hover:bg-[#1ebe5b] sm:w-auto"
        >
          <WhatsAppIcon className="size-5" /> Send on WhatsApp
        </button>
      </div>
      {sent && (
        <p className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 sm:col-span-2" role="status">
          <CheckCircle2 className="size-5 shrink-0" /> WhatsApp opened in a new tab – just press send there to reach our team.
        </p>
      )}
    </form>
  );
}
