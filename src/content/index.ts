/** Las dos páginas del sitio de Lucky Mob (solo en inglés). */
export type LandingPageKind = "home" | "studio";

/** Ruta de cada página. */
export const PAGE_PATH: Record<LandingPageKind, string> = { home: "/", studio: "/studio" };
