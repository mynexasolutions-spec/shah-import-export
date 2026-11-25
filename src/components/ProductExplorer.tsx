"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Filter,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  Send,
  SlidersHorizontal,
  X,
} from "lucide-react";
import ProductCard from "./ProductCard";
import { applications, categories, categoryName, products } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

const PAGE_SIZE = 9;

type Sort = "latest" | "az" | "za";

export default function ProductExplorer() {
  const params = useSearchParams();
  const raw = params.get("category");
  const initial = raw && categories.some((c) => c.slug === raw) ? raw : null;
  // Re-mount when the category in the URL changes (e.g. from the header dropdown).
  return <Explorer key={initial ?? "all"} initialCategory={initial} />;
}

function Explorer({ initialCategory }: { initialCategory: string | null }) {
  const [query, setQuery] = useState("");
  const [cats, setCats] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [apps, setApps] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("latest");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Arriving with ?category=… (category card, header dropdown, home page) → jump to the list.
  useEffect(() => {
    if (!initialCategory) return;
    const t = window.setTimeout(() => {
      document.getElementById("all-products")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [initialCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (apps.length && !apps.some((a) => p.applications.includes(a))) return false;
      if (!q) return true;
      return [p.name, ...p.oem, ...p.tags, categoryName(p.category)].join(" ").toLowerCase().includes(q);
    });
    return list.sort((a, b) =>
      sort === "az" ? a.name.localeCompare(b.name) : sort === "za" ? b.name.localeCompare(a.name) : a.order - b.order,
    );
  }, [query, cats, apps, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const activeCount = cats.length + apps.length + (query ? 1 : 0);

  const toggle = (list: string[], set: (v: string[]) => void, value: string) => {
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
    setPage(1);
  };

  const clear = () => {
    setQuery("");
    setCats([]);
    setApps([]);
    setPage(1);
  };

  const goTo = (n: number) => {
    setPage(n);
    document.getElementById("all-products")?.scrollIntoView({ behavior: "smooth" });
  };

  const heading = cats.length === 1 ? categoryName(cats[0]) : "All Products";

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      {/* ───── Sidebar ───── */}
      <aside className="space-y-6">
        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-base font-bold text-navy-900 shadow-card lg:hidden"
          aria-expanded={filtersOpen}
          aria-controls="filters-panel"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-brand-500" /> Filters
            {activeCount > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-brand-500 text-xs text-white">
                {activeCount}
              </span>
            )}
          </span>
          {filtersOpen ? <X className="size-4" /> : <Filter className="size-4" />}
        </button>

        <div
          id="filters-panel"
          className={`${filtersOpen ? "block" : "hidden"} rounded-2xl border border-slate-100 bg-white p-5 shadow-card lg:block`}
        >
          <h3 className="hidden items-center gap-2 text-lg font-extrabold text-navy-900 lg:flex">
            <Filter className="size-5" /> Filter Products
          </h3>

          <label className="mt-0 block lg:mt-5" htmlFor="product-search">
            <span className="text-base font-bold text-navy-900">Search Product</span>
            <span className="relative mt-2 block">
              <input
                id="product-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Name or OEM number"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-10 pl-3 text-base outline-none placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
              />
              <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500" />
            </span>
          </label>

          <fieldset className="mt-6">
            <legend className="text-base font-bold text-navy-900">Product Category</legend>
            <div className="mt-3 space-y-2">
              <Check
                label="All Products"
                count={products.length}
                checked={cats.length === 0}
                onChange={() => {
                  setCats([]);
                  setPage(1);
                }}
              />
              {categories.map((c) => (
                <Check
                  key={c.slug}
                  label={c.name}
                  count={products.filter((p) => p.category === c.slug).length}
                  checked={cats.includes(c.slug)}
                  onChange={() => toggle(cats, setCats, c.slug)}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="text-base font-bold text-navy-900">Application</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
              {applications.map((a) => (
                <Check
                  key={a}
                  label={a}
                  count={products.filter((p) => p.applications.includes(a)).length}
                  checked={apps.includes(a)}
                  onChange={() => toggle(apps, setApps, a)}
                />
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={clear}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-brand-500 py-2.5 text-base font-semibold text-brand-500 transition-colors hover:bg-brand-500 hover:text-white"
          >
            <RotateCcw className="size-4" /> Clear Filters
          </button>
        </div>

        <div className="relative hidden overflow-hidden rounded-2xl bg-navy-900 p-6 text-white shadow-card lg:block">
          <span className="absolute -top-10 -right-10 size-32 rounded-full border-[18px] border-white/5" />
          <FileText className="size-10 text-brand-500" strokeWidth={1.4} />
          <h3 className="mt-4 text-2xl leading-tight font-extrabold">
            Need a <span className="text-brand-500">Specific Part?</span>
          </h3>
          <p className="mt-3 text-base text-slate-300">Share your requirement and get a quick quote from our team.</p>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-primary mt-5">
            Get a Quote <Send className="size-4" />
          </a>
        </div>
      </aside>

      {/* ───── Results ───── */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            {heading} <span className="text-brand-500">({filtered.length})</span>
          </h2>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-base text-slate-600">
              <span className="hidden sm:inline">Sort By:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base font-medium text-navy-900 outline-none focus:border-brand-500"
              >
                <option value="latest">Latest</option>
                <option value="az">Name: A – Z</option>
                <option value="za">Name: Z – A</option>
              </select>
            </label>
            <div className="flex overflow-hidden rounded-lg border border-slate-200">
              <ViewBtn active={view === "grid"} onClick={() => setView("grid")} label="Grid view">
                <LayoutGrid className="size-4" />
              </ViewBtn>
              <ViewBtn active={view === "list"} onClick={() => setView("list")} label="List view">
                <List className="size-4" />
              </ViewBtn>
            </div>
          </div>
        </div>

        {activeCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {cats.map((c) => (
              <Pill key={c} label={categoryName(c)} onRemove={() => toggle(cats, setCats, c)} />
            ))}
            {apps.map((a) => (
              <Pill key={a} label={a} onRemove={() => toggle(apps, setApps, a)} />
            ))}
            {query && <Pill label={`“${query}”`} onRemove={() => setQuery("")} />}
            <button type="button" onClick={clear} className="text-sm font-semibold text-brand-600 hover:underline">
              Clear all
            </button>
          </div>
        )}

        {visible.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
            <p className="font-bold text-navy-900">No products match your filters.</p>
            <p className="mt-1 text-base text-slate-600">
              Try clearing filters — or ask us, we can source parts that are not listed.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={clear} className="btn-outline">
                Clear Filters
              </button>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-primary">
                Ask for this part
              </a>
            </div>
          </div>
        ) : view === "grid" ? (
          <div className="mt-6 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 xl:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {visible.map((p) => (
              <ProductCard key={p.slug} product={p} layout="list" />
            ))}
          </div>
        )}

        {pages > 1 && (
          <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
            <PageBtn disabled={current === 1} onClick={() => goTo(current - 1)} label="Previous page">
              <ChevronLeft className="size-4" />
            </PageBtn>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <PageBtn key={n} active={n === current} onClick={() => goTo(n)} label={`Page ${n}`}>
                {n}
              </PageBtn>
            ))}
            <PageBtn disabled={current === pages} onClick={() => goTo(current + 1)} label="Next page">
              <ChevronRight className="size-4" />
            </PageBtn>
          </nav>
        )}

        {/* Mobile quote card */}
        <div className="mt-10 rounded-2xl bg-navy-900 p-6 text-white lg:hidden">
          <h3 className="text-xl font-extrabold">
            Need a <span className="text-brand-500">Specific Part?</span>
          </h3>
          <p className="mt-2 text-base text-slate-300">Share your requirement and get a quick quote from our team.</p>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-primary mt-4">
            Get a Quote <Send className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

function Check({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-base text-slate-700 hover:text-navy-900">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4 shrink-0 cursor-pointer rounded accent-brand-500"
      />
      <span>
        {label} <span className="text-slate-400">({count})</span>
      </span>
    </label>
  );
}

function ViewBtn({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={`grid size-9 place-items-center transition-colors ${
        active ? "bg-brand-500 text-white" : "bg-white text-slate-600 hover:text-brand-500"
      }`}
    >
      {children}
    </button>
  );
}

function PageBtn({
  active,
  disabled,
  onClick,
  label,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`grid size-9 place-items-center rounded-lg border text-base font-semibold transition-colors disabled:opacity-40 ${
        active
          ? "border-brand-500 bg-brand-500 text-white"
          : "border-slate-200 bg-white text-navy-900 hover:border-brand-500 hover:text-brand-500"
      }`}
    >
      {children}
    </button>
  );
}

function Pill({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 py-1 pr-1.5 pl-3 text-sm font-semibold text-brand-600">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="grid size-4 place-items-center rounded-full hover:bg-brand-100"
      >
        <X className="size-3" />
      </button>
    </span>
  );
}
