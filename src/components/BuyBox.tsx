"use client";

import { useState } from "react";
import { Minus, Phone, Plus } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppFab";
import { productEnquiry, type Product } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

/** Quantity picker + "Buy on WhatsApp" for the product detail page. */
export default function BuyBox({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const set = (n: number) => setQty(Math.max(1, Math.min(99999, Math.floor(n) || 1)));

  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-base font-semibold text-navy-900">Quantity</span>
        <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white">
          <button
            type="button"
            onClick={() => set(qty - 1)}
            aria-label="Decrease quantity"
            className="grid size-11 place-items-center text-navy-900 hover:bg-slate-100 disabled:opacity-40"
            disabled={qty <= 1}
          >
            <Minus className="size-4" />
          </button>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => set(Number(e.target.value))}
            aria-label="Quantity"
            className="h-11 w-16 border-x border-slate-200 text-center text-base font-bold text-navy-900 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={() => set(qty + 1)}
            aria-label="Increase quantity"
            className="grid size-11 place-items-center text-navy-900 hover:bg-slate-100"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <a
          href={whatsappLink(productEnquiry(product, qty))}
          target="_blank"
          rel="noopener"
          className="btn bg-[#25D366] py-3.5 text-base text-white shadow-lg shadow-[#25D366]/30 hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
        >
          <WhatsAppIcon className="size-5" /> Buy on WhatsApp
        </a>
        <a href={`tel:${site.contacts[0].tel}`} className="btn border border-navy-900/15 bg-white py-3.5 text-base text-navy-900 hover:border-brand-500 hover:text-brand-600">
          <Phone className="size-5" /> Call Now
        </a>
      </div>
      <p className="mt-3 text-sm text-slate-500">Our team will share price &amp; availability on WhatsApp.</p>
    </div>
  );
}
