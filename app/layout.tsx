import type { Metadata, Viewport } from "next";
import { Montserrat, Oleo_Script } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealObserver } from "@/components/motion";
import { SITE } from "@/lib/site";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const oleo = Oleo_Script({
  variable: "--font-oleo",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Ratu Bagus — Energy Meditation", template: "%s · Ratu Bagus" },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: "Ratu Bagus",
    images: [{ url: "/media/2025/11/Ratu-smile.jpg", width: 1600, height: 566 }],
  },
};

export const viewport: Viewport = { themeColor: "#f74b13" };

// Opts into scroll reveals before first paint; if the app hasn't started within 4s
// (blocked or failed JS), drop the class again so nothing stays hidden.
const REVEAL_BOOT = `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove("js")},4000)`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${oleo.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <RevealObserver />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
