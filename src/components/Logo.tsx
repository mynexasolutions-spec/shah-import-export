"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2 } from "lucide-react";
import { scrollToTop } from "@/lib/scroll";

type Props = { dark?: boolean; onNavigate?: () => void };

/** Brand logo → Home. Already on Home: smooth-scroll to the very top. */
export default function Logo({ dark = false, onNavigate }: Props) {
  const pathname = usePathname();

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();
    if (pathname === "/") {
      e.preventDefault();
      scrollToTop();
      if (window.location.hash || window.location.search) window.history.replaceState(null, "", "/");
    }
  }

  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex shrink-0 items-center gap-2.5"
      aria-label="Shah Global Trade – Home"
    >
      <span className={`grid size-11 place-items-center rounded-full ${dark ? "bg-white" : "bg-navy-900"}`}>
        <Globe2 className={`size-6 ${dark ? "text-brand-700" : "text-white"}`} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-tight ${dark ? "text-white" : "text-navy-900"}`}>
          SHAH
        </span>
        <span className="block text-[11px] font-bold tracking-[0.12em] text-brand-700">GLOBAL TRADE</span>
      </span>
    </Link>
  );
}
