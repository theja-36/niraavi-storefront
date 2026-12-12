import { notFound } from "next/navigation";
import { ALL_SLUG, collections, getCollection, productsIn } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/labels";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CollectionBrowser } from "@/components/CollectionBrowser";
import Link from "next/link";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: ALL_SLUG }, ...collections.map((c) => ({ slug: c.slug }))];
}

function info(slug: string) {
  if (slug === ALL_SLUG) return { title: t("allProducts"), description: undefined as string | undefined, image: undefined as string | undefined };
  const c = getCollection(slug);
  return c ? { title: c.title, description: c.description, image: c.image.src } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = info(slug);
  return i ? pageMetadata({ title: i.title, description: i.description, path: `/collections/${slug}`, image: i.image }) : {};
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = info(slug);
  if (!i) notFound();
  const list = productsIn(slug);
  return (
    <div className="container-x pt-8 pb-24 md:pt-10">
      <Breadcrumbs items={[{ label: i.title }]} />
      <header className="mt-8 mb-10 grid gap-6 md:mt-12 md:mb-12 md:grid-cols-2 md:items-end">
        <h1 className="text-5xl leading-none md:text-7xl">{i.title}</h1>
        {i.description && <p className="text-muted max-w-md text-lg leading-relaxed md:justify-self-end">{i.description}</p>}
      </header>
      <nav aria-label="Collections" className="no-scrollbar -mx-5 mb-8 overflow-x-auto px-5 md:mx-0 md:px-0">
        <ul className="flex gap-6 text-[0.9375rem] whitespace-nowrap">
          {[{ slug: ALL_SLUG, title: t("shopAll") }, ...collections].map((c) => (
            <li key={c.slug}>
              <Link
                href={`/collections/${c.slug}`}
                aria-current={c.slug === slug ? "page" : undefined}
                className="text-muted hover:text-fg aria-[current=page]:text-fg aria-[current=page]:border-fg inline-block border-b border-transparent py-1 transition-colors"
              >
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <CollectionBrowser products={list} />
    </div>
  );
}
