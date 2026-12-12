"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "@/content/schema";
import { asset } from "@/lib/asset";
import { t } from "@/lib/labels";

/** Hero with optional extra slides. No autoplay: the visitor changes slides. */
export function Hero({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const go = (n: number) => setIndex((n + slides.length) % slides.length);
  const multi = slides.length > 1;

  return (
    <section
      aria-roledescription={multi ? "carousel" : undefined}
      aria-label={multi ? "Featured" : undefined}
      className="bg-surface relative"
    >
      <div className="grid">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.title}
              aria-roledescription={multi ? "slide" : undefined}
              aria-label={multi ? `${i + 1} / ${slides.length}` : undefined}
              aria-hidden={!active}
              inert={!active}
              className={`col-start-1 row-start-1 grid transition-opacity duration-700 ease-out lg:grid-cols-12 ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[min(46rem,82vh)]">
                <img
                  src={asset(s.image.src)}
                  alt={s.image.alt}
                  width={1600}
                  height={1100}
                  fetchPriority={i === 0 ? "high" : "low"}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-out ${active ? "scale-100" : "scale-[1.04]"}`}
                />
              </div>
              <div className="flex items-center lg:order-1 lg:col-span-5">
                <div className={`w-full px-5 pt-10 pb-24 sm:px-10 lg:px-14 lg:py-20 xl:px-20 ${active ? "animate-rise" : ""}`}>
                  {s.eyebrow && <p className="eyebrow mb-5">{s.eyebrow}</p>}
                  <h1 className="text-[2.75rem] leading-[1.02] sm:text-6xl xl:text-[5rem]">{s.title}</h1>
                  <p className="text-fg/80 mt-6 max-w-md text-lg leading-relaxed">{s.body}</p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <Link href={s.cta.href} className="btn btn-primary">
                      {s.cta.label}
                    </Link>
                    {s.secondaryCta && (
                      <Link href={s.secondaryCta.href} className="btn btn-outline">
                        {s.secondaryCta.label}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {multi && (
        <div className="absolute bottom-5 left-5 flex items-center gap-3 sm:left-10 lg:bottom-8 lg:left-14 xl:left-20">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="border-fg/25 hover:border-fg inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors"
            aria-label={t("previousSlide")}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span className="text-sm tabular-nums" aria-live="polite">
            {index + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="border-fg/25 hover:border-fg inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors"
            aria-label={t("nextSlide")}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
