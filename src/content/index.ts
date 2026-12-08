import { promo, type PromoContent } from "./promo";
import { promoEn } from "./promo.en";

/** Idiomas de la landing: "/" en español y "/en" en inglés. */
export type Lang = "es" | "en";

export const LANGS: readonly Lang[] = ["es", "en"];

/** Ruta de la home (grid de proyectos) en cada idioma. */
export const LANG_PATH: Record<Lang, string> = { es: "/", en: "/en" };

/** Ruta de la página del estudio (todo lo que no es el grid) en cada idioma. */
export const STUDIO_PATH: Record<Lang, string> = { es: "/estudio", en: "/en/studio" };

/** Las dos páginas de la landing. */
export type LandingPageKind = "home" | "studio";

export const PAGE_PATHS: Record<LandingPageKind, Record<Lang, string>> = { home: LANG_PATH, studio: STUDIO_PATH };

const CONTENT: Record<Lang, PromoContent> = { es: promo, en: promoEn };

/** Todo el texto de la landing en el idioma pedido. */
export function getPromo(lang: Lang): PromoContent {
  return CONTENT[lang];
}
