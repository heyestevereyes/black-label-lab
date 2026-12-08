import type { ReactNode } from "react";
import { LandingDocument, landingMetadata, landingViewport } from "@/app/_landing/document";

/** Layout raíz del sitio de Lucky Mob ("/" y "/studio"), solo en inglés. */
export const metadata = landingMetadata();
export const viewport = landingViewport;

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <LandingDocument serifAccent={false}>{children}</LandingDocument>;
}
