"use client";

import { useMemo, useSyncExternalStore } from "react";
import { commerce, getProductById, site } from "@/lib/content";
import { fill } from "@/lib/format";
import type { Product, Variant } from "@/content/schema";

export type CartLine = { productId: string; variantId: string | null; qty: number };
export type ResolvedLine = CartLine & {
  key: string;
  product: Product;
  variant: Variant | null;
  unitPrice: number;
  maxQty: number;
  lineTotal: number;
};

const STORAGE_KEY = `tk-store-cart:${site.brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function stockFor(productId: string, variantId: string | null): number {
  const p = getProductById(productId);
  if (!p) return 0;
  if (p.variants.length === 0) return p.stock;
  const v = p.variants.find((x) => x.id === variantId);
  return v ? v.stock : 0;
}

function sanitize(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return EMPTY;
  const out: CartLine[] = [];
  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    const l = raw as Partial<CartLine>;
    if (typeof l.productId !== "string" || typeof l.qty !== "number") continue;
    const variantId = typeof l.variantId === "string" ? l.variantId : null;
    const max = stockFor(l.productId, variantId);
    const qty = Math.min(Math.max(1, Math.floor(l.qty)), max);
    if (qty > 0) out.push({ productId: l.productId, variantId, qty });
  }
  return out;
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    lines = sanitize(JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]"));
  } catch {
    lines = EMPTY;
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable (private mode): cart still works for this page view */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      loaded = false;
      load();
      listeners.forEach((l) => l());
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return lines;
}
const getServerSnapshot = () => EMPTY;

export function addToCart(productId: string, variantId: string | null, qty: number): number {
  load();
  const max = stockFor(productId, variantId);
  const existing = lines.find((l) => l.productId === productId && l.variantId === variantId);
  const current = existing?.qty ?? 0;
  const nextQty = Math.min(current + qty, max);
  if (nextQty <= 0) return 0;
  commit(
    existing
      ? lines.map((l) => (l === existing ? { ...l, qty: nextQty } : l))
      : [...lines, { productId, variantId, qty: nextQty }],
  );
  return nextQty - current;
}

export function setQty(productId: string, variantId: string | null, qty: number) {
  load();
  const max = stockFor(productId, variantId);
  const q = Math.min(Math.max(0, Math.floor(qty)), max);
  commit(
    q === 0
      ? lines.filter((l) => !(l.productId === productId && l.variantId === variantId))
      : lines.map((l) => (l.productId === productId && l.variantId === variantId ? { ...l, qty: q } : l)),
  );
}

export function removeLine(productId: string, variantId: string | null) {
  setQty(productId, variantId, 0);
}

export function useCart() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => {
    const resolved: ResolvedLine[] = [];
    for (const l of raw) {
      const product = getProductById(l.productId);
      if (!product) continue;
      const variant = product.variants.find((v) => v.id === l.variantId) ?? null;
      const unitPrice = variant ? variant.price : product.price;
      resolved.push({
        ...l,
        key: `${l.productId}:${l.variantId ?? ""}`,
        product,
        variant,
        unitPrice,
        maxQty: stockFor(l.productId, l.variantId),
        lineTotal: unitPrice * l.qty,
      });
    }
    const subtotal = Math.round(resolved.reduce((s, l) => s + l.lineTotal, 0) * 100) / 100;
    const count = resolved.reduce((s, l) => s + l.qty, 0);
    return { lines: resolved, subtotal, count };
  }, [raw]);
}

/* ---------------- drawer UI state ---------------- */

type UiState = { open: boolean; announcement: string };
let ui: UiState = { open: false, announcement: "" };
const uiListeners = new Set<() => void>();
const SERVER_UI: UiState = { open: false, announcement: "" };

function setUi(patch: Partial<UiState>) {
  ui = { ...ui, ...patch };
  uiListeners.forEach((l) => l());
}
export function openCart(announcement = "") {
  setUi({ open: true, announcement });
}
export function closeCart() {
  setUi({ open: false });
}
export function useCartUi() {
  return useSyncExternalStore(
    (l) => {
      uiListeners.add(l);
      return () => uiListeners.delete(l);
    },
    () => ui,
    () => SERVER_UI,
  );
}

/* ---------------- checkout ---------------- */

/** mode "tk": hands the bag to Theja's Kingdom's hosted cart and checkout through the store API (cart → one-time checkout address).
 *  Prices, tax, delivery and payment are decided there, never here. Returns an error message, or navigates away. */
export async function tkCheckout(cart: CartLine[]): Promise<string | null> {
  const api = commerce.checkout.storeApi;
  if (commerce.checkout.mode !== "tk" || !api || cart.length === 0) return "Your bag is empty.";
  try {
    const items = cart.map((l) => ({ product: l.productId, variant: l.variantId, qty: l.qty }));
    const r = await fetch(`${api}cart`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items }) });
    const j = (await r.json()) as { cart?: { token?: string } };
    if (!r.ok || !j.cart?.token) return "The checkout could not be started. Please try again.";
    const c = await fetch(`${api}checkout`, { method: "POST", headers: { "X-Cart-Token": j.cart.token } });
    const u = (await c.json()) as { url?: string; error?: string };
    if (!c.ok || typeof u.url !== "string" || !u.url.startsWith("/")) return u.error || "The checkout could not be started. Please try again.";
    window.location.assign(u.url);
    return null;
  } catch {
    return "The checkout could not be reached. Please try again.";
  }
}

export function externalProductUrl(product: Product, variantId: string | null, qty: number): string | null {
  const tpl = commerce.checkout.productUrlTemplate;
  if (commerce.checkout.mode !== "external" || !tpl) return null;
  return fill(tpl, {
    id: encodeURIComponent(product.id),
    slug: encodeURIComponent(product.slug),
    variant: encodeURIComponent(variantId ?? ""),
    qty,
  });
}

export function externalCartUrl(cart: CartLine[]): string | null {
  const tpl = commerce.checkout.cartUrlTemplate;
  if (commerce.checkout.mode !== "external" || !tpl || cart.length === 0) return null;
  const items = cart.map((l) => `${encodeURIComponent(l.productId)}:${encodeURIComponent(l.variantId ?? "")}:${l.qty}`).join(",");
  return fill(tpl, { items });
}
