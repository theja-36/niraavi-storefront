"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Minus, Plus, X } from "lucide-react";
import { commerce } from "@/lib/content";
import { asset } from "@/lib/asset";
import { closeCart, externalCartUrl, externalProductUrl, removeLine, setQty, tkCheckout, useCart, useCartUi, type ResolvedLine } from "@/lib/cart";
import { fill, formatMoney } from "@/lib/format";
import { t } from "@/lib/labels";

export function QtyStepper({
  value,
  max,
  onChange,
  label,
  size = "md",
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const h = size === "sm" ? "h-9" : "h-12";
  const w = size === "sm" ? "w-9" : "w-11";
  return (
    <div className={`border-line rounded-brand inline-flex items-center border ${h}`} role="group" aria-label={label}>
      <button
        type="button"
        className={`${w} flex h-full items-center justify-center disabled:opacity-35`}
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
      >
        <Minus size={14} aria-hidden="true" />
      </button>
      <span className="min-w-8 text-center text-sm tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`${w} flex h-full items-center justify-center disabled:opacity-35`}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus size={14} aria-hidden="true" />
      </button>
    </div>
  );
}

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const threshold = commerce.shipping.freeThreshold;
  if (!threshold) return null;
  const remaining = Math.max(0, threshold - subtotal);
  const pct = Math.min(100, (subtotal / threshold) * 100);
  return (
    <div>
      <p className="text-sm">
        {remaining > 0
          ? fill(commerce.shipping.progressMessage, { amount: formatMoney(Math.round(remaining * 100) / 100) })
          : commerce.shipping.unlockedMessage}
      </p>
      <div
        className="bg-line mt-2.5 h-1.5 overflow-hidden rounded-full"
        role="progressbar"
        aria-label={t("freeShippingLabel")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
      >
        <div className="bg-primary h-full rounded-full transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function CartLineRow({ line, compact = false, onNavigate }: { line: ResolvedLine; compact?: boolean; onNavigate?: () => void }) {
  const img = line.product.images[0];
  const ext = externalProductUrl(line.product, line.variantId, line.qty);
  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/products/${line.product.slug}`}
        onClick={onNavigate}
        className={`bg-surface rounded-brand block shrink-0 overflow-hidden ${compact ? "w-20" : "w-24 md:w-28"}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <img src={asset(img.src)} alt="" width={240} height={300} className="aspect-[4/5] h-auto w-full object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/products/${line.product.slug}`} onClick={onNavigate} className="font-display text-lg leading-snug hover:underline">
              {line.product.name}
            </Link>
            {line.variant && <p className="text-muted mt-0.5 text-sm">{line.variant.name}</p>}
          </div>
          <p className="text-[0.9375rem] font-medium tabular-nums">{formatMoney(line.lineTotal)}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <QtyStepper
            size="sm"
            value={line.qty}
            max={line.maxQty}
            label={`${t("quantity")}: ${line.product.name}`}
            onChange={(n) => setQty(line.productId, line.variantId, n)}
          />
          <div className="flex items-center gap-4 text-sm">
            {ext && (
              <a href={ext} className="link-underline">
                {t("buyOnStore")}
              </a>
            )}
            <button type="button" className="text-muted hover:text-fg link-underline" onClick={() => removeLine(line.productId, line.variantId)}>
              {t("remove")}
              <span className="sr-only"> {line.product.name}</span>
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}

export function CheckoutBlock({ size = "md" }: { size?: "md" | "lg" }) {
  const { lines, subtotal } = useCart();
  const [demoShown, setDemoShown] = useState(false);
  const [tkMsg, setTkMsg] = useState("");
  const [tkBusy, setTkBusy] = useState(false);
  const cartUrl = externalCartUrl(lines);
  const mode = commerce.checkout.mode;
  return (
    <div className={size === "lg" ? "space-y-5" : "space-y-4"}>
      <div className="flex items-baseline justify-between">
        <span className="text-[0.9375rem]">{t("subtotal")}</span>
        <span className={`font-medium tabular-nums ${size === "lg" ? "text-2xl" : "text-xl"}`}>{formatMoney(subtotal)}</span>
      </div>
      {(commerce.taxNote || commerce.checkout.note) && (
        <p className="text-muted text-sm">{[commerce.taxNote, commerce.checkout.note].filter(Boolean).join(" ")}</p>
      )}
      {mode === "tk" ? (
        <>
          <button type="button" className="btn btn-primary w-full" disabled={tkBusy || lines.length === 0} aria-describedby="checkout-tk"
            onClick={async () => { setTkBusy(true); setTkMsg(""); const err = await tkCheckout(lines); if (err) { setTkMsg(err); setTkBusy(false); } }}>
            {commerce.checkout.buttonLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <p id="checkout-tk" role="status" className={tkMsg ? "bg-surface rounded-brand p-4 text-sm leading-relaxed" : "sr-only"}>{tkMsg}</p>
        </>
      ) : mode === "external" && cartUrl ? (
        <a href={cartUrl} className="btn btn-primary w-full">
          {commerce.checkout.buttonLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      ) : mode === "external" ? (
        <p className="bg-surface rounded-brand p-4 text-sm">
          Each item has a “{t("buyOnStore")}” link that continues to secure checkout.
        </p>
      ) : (
        <>
          <button type="button" className="btn btn-primary w-full" onClick={() => setDemoShown(true)} aria-describedby="checkout-demo">
            {commerce.checkout.buttonLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <p id="checkout-demo" role="status" className={demoShown ? "bg-surface rounded-brand p-4 text-sm leading-relaxed" : "sr-only"}>
            {demoShown ? commerce.checkout.demoMessage : ""}
          </p>
        </>
      )}
    </div>
  );
}

export function CartDrawer() {
  const { open, announcement } = useCartUi();
  const { lines, subtotal, count } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="cart-title"
      onClose={closeCart}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <div className="flex h-full flex-col">
        <div className="border-line flex h-16 shrink-0 items-center justify-between border-b px-5 md:h-20 md:px-7">
          <h2 id="cart-title" className="text-2xl">
            {t("yourCart")} <span className="text-muted font-sans text-base tabular-nums">({count})</span>
          </h2>
          <button type="button" className="-mr-2 inline-flex h-11 w-11 items-center justify-center" aria-label={t("close")} onClick={closeCart} autoFocus>
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <p className="sr-only" role="status">
          {open ? announcement : ""}
        </p>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
            <p className="font-display text-2xl">{t("emptyCart")}</p>
            <Link href="/collections/all" onClick={closeCart} className="btn btn-primary">
              {t("continueShopping")}
            </Link>
          </div>
        ) : (
          <>
            <div className="border-line border-b px-5 py-4 md:px-7">
              <FreeShippingBar subtotal={subtotal} />
            </div>
            <ul className="divide-line flex-1 divide-y overflow-y-auto px-5 md:px-7">
              {lines.map((l) => (
                <CartLineRow key={l.key} line={l} compact onNavigate={closeCart} />
              ))}
            </ul>
            <div className="border-line bg-bg shrink-0 border-t px-5 py-5 md:px-7">
              <CheckoutBlock />
              <Link href="/cart" onClick={closeCart} className="link-underline mt-4 block text-center text-sm">
                {t("viewCart")}
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
