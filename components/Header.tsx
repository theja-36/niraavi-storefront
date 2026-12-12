"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { site } from "@/lib/content";
import { asset } from "@/lib/asset";
import { openCart, useCart } from "@/lib/cart";
import { t } from "@/lib/labels";

function Logo() {
  return (
    <Link href="/" className="font-display shrink-0 text-[1.375rem] leading-none tracking-tight md:text-[1.625rem]">
      {site.brand.logo ? (
        <img src={asset(site.brand.logo)} alt={site.brand.name} className="h-8 w-auto md:h-9" />
      ) : (
        site.brand.name
      )}
    </Link>
  );
}

function isActive(pathname: string, href: string) {
  const clean = href.split(/[?#]/)[0];
  const base = clean.replace(/\/$/, "");
  return clean !== "/" && (pathname === base || pathname.startsWith(`${base}/`));
}

export function Header() {
  const pathname = usePathname() || "/";
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (menuOpen && !d.open) d.showModal();
    if (!menuOpen && d.open) d.close();
  }, [menuOpen]);

  return (
    <header className="border-line bg-bg/95 sticky top-0 z-40 border-b backdrop-blur-sm">
      <div className="container-x flex h-16 items-center gap-4 md:h-20">
        <button
          type="button"
          className="-ml-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-label={t("menu")}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <div className="flex flex-1 justify-center lg:flex-none lg:justify-start">
          <Logo />
        </div>
        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-8 text-[0.9375rem]">
            {site.navigation.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  className="hover:text-primary relative py-2 transition-colors aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-0.5 aria-[current=page]:after:h-px aria-[current=page]:after:bg-current"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="-mr-2 flex items-center">
          <Link href="/search" className="inline-flex h-11 w-11 items-center justify-center" aria-label={t("search")}>
            <Search size={20} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => openCart()}
            className="relative inline-flex h-11 w-11 items-center justify-center"
            aria-label={`${t("cart")} (${count})`}
            aria-haspopup="dialog"
          >
            <ShoppingBag size={20} strokeWidth={1.5} aria-hidden="true" />
            {count > 0 && (
              <span className="bg-primary text-on-primary absolute top-1.5 right-1 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full px-1 text-[0.6875rem] font-semibold tabular-nums">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="drawer drawer-left"
        aria-label={t("menu")}
        onClose={() => setMenuOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMenuOpen(false);
        }}
      >
        <div className="flex h-full flex-col">
          <div className="border-line flex h-16 items-center justify-between border-b px-5">
            <span className="font-display text-xl">{site.brand.name}</span>
            <button
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center"
              aria-label={t("close")}
              onClick={() => setMenuOpen(false)}
            >
              <X size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              {site.navigation.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display block py-2.5 text-[1.75rem] leading-tight"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="border-line mt-8 space-y-3 border-t pt-6 text-[0.9375rem]">
              <li>
                <Link href="/search" onClick={() => setMenuOpen(false)} className="link-underline">
                  {t("search")}
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => setMenuOpen(false)} className="link-underline">
                  {site.contact.title}
                </Link>
              </li>
            </ul>
          </nav>
          {site.announcement && (
            <p className="bg-surface px-5 py-4 text-sm">{site.announcement.text}</p>
          )}
        </div>
      </dialog>
    </header>
  );
}
