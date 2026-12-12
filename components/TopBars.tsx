import Link from "next/link";
import { site } from "@/lib/content";

export function TopBars() {
  const a = site.announcement;
  return (
    <>
      {site.demo && (
        <div className="bg-surface text-fg px-4 py-1.5 text-center text-xs leading-relaxed tracking-wide [word-spacing:0.12em]" role="note">
          {site.demoNote}
        </div>
      )}
      {a && (
        <div className="bg-primary text-on-primary px-4 py-2.5 text-center text-[0.8125rem] leading-snug">
          {a.href ? (
            <Link href={a.href} className="link-underline">
              {a.text}
            </Link>
          ) : (
            a.text
          )}
        </div>
      )}
    </>
  );
}
