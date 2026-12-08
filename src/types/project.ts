/**
 * Idiomas del catálogo. El sitio solo muestra inglés (`.en`); el catálogo
 * conserva también el español de cada descripción y etiqueta.
 */
type Locale = "es" | "en";

/** Valor con una variante por idioma. */
export type Localized<T> = Record<Locale, T>;

/**
 * Un elemento de la galería del detalle de proyecto.
 *
 * `aspectRatio` solo aplica a `type: "video"`: define el padding-top del
 * contenedor que reserva la proporción del iframe (por ejemplo "56.25%"
 * para 16:9, "75%" para 4:3). Si se omite en un video se usa 16:9.
 * En `type: "image"` se ignora — las imágenes conservan su proporción
 * natural al escalar a ancho completo.
 */
export interface GalleryItem {
  type: "image" | "video";
  src: string;
  aspectRatio?: string;
}

/** Proporción por defecto de los videos: 16:9. */
export const DEFAULT_VIDEO_ASPECT_RATIO = "56.25%";

/**
 * Forma de un proyecto. Tipar el catálogo con esta interface hace que
 * TypeScript valide cualquier proyecto que se agregue en el futuro —
 * incluido que traiga los dos idiomas.
 */
export interface Project {
  /** Segmento de URL — resuelve a /[locale]/proyectos/[slug] */
  slug: string;
  /** Nombre del proyecto; igual en los dos idiomas. */
  name: string;
  /** Categorías por idioma; se renderizan como pills en el detalle. */
  tags: Localized<string[]>;
  /** Texto de introducción del detalle, por idioma. */
  description: Localized<string>;
  /**
   * Imagen principal del detalle.
   *
   * Se sigue exigiendo aunque el proyecto traiga mainVideo: es la portada
   * de la tarjeta en la grilla cuando no hay cardImage, y ahi hace falta
   * un fotograma fijo.
   */
  mainImage: string;
  /**
   * Video que sustituye a la imagen principal en la pagina de detalle.
   * Mismo truco de padding-top que la galeria para reservar la proporcion
   * antes de que cargue el iframe; si se omite aspectRatio se usa 16:9.
   */
  mainVideo?: {
    src: string;
    aspectRatio?: string;
  };
  /**
   * Portada de la tarjeta en la grilla. Si se omite se usa mainImage,
   * que es lo que hacían todos los proyectos antes de que Kapital
   * necesitara una portada distinta a su imagen principal.
   */
  cardImage?: string;
  /**
   * Portada animada (mp4 en bucle, sin audio). Si existe, la tarjeta la
   * reproduce encima de cardImage, que queda como póster mientras carga.
   * Para portadas animadas usar esto y no GIF: un GIF pesa decenas de
   * veces más que el mismo clip en mp4.
   */
  cardVideo?: string;
  /** Contenido de la galería: imágenes y/o videos, en orden. */
  galleryItems: GalleryItem[];

  /**
   * Campos exclusivos de la tarjeta en la grilla, tomados de Figma.
   * No forman parte de la forma pedida para el detalle, pero se conservan
   * porque quitarlos regresaría el diseño ya aprobado de ProjectsSection.
   */
  /** Fondo CSS opcional detrás del arte (color o degradado). */
  backgroundStyle?: string;
  /** Velo negro sobre el arte para que el título encima siga legible. 0 = sin velo. */
  overlayOpacity?: number;
}
