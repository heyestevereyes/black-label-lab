import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { SITE_URL, siteForHost } from "@/data/site";

/**
 * /sitemap.xml según el dominio (lee el host, así que se genera en cada
 * petición):
 *  - reyno-studio.com: la home (/) y el estudio (/studio).
 *  - estevereyes.com: vacío; el portafolio lleva noindex.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (siteForHost(headers().get("host")) === "portfolio") return [];

  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/studio`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];
}
