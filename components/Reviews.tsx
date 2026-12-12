import type { Review } from "@/content/schema";
import { Stars, averageRating } from "@/components/Stars";
import { formatDate } from "@/lib/format";
import { t } from "@/lib/labels";

/** Reviews come from content only; with none, the section says so. */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const avg = averageRating(reviews);
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: reviews.filter((r) => r.rating === n).length }));
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="container-x scroll-mt-28 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="reviews-title" className="text-4xl md:text-5xl">
            {t("reviews")}
          </h2>
          {avg !== null ? (
            <div className="mt-6">
              <p className="flex items-baseline gap-3">
                <span className="font-display text-6xl">{avg.toFixed(1)}</span>
                <Stars rating={avg} size={18} />
              </p>
              <p className="text-muted mt-2 text-sm">
                {reviews.length === 1 ? t("oneReview") : t("reviewsCount", { n: reviews.length })}
              </p>
              <dl className="mt-6 max-w-xs space-y-2">
                {dist.map((d) => (
                  <div key={d.n} className="flex items-center gap-3 text-sm">
                    <dt className="w-10 tabular-nums">{d.n} ★</dt>
                    <dd className="bg-surface h-1.5 flex-1 overflow-hidden rounded-full">
                      <span className="bg-fg block h-full rounded-full" style={{ width: `${(d.c / reviews.length) * 100}%` }} />
                      <span className="sr-only">{d.c}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : (
            <p className="text-muted mt-6">{t("noReviews")}</p>
          )}
        </div>
        {reviews.length > 0 && (
          <ul className="divide-line border-line divide-y border-t lg:col-span-8">
            {reviews.map((r, i) => (
              <li key={i} className="grid gap-3 py-8 md:grid-cols-[10rem_1fr] md:gap-8">
                <div className="text-sm">
                  <p className="font-medium">{r.name}</p>
                  <p className="text-muted mt-1">
                    <time dateTime={r.date}>{formatDate(r.date)}</time>
                  </p>
                </div>
                <div>
                  <Stars rating={r.rating} />
                  <h3 className="mt-3 text-xl">{r.title}</h3>
                  <p className="text-fg/85 mt-2 leading-relaxed">{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
