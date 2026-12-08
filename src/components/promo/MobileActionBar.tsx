import type { ReactNode } from "react";

/**
 * Barra fija inferior, solo por debajo de md, con un botón a todo el ancho:
 * WhatsApp en el estudio y Download CV en el portafolio. Deja antes un
 * espacio del mismo alto en el flujo de la página para no tapar el footer
 * (reserve). Si el footer ya reserva ese espacio en su propio fondo (el
 * estudio, con SiteFooter mobileBar), se pasa reserve={false}.
 * env(safe-area-inset-bottom) la separa de la barra de gestos del iPhone.
 */
export default function MobileActionBar({ children, reserve = true }: { children: ReactNode; reserve?: boolean }) {
  return (
    <>
      {reserve && <div aria-hidden className="h-[84px] md:hidden" />}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#141414]/10 bg-[#eeefef]/90
                   px-4 pt-3 backdrop-blur-md [-webkit-backdrop-filter:blur(12px)] md:hidden"
        style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
      >
        {children}
      </div>
    </>
  );
}
