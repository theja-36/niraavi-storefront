import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCollection, getProduct, products, site } from "@/lib/content";
import { t } from "@/lib/labels";
import { asset } from "@/lib/asset";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/Section";
import { BenefitIcon } from "@/components/BenefitIcon";
import { Stars } from "@/components/Stars";
import { Newsletter } from "@/components/Newsletter";
import { AccordionItem } from "@/components/Accordion";
import type { Collection, Product } from "@/content/schema";

export default function Home() {
  const h = site.home;
  const featured = (h.featuredCollections?.collections ?? []).map(getCollection).filter((c): c is Collection => !!c);
  const best = (h.bestsellers?.products ?? []).map(getProduct).filter((p): p is Product => !!p);

  return (
    <>
      <Hero slides={h.hero.slides} />

      {products.length === 0 && (
        <section aria-label="Coming soon" className="container-x border-line border-b py-16 text-center md:py-20">
          <p className="text-muted text-lg">{t("comingSoon")}</p>
        </section>
      )}

      {h.benefits && h.benefits.length > 0 && (
        <section aria-label="Why shop with us" className="border-line border-b">
          <ul className="container-x grid grid-cols-1 gap-x-8 gap-y-6 py-8 sm:grid-cols-2 md:py-10 lg:grid-cols-4">
            {h.benefits.map((b) => (
              <li key={b.title} className="flex items-start gap-4">
                <span className="text-primary mt-0.5 shrink-0">
                  <BenefitIcon name={b.icon} />
                </span>
                <div>
                  <h2 className="font-sans text-[0.9375rem] font-semibold tracking-normal">{b.title}</h2>
                  <p className="text-muted mt-1 text-sm leading-relaxed">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {h.featuredCollections && featured.length > 0 && (
        <section aria-labelledby="featured-title" className="container-x py-20 md:py-28">
          <SectionHeader id="featured-title" title={h.featuredCollections.title} subtitle={h.featuredCollections.subtitle} />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {featured.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="group block">
                  <div className="bg-surface rounded-brand aspect-[4/5] overflow-hidden">
                    <img
                      src={asset(c.image.src)}
                      alt={c.image.alt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <h3 className="text-xl md:text-2xl">{c.title}</h3>
                    <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                  <p className="text-muted mt-1.5 line-clamp-2 text-sm leading-relaxed">{c.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {h.bestsellers && best.length > 0 && (
        <section aria-labelledby="best-title" className="bg-surface/60 py-20 md:py-28">
          <div className="container-x">
            <SectionHeader id="best-title" title={h.bestsellers.title} subtitle={h.bestsellers.subtitle} cta={h.bestsellers.cta} />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
              {best.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {h.story && (
        <section aria-labelledby="story-title" className="container-x py-20 md:py-28">
          <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
            <div className="bg-surface rounded-brand aspect-[7/8] overflow-hidden">
              <img src={asset(h.story.image.src)} alt={h.story.image.alt} width={1400} height={1600} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="max-w-xl">
              {h.story.eyebrow && <p className="eyebrow mb-5">{h.story.eyebrow}</p>}
              <h2 id="story-title" className="text-4xl leading-tight md:text-5xl lg:text-6xl">
                {h.story.title}
              </h2>
              <div className="text-fg/85 mt-7 space-y-4 text-lg leading-relaxed">
                {h.story.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {h.story.cta && (
                <Link href={h.story.cta.href} className="btn btn-outline mt-9">
                  {h.story.cta.label}
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {h.testimonials && (
        <section aria-labelledby="testimonials-title" className="border-line border-t py-20 md:py-28">
          <div className="container-x">
            <SectionHeader id="testimonials-title" title={h.testimonials.title} />
            <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
              {h.testimonials.items.map((q, i) => (
                <li key={i}>
                  <figure className="flex h-full flex-col">
                    {q.rating && <Stars rating={q.rating} size={15} />}
                    <blockquote className="font-display mt-5 text-2xl leading-snug md:text-[1.625rem]">“{q.quote}”</blockquote>
                    <figcaption className="text-muted mt-6 text-sm">
                      <span className="text-fg font-medium">{q.name}</span>
                      {q.detail && <>, {q.detail}</>}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {h.gallery && (
        <section aria-labelledby="gallery-title" className="pb-20 md:pb-28">
          <div className="container-x">
            <SectionHeader id="gallery-title" title={h.gallery.title} subtitle={h.gallery.subtitle} />
          </div>
          <ul className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:grid md:grid-cols-6 md:gap-4 md:overflow-visible md:px-10" tabIndex={0} aria-label={h.gallery.title}>
            {h.gallery.images.map((im) => (
              <li key={im.src} className="w-[68vw] shrink-0 snap-start sm:w-[40vw] md:w-auto">
                <div className="bg-surface rounded-brand aspect-square overflow-hidden">
                  <img src={asset(im.src)} alt={im.alt} width={900} height={900} loading="lazy" className="h-full w-full object-cover" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {h.newsletter && <Newsletter n={h.newsletter} />}

      {h.faq && (
        <section aria-labelledby="faq-title" className="container-x py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="faq-title" className="text-4xl leading-tight md:text-5xl">
                {h.faq.title}
              </h2>
              <p className="text-muted mt-4">
                <Link href="/contact" className="link-underline">
                  {site.contact.title}
                </Link>
              </p>
            </div>
            <div className="border-line border-t lg:col-span-8">
              {h.faq.items.map((f) => (
                <AccordionItem key={f.q} title={f.q} titleClass="text-lg md:text-xl font-display">
                  <p>{f.a}</p>
                </AccordionItem>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
