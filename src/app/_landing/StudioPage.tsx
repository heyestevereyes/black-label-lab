import type { Metadata } from "next";
import { getPromo, PAGE_PATHS, type Lang } from "@/content";
import { SITE_URL } from "@/data/site";
import { LandingProvider } from "@/components/promo/LandingContext";
import CtaButton from "@/components/promo/CtaButton";
import MobileActionBar from "@/components/promo/MobileActionBar";
import RevealObserver from "@/components/promo/RevealObserver";
import StepsSection from "@/components/promo/StepsSection";
import {
  About,
  Benefits,
  FaqSection,
  FinalCta,
  Hero,
  Logos,
  PromoNav,
  Services,
  Testimonials,
} from "@/components/promo/sections";

/**
 * Página del estudio (/estudio y /en/studio): todo lo que salió de la
 * home, en el mismo orden y con el mismo texto. Hero, logos de clientes,
 * Cómo funciona, servicios, beneficios, sobre mí, testimonios, preguntas
 * frecuentes y el bloque final con el footer.
 */
export default function StudioPage({ lang }: { lang: Lang }) {
  const c = getPromo(lang);
  return (
    <LandingProvider lang={lang} page="studio">
      <PromoNav c={c} lang={lang} page="studio" />
      <main>
        <Hero c={c} lang={lang} first />
        <Logos c={c} lang={lang} />
        <StepsSection c={c} />
        <Services c={c} lang={lang} />
        <Benefits c={c} lang={lang} />
        <About c={c} lang={lang} />
        <Testimonials c={c} lang={lang} />
        <FaqSection c={c} lang={lang} />
        <FinalCta c={c} lang={lang} />
      </main>
      <MobileActionBar>
        <CtaButton tipo="whatsapp" seccion="barra_movil" label={c.mobileBar.cta} variant="whatsapp" className="w-full" />
      </MobileActionBar>
      <RevealObserver />
    </LandingProvider>
  );
}

/** Metadatos propios: título, canonical y hreflang de /estudio y /en/studio. */
export function studioMetadata(lang: Lang): Metadata {
  const c = getPromo(lang);
  const url = (l: Lang) => `${SITE_URL}${PAGE_PATHS.studio[l]}`;
  return {
    title: c.meta.studioTitle,
    alternates: {
      canonical: url(lang),
      languages: { es: url("es"), en: url("en"), "x-default": url("es") },
    },
    openGraph: { title: c.meta.studioTitle, url: url(lang) },
    twitter: { title: c.meta.studioTitle },
  };
}
