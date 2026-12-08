import { getPromo, type Lang } from "@/content";
import { LandingProvider } from "@/components/promo/LandingContext";
import RevealObserver from "@/components/promo/RevealObserver";
import { FinalCta, PromoNav, SiteFooter, WhatWeDo, Work } from "@/components/promo/sections";

/**
 * La home ("/" y "/en"): header, grid de proyectos, bloque de contacto,
 * "What we do" y el footer (el mismo que cierra el estudio). El resto del contenido
 * vive en la página del estudio (StudioPage, /estudio y /en/studio). El
 * texto sale de src/content/promo.ts y promo.en.ts.
 */
export default function LandingPage({ lang }: { lang: Lang }) {
  const c = getPromo(lang);
  return (
    <LandingProvider lang={lang} page="home">
      <PromoNav c={c} lang={lang} page="home" />
      <main>
        <Work c={c} lang={lang} />
        <FinalCta c={c} lang={lang} withFooter={false} />
        <WhatWeDo c={c} lang={lang} />
      </main>
      <SiteFooter c={c} lang={lang} />
      <RevealObserver />
    </LandingProvider>
  );
}
