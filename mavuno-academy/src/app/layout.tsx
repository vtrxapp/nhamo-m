import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk } from "next/font/google";
import { ActionBar } from "@/components/layout/action-bar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/ui/motion";
import { TouchFocus } from "@/components/ui/touch-focus";
import { site } from "@/content/site";
import "./globals.css";

const gloock = Gloock({
  variable: "--font-gloock",
  weight: "400",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const title = `${site.name} | Independent school in Harare, Zimbabwe`;
const description =
  "Mavuno Academy is a concept independent school in Harare, Zimbabwe, from early childhood to Advanced Level. Building minds. Shaping futures.";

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

export const viewport: Viewport = { themeColor: "#123b32" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-ZW"
      data-scroll-behavior="smooth"
      className={`${gloock.variable} ${hanken.variable} antialiased`}
    >
      <body>
        {/* Scroll reveals start hidden; without JavaScript, show everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.wipe-in{clip-path:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-gold px-5 py-3 font-semibold text-green-deep focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <ActionBar />
          <TouchFocus />
        </MotionProvider>
      </body>
    </html>
  );
}
