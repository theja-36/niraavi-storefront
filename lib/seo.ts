import type { Metadata } from "next";
import { site } from "@/lib/content";
import { absoluteUrl } from "@/lib/asset";

type PageMeta = { title?: string; description?: string; path: string; image?: string; noindex?: boolean };

/** Per-page metadata: title, description, absolute canonical and Open Graph (seo.url includes any sub-path). */
export function pageMetadata({ title, description, path, image, noindex }: PageMeta): Metadata {
  const desc = description ?? site.seo.description;
  const url = absoluteUrl(site.seo.url, path);
  const ogImage = absoluteUrl(site.seo.url, image ?? site.seo.ogImage);
  const fullTitle = title ? `${title} | ${site.brand.name}` : site.seo.title;
  return {
    title: title ? { absolute: fullTitle } : { absolute: site.seo.title },
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.brand.name,
      title: fullTitle,
      description: desc,
      url,
      images: [{ url: ogImage }],
      locale: site.seo.lang.replace("-", "_"),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [ogImage] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
