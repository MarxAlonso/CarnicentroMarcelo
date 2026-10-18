import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, costoPorPersona, cortesPorTipo, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";
import { PRECIOS_ACTUALIZADOS, fechaLarga } from "@/lib/site";

/**
 * Precio por kilo del cerdo.
 *
 * Igual que el de res: cero precios escritos a mano, todo sale del catálogo.
 * El cerdo tiene una particularidad que justifica la columna de grasa: el
 * precio casi no distingue entre cortes y la decisión real la toma la grasa.
 */

const post = getPost("precio-kilo-carne-de-cerdo-lima");

export default function PrecioKiloCerdo() {
  if (!post) return null;

  const cortes = cortesPorTipo("cerdo");
  const precios = cortes.map((c) => c.precio);
  const min = Math.min(...precios);
  const max = Math.max(...precios);

  const panceta = corteDe("Panceta");
  const especial = corteDe("Panceta Especial");
  const bondiola = corteDe("Bondiola sin hueso");
  const pierna = corteDe("Pierna sin hueso");
  const chuletaLomo = corteDe("Chuleta de Lomo");
  const chuletaBondiola = corteDe("Chuleta de Bondiola");

  return (
    <ArticleLayout
      post={post}
      entradilla={`El kilo de cerdo en Lima va de ${soles(min)} a ${soles(
        max
      )} según el corte. La diferencia entre un corte y otro es pequeña en soles, así que la decisión importante no es el precio: es cuánta grasa necesita tu plato.`}
    >
      <p>
        Precios revisados el <strong>{fechaLarga(PRECIOS_ACTUALIZADOS)}</strong>, en soles por kilo
        de carne fresca. Salen de la misma lista que la ficha de cada corte.
      </p>

      <h2>Los {cortes.length} cortes de cerdo y su precio</h2>

      <TablaArticulo
        cabeceras={["Corte", "Precio/kg", "Grasa", "Por persona", "Costo por persona"]}
        filas={cortes.map((c) => [
          <Link key={c.slug} href={c.ruta} className="font-medium text-brand-ink hover:underline">
            {c.nombre}
          </Link>,
          <span key="p" className="tabular-nums">
            {soles(c.precio)}
          </span>,
          c.grasa ?? "—",
          c.porPersona ?? "—",
          <span key="c" className="tabular-nums">
            {costoPorPersona(c) !== null ? soles(costoPorPersona(c) ?? 0) : "—"}
          </span>,
        ])}
        nota="«Por persona» es carne cruda con guarnición. Los cortes con hueso piden más gramos porque parte del peso no se come."
      />

      <h2>La diferencia de precio es chica; la de resultado, no</h2>
      <p>
        En el cerdo, de punta a punta de la lista hay {soles(max - min)} por kilo. En la res son
        decenas de soles. Eso cambia cómo se elige: aquí rara vez conviene ahorrar con el corte
        equivocado, porque el ahorro es pequeño y el plato sale peor.
      </p>

      {panceta && especial && (
        <>
          <h3>Panceta o panceta especial</h3>
          <p>
            La panceta cuesta {soles(panceta.precio)} y la especial {soles(especial.precio)}: son{" "}
            {soles(especial.precio - panceta.precio)} de diferencia por kilo. La especial es la que
            se busca para un chicharrón con capas parejas de carne y grasa; la común sirve para
            frejoles o guisos, donde la panceta solo aporta sabor. Si vas a freír chicharrón, la
            diferencia se paga sola; la explicación completa está en la guía de{" "}
            <Link href="/blog/que-corte-para-chicharron" className="font-medium text-brand-ink hover:underline">
              qué corte de cerdo comprar para chicharrón
            </Link>
            .
          </p>
        </>
      )}

      {bondiola && pierna && (
        <>
          <h3>Bondiola o pierna para el horno</h3>
          <p>
            La bondiola ({soles(bondiola.precio)}/kg) y la pierna sin hueso ({soles(pierna.precio)}
            /kg) se hornean igual, pero se comportan distinto. La bondiola tiene la grasa dentro del
            músculo y perdona cocciones largas; la pierna es magra y se seca si se pasa. Por{" "}
            {soles(bondiola.precio - pierna.precio)} el kilo de diferencia, la bondiola es la opción
            segura si no tienes práctica con el horno.
          </p>
        </>
      )}

      {chuletaLomo && chuletaBondiola && (
        <>
          <h3>Chuleta de lomo o de bondiola</h3>
          <p>
            Cuestan {soles(chuletaLomo.precio)} y {soles(chuletaBondiola.precio)}. La de lomo es
            magra y tierna, pero basta un minuto de más para que se seque. La de bondiola tiene más
            grasa y perdona el error de punto. Si cocinas con parrilla, brasas o fuego irregular,
            la de bondiola es la que casi nunca falla.
          </p>
        </>
      )}

      <h2>Cuánto pedir</h2>
      <p>
        Como orientación, una persona come entre {" "}
        <strong>200 y 280 gramos</strong> de cerdo crudo en una comida con guarnición: lo bajo para
        pierna o brazuelo, lo alto para panceta, que pierde bastante grasa al cocinarse. Para
        reuniones grandes, la guía de{" "}
        <Link href="/blog/cerdo-para-navidad-lima" className="font-medium text-brand-ink hover:underline">
          cerdo para Navidad
        </Link>{" "}
        trae una tabla por número de invitados.
      </p>

      <p>
        ¿Buscas precios de res? Están en{" "}
        <Link href="/blog/precio-kilo-carne-de-res-lima" className="font-medium text-brand-ink hover:underline">
          cuánto cuesta el kilo de carne de res en Lima
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
