import Link from "next/link";
import type { Product } from "@/content/schema";
import { asset } from "@/lib/asset";
import { Price } from "@/components/Price";
import { Stars, averageRating } from "@/components/Stars";
import { t } from "@/lib/labels";

export function totalStock(p: Product): number {
  return p.variants.length ? p.variants.reduce((s, v) => s + v.stock, 0) : p.stock;
}
export function minPrice(p: Product): number {
  return p.variants.length ? Math.min(...p.variants.map((v) => v.price)) : p.price;
}
export function hasPriceRange(p: Product): boolean {
  return p.variants.length > 1 && new Set(p.variants.map((v) => v.price)).size > 1;
}

export function Badge({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "accent" | "dark" }) {
  const cls =
    tone === "accent" ? "bg-accent text-bg" : tone === "dark" ? "bg-fg text-bg" : "bg-bg text-fg";
  return <span className={`rounded-brand inline-block px-2.5 py-1 text-xs font-medium ${cls}`}>{children}</span>;
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const soldOut = totalStock(product) === 0;
  const rating = averageRating(product.reviews);
  const first = product.images[0];
  const second = product.images[1];
  const compare = product.variants.length ? product.variants[0].compareAtPrice : product.compareAtPrice;
  return (
    <article className="group relative flex flex-col">
      <div className="bg-surface rounded-brand relative aspect-[4/5] overflow-hidden">
        <img
          src={asset(first.src)}
          alt={first.alt}
          width={1200}
          height={1500}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
        />
        {second && (
          <img
            src={asset(second.src)}
            alt=""
            width={1200}
            height={1500}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
          />
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {soldOut ? (
            <Badge tone="dark">{t("soldOut")}</Badge>
          ) : (
            product.badges.slice(0, 2).map((b) => (
              <Badge key={b} tone={/sale/i.test(b) ? "accent" : "plain"}>
                {b}
              </Badge>
            ))
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-1">
        <h3 className="text-lg leading-snug md:text-xl">
          <Link href={`/products/${product.slug}`} className="after:rounded-brand after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary focus-visible:after:outline-solid">
            {product.name}
          </Link>
        </h3>
        <p className="text-muted text-sm">{product.subtitle}</p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <Price price={minPrice(product)} compareAt={compare} from={hasPriceRange(product)} />
          {rating !== null && (
            <span className="text-muted inline-flex items-center gap-1.5 text-xs">
              <Stars rating={rating} size={12} />
              <span aria-hidden="true">({product.reviews.length})</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
