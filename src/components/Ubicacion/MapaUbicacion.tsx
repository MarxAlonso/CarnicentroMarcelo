import { FaWhatsapp } from "react-icons/fa";
import { MdAccessTime, MdDirections, MdPlace } from "react-icons/md";
import {
  HOURS_DISPLAY,
  SITE,
  comoLlegarUrl,
  direccionCompleta,
  mapaEmbedUrl,
  mapaUrl,
  whatsappUrl,
} from "@/lib/site";

/**
 * Dirección, horario y mapa del local.
 *
 * Es un componente de servidor: el único JavaScript que carga es el del propio
 * mapa de Google, y solo cuando el visitante llega hasta él (`loading="lazy"`).
 * El mapa busca por nombre y dirección, así que funciona sin coordenadas.
 */
export function MapaUbicacion({ titulo = "Dónde estamos" }: { titulo?: string }) {
  return (
    <section aria-labelledby="ubicacion-titulo" className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
      <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 id="ubicacion-titulo" className="font-display text-3xl font-bold text-brand-ink-deep">
          {titulo}
        </h2>

        <div className="flex gap-3">
          <MdPlace className="mt-1 shrink-0 text-2xl text-brand-ink" aria-hidden="true" />
          <address className="not-italic leading-relaxed text-ink">
            <strong>{SITE.name}</strong>
            <br />
            {direccionCompleta()}
            <br />
            Perú
          </address>
        </div>

        <div className="flex gap-3">
          <MdAccessTime className="mt-1 shrink-0 text-2xl text-brand-ink" aria-hidden="true" />
          <dl className="w-full divide-y divide-line">
            {HOURS_DISPLAY.map((h) => (
              <div key={h.label} className="flex flex-wrap justify-between gap-2 py-1.5 first:pt-0">
                <dt className="text-ink-muted">{h.label}</dt>
                <dd className="font-medium tabular-nums text-ink">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-1 flex flex-wrap gap-3">
          <a
            href={comoLlegarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            <MdDirections className="text-xl" aria-hidden="true" />
            Cómo llegar
          </a>
          <a
            href={whatsappUrl("Hola, quiero consultar antes de ir al local.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-brand px-5 py-3 font-semibold text-brand-ink transition-colors hover:bg-surface-warm"
          >
            <FaWhatsapp className="text-xl" aria-hidden="true" />
            Escribir antes de ir
          </a>
        </div>
      </div>

      <div className="min-h-[320px] overflow-hidden rounded-2xl border border-line bg-surface-2">
        <iframe
          title={`Mapa de ${SITE.name}: ${direccionCompleta()}`}
          src={mapaEmbedUrl()}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full min-h-[320px] w-full border-0"
        />
        <noscript>
          <a href={mapaUrl()} className="block p-6 font-medium text-brand-ink underline">
            Ver el mapa en Google Maps
          </a>
        </noscript>
      </div>
    </section>
  );
}
