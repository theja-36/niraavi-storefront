import { t } from "@/lib/labels";

const STAR = "M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z";

function Row({ size, opacity }: { size: number; opacity?: number }) {
  return (
    <span className="flex gap-0.5" style={{ opacity }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" className="shrink-0">
          <path fill="currentColor" d={STAR} />
        </svg>
      ))}
    </span>
  );
}

/** Shows a rating that comes from content. Never call this with an invented value. */
export function Stars({ rating, size = 14, className = "" }: { rating: number; size?: number; className?: string }) {
  const label = t("averageRating", { r: rating.toFixed(1).replace(/\.0$/, "") });
  const pct = (Math.max(0, Math.min(5, rating)) / 5) * 100;
  return (
    <span className={`text-fg relative inline-flex ${className}`} role="img" aria-label={label}>
      <Row size={size} opacity={0.2} />
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}>
        <Row size={size} />
      </span>
    </span>
  );
}

export function averageRating(reviews: { rating: number }[]): number | null {
  if (reviews.length === 0) return null;
  return Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10;
}
