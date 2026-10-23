import type { Metadata } from "next";
import Link from "next/link";

import { FaqVisible } from "@/components/Pilar/FaqVisible";
import { MapaUbicacion } from "@/components/Ubicacion/MapaUbicacion";
import { CATALOGO, cortesPorTipo } from "@/content/catalogo";
import {
  ADDRESS,
  ALIAS,
  FORMAS_DE_PAGO,
  HOURS_DISPLAY,
  SITE,
  direccionCompleta,
} from "@/lib/site";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  jsonLd,
  type Faq,
} from "@/lib/schema";

/**
 * Página local: dónde está la carnicería y cómo llegar.
 *
 * Responde las búsquedas «carnicería en San Martín de Porres», «carnicería en
 * Caquetá» y «carnicería cerca de mí» con los datos que Google usa para el
 * negocio local: dirección, horario y mapa. Distrito y zona salen de `ADDRESS`.
 */

const distrito = ADDRESS.district;
const zona = ADDRESS.zona;
const lugar = `${zona}, ${distrito}`;

export const metadata: Metadata = {
  title: `Carnicería en ${distrito} (${zona})`,
  description: `${SITE.name} en ${zona}, ${distrito}: ${ADDRESS.street}. Carne de res y cerdo fresca, abierto todos los días. Delivery por WhatsApp.`,
  alternates: { canonical: "/carniceria-en-san-martin-de-porres" },
};

const FAQS: Faq[] = [
  {
    pregunta: `¿Dónde queda ${SITE.name}?`,
    respuesta: `Estamos en ${direccionCompleta()}, Perú, en la zona de ${zona}, distrito de ${distrito}. En esta página tienes el mapa y el botón «Cómo llegar», que abre la ruta en Google Maps desde donde estés.`,
  },
  {
    pregunta: `¿Hay una carnicería en ${zona}, ${distrito}?`,
    respuesta: `Sí: ${SITE.name} atiende en ${ADDRESS.street}, en ${zona}. Vendemos carne de res y de cerdo fresca, con el precio por kilo publicado en esta web, y también hacemos entregas a domicilio coordinadas por WhatsApp.`,
  },
  {
    pregunta: `¿${SITE.name} es lo mismo que ${ALIAS[2]} o ${ALIAS[0]}?`,
    respuesta: `Sí. ${SITE.name} es la carnicería de ${zona}, en ${distrito}, y mucha gente la busca como ${ALIAS.join(", ")}. Es un negocio peruano, con local en ${ADDRESS.street}, Lima.`,
  },
  {
    pregunta: "¿Qué horario tiene la carnicería?",
    respuesta: `Atendemos ${HOURS_DISPLAY.map((h) => `${h.label.toLowerCase()}: ${h.value}`).join("; ")}. Abrimos también los domingos, desde más temprano.`,
  },
  {
    pregunta: "¿Atienden los domingos?",
    respuesta:
      "Sí. Los domingos abrimos a las 6:00 a. m. y atendemos hasta las 2:30 p. m., el día en que más se compra para la parrilla y el almuerzo familiar.",
  },
  {
    pregunta: "¿Puedo escribir antes de ir para asegurar el corte que busco?",
    respuesta:
      "Sí, y es lo más recomendable si necesitas un corte específico, un gramaje o una cantidad grande. Escríbenos por WhatsApp y te confirmamos disponibilidad antes de que salgas.",
  },
  {
    pregunta: "¿Qué formas de pago aceptan?",
    respuesta: `${FORMAS_DE_PAGO.join(", ")}. El detalle se confirma al cerrar el pedido.`,
  },
  {
    pregunta: "Si no puedo ir al local, ¿hacen delivery?",
    respuesta:
      "Sí. Entregamos a domicilio en Lima con pedido coordinado por WhatsApp un día antes, empacado y con cadena de frío.",
  },
];

export default function CarniceriaEnLimaPage() {
  const res = cortesPorTipo("res").length;
  const cerdo = cortesPorTipo("cerdo").length;

  const schema = [
    buildFaqSchema(FAQS),
    buildBreadcrumbSchema([
      { nombre: "Inicio", url: "/" },
      { nombre: "Carnicería en Lima", url: "/carniceria-en-san-martin-de-porres" },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />

      <section className="bg-surface-warm">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-ink">
            Carnicería en {lugar}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-brand-ink-deep md:text-5xl">
            Carnicería en {distrito} ({zona}): dirección, horario y cómo llegar
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink">
            {SITE.name} está en <strong>{direccionCompleta()}</strong>, en la zona de {zona}. Vendemos {CATALOGO.length}{" "}
            cortes frescos de res y de cerdo con el precio por kilo publicado, abrimos de lunes a
            domingo y también llevamos el pedido a domicilio.
          </p>
          <p className="mt-3 text-sm text-ink-muted">
            También nos buscan como {ALIAS.join(", ")}: somos el mismo local.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-14">
        <MapaUbicacion titulo="Cómo llegar" />
      </div>

      <section className="mx-auto max-w-5xl px-6 pb-16" aria-labelledby="que-hay">
        <h2 id="que-hay" className="font-display text-3xl font-bold text-brand-ink-deep md:text-4xl">
          Qué encontrarás en el local
        </h2>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Los mismos cortes y precios que ves en la web, cortados a pedido y con la opción de
          porcionarlos por gramaje.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Link
            href="/carne-de-res"
            className="rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-brand"
          >
            <h3 className="font-display text-2xl font-bold text-brand-ink-deep">Carne de res</h3>
            <p className="mt-2 leading-relaxed text-ink-muted">
              {res} cortes: desde carne molida y guisos hasta lomo fino, bife y tira de asado.
            </p>
            <span className="mt-4 inline-block font-semibold text-brand-ink">Ver precios →</span>
          </Link>
          <Link
            href="/carne-de-cerdo"
            className="rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-brand"
          >
            <h3 className="font-display text-2xl font-bold text-brand-ink-deep">Carne de cerdo</h3>
            <p className="mt-2 leading-relaxed text-ink-muted">
              {cerdo} cortes: panceta, bondiola, chuleta, pierna y brazuelo.
            </p>
            <span className="mt-4 inline-block font-semibold text-brand-ink">Ver precios →</span>
          </Link>
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-surface-2 p-7">
          <h3 className="font-bold text-ink">¿Prefieres que te lo llevemos?</h3>
          <p className="mt-2 leading-relaxed text-ink-muted">
            El delivery se coordina por WhatsApp con un día de anticipación y llega empacado, con
            cadena de frío. Todos los detalles están en{" "}
            <Link
              href="/delivery-de-carne-en-lima"
              className="font-medium text-brand-ink hover:underline"
            >
              delivery de carne en Lima
            </Link>
            .
          </p>
        </div>
      </section>

      <FaqVisible faqs={FAQS} titulo="Preguntas sobre la carnicería" />
    </>
  );
}
