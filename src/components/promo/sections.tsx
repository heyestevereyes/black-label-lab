import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { PromoContent } from "@/content/promo";
import { PAGE_PATH, type LandingPageKind } from "@/content";
import { projects } from "@/data/projects";
import PixelMascot from "@/components/PixelMascot";
import CtaButton from "@/components/promo/CtaButton";
import ReelVideo from "@/components/promo/ReelVideo";
import Faq from "@/components/promo/Faq";
import { Accented, CONTAINER, Eyebrow, Mesh, SectionTitle, type MeshVars } from "@/components/promo/ui";
import GlassIcon from "@/components/promo/GlassIcon";
import type { BenefitIcon } from "@/content/promo";
import WorkGallery, { type LightboxItem, type LightboxProject } from "@/components/promo/WorkGallery";
import { DEFAULT_VIDEO_ASPECT_RATIO, type Project } from "@/types/project";
import { publicImageSize } from "@/lib/imageSize";
import { SITE_NAME } from "@/data/site";

/*
  Secciones de la landing, en el orden del brief. Cada una recibe el texto
  del idioma (`c`, de src/content/promo.ts o promo.en.ts) desde la página.

  Las que también usa el portafolio (/esteve-portfolio) están partidas en
  dos: una vista genérica que recibe textos y botones por props (SiteNav,
  HeroView, LogoStrip, GlassCards, AboutView, FinalCtaView) y la envoltura
  de la landing que le pasa el contenido de Lucky Mob (PromoNav, Hero, Logos...). Las que llevan data-reveal entran con una
  animación suave al hacer scroll (RevealObserver + promo.css); el hero no,
  porque está en pantalla desde el inicio.
*/

const SECTION = "py-16 md:py-24";

interface SectionProps {
  c: PromoContent;
}

/* ── Wordmark de Lucky Mob (public/luckymoblogo.svg, negro, 286x44). ──
   width y height le dan al navegador la proporción (6.5:1); el alto lo
   fija la clase y el ancho sale solo, así nunca se deforma. Sin enlace a
   propósito: en una landing de campaña no se saca al visitante. */
const WORDMARK = { src: "/luckymoblogo.svg", alt: "Lucky Mob", width: 286, height: 44 } as const;


/* ── Navegación: marca a la izquierda, acciones a la derecha. ── */
export function SiteNav({ brand, children }: { brand: ReactNode; children: ReactNode }) {
  return (
    <header
      className="sticky top-0 z-30 border-b border-transparent bg-[#eeefef]/85 backdrop-blur-md
                 [-webkit-backdrop-filter:blur(12px)]"
    >
      <div className={`${CONTAINER} flex h-[68px] items-center justify-between gap-3 md:h-[80px]`}>
        {brand}
        <div className="flex items-center gap-2">{children}</div>
      </div>
    </header>
  );
}

/* ── Header de la landing (home y estudio) ──
   Split real 50/50 desde md: grid de dos columnas iguales, el wordmark
   grande alineado a la izquierda en la primera y la navegación alineada a
   la derecha en la segunda. En móvil se apila: wordmark arriba y la
   navegación debajo, a la izquierda.

   Mismo gutter que el grid de proyectos (BLEED), sin contenedor angosto.
   No es sticky: con el wordmark grande ocuparía demasiada pantalla. */
export const BLEED = "w-full px-4 md:px-8";

const NAV_LINK =
  "promo-focus rounded px-1 py-1 font-satoshi text-[15px] font-medium text-[#141414]/70 transition-colors hover:text-ink md:text-[16px]";
const NAV_SEP = "select-none font-satoshi text-[15px] text-[#141414]/25 md:text-[16px]";

export function PromoNav({ c, page = "home" }: SectionProps & { page?: LandingPageKind }) {
  const home = PAGE_PATH.home;
  // En la home el grid está justo abajo; desde el estudio, Trabajo regresa a la home.
  // Las dos páginas terminan con el bloque de contacto (#agendar).
  const workHref = page === "home" ? "#proyectos" : home;
  const contactHref = "#agendar";
  return (
    <header className={`${BLEED} grid grid-cols-1 items-center gap-y-4 pb-6 pt-6 md:grid-cols-2 md:gap-x-8 md:pb-8 md:pt-8`}>
      <a href={home} className="promo-focus justify-self-start rounded-[6px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...WORDMARK} alt={WORDMARK.alt} className="block h-auto w-[62vw] max-w-[560px] md:w-[min(34vw,560px)]" />
      </a>
      <div className="flex items-center gap-1.5 justify-self-start md:gap-2 md:justify-self-end">
        <nav aria-label={c.nav.label}>
          <ul className="m-0 flex list-none items-center gap-1.5 p-0 md:gap-2">
            <li>
              <a href={workHref} className={NAV_LINK}>
                {c.nav.work}
              </a>
            </li>
            <li aria-hidden className={NAV_SEP}>
              |
            </li>
            <li>
              <a href={contactHref} className={NAV_LINK}>
                {c.nav.contact}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

/* ── 1. Hero ── */
interface HeroViewProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Botones bajo el subtítulo. */
  actions: ReactNode;
  trust: string;
  /** Lo que va a la derecha: el reel (landing) o la foto (portafolio). */
  media: ReactNode;
  /**
   * reel: 40% texto y 60% video 16:9.
   * portrait: texto ancho y la foto vertical (4:5) a la derecha.
   */
  layout?: "reel" | "portrait";
  /**
   * true cuando el hero abre la página (portafolio): lleva el espacio de
   * arriba bajo el nav. En la landing va después del trabajo, cuyo espacio
   * inferior ya lo separa.
   */
  first?: boolean;
}

const HERO_GRID = {
  reel: "grid items-center gap-12 lg:grid-cols-[40fr_60fr] lg:gap-12",
  portrait: "grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-16",
} as const;

export function Hero({ c, first = true }: SectionProps & { first?: boolean }) {
  const h = c.hero;
  return (
    <HeroView
      eyebrow={h.eyebrow}
      title={h.title}
      subtitle={h.subtitle}
      trust={h.trust}
      first={first}
      media={<ReelVideo label={h.reelLabel} />}
      actions={
        <>
          <CtaButton tipo="llamada" seccion="hero" label={h.ctaCall} size="lg" />
          <CtaButton tipo="whatsapp" seccion="hero" label={h.ctaWhatsapp} size="lg" variant="outline" />
        </>
      }
    />
  );
}

export function HeroView({ eyebrow, title, subtitle, actions, trust, media, layout = "reel", first = true }: HeroViewProps) {
  return (
    <section className={`${CONTAINER} pb-16 md:pb-24 ${first ? "pt-8 md:pt-14" : "pt-0"}`}>
      {/* Escritorio: texto y visual lado a lado, centrados entre sí en
          vertical (proporciones en HERO_GRID). Por debajo de lg el visual
          pasa abajo. */}
      <div className={HERO_GRID[layout]}>
        <div>
          <p className="m-0 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-ink">
            <span className="h-2 w-2 rounded-full bg-[#00d71b]" aria-hidden />
            {eyebrow}
          </p>

          <h1 className="m-0 mt-6 font-satoshi text-[clamp(40px,4.4vw,58px)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
            <Accented text={title} />
          </h1>

          <p className="m-0 mt-6 max-w-[34ch] text-[clamp(18px,1.6vw,21px)] leading-[1.45] text-muted">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>

          <p className="m-0 mt-7 flex max-w-[46ch] items-start gap-2.5 text-[15px] leading-snug text-muted">
            <svg className="mt-[2px] shrink-0 text-ink" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6L12 2Z" />
            </svg>
            {trust}
          </p>
        </div>

        {media}
      </div>
    </section>
  );
}

/* ── 2. Logos de clientes ── */
/*
  Balance óptico: en vez de una sola altura, cada logo recibe un tamaño
  que deja su peso visual parecido al de los demás.
    - Área constante: alto = BASE · √(3 / proporción). Un logo muy
      horizontal (Terronella, Dekora) queda más bajo y uno compacto (PSD)
      más alto, con un área parecida.
    - Densidad: se multiplica por (0.5 / ink)^¼, así los logos macizos se
      achican un poco y los de trazo fino crecen un poco.
    - Ajuste fino: `scale` de cada logo en promo.ts, a ojo.
    - Ancho máximo: ninguno pasa de LOGO_MAX_W.
  Los tamaños se calculan en el build con las medidas reales de cada PNG.
  Un logo sin `src` (todavía sin archivo) se muestra como el nombre de la
  empresa en texto, con el mismo gris.
*/
const LOGO_BASE_H = 34;
const LOGO_MAX_W = 160;

function logoSize(src: string, ink: number, scale: number) {
  const { width, height } = publicImageSize(src);
  const ratio = width / height;
  let h = LOGO_BASE_H * Math.sqrt(3 / ratio) * Math.pow(0.5 / ink, 0.25) * scale;
  if (h * ratio > LOGO_MAX_W) h = LOGO_MAX_W / ratio;
  return { w: Math.round(h * ratio), h: Math.round(h), width, height };
}

export interface LogoItem {
  name: string;
  src: string;
  ink: number;
  scale: number;
}

export function Logos({ c }: SectionProps) {
  return <LogoStrip title={c.logos.title} items={c.logos.items} />;
}

/**
 * spread: repartidos a todo el ancho, con carrusel en móvil (landing).
 * grouped: centrados como grupo con un espacio fijo entre ellos, sin
 * carrusel (portafolio, con pocos logos).
 */
export function LogoStrip({
  title,
  items,
  layout = "spread",
}: {
  title: string;
  items: readonly LogoItem[];
  layout?: "spread" | "grouped";
}) {
  const logos = items.map((logo) => ({ ...logo, ...(logo.src ? logoSize(logo.src, logo.ink, logo.scale) : null) }));

  const list = (dup: boolean) => (
    <ul className={`promo-logos-list${dup ? " promo-logos-dup" : ""}`} aria-hidden={dup || undefined}>
      {logos.map((logo) => (
        <li key={logo.name} className="flex items-center justify-center">
          {!("w" in logo) ? (
            <span className="promo-logo-text">{logo.name}</span>
          ) : (
          <Image
            src={logo.src}
            alt={dup ? "" : logo.name}
            width={logo.width}
            height={logo.height}
            sizes={`${logo.w}px`}
            quality={90}
            className="promo-logo"
            style={{ "--w": `${logo.w}px` } as CSSProperties}
          />
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <section data-reveal className={`${CONTAINER} pb-4`}>
      <p className="m-0 text-center font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-muted">
        {title}
      </p>
      {/* Filtro de tono único (promo.css .promo-logo): todo lo oscuro pasa a
          un solo gris y lo claro se vuelve transparente, así los detalles en
          blanco (el corazón de Dekora, la cara del mapache) no se pierden. */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="promo-logo-tone" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.078  0 0 0 0 0.078  0 0 0 0 0.078  -0.4677 -1.5734 -0.1588 0 2.2"
            result="tone"
          />
          <feComposite in="tone" in2="SourceGraphic" operator="in" />
        </filter>
      </svg>
      {/* En móvil, carrusel con desplazamiento automático (la segunda lista
          es la copia que cierra el ciclo); con movimiento reducido, en dos
          filas. Desde md, una sola fila. */}
      {layout === "grouped" ? (
        <div className="promo-logos-grouped mt-8">{list(false)}</div>
      ) : (
        <div className="promo-logos mx-auto mt-8 max-w-[1040px]">
          <div className="promo-logos-track">
            {list(false)}
            {list(true)}
          </div>
        </div>
      )}
    </section>
  );
}

/* ── 3. Cómo funciona ── vive en StepsSection.tsx. */

/* ── 4. Servicios ── */
export function Services({ c }: SectionProps) {
  const s = c.services;
  return (
    <section className={`${CONTAINER} ${SECTION} pt-0 md:pt-0`}>
      <div data-reveal>
        <Eyebrow>{s.eyebrow}</Eyebrow>
        <SectionTitle text={s.title} />
      </div>
      <ul className="m-0 mt-10 grid list-none gap-4 p-0 lg:grid-cols-3">
        {s.items.map((item, i) => {
          const dark = item.featured;
          return (
            <li
              key={item.title}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className={`flex flex-col rounded-[24px] p-7 md:p-8 ${dark ? "bg-ink text-white" : "bg-white text-ink"}`}
            >
              {item.badge && (
                <span className="mb-4 self-start rounded-full bg-[#ff7de3] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                  {item.badge}
                </span>
              )}
              <h3 className="m-0 font-satoshi text-[30px] font-bold leading-[1.05] tracking-[-0.03em]">{item.title}</h3>
              <p className={`m-0 mt-3 text-[17px] leading-[1.45] ${dark ? "text-white/75" : "text-muted"}`}>{item.lead}</p>

              <p className={`m-0 mt-7 font-mono text-[11px] font-bold uppercase tracking-[0.12em] ${dark ? "text-white/70" : "text-muted"}`}>
                {s.includesLabel}
              </p>
              <ul className="m-0 mb-8 mt-3 flex list-none flex-col gap-2.5 p-0">
                {item.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-[16px] leading-snug">
                    <svg className={`mt-[3px] shrink-0 ${dark ? "text-[#00d71b]" : "text-[#2e6aff]"}`} width="16" height="16"
                      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    {inc}
                  </li>
                ))}
              </ul>

              <CtaButton
                tipo="llamada"
                seccion="servicios"
                label={s.cta}
                variant={dark ? "light" : "dark"}
                className="mt-auto w-full"
              />
            </li>
          );
        })}
      </ul>
      <p data-reveal className="m-0 mt-6 text-center text-[14px] text-muted">
        {s.priceNote}
      </p>
    </section>
  );
}

/* ── 5. Beneficios ──
   Cada tarjeta: cuadro con fondo mesh (mismo sistema que "Cómo funciona",
   promo.css) y un ícono de vidrio esmerilado (GlassIcon) al centro; debajo,
   título y descripción. Al pasar el mouse el ícono flota y gira un poco
   (.promo-glass en promo.css, solo sin movimiento reducido). */
const BENEFIT_MESH: MeshVars[] = [
  // Azul con morado y un toque de rosa.
  { "--m-base": "#2e6aff", "--m-1": "#98b6ff", "--m-2": "#8b6cff", "--m-3": "#ff7de3", "--m-4": "#2e6aff" },
  // Rosa con amarillo y morado.
  { "--m-base": "#ff7de3", "--m-1": "#ffc2f1", "--m-2": "#febf29", "--m-3": "#8b6cff", "--m-4": "#ff6ad8" },
  // Amarillo con naranja y verde.
  { "--m-base": "#febf29", "--m-1": "#fff1b0", "--m-2": "#ff8a3d", "--m-3": "#00d71b", "--m-4": "#febf29" },
  // Verde con lima, azul y morado.
  { "--m-base": "#00d71b", "--m-1": "#c6ff5e", "--m-2": "#2e6aff", "--m-3": "#a49bff", "--m-4": "#00c218" },
  // Noche: negro con azul eléctrico, morado y verde.
  { "--m-base": "#141414", "--m-1": "#0700cf", "--m-2": "#8b6cff", "--m-3": "#00d71b", "--m-4": "#141414" },
  // Lavanda con rosa y azul claro.
  { "--m-base": "#98b6ff", "--m-1": "#e4ecff", "--m-2": "#ff7de3", "--m-3": "#8b6cff", "--m-4": "#7f9fff" },
];

export function Benefits({ c }: SectionProps) {
  return <GlassCards eyebrow={c.benefits.eyebrow} title={c.benefits.title} items={c.benefits.items} />;
}

interface GlassCardItem {
  icon: BenefitIcon;
  title: string;
  text: string;
}

/** Tarjetas con mesh e ícono de vidrio: beneficios (landing) y fortalezas (portafolio). */
export function GlassCards({ eyebrow, title, items }: { eyebrow: string; title: string; items: readonly GlassCardItem[] }) {
  return (
    <section className={`${CONTAINER} ${SECTION} pt-0 md:pt-0`}>
      <div data-reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <SectionTitle text={title} />
      </div>
      <ul className="m-0 mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li
            key={item.title}
            data-reveal
            style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            className="promo-benefit rounded-[28px] bg-white p-3"
          >
            <div className="relative isolate grid aspect-[4/3] place-items-center overflow-hidden rounded-[24px]">
              <Mesh vars={BENEFIT_MESH[i % BENEFIT_MESH.length]} />
              <GlassIcon name={item.icon} uid={`b${i}`} className="promo-glass w-[44%]" />
            </div>
            <div className="px-3 pb-4 pt-5">
              <h3 className="m-0 font-satoshi text-[21px] font-bold leading-[1.15] tracking-[-0.015em] text-ink">
                {item.title}
              </h3>
              <p className="m-0 mt-2 text-[16px] leading-[1.5] text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── 6. Trabajo reciente ── */
export function Work({ c }: SectionProps) {
  const w = c.work;
  const items: LightboxProject[] = w.slugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      type: p.tags.en.join(" · "),
      summary: shortSummary(p.description.en),
      cover: w.imageOverrides[p.slug] ?? p.cardImage ?? p.mainImage,
      items: lightboxItems(p),
    }));

  // La home: solo el grid, con el mismo gutter que el header. El h1 no
  // se ve; nombra la página para lectores de pantalla y buscadores.
  return (
    <section id="proyectos" className={`${BLEED} scroll-mt-4 pb-16 md:pb-24`}>
      <h1 className="sr-only">
        {SITE_NAME}: {w.eyebrow}
      </h1>
      <WorkGallery
        projects={items}
        cards="overlay"
        eager
        labels={{ cardCta: w.cardCta, ...w.lightbox }}
        cta={
          <>
            <CtaButton tipo="llamada" seccion="lightbox" label={w.lightbox.ctaCall} size="lg" />
            <CtaButton tipo="whatsapp" seccion="lightbox" label={w.lightbox.ctaWhatsapp} variant="whatsapp" size="lg" />
          </>
        }
      />
    </section>
  );
}

/**
 * Galería del lightbox, en el mismo orden que la página de detalle:
 * primero mainVideo si existe (Reino de Magos); si no, el clip de la
 * tarjeta (card.mp4), que así no se repite con el video principal. Después
 * todos los galleryItems tal como vienen, imágenes y videos de Vimeo
 * mezclados.
 */
export function lightboxItems(p: Project): LightboxItem[] {
  const head: LightboxItem[] = p.mainVideo
    ? [{ type: "video", src: p.mainVideo.src, aspectRatio: p.mainVideo.aspectRatio ?? DEFAULT_VIDEO_ASPECT_RATIO }]
    : p.cardVideo && p.cardImage
      ? [{ type: "clip", src: p.cardVideo, poster: p.cardImage, ...publicImageSize(p.cardImage) }]
      : [];
  const gallery = p.galleryItems.map<LightboxItem>((g) =>
    g.type === "video"
      ? { type: "video", src: g.src, aspectRatio: g.aspectRatio ?? DEFAULT_VIDEO_ASPECT_RATIO }
      : { type: "image", src: g.src, ...publicImageSize(g.src) }
  );
  return [...head, ...gallery];
}

/**
 * Descripción corta para el lightbox, sacada de la del catálogo sin
 * duplicarla: primer párrafo, una o dos oraciones (se deja de sumar al
 * pasar ~140 caracteres). Las rayas del catálogo se cambian por coma para
 * cumplir la regla de la landing de no usar guiones como separador.
 */
function shortSummary(text: string): string {
  const para = text.split(/\n\s*\n/)[0].replace(/\s+[—–]\s+/g, ", ").trim();
  // Corta en ". " seguido de mayúscula o signo de apertura.
  const sentences = para.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡"])/);
  let out = "";
  for (const s of sentences) {
    if (out && out.length >= 140) break;
    out += (out ? " " : "") + s.trim();
  }
  return out;
}

/* ── 7. Sobre mí ── */
export function About({ c }: SectionProps) {
  const a = c.about;
  return (
    <AboutView
      eyebrow={a.eyebrow}
      title={a.title}
      text={a.text}
      photo={{ src: a.photo, alt: a.photoAlt, placeholder: a.photoPlaceholder }}
    />
  );
}

interface AboutViewProps {
  eyebrow: string;
  title: string;
  text: string;
  /**
   * Foto a la izquierda (landing). Sin `photo`, la tarjeta queda en dos
   * columnas de texto: título a la izquierda y párrafo a la derecha
   * (portafolio, donde la foto ya está en el hero).
   */
  photo?: { src: string; alt: string; placeholder?: string };
}

export function AboutView({ eyebrow, title, text, photo }: AboutViewProps) {
  if (!photo) {
    return (
      <section className={`${CONTAINER} ${SECTION} pt-0 md:pt-0`}>
        <div data-reveal className="grid gap-6 rounded-[28px] bg-white p-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:p-12">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle text={title} />
          </div>
          <p className="m-0 self-end text-[clamp(18px,1.6vw,21px)] leading-[1.6] text-muted md:pb-1">{text}</p>
        </div>
      </section>
    );
  }
  const a = { eyebrow, title, text, photo: photo.src, photoAlt: photo.alt, photoPlaceholder: photo.placeholder };
  return (
    <section className={`${CONTAINER} ${SECTION} pt-0 md:pt-0`}>
      <div data-reveal className="grid items-center gap-8 rounded-[28px] bg-white p-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:p-8">
        <div className="relative aspect-square overflow-hidden rounded-[20px] bg-[#eeefef]">
          {a.photo ? (
            <Image src={a.photo} alt={a.photoAlt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          ) : (
            <div className="absolute inset-0 grid place-items-center rounded-[20px] border-2 border-dashed border-[#141414]/20">
              <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">{a.photoPlaceholder}</span>
            </div>
          )}
        </div>
        <div className="md:pr-6">
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <SectionTitle text={a.title} />
          <p className="m-0 mt-6 text-[clamp(18px,1.6vw,21px)] leading-[1.55] text-muted">{a.text}</p>
        </div>
      </div>
    </section>
  );
}

/* ── 8. Testimonios ── */
export function Testimonials({ c }: SectionProps) {
  const t = c.testimonials;
  return (
    <section className={`${CONTAINER} ${SECTION} pt-0 md:pt-0`}>
      <div data-reveal>
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <SectionTitle text={t.title} />
      </div>
      <ul className="m-0 mt-10 grid list-none gap-4 p-0 md:grid-cols-3">
        {t.items.map((item, i) => (
          <li key={i} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
            <figure className="m-0 flex h-full flex-col rounded-[24px] bg-white p-7">
              <svg width="32" height="24" viewBox="0 0 32 24" fill="#2e6aff" aria-hidden>
                <path d="M0 24V14C0 6 4.5 1.2 12 0l1.5 3.4C9 5 7 7.8 7 11h6v13H0Zm19 0V14c0-8 4.5-12.8 12-14l1.5 3.4C28 5 26 7.8 26 11h6v13H19Z" />
              </svg>
              <blockquote className="m-0 mt-5 text-[19px] font-medium leading-[1.45] text-ink">{item.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#eeefef] font-mono text-[13px] font-bold text-muted" aria-hidden>
                  {item.name.charAt(0)}
                </span>
                <span className="text-[15px] leading-snug">
                  <span className="block font-bold text-ink">{item.name}</span>
                  <span className="block text-muted">
                    {item.role}, {item.brand}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── 9. Preguntas frecuentes ── */
export function FaqSection({ c }: SectionProps) {
  const f = c.faq;
  return (
    <section className={`${CONTAINER} ${SECTION} pt-0 md:pt-0`}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <div data-reveal>
            <Eyebrow>{f.eyebrow}</Eyebrow>
            <SectionTitle text={f.title} />
          </div>
          {/* Tarjeta CTA: fija al hacer scroll en escritorio. */}
          <div data-reveal className="mt-8 rounded-[24px] bg-[#ff7de3] p-7 lg:sticky lg:top-[104px]">
            <span aria-hidden className="block"><PixelMascot size={56} /></span>
            <p className="m-0 mt-5 font-satoshi text-[26px] font-bold leading-[1.1] tracking-[-0.02em] text-ink">{f.asideTitle}</p>
            <p className="m-0 mt-2 text-[16px] leading-[1.5] text-[#141414]/80">{f.asideText}</p>
            <CtaButton tipo="whatsapp" seccion="faq" label={c.hero.ctaWhatsapp} className="mt-6 w-full" />
          </div>
        </div>
        <div data-reveal>
          <Faq items={f.items} />
        </div>
      </div>
    </section>
  );
}

/* ── 10. CTA final y footer ── */
const FOOTER_LINK = "promo-focus rounded text-white/80 underline-offset-4 hover:text-white hover:underline";

interface FinalCtaViewProps {
  id: string;
  title: string;
  subtitle: string;
  actions: ReactNode;
  /** El pixel arriba del título. */
  mascot?: boolean;
  footer: ReactNode;
  /**
   * center: centrado en el contenedor de 1280px (portafolio).
   * left: alineado a la izquierda con el mismo margen que el header y el
   * footer (Lucky Mob).
   */
  align?: "center" | "left";
  /**
   * ink: gris muy oscuro, con aire debajo (portafolio).
   * black: negro puro (--bg-dark) y poco espacio abajo, porque el footer
   * negro va pegado justo después (Lucky Mob).
   */
  tone?: "ink" | "black";
}

/** Bloque oscuro final: título, botones y el footer debajo. */
export function FinalCtaView({
  id,
  title,
  subtitle,
  actions,
  mascot = false,
  footer,
  align = "center",
  tone = "ink",
}: FinalCtaViewProps) {
  const left = align === "left";
  const black = tone === "black";
  return (
    <section id={id} className={`${black ? "bg-dark" : "bg-ink"} text-white`}>
      <div className={`${left ? BLEED : CONTAINER} pb-10 pt-20 md:pt-28 ${black ? "md:pb-12" : ""}`}>
        <div
          data-reveal
          className={`flex flex-col ${left ? "items-start text-left" : "items-center text-center"} ${
            footer || black ? "" : "pb-10 md:pb-16"
          }`}
        >
          {mascot && <span aria-hidden className="block"><PixelMascot size={72} /></span>}
          <h2 className={`m-0 ${mascot ? "mt-8 " : ""}max-w-[14ch] font-satoshi text-[clamp(40px,7vw,88px)] font-medium leading-[0.98] tracking-[-0.045em]`}>
            <Accented text={title} />
          </h2>
          <p className="m-0 mt-6 max-w-[40ch] text-[clamp(18px,1.6vw,21px)] leading-[1.45] text-white/75">{subtitle}</p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">{actions}</div>
        </div>
        {footer}
      </div>
    </section>
  );
}

/**
 * Bloque de contacto (#agendar), al final de la home y del estudio. El
 * footer va aparte (SiteFooter), a todo el ancho.
 */
export function FinalCta({ c }: SectionProps) {
  const f = c.final;
  return (
    <FinalCtaView
      id="agendar"
      title={f.title}
      subtitle={f.subtitle}
      align="left"
      tone="black"
      actions={
        <>
          <CtaButton tipo="llamada" seccion="final" label={f.ctaCall} size="lg" variant="light" />
          <CtaButton tipo="whatsapp" seccion="final" label={f.ctaWhatsapp} size="lg" variant="outlineLight" />
        </>
      }
      footer={null}
    />
  );
}

/** El footer en su propio bloque oscuro, a todo el ancho: el mismo gutter
    que el header, el grid y "What we do". */
export function SiteFooter({ c, mobileBar = false }: SectionProps & { mobileBar?: boolean }) {
  return (
    <div className="bg-dark text-white">
      {/* Pegado al bloque de contacto (mismo negro): poco espacio arriba.
          mobileBar: en móvil deja debajo el alto de la barra fija de
          WhatsApp, dentro del fondo oscuro. */}
      <div className={`${BLEED} pt-6 md:pb-10 md:pt-8 ${mobileBar ? "pb-[124px]" : "pb-10"}`}>
        <StudioFooter c={c} standalone />
      </div>
    </div>
  );
}

/* ── What we do (home) ──
   Fondo claro con la retícula de puntos del sitio (.dot-grid). Eyebrow,
   titular en mayúsculas y cinco filas separadas por líneas finas a todo el
   ancho: número y título a la izquierda, descripción a la derecha (45%).
   En móvil cada fila se apila: número y título arriba, descripción abajo. */
const RULE = "border-[#141414]/15";

export function WhatWeDo({ c }: SectionProps) {
  const w = c.whatWeDo;
  return (
    <section id="what-we-do" className="dot-grid">
      <div className={`${BLEED} py-16 md:py-24`}>
        <p data-reveal className="m-0 font-mono text-[12px] font-bold uppercase tracking-[0.18em] text-muted">
          {w.eyebrow}
        </p>
        <div data-reveal className={`mt-5 border-t ${RULE} pt-8 md:mt-6 md:pt-10`}>
          {/* Dos líneas desde md: el tamaño sigue al ancho para que la primera
              ("STRATEGY, INNOVATION, AND EXPRESSION") quepa completa. */}
          <h2 className="m-0 font-satoshi text-[clamp(30px,4vw,72px)] font-bold uppercase leading-[0.95] tracking-[-0.035em] text-ink">
            {w.title}
          </h2>
        </div>
        <ol className={`m-0 mt-10 list-none border-t ${RULE} p-0 md:mt-16`}>
          {w.items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              className={`grid gap-3 border-b ${RULE} py-7 md:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] md:items-baseline md:gap-10 md:py-10`}
            >
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="shrink-0 font-mono text-[12px] font-bold tracking-[0.08em] text-muted md:text-[13px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="m-0 font-satoshi text-[clamp(20px,2.1vw,30px)] font-bold uppercase leading-[1.05] tracking-[-0.01em] text-ink">
                  {item.title}
                </h3>
              </div>
              <p className="m-0 max-w-[54ch] text-[16px] leading-[1.5] text-muted md:text-[17px]">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StudioFooter({ c, standalone = false }: SectionProps & { standalone?: boolean }) {
  const year = new Date().getFullYear();
  return (
        <footer className={`text-[14px] text-white/65 ${standalone ? "" : "mt-24 border-t border-white/15 pt-8"}`}>
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            {/* El SVG es negro: invert lo pasa a blanco sobre el fondo oscuro. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...WORDMARK} alt={WORDMARK.alt} className="h-[20px] w-auto invert md:h-[24px]" />
            <a href={`mailto:${c.contact.email}`} className={FOOTER_LINK}>
              {c.contact.email}
            </a>
            <nav aria-label={c.footer.socialLabel}>
              <ul className="m-0 flex list-none gap-5 p-0">
                {c.footer.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={FOOTER_LINK}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="mt-6 flex flex-col items-center justify-between gap-3 md:flex-row">
            <p className="m-0">
              © {year} {c.footer.rights}
            </p>
            <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
              {c.footer.privacy.href ? (
                <a href={c.footer.privacy.href} className={FOOTER_LINK}>
                  {c.footer.privacy.label}
                </a>
              ) : (
                <span>{c.footer.privacy.label}</span>
              )}
            </div>
          </div>
        </footer>
  );
}
