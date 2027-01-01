import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { PlaitLine } from "@/components/ui/Plait";
import "./globals.css";

const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-wght-normal.woff2", style: "normal", weight: "300 700" },
    { path: "../fonts/cormorant-garamond-latin-wght-italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const host = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
const title = "MUSA STUDIO | Hair salon in Harare, Zimbabwe (concept)";
const description =
  "Knotless braids, cornrows, natural hair, locs, wigs, silk press and bridal styling. A premium Harare hair studio, imagined as a website concept by ZvikoLabz.";

export const metadata: Metadata = {
  metadataBase: new URL(host),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "en_ZW", siteName: "MUSA STUDIO" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#241b19" };

/* Runs before paint: motion only without a reduced-motion request, opening once per session. */
const boot = `(function(){var h=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;h.classList.add("motion");try{if(!sessionStorage.getItem("musa-open")&&!location.hash){sessionStorage.setItem("musa-open","1");h.classList.add("opening")}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZW" className={`${cormorant.variable} ${manrope.variable}`} data-tone="dark" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <a href="#main" className="sr-only z-[100] bg-ivory px-5 py-3 text-espresso focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <div className="intro" aria-hidden="true">
          <i />
          <i />
          <b />
        </div>
        {children}
        <div className="cursor-tag label" aria-hidden="true" />
        <div className="plait" aria-hidden="true"><PlaitLine /></div>
        <MotionRoot />
      </body>
    </html>
  );
}
