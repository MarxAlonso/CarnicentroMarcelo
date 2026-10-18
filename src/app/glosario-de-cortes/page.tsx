import type { Metadata } from "next";
import Link from "next/link";

import { FaqVisible } from "@/components/Pilar/FaqVisible";
import { CATALOGO, soles } from "@/content/catalogo";
import { buildBreadcrumbSchema, buildFaqSchema, jsonLd, type Faq } from "@/lib/schema";

/**
 * Glosario de cortes: cómo se llama en otros países lo que en Perú se pide
 * con otro nombre.
 *
 * Sirve a dos públicos: el peruano que vive fuera y quiere pedir «su» corte en
 * una carnicería extranjera, y el extranjero que llega a Lima y se pierde
 * frente a «malaya», «huachalomo» o «biffe». Las equivalencias salen del
 * catálogo, de modo que cada ficha y esta tabla dicen lo mismo.
 */

export const metadata: Metadata = {
  title: "Cortes de Carne Peruanos y sus Nombres en Otros Países",
  description:
    "Equivalencias de los cortes de res y cerdo del Perú en Argentina, México, España y EE. UU.: lomo fino, biffe, cuadril, entraña, malaya, panceta y más.",
  alternates: { canonical: "/glosario-de-cortes" },
};

export default function GlosarioDeCortesPage() {
  const cortes = CATALOGO.filter((c) => c.equivalencias);

  const faqs: Faq[] = [
    {
      pregunta: "¿Cómo se llama el lomo fino en otros países?",
      respuesta:
        "Es el solomillo en España, el lomo en Argentina y el tenderloin o filet mignon en Estados Unidos. Es el músculo más tierno de la res y también el más caro.",
    },
    {
      pregunta: "¿Qué es el biffe en Perú?",
      respuesta:
        "Es el corte que en Argentina se llama bife ancho, en España entrecot y en Estados Unidos ribeye. Se reconoce por su veta de grasa interna, que le da jugosidad.",
    },
    {
      pregunta: "¿Qué es la tira de asado?",
      respuesta:
        "Costillas de res cortadas en tiras con hueso, para parrilla. Se llama igual en Argentina (asado de tira) y en Estados Unidos se conoce como short ribs.",
    },
    {
      pregunta: "¿Qué es la entraña?",
      respuesta:
        "Un corte largo y fibroso del diafragma que se cocina a fuego fuerte durante pocos minutos. En Estados Unidos es el skirt steak y se llama entraña en Argentina.",
    },
    {
      pregunta: "¿Las equivalencias son exactas?",
      respuesta:
        "No del todo. Cada país despieza la res a su manera, así que un corte equivale al de otro lugar solo de forma aproximada. Lo más seguro es pedir por el plato que vas a preparar, o llevar el nombre local y una referencia del músculo.",
    },
  ];

  const schema = [
    buildFaqSchema(faqs),
    buildBreadcrumbSchema([
      { nombre: "Inicio", url: "/" },
      { nombre: "Cortes y equivalencias", url: "/glosario-de-cortes" },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />

      <section className="bg-surface-warm">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-ink">
            Guía de referencia
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-brand-ink-deep md:text-5xl">
            Cortes de carne peruanos y sus nombres en otros países
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink">
            Lo que en Lima se pide como «biffe», «malaya» o «cuadril» se llama distinto en
            Argentina, México, España o Estados Unidos. Esta tabla junta las equivalencias de los
            cortes de res y de cerdo del mostrador, con el uso de cada uno y su precio por kilo.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14" aria-labelledby="tabla-equivalencias">
        <h2
          id="tabla-equivalencias"
          className="font-display text-3xl font-bold text-brand-ink-deep md:text-4xl"
        >
          Tabla de equivalencias
        </h2>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Son equivalencias aproximadas: cada país despieza la res de manera distinta, así que dos
          cortes con el mismo nombre rara vez son idénticos.
        </p>

        <div className="mt-8 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-surface-2 text-xs uppercase tracking-widest text-ink-subtle">
                <th scope="col" className="px-4 py-3 font-semibold">
                  En Perú
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  En otros países
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Para qué sirve
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Precio/kg
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {cortes.map((c) => (
                <tr key={c.slug}>
                  <td className="px-4 py-3 align-top text-[15px] font-medium">
                    <Link href={c.ruta} className="text-brand-ink hover:underline">
                      {c.nombre}
                    </Link>
                    <span className="block text-xs font-normal text-ink-subtle">
                      {c.tipo === "res" ? "Res" : "Cerdo"}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top text-[15px] leading-relaxed text-ink-muted">
                    {c.equivalencias}
                  </td>
                  <td className="px-4 py-3 align-top text-[15px] leading-relaxed text-ink-muted">
                    {c.platos?.slice(0, 2).join(", ") ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-right align-top text-[15px] tabular-nums text-ink-muted">
                    {soles(c.precio)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-surface-2 py-14">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-3xl font-bold text-brand-ink-deep md:text-4xl">
            Cómo pedir si el nombre no coincide
          </h2>
          <ul className="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-ink-muted">
            <li>
              <strong className="text-ink">Pide por el plato.</strong> «Voy a hacer lomo saltado»
              o «una parrilla para ocho» le dice al carnicero más que el nombre de un corte.
            </li>
            <li>
              <strong className="text-ink">Di cuánta grasa quieres.</strong> Es la característica
              que más cambia de un corte a otro y la que casi siempre se entiende igual.
            </li>
            <li>
              <strong className="text-ink">Indica el tiempo de cocción.</strong> Rápido (plancha,
              wok) o lento (olla, horno) reduce las opciones a pocos cortes.
            </li>
          </ul>
          <p className="mt-6 leading-relaxed text-ink-muted">
            Si te falta el plato, la guía{" "}
            <Link
              href="/blog/que-corte-de-res-para-cada-plato"
              className="font-medium text-brand-ink hover:underline"
            >
              qué corte de res pedir para cada plato peruano
            </Link>{" "}
            lo resuelve, y la de{" "}
            <Link
              href="/blog/cortes-de-carne-de-res-peru"
              className="font-medium text-brand-ink hover:underline"
            >
              los cortes de res en Perú
            </Link>{" "}
            explica uno por uno los {CATALOGO.filter((c) => c.tipo === "res").length} del catálogo.
          </p>
        </div>
      </section>

      <FaqVisible faqs={faqs} titulo="Preguntas sobre nombres de cortes" />
    </>
  );
}
