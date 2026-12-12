/** Prefix a public/ path with the configured base path (BASE_PATH at build time). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${BASE_PATH}${path}`;
}

/** Absolute URL for SEO tags (canonical, Open Graph, sitemap). seo.url already includes any sub-path. */
export function absoluteUrl(siteUrl: string, path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
