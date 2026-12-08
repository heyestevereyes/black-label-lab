"use client";

import { createContext, useContext, type ReactNode } from "react";
import { getPromo, PAGE_PATHS, type Lang, type LandingPageKind } from "@/content";
import type { PromoContent } from "@/content/promo";

/*
  Idioma, texto y página de la landing para los componentes de cliente
  (botones de CTA, lightbox, selector de idioma). Los componentes de
  servidor reciben el texto como prop desde la página; los de cliente lo
  toman de aquí para no pasarlo por todas las secciones.
*/

interface Landing {
  lang: Lang;
  c: PromoContent;
  /** Ruta de la página actual en cada idioma (home o estudio). */
  paths: Record<Lang, string>;
}

const LandingContext = createContext<Landing>({ lang: "es", c: getPromo("es"), paths: PAGE_PATHS.home });

export function LandingProvider({
  lang,
  page = "home",
  children,
}: {
  lang: Lang;
  page?: LandingPageKind;
  children: ReactNode;
}) {
  return (
    <LandingContext.Provider value={{ lang, c: getPromo(lang), paths: PAGE_PATHS[page] }}>{children}</LandingContext.Provider>
  );
}

export function useLanding(): Landing {
  return useContext(LandingContext);
}
