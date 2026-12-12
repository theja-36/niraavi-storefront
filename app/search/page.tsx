import { products } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/labels";
import { SearchView } from "@/components/SearchView";

export const metadata = pageMetadata({ title: t("search"), path: "/search", noindex: true });

export default function SearchPage() {
  return <SearchView products={products} />;
}
