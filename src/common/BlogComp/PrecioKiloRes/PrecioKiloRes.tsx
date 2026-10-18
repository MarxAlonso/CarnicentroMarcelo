import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, costoPorPersona, cortesPorTipo, soles, type Corte } from "@/content/catalogo";
import { getPost } from "@/content/posts";
import { PRECIOS_ACTUALIZADOS, fechaLarga } from "@/lib/site";

/**
 * Precio por kilo de los cortes de res.
 *
 * Todas las cifras salen del catálogo: el artículo no tiene ni un precio
 * escrito a mano, así que cambiar un precio en `productosRes` lo cambia aquí,
 * en la ficha y en la tabla del pilar a la vez. La columna que no tiene nadie
 * más es el costo por persona: el precio por kilo engaña cuando un corte lleva
 * hueso o se come en porciones distintas.
 */

const post = getPost("precio-kilo-carne-de-res-lima");

const GRUPOS: { titulo: string; nombres: string[] }[] = [
  {
    titulo: "Para plancha y saltado",
    nombres: [
      "Lomo Fino",
      "Biffe",
      "Cuadril de cadera",
      "Tapa de Lomo",
      "Bola de Lomo",
      "Corazón de Paleta",
      "Cordoncito de Lomo",
      "Churrasco Redondo",
    ],
  },
  { titulo: "Para parrilla", nombres: ["Tira de Asado", "Entraña", "Malaya"] },
  {
    titulo: "Para guiso y asado a la olla",
    nombres: ["Guiso de Paleta", "Aguja", "Huachalomo", "Asado de Pejerrey", "Asado Cuadrado"],
  },
  {
    titulo: "Para sancochado y caldo",
    nombres: ["Pecho", "Falda", "Costilla", "Osobuco de brazo", "Osobuco de pierna"],
  },
  {
    titulo: "Carne molida",
    nombres: ["Carne molida Especial", "Carne molida Extraespecial"],
  },
];

function fila(c: Corte) {
  const porPersona = costoPorPersona(c);
  return [
    <Link key={c.slug} href={c.ruta} className="font-medium text-brand-ink hover:underline">
      {c.nombre}
    </Link>,
    <span key="p" className="tabular-nums">
      {soles(c.precio)}
    </span>,
    c.porPersona ?? "—",
    <span key="c" className="tabular-nums">
      {porPersona !== null ? soles(porPersona) : "—"}
    </span>,
  ];
}

export default function PrecioKiloRes() {
  if (!post) return null;

  const cortes = cortesPorTipo("res");
  const precios = cortes.map((c) => c.precio);
  const min = Math.min(...precios);
  const max = Math.max(...precios);
  const barato = cortes.find((c) => c.precio === min)!;
  const caro = cortes.find((c) => c.precio === max)!;

  const lomo = corteDe("Lomo Fino");
  const guiso = corteDe("Guiso de Paleta");
  const osobuco = corteDe("Osobuco de brazo");
  const tira = corteDe("Tira de Asado");
  const cuadril = corteDe("Cuadril de cadera");

  // Los que no estén en ningún grupo igual aparecen: la tabla nunca pierde un corte.
  const agrupados = new Set(GRUPOS.flatMap((g) => g.nombres));
  const sueltos = cortes.filter((c) => !agrupados.has(c.nombre));

  return (
    <ArticleLayout
      post={post}
      entradilla={`El kilo de carne de res en Lima va de ${soles(min)} (${barato.nombre.toLowerCase()}) a ${soles(
        max
      )} (${caro.nombre.toLowerCase()}). Esta es la lista completa de los ${cortes.length} cortes, con una columna que casi nadie publica: cuánto cuesta la porción de una persona.`}
    >
      <p>
        Precios revisados el <strong>{fechaLarga(PRECIOS_ACTUALIZADOS)}</strong>. Son precios por
        kilo de carne fresca, en soles. Si algo cambia, se cambia en la misma lista de la que sale
        la ficha de cada corte, para que las dos cifras no se contradigan.
      </p>

      <h2>Todos los cortes, agrupados por uso</h2>
      <p>
        La lista está ordenada por lo que vas a cocinar y no por precio, porque comparar un lomo fino
        con un pecho no tiene sentido: no sirven para lo mismo. Cada corte lleva a su ficha, con
        cocción y consejos.
      </p>

      {[...GRUPOS, ...(sueltos.length ? [{ titulo: "Otros", nombres: sueltos.map((c) => c.nombre) }] : [])].map(
        (grupo) => {
          const lista = grupo.nombres.map((n) => corteDe(n)).filter((c): c is Corte => !!c);
          return (
            <section key={grupo.titulo}>
              <h3>{grupo.titulo}</h3>
              <TablaArticulo
                cabeceras={["Corte", "Precio/kg", "Por persona", "Costo por persona"]}
                filas={lista.map(fila)}
              />
            </section>
          );
        }
      )}

      <h2>Por qué el precio por kilo engaña</h2>
      <p>
        Comparar solo el precio por kilo lleva a dos errores frecuentes. El primero es creer que el
        corte más barato es el que sale más barato. El segundo, que el más caro es un lujo.
      </p>
      {lomo && guiso && osobuco && cuadril && (
        <ul>
          <li>
            <strong>El hueso pesa pero no se come.</strong> El kilo de{" "}
            {osobuco.nombre.toLowerCase()} cuesta {soles(osobuco.precio)} frente a{" "}
            {soles(guiso.precio)} del {guiso.nombre.toLowerCase()}. Pero como del osobuco se
            calculan {osobuco.porPersona} por persona y del guiso {guiso.porPersona}, la porción
            cuesta {soles(costoPorPersona(osobuco) ?? 0)} contra{" "}
            {soles(costoPorPersona(guiso) ?? 0)}. El kilo más barato no siempre es la porción más
            barata.
          </li>
          <li>
            <strong>El corte caro rinde porciones chicas.</strong> El {lomo.nombre.toLowerCase()}{" "}
            cuesta {soles(lomo.precio - cuadril.precio)} más por kilo que el{" "}
            {cuadril.nombre.toLowerCase()}, pero se sirve en {lomo.porPersona} por persona y no en{" "}
            {cuadril.porPersona}: por comensal son {soles(costoPorPersona(lomo) ?? 0)} contra{" "}
            {soles(costoPorPersona(cuadril) ?? 0)}. La diferencia en la mesa es mucho menor que la
            del kilo.
          </li>
          <li>
            <strong>El corte barato para el plato correcto gana.</strong> En un seco de res el{" "}
            {guiso.nombre.toLowerCase()} ({soles(guiso.precio)}/kg) da mejor resultado que cualquier
            bistec, porque su colágeno liga la salsa. Pagar más ahí es tirar el dinero.
          </li>
        </ul>
      )}

      <h2>Qué hace subir o bajar el precio de un corte</h2>
      <p>
        En una res, el precio de cada pieza sigue tres razones. Entenderlas ayuda a elegir bien
        aunque las cifras cambien.
      </p>
      <h3>1. Cuánto trabajó el músculo</h3>
      <p>
        Los músculos que casi no se mueven, como los del lomo, son tiernos y por eso caros. Los que
        trabajan mucho (pecho, falda, cuello) son duros pero sabrosos y baratos. Esa dureza se
        resuelve con cocción larga, no con dinero.
      </p>
      <h3>2. Cuánto se aprovecha</h3>
      <p>
        De un corte con hueso o con mucha grasa de cobertura se come menos que lo que pesa. El precio
        por kilo ya lo descuenta, pero conviene tenerlo presente al calcular cantidades.
      </p>
      <h3>3. Cuánta gente lo quiere</h3>
      <p>
        Hay cortes que casi todos piden para los mismos platos (lomo para saltado, tira para
        parrilla) y su precio sube con esa demanda, sobre todo en fechas de reunión. Otros, de igual
        calidad, se piden menos y cuestan menos.
      </p>

      <h2>Cómo gastar menos sin comer peor</h2>
      <ul>
        <li>
          <strong>Elige por plato, no por nombre.</strong> La guía{" "}
          <Link href="/blog/que-corte-de-res-para-cada-plato" className="font-medium text-brand-ink hover:underline">
            qué corte de res pedir para cada plato peruano
          </Link>{" "}
          dice qué pedir en cada caso y cuál es la alternativa más económica.
        </li>
        {tira && (
          <li>
            <strong>Si es parrilla para varios, empieza por la tira de asado.</strong> A{" "}
            {soles(tira.precio)} el kilo y con el hueso y la grasa que la hacen indulgente con el
            fuego, es el corte más seguro por sol.
          </li>
        )}
        <li>
          <strong>Para carne molida, la grasa decide.</strong> La diferencia entre las dos variantes
          está explicada en{" "}
          <Link href="/blog/tipos-de-carne-molida" className="font-medium text-brand-ink hover:underline">
            la guía de carne molida
          </Link>
          .
        </li>
        <li>
          <strong>Pide por gramaje si congelas.</strong> Indicando el peso por porción al hacer el
          pedido, evitas tener que descongelar un bloque entero para usar una parte.
        </li>
      </ul>

      <p>
        ¿Buscas los precios de cerdo? Están en{" "}
        <Link href="/blog/precio-kilo-carne-de-cerdo-lima" className="font-medium text-brand-ink hover:underline">
          cuánto cuesta el kilo de cerdo en Lima
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
