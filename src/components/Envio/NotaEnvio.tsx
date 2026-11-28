import { MdLocalShipping } from "react-icons/md";
import { ENVIO } from "@/lib/site";

/**
 * Aviso de envío que acompaña a cada producto.
 *
 * Es solo texto, sin enlace: dentro de las tarjetas todo el área ya lleva a la
 * ficha del corte.
 */
export function NotaEnvio({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-center gap-1.5 text-xs font-semibold text-ink-muted ${className}`}>
      <MdLocalShipping className="shrink-0 text-base text-brand-ink" aria-hidden="true" />
      {ENVIO.corto}
    </p>
  );
}
