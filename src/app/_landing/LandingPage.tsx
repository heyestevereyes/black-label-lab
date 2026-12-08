import { promo } from "@/content/promo";
import RevealObserver from "@/components/promo/RevealObserver";
import { FinalCta, PromoNav, SiteFooter, WhatWeDo, Work } from "@/components/promo/sections";

/**
 * La home ("/"): header, grid de proyectos, "What we do", el bloque de
 * contacto y el footer. El resto del contenido vive en la página del
 * estudio (StudioPage, "/studio"). El texto sale de src/content/promo.ts.
 */
export default function LandingPage() {
  const c = promo;
  return (
    <>
      <PromoNav c={c} page="home" />
      <main>
        <Work c={c} />
        <WhatWeDo c={c} />
        <FinalCta c={c} />
      </main>
      <SiteFooter c={c} />
      <RevealObserver />
    </>
  );
}
