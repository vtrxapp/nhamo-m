import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ViewTransition } from "react";
import { Dock } from "@/components/layout/dock";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageTone } from "@/components/ui/page-tone";
import { site } from "@/content/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const title = `${site.name} | Independent school in Zimbabwe`;
const description =
  "Imara International School is a concept independent school in Zimbabwe, where learning, nature and imagination come together. Rooted in possibility. Growing without limits.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  openGraph: {
    type: "website",
    locale: "en_ZW",
    siteName: site.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#263f35" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-ZW"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <body className="paper">
        <noscript>
          <style>{"header{position:absolute!important}"}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-ivory px-5 py-3 font-semibold text-forest focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <ViewTransition default="page">
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
        </ViewTransition>
        <Footer />
        <Dock />
        <PageTone />
      </body>
    </html>
  );
}
