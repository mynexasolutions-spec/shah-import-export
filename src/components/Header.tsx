"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, LayoutGrid, Menu, Phone, Send, X } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppFab";
import Logo from "./Logo";
import { lockScroll, scrollToTop, unlockScroll } from "@/lib/scroll";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { businessLines } from "@/lib/catalog";

/** Small square product thumbnail used in the Products menus. */
function Thumb({ src, size = "size-11" }: { src: string; size?: string }) {
  return (
    <span
      className={`relative ${size} shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#eef2f6_80%)]`}
    >
      <Image src={src} alt="" fill sizes="48px" className="object-contain p-1 mix-blend-multiply" />
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Freeze the page behind the mobile menu (works on iOS Safari too).
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const close = () => window.innerWidth >= 1024 && setOpen(false); // resized to desktop
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("resize", close);
      unlockScroll();
    };
  }, [open]);

  /** Clicking "Home" while already on Home → smooth-scroll to the top. */
  const onHomeClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      scrollToTop();
    }
  };

  const isActive = (link: (typeof navLinks)[number]) =>
    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
          scrolled ? "shadow-[0_6px_24px_-12px_rgb(13_27_42/0.35)]" : ""
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex xl:gap-10" aria-label="Main">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className="group relative">
                  <Link
                    href={link.href}
                    className={`relative flex items-center gap-1 py-6 text-base font-semibold transition-colors hover:text-brand-500 ${
                      isActive(link) ? "text-brand-500" : "text-navy-900"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="size-4 transition-transform group-hover:rotate-180" />
                    {isActive(link) && <span className="absolute inset-x-0 bottom-4 h-0.5 rounded-full bg-brand-500" />}
                  </Link>
                  <div className="invisible absolute top-full left-1/2 max-h-[70vh] w-80 -translate-x-1/2 translate-y-2 overflow-y-auto rounded-2xl border border-slate-100 bg-white p-2 opacity-0 shadow-card transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <Link
                      href="/products"
                      className="group/item mb-1 flex items-center gap-3 rounded-xl bg-navy-900 p-2 pr-3 text-white transition-colors hover:bg-brand-500"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/10">
                        <LayoutGrid className="size-5" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-base font-semibold">All Business Lines</span>
                        <span className="block text-sm text-white/70">Browse our full portfolio</span>
                      </span>
                      <ChevronRight className="size-4 transition-transform group-hover/item:translate-x-0.5" />
                    </Link>
                    {businessLines.map((line) => (
                      <Link
                        key={line.slug}
                        href={`/products#${line.slug}`}
                        className="group/item flex items-center gap-3 rounded-xl p-2 pr-3 text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-600"
                      >
                        <Thumb src={line.image} />
                        <span className="flex-1">
                          <span className="block text-base font-semibold">{line.name}</span>
                          <span className="block text-sm text-slate-500">
                            {line.categories.length} categories
                          </span>
                        </span>
                        <ChevronRight className="size-4 text-slate-300 transition-all group-hover/item:translate-x-0.5 group-hover/item:text-brand-500" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => onHomeClick(e, link.href)}
                  className={`relative py-6 text-base font-semibold transition-colors hover:text-brand-500 ${
                    isActive(link) ? "text-brand-500" : "text-navy-900"
                  }`}
                >
                  {link.label}
                  {isActive(link) && <span className="absolute inset-x-0 bottom-4 h-0.5 rounded-full bg-brand-500" />}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-primary hidden sm:inline-flex">
              Get a Quote <Send className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-full text-navy-900 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <div
          className={`absolute inset-0 bg-navy-950/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 flex h-dvh w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[72px] items-center justify-between border-b border-slate-100 px-5">
            <Logo onNavigate={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-11 place-items-center rounded-full hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X className="size-6" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto overscroll-contain px-5 py-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <div key={link.label} className="border-b border-slate-100">
                <Link
                  href={link.href}
                  onClick={(e) => onHomeClick(e, link.href)}
                  className={`block py-4 text-base font-semibold ${isActive(link) ? "text-brand-500" : "text-navy-900"}`}
                >
                  {link.label}
                </Link>
                {link.dropdown && (
                  <div className="grid grid-cols-2 gap-2 pb-4">
                    {businessLines.map((line) => (
                      <Link
                        key={line.slug}
                        href={`/products#${line.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex min-h-12 items-center gap-2.5 rounded-xl border border-slate-100 bg-white p-1.5 pr-2 text-sm leading-tight font-semibold text-slate-700 active:bg-brand-50"
                      >
                        <Thumb src={line.image} size="size-10" />
                        {line.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="space-y-3 border-t border-slate-100 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-2 gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener"
                className="btn bg-[#25D366] px-3 text-white hover:bg-[#1ebe5b]"
              >
                <WhatsAppIcon className="size-5" /> WhatsApp
              </a>
              <a
                href={`tel:${site.contacts[0].tel}`}
                className="btn border border-navy-900/15 px-3 text-navy-900 hover:border-brand-500 hover:text-brand-600"
              >
                <Phone className="size-5" /> Call Now
              </a>
            </div>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
              Get a Quote <Send className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
