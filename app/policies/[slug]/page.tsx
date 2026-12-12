import { notFound } from "next/navigation";
import Link from "next/link";
import { pages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/labels";
import { PageSections } from "@/components/PageSections";

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = pages.policies.find((x) => x.slug === slug);
  return p ? pageMetadata({ title: p.title, description: p.summary, path: `/policies/${p.slug}` }) : {};
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = pages.policies.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <div className="container-x pt-12 pb-24 md:pt-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <nav aria-label="Policies" className="lg:col-span-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:gap-3">
            {pages.policies.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/policies/${x.slug}`}
                  aria-current={x.slug === p.slug ? "page" : undefined}
                  className="text-muted hover:text-fg aria-[current=page]:text-fg aria-[current=page]:font-medium transition-colors"
                >
                  {x.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <article className="lg:col-span-8">
          <h1 className="text-5xl leading-none md:text-7xl">{p.title}</h1>
          <p className="text-muted mt-5 text-sm">{t("lastUpdated", { d: p.updated })}</p>
          <p className="text-fg/85 mt-6 mb-14 text-xl">{p.summary}</p>
          <PageSections sections={p.sections} />
        </article>
      </div>
    </div>
  );
}
