"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/content/schema";
import { ProductCard, minPrice, totalStock } from "@/components/ProductCard";
import { t } from "@/lib/labels";

type Sort = "featured" | "price-asc" | "price-desc" | "name-asc";

export function CollectionBrowser({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<Sort>("featured");
  const [inStock, setInStock] = useState(false);
  const [badges, setBadges] = useState<string[]>([]);

  const allBadges = useMemo(() => Array.from(new Set(products.flatMap((p) => p.badges))).sort(), [products]);

  const visible = useMemo(() => {
    let list = products.filter((p) => (!inStock || totalStock(p) > 0) && (badges.length === 0 || p.badges.some((b) => badges.includes(b))));
    if (sort === "price-asc") list = [...list].sort((a, b) => minPrice(a) - minPrice(b));
    if (sort === "price-desc") list = [...list].sort((a, b) => minPrice(b) - minPrice(a));
    if (sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, sort, inStock, badges]);

  const toggle = (b: string) => setBadges((cur) => (cur.includes(b) ? cur.filter((x) => x !== b) : [...cur, b]));
  const filtered = inStock || badges.length > 0;

  return (
    <div>
      <div className="border-line flex flex-col gap-4 border-y py-4 md:flex-row md:items-center md:justify-between">
        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="sr-only">{t("filter")}</legend>
          <label className="border-line has-[:checked]:bg-fg has-[:checked]:text-bg has-[:checked]:border-fg has-[:focus-visible]:outline-primary inline-flex min-h-10 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2">
            <input type="checkbox" className="sr-only" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
            {t("filterInStock")}
          </label>
          {allBadges.map((b) => (
            <label
              key={b}
              className="border-line has-[:checked]:bg-fg has-[:checked]:text-bg has-[:checked]:border-fg has-[:focus-visible]:outline-primary inline-flex min-h-10 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
            >
              <input type="checkbox" className="sr-only" checked={badges.includes(b)} onChange={() => toggle(b)} />
              {b}
            </label>
          ))}
          {filtered && (
            <button
              type="button"
              className="link-underline ml-1 text-sm"
              onClick={() => {
                setInStock(false);
                setBadges([]);
              }}
            >
              {t("clearFilters")}
            </button>
          )}
        </fieldset>
        <div className="flex items-center justify-between gap-4 md:justify-end">
          <p className="text-muted text-sm tabular-nums" aria-live="polite">
            {t("productsCount", { n: visible.length })}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-muted">{t("sortBy")}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="border-line rounded-brand bg-bg min-h-10 border py-2 pr-8 pl-3 text-sm"
            >
              <option value="featured">{t("sortFeatured")}</option>
              <option value="price-asc">{t("sortPriceAsc")}</option>
              <option value="price-desc">{t("sortPriceDesc")}</option>
              <option value="name-asc">{t("sortNameAsc")}</option>
            </select>
          </label>
        </div>
      </div>
      {visible.length === 0 ? (
        <p className="text-muted py-24 text-center">{t(products.length === 0 ? "comingSoon" : "noProducts")}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 pt-10 md:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
          {visible.map((p, i) => (
            <li key={p.id}>
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
