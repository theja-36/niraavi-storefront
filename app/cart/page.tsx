import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/labels";
import { CartPageView } from "@/components/CartPageView";

export const metadata = pageMetadata({ title: t("yourCart"), path: "/cart", noindex: true });

export default function CartPage() {
  return <CartPageView />;
}
