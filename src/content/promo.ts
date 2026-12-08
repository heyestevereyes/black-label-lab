/**
 * All visible copy of the Lucky Mob site (home "/" and studio "/studio").
 * The site is English only.
 *
 * Rules:
 *  - No em dashes or dashes as separators in visible text.
 *  - Price only appears in `services.priceNote` and in the FAQ.
 *  - Words between asterisks (*like this*) are the headline accent; on
 *    Lucky Mob they render in the same Satoshi as the rest of the title.
 */
import { CONTACT_EMAIL, SOCIAL_LINKS, WHATSAPP_URL } from "@/data/site";

const WHATSAPP_MESSAGE =
  "Hi, I saw Lucky Mob's website and I'm interested in a branding or website project.";

export const promo = {
  meta: {
    title: "Branding and websites for businesses ready to grow | Lucky Mob",
    studioTitle: "Studio | Lucky Mob",
    description:
      "Strategic brand design and websites for businesses ready to grow. Fixed pricing, a clear process and real attention to detail. Book a 15 minute call.",
    // English share image, 1200 x 630.
    ogImage: "/promo/og-en.jpg",
  },

  contact: {
    // TODO: same Cal.com event as the Spanish version. Create an English
    // event if you want the booking page in English too.
    calendarUrl: "https://cal.com/esteve-reyes-cgtomq/tengo-un-proyecto-nuevo",
    whatsappUrl: `${WHATSAPP_URL}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    email: CONTACT_EMAIL,
  },

  nav: {
    label: "Main",
    work: "Work",
    contact: "Contact",
    langLabel: "Language",
  },

  hero: {
    eyebrow: "Lucky Mob · Branding and Websites",
    title: "Your brand should look as good as what you *sell.*",
    subtitle:
      "Strategic brand design and websites for businesses ready to grow. Every project is handled up close, with strategy, attention to detail and a clear process from start to finish.",
    ctaCall: "Book a 15 min call",
    ctaWhatsapp: "Message us on WhatsApp",
    trust:
      "Over 10 years building brands and digital products for fintech, healthcare, retail and food.",
    reelLabel: "Lucky Mob project reel",
  },

  logos: {
    title: "Brands that already trust Lucky Mob",
    items: [
      { name: "Reino de Magos", src: "/promo/logos/reino-de-magos.png", ink: 0.64, scale: 1.12 },
      { name: "Dekora", src: "/promo/logos/dekora.png", ink: 0.49, scale: 1 },
      { name: "Terronella", src: "/promo/logos/terronella.png", ink: 0.24, scale: 1 },
      { name: "PSD", src: "/promo/logos/psd.png", ink: 0.72, scale: 0.9 },
      { name: "Acuario", src: "/promo/logos/acuario.png", ink: 0.41, scale: 1 },
    ],
  },

  steps: {
    eyebrow: "How it works",
    title: "Three steps, *zero surprises.*",
    items: [
      {
        title: "We talk.",
        text: "A 15 minute call to understand your business, your goals and what you need.",
      },
      {
        title: "You get a clear proposal.",
        text: "Scope, timeline and a fixed price. No fine print.",
      },
      {
        title: "We design and deliver.",
        text: "We work in stages with revisions included, until your brand is ready to launch.",
      },
    ],
    mockups: {
      call: {
        title: "Lucky Mob · 15 min",
        avatar: "LM",
        subtitle: "Pick a time",
        times: ["10:00", "12:30", "16:00"],
        selected: 1,
        button: "Confirm",
        whatsapp: "Hi, I'm interested in a website",
        whatsappTime: "11:42",
      },
      proposal: {
        label: "Proposal",
        title: "Proposal · Branding + Website",
        scopeLabel: "Scope",
        scope: ["Brand strategy", "Visual identity", "Shopify website"],
        timelineLabel: "Stages",
        timeline: ["Brand", "Website", "Launch"],
        tag: "Fixed price",
      },
      delivery: {
        back: { src: "/promo/steps/rdm-smallthumbnail.png", alt: "Reino de Magos website" },
        middle: { src: "/promo/steps/kapital-dashboard.jpg", alt: "Kapital dashboard" },
        phone: { src: "/promo/steps/forte-smallthumb.png", alt: "Forte Fitness website on mobile" },
      },
    },
  },

  services: {
    eyebrow: "Services",
    title: "What Lucky Mob does for *your business.*",
    cta: "Let's talk",
    includesLabel: "Includes",
    items: [
      {
        title: "Branding",
        lead: "An identity people recognize and remember.",
        includes: [
          "Brand strategy",
          "Logo and variations",
          "Color palette and typography",
          "Key applications",
          "Brand guidelines",
        ],
        featured: false,
        badge: "",
      },
      {
        title: "Website",
        lead: "A website that explains, persuades and sells.",
        includes: [
          "Strategy and structure",
          "UX/UI design",
          "Shopify or custom development",
          "Mobile version",
          "Basic SEO",
          "Training",
        ],
        featured: false,
        badge: "",
      },
      {
        title: "Branding + Website",
        lead: "Everything you need to launch or relaunch your business, with one vision from start to finish.",
        includes: ["Everything in Branding", "Everything in Website"],
        featured: true,
        badge: "Complete",
      },
    ],
    // TODO: confirm the English price (see the FAQ too).
    priceNote: "Branding and website projects starting at $600 USD.",
  },

  benefits: {
    eyebrow: "Why work with Lucky Mob",
    title: "Serious design, *personal* service.",
    items: [
      {
        icon: "chat",
        title: "Work directly with the founder.",
        text: "You talk to the person designing your project, not an account manager.",
      },
      {
        icon: "compass",
        title: "Strategy before aesthetics.",
        text: "Every design decision serves a goal for your business.",
      },
      {
        icon: "lock",
        title: "Fixed price.",
        text: "You know exactly what you'll invest from day one.",
      },
      {
        icon: "checklist",
        title: "Clear process.",
        text: "You always know what stage your project is in.",
      },
      {
        icon: "key",
        title: "You own everything.",
        text: "Files, code and usage rights. No rentals, no lock in.",
      },
      {
        icon: "heart",
        title: "Real support.",
        text: "We train you to run your website and stay available after launch.",
      },
    ],
  },

  work: {
    eyebrow: "Recent work",
    title: "Projects that speak *for themselves.*",
    slugs: ["reino-de-magos", "kapital", "forte-fitness", "aeric"],
    // Cover to use instead of the catalog one. Reino de Magos needs it: its
    // cardImage is the first (plain purple) frame of its video.
    imageOverrides: {
      "reino-de-magos": "/proyectos/ReinoDeMagos/gallery-10.jpg",
    } as Record<string, string>,
    cardCta: "View project",
    lightbox: {
      label: "Project",
      close: "Close",
      prev: "Previous project",
      next: "Next project",
      of: "of",
      videoLabel: "Project video",
      imageAlt: "image", // "Kapital, image 3 of 8"
      ctaTitle: "Want something like this for *your brand?*",
      ctaText: "Book a 15 minute call and let's talk about your project.",
      ctaCall: "Book a 15 min call",
      ctaWhatsapp: "Message us on WhatsApp",
      nextProject: "Next project",
    },
  },

  about: {
    eyebrow: "About",
    title: "Hi, I'm *Esteve,* founder of Lucky Mob.",
    text: "I've spent over 10 years designing brands and digital products. I was Art Director at Kapital and designed clinical platforms at Oracle Health. I founded Lucky Mob to work on a few projects at a time and give each one the attention it deserves.",
    photo: "/promo/esteve.jpg",
    photoAlt: "Esteve Reyes, founder of Lucky Mob",
    // Shown only if photo is empty.
    photoPlaceholder: "Photo of Esteve",
  },

  testimonials: {
    eyebrow: "Testimonials",
    title: "What our *clients* say.",
    // English translations of the testimonials approved in Spanish.
    items: [
      {
        quote:
          "I came in with a bakery and no name. Lucky Mob guided me from naming to the full identity, and achieved something I couldn't put into words: a brand that feels elegant but warm, like my own kitchen. My customers recognize it and remember it.",
        name: "Aranza Sorchini",
        role: "Founder",
        brand: "Terronella",
      },
      {
        quote:
          "We had a catalog of over 90 products in a PDF and quoted everything by hand. Lucky Mob designed a platform where customers build their order and the quote comes straight to us on WhatsApp. We respond faster and look far more professional.",
        name: "Germán",
        role: "Sales Director",
        brand: "Dekora",
      },
      {
        quote:
          "Lucky Mob redesigned our entire online store and integrated real time card pricing. Since launch, our sales are up almost 30%. They understood the business before designing a single screen.",
        name: "Santiago",
        role: "CEO",
        brand: "Reino de Magos",
      },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "What people *always* ask us.",
    asideTitle: "Have another question?",
    asideText: "Ask us directly. The founder answers, not a bot.",
    items: [
      {
        q: "How much does a project cost?",
        a: "Branding and website projects start at $600 USD. The final price depends on scope, and you'll know it before we begin.",
      },
      {
        q: "How long does it take?",
        a: "It depends on the project. Your proposal includes a timeline with dates for each stage.",
      },
      {
        q: "How do payments work?",
        a: "Usually a deposit to get started and the balance on delivery. We can adjust this to fit the project.",
      },
      {
        q: "How many revisions are included?",
        a: "Each stage includes the rounds of revisions defined in your proposal.",
      },
      {
        q: "What platforms does Lucky Mob work with?",
        a: "Shopify for online stores, and custom development when the project calls for it.",
      },
      {
        q: "What happens after delivery?",
        a: "We train you to manage your website and stay available for support and improvements.",
      },
      {
        q: "Does Lucky Mob work with businesses outside Mexico?",
        a: "Yes. Lucky Mob works remotely with clients in Mexico and around the world.",
      },
    ],
  },

  final: {
    title: "We're ready to work on your project.",
    subtitle: "Book a 15 minute call. No pressure, no commitment.",
    ctaCall: "Book a call",
    ctaWhatsapp: "Message us on WhatsApp",
  },

  // "What we do" (home, entre el contacto y el footer). En inglés en los dos
  // idiomas a propósito: así se pidió, tal cual.
  whatWeDo: {
    eyebrow: "WHAT WE DO",
    title: "STRATEGY, INNOVATION, AND EXPRESSION BUILT FROM THE STREET UP.",
    items: [
      {
        title: "CULTURAL INTELLIGENCE",
        text: "Insight from real conversations, lived behavior, and the people shaping what's next.",
      },
      {
        title: "BRAND STRATEGY",
        text: "Positioning, story, architecture, and the hard choices that help a brand move with clarity and conviction.",
      },
      {
        title: "INNOVATION",
        text: "New products, occasions, and experiences shaped by real behavior, unmet needs, and emerging rituals.",
      },
      {
        title: "IDENTITY & PACKAGING",
        text: "Brand systems designed to work in hand, on shelf, on screen, and out in the real world.",
      },
      {
        title: "CAMPAIGN & BRAND WORLDS",
        text: "Campaigns, content, motion, and experiences people can see, feel, and step into.",
      },
    ],
  },

  footer: {
    rights: "Lucky Mob",
    social: SOCIAL_LINKS,
    socialLabel: "Social media",
    // TODO: link to the privacy notice page when it exists.
    privacy: { label: "Privacy notice", href: "" },
  },

  mobileBar: {
    cta: "Message us on WhatsApp",
  },
} as const;

/** Íconos de los beneficios (ver GlassIcon.tsx). */
export type BenefitIcon = "chat" | "compass" | "lock" | "checklist" | "key" | "heart";

/** Convierte los literales de `as const` en tipos generales (string, number). */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? readonly Widen<U>[]
        : T extends object
          ? { readonly [K in keyof T]: Widen<T[K]> }
          : T;

type Base = Widen<typeof promo>;
type Benefit = Omit<Base["benefits"]["items"][number], "icon"> & { readonly icon: BenefitIcon };

/**
 * Forma del contenido de la landing, derivada de `promo` con los textos
 * como string. Las secciones la reciben como prop.
 */
export type PromoContent = Omit<Base, "benefits"> & {
  readonly benefits: Omit<Base["benefits"], "items"> & { readonly items: readonly Benefit[] };
};
