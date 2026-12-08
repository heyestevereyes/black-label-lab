import StudioPage, { studioMetadata } from "@/app/_landing/StudioPage";

/** /estudio: todo lo que no es el grid de proyectos, en español. */
export const metadata = studioMetadata("es");

export default function SpanishStudio() {
  return <StudioPage lang="es" />;
}
