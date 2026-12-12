import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Link as L } from "@/content/schema";

export function SectionHeader({ title, subtitle, cta, id }: { title: string; subtitle?: string; cta?: L; id?: string }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 id={id} className="text-4xl leading-tight md:text-5xl">
          {title}
        </h2>
        {subtitle && <p className="text-muted mt-3 text-lg">{subtitle}</p>}
      </div>
      {cta && (
        <Link href={cta.href} className="group inline-flex items-center gap-2 text-[0.9375rem] font-medium">
          <span className="link-underline">{cta.label}</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
