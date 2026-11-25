import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  image: string;
  crumbs: { label: string; href?: string }[];
  children?: React.ReactNode;
};

/** Dark, image-backed hero used by inner pages (About, Contact). */
export default function PageHero({ eyebrow, title, highlight, subtitle, image, crumbs, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-0 -z-20 lg:left-auto lg:w-[65%]">
        <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 65vw, 100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900/85 to-navy-900/95 lg:bg-gradient-to-r lg:from-navy-900 lg:from-35% lg:via-navy-900/75 lg:to-navy-900/10" />
      <div className="container-x flex min-h-[420px] flex-col justify-center py-16 sm:min-h-[460px]">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-300">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-4 text-slate-500" />}
              {c.href ? (
                <Link href={c.href} className="hover:text-brand-400">
                  {c.label}
                </Link>
              ) : (
                <span className="font-semibold text-white">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <div className="max-w-2xl animate-fade-up">
          <p className="eyebrow flex items-center gap-3">
            {eyebrow} <span className="h-px w-16 bg-brand-500" />
          </p>
          <h1 className="mt-4 text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {title} {highlight && <span className="text-brand-500">{highlight}</span>}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">{subtitle}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
