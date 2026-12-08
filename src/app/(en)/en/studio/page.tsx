import StudioPage, { studioMetadata } from "@/app/_landing/StudioPage";

/** /en/studio: todo lo que no es el grid de proyectos, en inglés. */
export const metadata = studioMetadata("en");

export default function EnglishStudio() {
  return <StudioPage lang="en" />;
}
