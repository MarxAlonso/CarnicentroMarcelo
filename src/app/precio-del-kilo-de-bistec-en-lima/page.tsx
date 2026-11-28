import type { Metadata } from "next";
import Link from "next/link";

import { TablaPrecios } from "@/components/Pilar/TablaPrecios";
import { FaqVisible } from "@/components/Pilar/FaqVisible";
import { BotonWhatsApp, BotonLlamar } from "@/components/WhatsApp/BotonWhatsApp";
import { cortesPorTipo } from "@/content/catalogo";
import { ADDRESS, ENVIO, PRECIOS_ACTUALIZADOS, SITE, fechaLarga } from "@/lib/site";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductListSchema,
  jsonLd,
  type Faq,
} from "@/lib/schema";

/**
 * Página de respuesta para «cuánto está el kilo de bistec».
 *
 * Search Console la pide a gritos: «kilo de bistec precio», «bistec precio por
 * kilo» y «cuánto está el kilo de bistec» suman impresiones sin que ninguna
 * página las conteste. Esta lo hace con el dato en la primera línea —el rango
 * real del mostrador— y la tabla de los cortes que en el Perú se venden como
 * bistec. Todo sale del catálogo: si cambia un precio, cambia aquí.
 */

const RUTA = "/precio-del-kilo-de-bistec-en-lima";

const bistecs = cortesPorTipo("res").filter((c) => c.categoria === "Bistecks");
const precios = bistecs.map((c) => c.precio);
const minimo = Math.min(...precios);
const maximo = Math.max(...precios);
const masBarato = bistecs.find((c) => c.precio === minimo) ?? bistecs[0];
const masCaro = bistecs.find((c) => c.precio === maximo) ?? bistecs[0];
const soles = (n: number) => `S/ ${n.toFixed(2)}`;

const TITULO = "¿Cuánto está el kilo de bistec en Lima? Precio hoy";

export const metadata: Metadata = {
  title: TITULO,
  description: `El kilo de bistec en Lima cuesta entre ${soles(minimo)} y ${soles(maximo)} según el corte. Precios actualizados de ${SITE.name}, carnicería en ${ADDRESS.zona}, con delivery.`,
  alternates: { canonical: RUTA },
  openGraph: {
    title: TITULO,
    description: `Entre ${soles(minimo)} y ${soles(maximo)} el kilo según el corte. Tabla de precios actualizada.`,
    url: RUTA,
    type: "website",
  },
};

const FAQS: Faq[] = [
  {
    pregunta: "¿Cuánto está el kilo de bistec en Lima?",
    respuesta: `En ${SITE.name} el kilo de bistec está entre ${soles(minimo)} (${masBarato.nombre}) y ${soles(maximo)} (${masCaro.nombre}), precios actualizados el ${fechaLarga(PRECIOS_ACTUALIZADOS)}. La diferencia la marca el corte: los de la paleta y la pierna son más económicos que el lomo.`,
  },
  {
    pregunta: "¿Qué corte es el bistec?",
    respuesta:
      "«Bistec» no es un corte sino una forma de cortar: una tajada delgada de res para plancha o sartén. En el Perú se saca de varios músculos, y el precio por kilo depende de cuál: cuadril de cadera, tapa de lomo, bola de lomo, corazón de paleta, bife o lomo fino.",
  },
  {
    pregunta: "¿Cuál es el bistec más barato que sigue siendo tierno?",
    respuesta: `El ${masBarato.nombre}, a ${soles(minimo)} el kilo, cortado fino y contra la fibra. Para un bistec a lo pobre o un apanado del día a día rinde muy bien; el lomo fino se reserva para cuando el corte es el protagonista.`,
  },
  {
    pregunta: "¿Cuántos bistecs salen de un kilo?",
    respuesta:
      "Entre 5 y 7 bistecs, según el grosor. Un bistec de plancha pesa unos 150 a 200 gramos; si los pides más delgados para apanar, salen más.",
  },
  {
    pregunta: "¿Puedo pedir el bistec ya cortado y por delivery?",
    respuesta: `Sí. Indícanos el corte, los kilos y el grosor por WhatsApp al ${SITE.phoneDisplay}; lo cortamos a pedido y lo entregamos a domicilio en Lima con un día de anticipación, o lo recoges en el local de ${ADDRESS.zona}, ${ADDRESS.district}. ${ENVIO.detalle}`,
  },
];

export default function PrecioBistecPage() {
  const schema = [
    buildProductListSchema(
      bistecs.map((c) => ({
        nombre: c.nombre,
        descripcion: c.descripcion,
        precio: c.precio,
        imagen: c.imagen.src,
      })),
      { nombreLista: "Precio del kilo de bistec en Lima", url: RUTA }
    ),
    buildFaqSchema(FAQS),
    buildBreadcrumbSchema([
      { nombre: "Inicio", url: "/" },
      { nombre: "Carne de res", url: "/carne-de-res" },
      { nombre: "Precio del kilo de bistec", url: RUTA },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />

      <section className="bg-surface-warm">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-ink">
            Precios de carne de res en Lima
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-brand-ink-deep md:text-5xl">
            ¿Cuánto está el kilo de bistec en Lima?
          </h1>
          {/* La respuesta va en la primera línea, con el número: es lo que
              citan Google y los asistentes de IA. */}
          <p className="mt-5 text-lg leading-relaxed text-ink">
            Hoy el kilo de bistec cuesta entre <strong>{soles(minimo)}</strong> y{" "}
            <strong>{soles(maximo)}</strong> en {SITE.name}, según el corte del que salga. El más
            económico es el {masBarato.nombre} y el más caro, el {masCaro.nombre}. Precios
            actualizados el {fechaLarga(PRECIOS_ACTUALIZADOS)}, en nuestra carnicería de{" "}
            {ADDRESS.zona}, {ADDRESS.district}, con delivery en Lima.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <BotonWhatsApp mensaje="Hola, quiero pedir bistec. ¿Qué corte me recomiendan y a cuánto está el kilo?">
              Pedir bistec por WhatsApp
            </BotonWhatsApp>
            <BotonLlamar tono="marca" />
          </div>
        </div>
      </section>

      <TablaPrecios
        cortes={bistecs}
        actualizado={PRECIOS_ACTUALIZADOS}
        titulo="Precio por kilo de cada corte para bistec"
      />

      <section className="mx-auto max-w-3xl px-6 pb-8" aria-labelledby="como-elegir">
        <h2 id="como-elegir" className="font-display text-3xl font-bold text-brand-ink-deep md:text-4xl">
          Cómo elegir el bistec según el plato
        </h2>
        <ul className="mt-6 space-y-3 leading-relaxed text-ink-muted">
          <li>
            <strong className="text-ink">Bistec a lo pobre o apanado:</strong> corazón de paleta o
            bola de lomo, cortados delgados. Rinden más y el precio por kilo es el más bajo.
          </li>
          <li>
            <strong className="text-ink">Bistec a la plancha, grueso:</strong> cuadril de cadera o
            tapa de lomo. Tiernos, con algo de grasa que los mantiene jugosos.
          </li>
          <li>
            <strong className="text-ink">Bistec de parrilla o para una ocasión:</strong> bife o
            lomo fino. Son los más caros del mostrador y también los más tiernos.
          </li>
        </ul>
        <p className="mt-6 text-ink-muted">
          Si dudas entre dos, lee{" "}
          <Link href="/blog/lomo-fino-bife-o-cuadril" className="font-medium text-brand-ink hover:underline">
            lomo fino, bife o cuadril: cuál elegir para tu bistec
          </Link>{" "}
          o revisa{" "}
          <Link href="/blog/precio-kilo-carne-de-res-lima" className="font-medium text-brand-ink hover:underline">
            el precio de todos los cortes de res
          </Link>
          .
        </p>
      </section>

      <FaqVisible faqs={FAQS} titulo="Preguntas sobre el precio del bistec" />
    </>
  );
}
