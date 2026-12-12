import { notFound } from "next/navigation";
import { commerce, getCollection, getProduct, products, relatedProducts, site } from "@/lib/content";
import { absoluteUrl } from "@/lib/asset";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/labels";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductGallery } from "@/components/ProductGallery";
import { BuyBox } from "@/components/BuyBox";
import { AccordionItem, Paragraphs } from "@/components/Accordion";
import { Reviews } from "@/components/Reviews";
import { Badge, ProductCard, totalStock } from "@/components/ProductCard";
import { SectionHeader } from "@/components/Section";
import { Stars, averageRating } from "@/components/Stars";
import { BenefitIcon } from "@/components/BenefitIcon";

export const dynamicParams = false;

export function generateStaticParams() {
  // a static export needs at least one path: with no product yet, one placeholder path renders the not-found page
  return products.length ? products.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? pageMetadata({ title: p.name, description: `${p.subtitle}. ${p.description}`.slice(0, 160), path: `/products/${p.slug}`, image: p.images[0].src }) : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const avg = averageRating(p.reviews);
  const collection = p.collections.map(getCollection).find(Boolean);
  const related = relatedProducts(p);
  const url = absoluteUrl(site.seo.url, `/products/${p.slug}`);
  const offers = (p.variants.length ? p.variants : [{ id: p.id, name: p.name, price: p.price, stock: p.stock }]).map((v) => ({
    "@type": "Offer",
    sku: v.id,
    name: v.name,
    price: v.price.toFixed(2),
    priceCurrency: commerce.currency,
    availability: v.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    url,
  }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    sku: p.id,
    image: p.images.map((i) => absoluteUrl(site.seo.url, i.src)),
    brand: { "@type": "Brand", name: site.brand.name },
    offers,
    ...(avg !== null && {
      aggregateRating: { "@type": "AggregateRating", ratingValue: avg, reviewCount: p.reviews.length },
      review: p.reviews.map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.name },
        datePublished: r.date,
        name: r.title,
        reviewBody: r.body,
        reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
      })),
    }),
  };
  const soldOut = totalStock(p) === 0;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="container-x pt-6 md:pt-10">
        <Breadcrumbs
          items={[...(collection ? [{ label: collection.title, href: `/collections/${collection.slug}` }] : []), { label: p.name }]}
        />
        <div className="mt-6 grid gap-10 md:mt-10 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-7">
            <ProductGallery images={p.images} name={p.name} />
          </div>
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              {(p.badges.length > 0 || soldOut) && (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {soldOut && <Badge tone="dark">{t("soldOut")}</Badge>}
                  {p.badges.map((b) => (
                    <span key={b} className={`rounded-brand border px-2.5 py-1 text-xs font-medium ${/sale/i.test(b) ? "border-accent text-accent" : "border-line"}`}>
                      {b}
                    </span>
                  ))}
                </div>
              )}
              <h1 className="text-4xl leading-[1.05] md:text-5xl lg:text-[3.5rem]">{p.name}</h1>
              <p className="text-muted mt-3 text-lg">{p.subtitle}</p>
              {avg !== null && (
                <a href="#reviews" className="mt-4 inline-flex items-center gap-2 text-sm">
                  <Stars rating={avg} />
                  <span className="link-underline">{p.reviews.length === 1 ? t("oneReview") : t("reviewsCount", { n: p.reviews.length })}</span>
                </a>
              )}
              <BuyBox product={p} />
              <p className="text-muted mt-6 flex items-start gap-3 text-sm leading-relaxed">
                <span className="text-primary mt-0.5 shrink-0">
                  <BenefitIcon name="truck" size={18} />
                </span>
                {commerce.shipping.summary}
              </p>
              <div className="border-line mt-8 border-t">
                <AccordionItem title={t("description")} defaultOpen>
                  <Paragraphs text={p.description} />
                </AccordionItem>
                {p.sections.map((s) => (
                  <AccordionItem key={s.title} title={s.title}>
                    <Paragraphs text={s.body} />
                  </AccordionItem>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Reviews reviews={p.reviews} />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-surface/60 py-20 md:py-28">
          <div className="container-x">
            <SectionHeader id="related-title" title={t("related")} cta={collection ? { label: collection.title, href: `/collections/${collection.slug}` } : undefined} />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.id}>
                  <ProductCard product={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <div className="h-20 md:hidden" aria-hidden="true" />
    </>
  );
}
