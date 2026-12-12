import type { PageSection } from "@/content/schema";
import { asset } from "@/lib/asset";

export function PageSections({ sections }: { sections: PageSection[] }) {
  return (
    <div className="space-y-14">
      {sections.map((s, i) => (
        <section key={i} className={s.image ? "grid items-center gap-8 md:grid-cols-2 md:gap-14" : ""}>
          <div className="max-w-2xl">
            {s.heading && <h2 className="mb-4 text-3xl md:text-4xl">{s.heading}</h2>}
            <div className="text-fg/85 space-y-4 text-lg leading-relaxed">
              {s.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
          </div>
          {s.image && (
            <div className="bg-surface rounded-brand aspect-square overflow-hidden">
              <img src={asset(s.image.src)} alt={s.image.alt} width={900} height={900} loading="lazy" className="h-full w-full object-cover" />
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
