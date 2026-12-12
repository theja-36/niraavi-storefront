import Link from "next/link";
import { site } from "@/lib/content";

function SmartLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
export { SmartLink };

export function Footer() {
  const f = site.footer;
  return (
    <footer className="bg-surface mt-auto">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <p className="font-display text-3xl">{site.brand.name}</p>
          <p className="text-fg/80 mt-4 max-w-sm text-[0.9375rem] leading-relaxed">{f.blurb}</p>
          {f.social && f.social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {f.social.map((s) => (
                <li key={s.href}>
                  <SmartLink href={s.href} className="link-underline">
                    {s.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-8 md:justify-items-end">
          {f.columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="min-w-36">
              <h2 className="font-sans text-sm font-semibold tracking-normal">{col.title}</h2>
              <ul className="mt-4 space-y-3 text-[0.9375rem]">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <SmartLink href={l.href} className="hover:text-primary transition-colors">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-line border-t">
        <div className="container-x flex flex-col gap-5 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-fg/80">{f.copyright}</p>
          {site.legalLinks.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {site.legalLinks.map((l) => (
                <li key={l.href}>
                  <SmartLink href={l.href} className="link-underline">
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          )}
          {f.payments && f.payments.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label="Payment methods">
              {f.payments.map((p) => (
                <li key={p} className="border-line bg-bg rounded-brand border px-2 py-1 text-xs">
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
