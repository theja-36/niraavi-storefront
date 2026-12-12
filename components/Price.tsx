import { formatMoney, savingPercent } from "@/lib/format";
import { t } from "@/lib/labels";

export function Price({
  price,
  compareAt,
  from = false,
  size = "md",
  showSaving = false,
}: {
  price: number;
  compareAt?: number;
  from?: boolean;
  size?: "sm" | "md" | "lg";
  showSaving?: boolean;
}) {
  const saving = savingPercent(price, compareAt);
  const cls = size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-[0.9375rem]";
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 ${cls}`}>
      {from && <span className="text-muted text-[0.85em]">{t("from")}</span>}
      <span className={saving ? "text-accent font-medium" : "font-medium"}>{formatMoney(price)}</span>
      {saving && compareAt && (
        <>
          <s className="text-muted text-[0.85em]">
            <span className="sr-only">Was </span>
            {formatMoney(compareAt)}
          </s>
          {showSaving && (
            <span className="text-accent border-accent rounded-brand border px-2 py-0.5 text-xs font-medium">
              {t("save", { p: saving })}
            </span>
          )}
        </>
      )}
    </span>
  );
}
