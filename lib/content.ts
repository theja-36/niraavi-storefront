import siteJson from "@/content/site.json";
import commerceJson from "@/content/commerce.json";
import collectionsJson from "@/content/collections.json";
import productsJson from "@/content/products.json";
import pagesJson from "@/content/pages.json";
import type { CommerceContent, Collection, PagesContent, Product, SiteContent } from "@/content/schema";

export const site = siteJson as SiteContent;
export const commerce = commerceJson as CommerceContent;
export const collections = collectionsJson as Collection[];
export const products = productsJson as Product[];
export const pages = pagesJson as PagesContent;

export const ALL_SLUG = "all";

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}
export function productsIn(slug: string): Product[] {
  return slug === ALL_SLUG ? products : products.filter((p) => p.collections.includes(slug));
}
export function relatedProducts(p: Product, n = 4): Product[] {
  const scored = products
    .filter((x) => x.id !== p.id)
    .map((x) => ({ x, s: x.collections.filter((c) => p.collections.includes(c)).length }))
    .sort((a, b) => b.s - a.s);
  return scored.slice(0, n).map((s) => s.x);
}
