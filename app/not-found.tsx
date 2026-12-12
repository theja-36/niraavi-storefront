import Link from "next/link";
import { pages, site } from "@/lib/content";

export const metadata = { title: { absolute: `${pages.notFound.title} | ${site.brand.name}` }, robots: { index: false } };

export default function NotFound() {
  const n = pages.notFound;
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 max-w-3xl text-5xl leading-tight md:text-7xl">{n.title}</h1>
      <p className="text-fg/85 mt-6 max-w-xl text-lg leading-relaxed">{n.body}</p>
      <Link href={n.cta.href} className="btn btn-primary mt-10">
        {n.cta.label}
      </Link>
    </div>
  );
}
