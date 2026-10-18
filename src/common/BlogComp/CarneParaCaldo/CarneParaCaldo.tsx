import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Carne para caldo, sopa y sancochado.
 *
 * El caldo es una pregunta de método más que de corte: el sabor sale del hueso
 * y del colágeno, y de cómo se empieza la cocción. La tabla con tiempos y
 * precios se arma con los datos del catálogo.
 */

const post = getPost("carne-para-caldo-sopa-y-sancochado");

const CORTES = [
  "Osobuco de brazo",
  "Osobuco de pierna",
  "Costilla",
  "Pecho",
  "Falda",
  "Aguja",
];

export default function CarneParaCaldo() {
  if (!post) return null;

  const cortes = CORTES.map((n) => corteDe(n)).filter((c): c is NonNullable<typeof c> => !!c);

  return (
    <ArticleLayout
      post={post}
      entradilla="Para un caldo con cuerpo, elige cortes con hueso y colágeno: osobuco de brazo, costilla o pecho. La carne magra da un caldo aguado. Empieza con agua fría para sacar más sabor y mantén un hervor apenas perceptible, entre dos y tres horas."
    >
      <p>
        Un buen caldo de res no depende de una receta secreta sino de dos decisiones: qué corte
        pones en la olla y cómo lo cocinas. Acertar con ambas es la diferencia entre un caldo
        sustancioso y agua con un poco de sabor.
      </p>

      <h2>Qué corte poner en la olla</h2>
      <p>
        El sabor y el cuerpo de un caldo vienen de tres fuentes: el <strong>hueso</strong> y su
        tuétano, el <strong>colágeno</strong> que se convierte en gelatina y la <strong>grasa</strong>
        . Una carne magra y sin hueso aporta poco de las tres. Por eso se eligen los cortes de
        sancochado.
      </p>

      <TablaArticulo
        cabeceras={["Corte", "Qué aporta", "Tiempo", "Por persona", "Precio/kg"]}
        filas={cortes.map((c) => [
          <Link key={c.slug} href={c.ruta} className="font-medium text-brand-ink hover:underline">
            {c.nombre}
          </Link>,
          c.consejo ?? c.platos?.join(", ") ?? "—",
          c.tiempo ?? "—",
          c.porPersona ?? "—",
          soles(c.precio),
        ])}
        nota="El tiempo es orientativo y depende del tamaño de los trozos y de la olla. Está listo cuando el tenedor entra sin resistencia."
      />

      <p>
        Lo mejor es <strong>combinar dos</strong>: uno con hueso para el cuerpo (osobuco o costilla) y
        uno de carne para comer (pecho o falda). Así el caldo tiene sustancia y el plato tiene carne
        tierna.
      </p>

      <h2>Cómo cocinarlo</h2>
      <ol className="mb-5 list-decimal space-y-4 pl-6 text-lg text-ink-muted">
        <li>
          <strong className="text-ink">Agua fría, desde el principio.</strong> Poner la carne en
          agua fría y calentar poco a poco extrae más sabor al caldo. (Si lo que buscas es una
          carne más jugosa para comer y un caldo más suave, se mete en agua ya hirviendo.)
        </li>
        <li>
          <strong className="text-ink">Espuma fuera.</strong> Al subir la temperatura aparece una
          espuma gris. Retírala con una espumadera las primeras veces: deja el caldo más limpio.
        </li>
        <li>
          <strong className="text-ink">Fuego mínimo.</strong> Un hervor violento enturbia el caldo y
          endurece la carne. Debe moverse apenas, con una burbuja ocasional.
        </li>
        <li>
          <strong className="text-ink">Aromáticos y verduras a su hora.</strong> Cebolla, apio y ajo
          van desde el inicio; la papa, el choclo, la yuca, el zapallo y la col se añaden por orden
          de dureza en la última media hora.
        </li>
        <li>
          <strong className="text-ink">Sal al final.</strong> Si salas al inicio y el caldo se
          reduce, puede quedar demasiado salado. Ajusta cuando esté casi listo.
        </li>
      </ol>

      <h2>Trucos de cocina</h2>
      <ul>
        <li>
          <strong>Quita la grasa enfriando.</strong> Si lo haces con anticipación, mételo a la
          refrigeradora: la grasa se solidifica arriba y se retira con una cuchara.
        </li>
        <li>
          <strong>Congela por porciones.</strong> En bolsas o tápers, con la fecha. Aguanta bien
          entre dos y tres meses.
        </li>
        <li>
          <strong>Aprovecha la carne.</strong> La que sobra del sancochado se deshilacha para
          otros platos del día siguiente.
        </li>
      </ul>

      <p>
        Si quieres saber qué otros cortes sirven para guisos largos y por qué, la guía{" "}
        <Link
          href="/blog/como-ablandar-la-carne-dura"
          className="font-medium text-brand-ink hover:underline"
        >
          cómo ablandar la carne dura
        </Link>{" "}
        explica el papel del colágeno.
      </p>
    </ArticleLayout>
  );
}
