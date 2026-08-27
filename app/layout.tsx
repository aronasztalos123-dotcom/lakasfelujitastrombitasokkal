import type { Metadata, Viewport } from "next";
import { Archivo, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { kontakt } from "@/data/kontakt";
import { site } from "@/data/site";

/*
  latin-ext is REQUIRED. Hungarian ő and ű live at U+0150/0151 and U+0170/0171,
  outside the plain `latin` subset — omit it and those two letters silently fall
  back to a different face mid-word. The single most common bug in these builds.

  Archivo carries the weight jump: 300 for the display voice, 800 for the
  emphasised run inside the same line. If you swap the display face, check it
  has both ends of that range.
*/
const display = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "500", "700", "800"],
  variable: "--font-display-loaded",
  display: "swap",
});

const sans = Public_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: site.cim, template: `%s | ${site.nev}` },
  description: site.leiras,
  keywords: [...site.kulcsszavak],
  openGraph: {
    title: site.cim,
    description: site.leiras,
    locale: "hu_HU",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a1a20",
  width: "device-width",
  initialScale: 1,
};

/* LocalBusiness structured data. Narrow `site.schemaType` to RoofingContractor
   / Painter / Electrician / Plumber wherever it applies. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": site.schemaType,
  name: kontakt.ceg,
  description: site.leiras,
  telephone: kontakt.telefon,
  email: kontakt.email,
  image: `${site.domain}/logo-mark.png`,
  /* No founding date, no street address and no cégadatok are published
     anywhere by this business, so none are asserted here. Add them once the
     client confirms them — an invented one is worse than a missing one. */
  address: {
    "@type": "PostalAddress",
    addressLocality: kontakt.varos,
    addressRegion: kontakt.varos,
    addressCountry: "HU",
  },
  areaServed: kontakt.megyek.map((m) => ({
    "@type": "AdministrativeArea",
    name: m,
  })),
  contactPoint: kontakt.emberek.map((e) => ({
    "@type": "ContactPoint",
    name: e.nev,
    telephone: e.telefon,
    contactType: "customer service",
    availableLanguage: "hu",
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="hu"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="antialiased">
        <a
          href="#tartalom"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-flare focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
        >
          Ugrás a tartalomra
        </a>
        <Navbar />
        {/* pb keeps the sticky mobile bar off the footer's last line */}
        <main id="tartalom" className="pb-16 md:pb-0">
          {children}
        </main>
        <Footer />
        <StickyMobileCTA />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
