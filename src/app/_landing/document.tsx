import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Space_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import "./promo.css";
import { SITE_NAME, SITE_URL } from "@/data/site";
import { promo } from "@/content/promo";

/*
  Documento compartido por los dos sitios del proyecto, ambos en inglés:
    src/app/(site)/layout.tsx      → Lucky Mob ("/" y "/studio")
    src/app/(portfolio)/layout.tsx → el portafolio (estevereyes.com)
  Mismas fuentes, mismo CSS y Analytics. La carpeta empieza con "_" para
  que Next no la tome como ruta.
*/

// Satoshi servida desde el propio sitio (licencia gratuita de Fontshare,
// permite uso web comercial): next/font la precarga y la sirve con la
// página, sin el <link> a api.fontshare.com que bloqueaba el primer pintado.
const satoshi = localFont({
  src: [
    { path: "./fonts/Satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Satoshi-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

// Serif itálica para la palabra de acento de cada titular.
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

/** Metadatos del sitio de Lucky Mob (solo en inglés). Canonical: la home. */
export function landingMetadata(): Metadata {
  const c = promo;
  return {
    metadataBase: new URL(SITE_URL),
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: `${SITE_URL}/` },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url: `${SITE_URL}/`,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [{ url: c.meta.ogImage, width: 1200, height: 630, alt: c.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.meta.title,
      description: c.meta.description,
      images: [c.meta.ogImage],
    },
  };
}

export const landingViewport: Viewport = {
  themeColor: "#eeefef",
};

/**
 * serifAccent: las palabras entre *asteriscos* van en Instrument Serif
 * itálica (portafolio). Lucky Mob (home y estudio) no usa esa serif: ahí
 * el acento es Satoshi, igual que el resto del título (promo.css,
 * .promo-plain-accent).
 */
export function LandingDocument({
  serifAccent = true,
  children,
}: {
  serifAccent?: boolean;
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${satoshi.variable} ${spaceMono.variable} ${instrumentSerif.variable} font-satoshi antialiased${
          serifAccent ? "" : " promo-plain-accent"
        }`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
