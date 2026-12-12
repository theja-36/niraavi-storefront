"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Search } from "lucide-react";
import type { Product } from "@/content/schema";
import { collections } from "@/lib/content";
import { ProductCard } from "@/components/ProductCard";
import { t } from "@/lib/labels";

/* The query lives in the URL (?q=) so results can be shared and survive reloads. */
const listeners = new Set<() => void>();
function subscribe(l: () => void) {
  listeners.add(l);
  window.addEventListener("popstate", l);
  return () => {
    listeners.delete(l);
    window.removeEventListener("popstate", l);
  };
}
const getQuery = () => new URLSearchParams(window.location.search).get("q") ?? "";
function setQuery(q: string) {
  const url = new URL(window.location.href);
  if (q) url.searchParams.set("q", q);
  else url.searchParams.delete("q");
  window.history.replaceState(window.history.state, "", url);
  listeners.forEach((l) => l());
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function SearchView({ products }: { products: Product[] }) {
  const q = useSyncExternalStore(subscribe, getQuery, () => "");
  const index = useMemo(
    () =>
      products.map((p) => ({
        p,
        text: norm(
          [p.name, p.subtitle, p.description, ...p.badges, ...p.collections.map((c) => collections.find((x) => x.slug === c)?.title ?? c), ...p.variants.map((v) => v.name), ...p.sections.map((s) => s.body)].join(" "),
        ),
        name: norm(`${p.name} ${p.subtitle}`),
      })),
    [products],
  );
  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index
      .filter((e) => terms.every((term) => e.text.includes(term)))
      .sort((a, b) => Number(terms.some((x) => b.name.includes(x))) - Number(terms.some((x) => a.name.includes(x))))
      .map((e) => e.p);
  }, [q, index]);

  return (
    <div className="container-x pt-10 pb-24 md:pt-16">
      <h1 className="text-5xl md:text-7xl">{t("search")}</h1>
      <form role="search" className="relative mt-8 max-w-2xl" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search-input" className="sr-only">
          {t("search")}
        </label>
        <Search size={20} strokeWidth={1.5} className="text-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" aria-hidden="true" />
        <input
          id="search-input"
          type="search"
          value={q}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          autoComplete="off"
          className="field min-h-14 pl-12 text-lg"
        />
      </form>
      <p className="text-muted mt-6 text-sm" aria-live="polite">
        {!q.trim() ? t("searchPrompt") : results.length ? t("searchResults", { n: results.length, q: q.trim() }) : t("searchEmpty", { q: q.trim() })}
      </p>
      {results.length > 0 && (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {results.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
