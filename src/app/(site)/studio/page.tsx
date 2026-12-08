import StudioPage, { studioMetadata } from "@/app/_landing/StudioPage";

/** /studio: todo lo que no es el grid de proyectos. */
export const metadata = studioMetadata();

export default function Studio() {
  return <StudioPage />;
}
