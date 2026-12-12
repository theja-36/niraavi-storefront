"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/content/schema";
import { commerce } from "@/lib/content";
import { asset } from "@/lib/asset";
import { addToCart, externalProductUrl, openCart, useCart } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { t } from "@/lib/labels";
import { Price } from "@/components/Price";
import { QtyStepper } from "@/components/Cart";

export function BuyBox({ product }: { product: Product }) {
  const hasVariants = product.variants.length > 0;
  const firstAvailable = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const [variantId, setVariantId] = useState<string | null>(hasVariants ? firstAvailable.id : null);
  const [qty, setQtyState] = useState(1);
  const [showSticky, setShowSticky] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { lines } = useCart();

  const variant = product.variants.find((v) => v.id === variantId) ?? null;
  const price = variant ? variant.price : product.price;
  const compareAt = variant ? variant.compareAtPrice : product.compareAtPrice;
  const stock = variant ? variant.stock : product.stock;
  const inCart = lines.find((l) => l.productId === product.id && l.variantId === variantId)?.qty ?? 0;
  const available = Math.max(0, stock - inCart);
  const soldOut = stock === 0;
  const q = Math.max(1, Math.min(qty, Math.max(1, available)));
  const external = externalProductUrl(product, variantId, q);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setShowSticky(el.getBoundingClientRect().bottom < 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const add = () => {
    if (soldOut || available === 0) return;
    const added = addToCart(product.id, variantId, q);
    if (added > 0) {
      openCart(`${t("added")}: ${product.name}${variant ? `, ${variant.name}` : ""} × ${added}`);
      setQtyState(1);
    }
  };

  const stockLine = soldOut
    ? t("outOfStock")
    : stock <= commerce.lowStockThreshold
      ? t("onlyLeft", { n: stock })
      : t("inStock");

  const buttonLabel = soldOut ? t("soldOut") : `${t("addToCart")} · ${formatMoney(price * q)}`;

  return (
    <div>
      <div className="mt-5">
        <Price price={price} compareAt={compareAt} size="lg" showSaving />
      </div>

      {hasVariants && (
        <fieldset className="mt-8">
          <legend className="mb-3 text-sm font-medium">
            {product.variantLabel ?? "Option"}: <span className="text-muted font-normal">{variant?.name}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <label
                key={v.id}
                className={`border-line rounded-brand has-[:checked]:border-fg has-[:checked]:ring-fg has-[:focus-visible]:outline-primary relative inline-flex min-h-12 cursor-pointer flex-col justify-center border px-4 py-2 text-sm transition has-[:checked]:ring-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${v.stock === 0 ? "text-muted" : ""}`}
              >
                <input
                  type="radio"
                  name={`variant-${product.id}`}
                  value={v.id}
                  checked={v.id === variantId}
                  onChange={() => {
                    setVariantId(v.id);
                    setQtyState(1);
                  }}
                  className="sr-only"
                />
                <span className={v.stock === 0 ? "line-through" : ""}>{v.name}</span>
                <span className="text-muted text-xs">
                  {formatMoney(v.price)}
                  {v.stock === 0 && ` · ${t("soldOut")}`}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <p className="mt-6 flex items-center gap-2 text-sm" aria-live="polite">
        <span
          aria-hidden="true"
          className={`inline-block h-2 w-2 rounded-full ${soldOut ? "bg-muted" : stock <= commerce.lowStockThreshold ? "bg-accent" : "bg-primary"}`}
        />
        {stockLine}
      </p>

      <div className="mt-4 flex gap-3">
        <QtyStepper value={q} max={Math.max(1, available)} onChange={(n) => setQtyState(n)} label={t("quantity")} />
        <button
          ref={buttonRef}
          type="button"
          onClick={add}
          disabled={soldOut || available === 0}
          className="btn btn-primary flex-1"
        >
          {buttonLabel}
        </button>
      </div>
      {external && !soldOut && (
        <a href={external} className="btn btn-outline mt-3 w-full">
          {t("buyOnStore")}
        </a>
      )}

      <div
        className={`border-line bg-bg/95 fixed inset-x-0 bottom-0 z-30 border-t px-4 py-3 backdrop-blur-sm transition-transform duration-300 md:hidden ${showSticky ? "translate-y-0" : "pointer-events-none translate-y-full"}`}
        aria-hidden={!showSticky}
        inert={!showSticky}
      >
        <div className="flex items-center gap-3">
          <img src={asset(product.images[0].src)} alt="" width={48} height={60} className="bg-surface rounded-brand h-14 w-11 object-cover" />
          <div className="min-w-0 flex-1">
            <p className="font-display truncate text-base leading-tight">{product.name}</p>
            <p className="text-muted truncate text-xs">
              {variant ? `${variant.name} · ` : ""}
              {formatMoney(price)}
            </p>
          </div>
          <button type="button" onClick={add} disabled={soldOut || available === 0} className="btn btn-primary min-h-11 px-5">
            {soldOut ? t("soldOut") : t("addToCart")}
          </button>
        </div>
      </div>
    </div>
  );
}
