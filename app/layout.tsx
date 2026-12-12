import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/content";
import { asset } from "@/lib/asset";
import { fontVariables } from "@/lib/fonts.generated";
import { themeStyle } from "@/lib/theme";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/labels";
import { TopBars } from "@/components/TopBars";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/Cart";

export const metadata: Metadata = {
  ...pageMetadata({ path: "/" }),
  metadataBase: new URL(site.seo.url),
  applicationName: site.brand.name,
  icons: { icon: [{ url: asset(site.brand.favicon), type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: site.brand.colors.background,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.seo.lang} className={fontVariables} style={themeStyle()}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="bg-primary text-on-primary rounded-brand sr-only z-50 px-4 py-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t("skipToContent")}
        </a>
        <TopBars />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
