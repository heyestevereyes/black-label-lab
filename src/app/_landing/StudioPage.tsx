import type { Metadata } from "next";
import { promo } from "@/content/promo";
import { PAGE_PATH } from "@/content";
import { SITE_URL } from "@/data/site";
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
  SiteFooter,
  Testimonials,
} from "@/components/promo/sections";

/**
 * Página del estudio ("/studio"): todo lo que no es el grid de la home, en
 * el mismo orden. Hero, logos de clientes, Cómo funciona, servicios,
 * beneficios, sobre mí, testimonios, preguntas frecuentes, el bloque de
 * contacto y el footer.
 */
export default function StudioPage() {
  const c = promo;
  return (
    <>
      <PromoNav c={c} page="studio" />
      <main>
        <Hero c={c} first />
        <Logos c={c} />
        <StepsSection c={c} />
        <Services c={c} />
        <Benefits c={c} />
        <About c={c} />
        <Testimonials c={c} />
        <FaqSection c={c} />
        <FinalCta c={c} />
      </main>
      <SiteFooter c={c} mobileBar />
      <MobileActionBar reserve={false}>
        <CtaButton tipo="whatsapp" seccion="barra_movil" label={c.mobileBar.cta} variant="whatsapp" className="w-full" />
      </MobileActionBar>
      <RevealObserver />
    </>
  );
}

/** Metadatos propios de /studio: título y canonical. */
export function studioMetadata(): Metadata {
  const url = `${SITE_URL}${PAGE_PATH.studio}`;
  return {
    title: promo.meta.studioTitle,
    alternates: { canonical: url },
    openGraph: { title: promo.meta.studioTitle, url },
    twitter: { title: promo.meta.studioTitle },
  };
}
