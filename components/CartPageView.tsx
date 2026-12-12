"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { t } from "@/lib/labels";
import { CartLineRow, CheckoutBlock, FreeShippingBar } from "@/components/Cart";

export function CartPageView() {
  const { lines, subtotal } = useCart();
  return (
    <div className="container-x pt-10 pb-24 md:pt-16">
      <h1 className="text-5xl md:text-7xl">{t("yourCart")}</h1>
      {lines.length === 0 ? (
        <div className="border-line mt-10 border-t py-20 text-center">
          <p className="font-display text-2xl">{t("emptyCart")}</p>
          <Link href="/collections/all" className="btn btn-primary mt-8">
            {t("continueShopping")}
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <ul className="divide-line border-line divide-y border-y lg:col-span-8">
            {lines.map((l) => (
              <CartLineRow key={l.key} line={l} />
            ))}
          </ul>
          <aside className="bg-surface rounded-brand h-fit space-y-6 p-6 md:p-8 lg:sticky lg:top-28 lg:col-span-4" aria-label={t("subtotal")}>
            <FreeShippingBar subtotal={subtotal} />
            <CheckoutBlock size="lg" />
            <Link href="/collections/all" className="link-underline block text-center text-sm">
              {t("continueShopping")}
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
