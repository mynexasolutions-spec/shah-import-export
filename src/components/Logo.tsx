"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
      aria-label="Shah Import Export – Home"
    >
      <span className={`grid size-11 place-items-center rounded-full ${dark ? "bg-white" : ""}`}>
        <Image src="/images/site/logo-mark.png" alt="" width={44} height={44} className="size-11" priority />
      </span>
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-tight ${dark ? "text-white" : "text-navy-900"}`}>
          SHAH
        </span>
        <span className="block text-[13px] font-bold tracking-wide text-brand-500">IMPORT EXPORT</span>
      </span>
    </Link>
  );
}
