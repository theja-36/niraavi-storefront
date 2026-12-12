import { commerce } from "@/lib/content";

const money = new Intl.NumberFormat(commerce.locale, { style: "currency", currency: commerce.currency });
const moneyRound = new Intl.NumberFormat(commerce.locale, {
  style: "currency",
  currency: commerce.currency,
  maximumFractionDigits: 0,
});

/** Formats a major-unit amount (12.5 -> "£12.50"); whole amounts drop the decimals. */
export function formatMoney(amount: number): string {
  return Number.isInteger(amount) ? moneyRound.format(amount) : money.format(amount);
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(commerce.locale, { day: "numeric", month: "long", year: "numeric" }).format(d);
}

export function savingPercent(price: number, compareAt?: number): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
}
