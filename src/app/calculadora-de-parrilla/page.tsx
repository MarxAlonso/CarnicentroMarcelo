import type { Metadata } from "next";
import Link from "next/link";

import { CalculadoraParrilla } from "@/components/Blog/CalculadoraParrilla";
import { TablaArticulo } from "@/components/Blog/ArticleLayout";
import { FaqVisible } from "@/components/Pilar/FaqVisible";
import { corteDe } from "@/content/catalogo";
import { buildBreadcrumbSchema, buildFaqSchema, jsonLd, type Faq } from "@/lib/schema";

/**
 * Calculadora de parrilla (o de asado, que es lo mismo en otros países).
 *
 * Es la herramienta con más recorrido de la web: la búsqueda «cuánta carne
 * comprar para un asado» es constante todo el año en Perú, Argentina, Bolivia
 * y Chile. Los gramos por persona son los de la calculadora; la tabla de
 * ejemplos se calcula con la misma aritmética para que no se contradigan.
 */

const GRAMOS = { ligero: 250, normal: 350, alto: 450 } as const;

/** Cortes que se ofrecen, en el orden en que se sirven en una parrilla. */
const CORTES_PARRILLA = [
  "Tira de Asado",
  "Chuleta de Bondiola",
  "Cuadril de cadera",
  "Entraña",
  "Biffe",
  "Malaya",
  "Panceta Especial",
];

const kilos = (adultos: number, gramos: number) => Math.ceil(((adultos * gramos) / 1000) * 2) / 2;

export const metadata: Metadata = {
  title: "Calculadora de Parrilla: Cuánta Carne Comprar por Persona",
  description:
    "Calcula los kilos de carne para tu parrilla o asado según adultos, niños y apetito, con el costo estimado por corte y precios de Lima.",
  alternates: { canonical: "/calculadora-de-parrilla" },
};

const FAQS: Faq[] = [
  {
    pregunta: "¿Cuánta carne se calcula por persona para una parrilla?",
    respuesta:
      "Entre 250 y 450 gramos de carne cruda por adulto: 250 g si hay muchos acompañamientos, 350 g en una parrilla normal con papas y ensalada, y 450 g si la carne es casi lo único que se come. Un niño cuenta como medio adulto.",
  },
  {
    pregunta: "¿Cuánta carne comprar para 10 personas?",
    respuesta: `Con apetito normal (350 g por adulto), para 10 adultos son ${kilos(10, GRAMOS.normal)} kg de carne cruda en total. Con apetito alto serían ${kilos(10, GRAMOS.alto)} kg, y con apetito ligero ${kilos(10, GRAMOS.ligero)} kg.`,
  },
  {
    pregunta: "¿Cuánta carne comprar para 20 personas?",
    respuesta: `Para 20 adultos con apetito normal, ${kilos(20, GRAMOS.normal)} kg en total repartidos entre dos a cuatro cortes. Con apetito alto, ${kilos(20, GRAMOS.alto)} kg.`,
  },
  {
    pregunta: "¿Los niños cuentan como un adulto?",
    respuesta:
      "Cuentan como medio adulto. Si los niños son adolescentes que comen como adultos, cuéntalos enteros.",
  },
  {
    pregunta: "¿Cuántos cortes distintos conviene llevar?",
    respuesta:
      "Entre dos y cuatro. Uno solo cansa y más de cuatro complica el manejo del fuego, porque cada corte pide un tiempo distinto. Una combinación que funciona es un corte de cocción larga, uno de fuego rápido y uno intermedio.",
  },
  {
    pregunta: "¿Sirve igual para un asado argentino?",
    respuesta:
      "Sí. Parrilla y asado son la misma reunión con distinto nombre y las cantidades por persona son las mismas. La única diferencia es que el asado argentino suele incluir más chorizo, morcilla y achuras, que reducen la carne que se come: en ese caso baja un nivel de apetito.",
  },
];

export default function CalculadoraDeParrillaPage() {
  const cortes = CORTES_PARRILLA.map((n) => corteDe(n))
    .filter((c): c is NonNullable<typeof c> => !!c)
    .map((c) => ({
      slug: c.slug,
      nombre: c.nombre,
      precio: c.precio,
      conHueso: /hueso/i.test(c.porPersona ?? ""),
    }));

  const schema = [
    buildFaqSchema(FAQS),
    buildBreadcrumbSchema([
      { nombre: "Inicio", url: "/" },
      { nombre: "Calculadora de parrilla", url: "/calculadora-de-parrilla" },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />

      <section className="bg-surface-warm">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-ink">
            Herramienta gratuita
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-brand-ink-deep md:text-5xl">
            Calculadora de parrilla: cuánta carne comprar
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink">
            Indica cuántos adultos y niños son, el apetito del grupo y los cortes que te gustan:
            te devolvemos los kilos de cada uno y cuánto costarán con los precios de Lima.
            Sirve igual para una parrilla, un asado o una pollada de carne.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-12">
        <CalculadoraParrilla cortes={cortes} />

        <h2 className="mt-14 font-display text-3xl font-bold text-brand-ink-deep">
          De dónde salen los números
        </h2>
        <p className="mt-3 leading-relaxed text-ink-muted">
          La cuenta es <strong className="text-ink">(adultos + niños ÷ 2) × gramos por adulto</strong>
          . Los gramos dependen del apetito y de cuántos acompañamientos haya. Los kilos se
          redondean hacia arriba al medio kilo, porque nadie pide 2,1 kg.
        </p>

        <TablaArticulo
          cabeceras={["Adultos", "Apetito ligero", "Apetito normal", "Apetito alto"]}
          filas={[4, 6, 10, 15, 20, 30].map((n) => [
            `${n} personas`,
            `${kilos(n, GRAMOS.ligero)} kg`,
            `${kilos(n, GRAMOS.normal)} kg`,
            `${kilos(n, GRAMOS.alto)} kg`,
          ])}
          nota="Carne cruda en total, repartida entre los cortes que elijas."
        />

        <h2 className="mt-14 font-display text-3xl font-bold text-brand-ink-deep">
          Antes de comprar
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-lg leading-relaxed text-ink-muted">
          <li>
            <strong className="text-ink">Mira qué corte rinde en tu fuego.</strong> La guía de{" "}
            <Link
              href="/blog/mejores-cortes-para-parrilla"
              className="font-medium text-brand-ink hover:underline"
            >
              mejores cortes para parrilla
            </Link>{" "}
            compara tiempos, grasa y cuánto perdona cada uno.
          </li>
          <li>
            <strong className="text-ink">Ajusta por el hueso.</strong> Con tira de asado o chuleta,
            parte del peso no se come: sube un nivel de apetito.
          </li>
          <li>
            <strong className="text-ink">Reserva con un día de anticipación.</strong> Los pedidos
            para parrilla se coordinan por WhatsApp para garantizar el stock y el gramaje.
          </li>
          <li>
            <strong className="text-ink">Compara precios.</strong> Los valores por kilo de todos los
            cortes están en{" "}
            <Link
              href="/blog/precio-kilo-carne-de-res-lima"
              className="font-medium text-brand-ink hover:underline"
            >
              cuánto cuesta el kilo de carne de res en Lima
            </Link>
            .
          </li>
        </ul>
      </div>

      <FaqVisible faqs={FAQS} titulo="Preguntas sobre cuánta carne comprar" />
    </>
  );
}
