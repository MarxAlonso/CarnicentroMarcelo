import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, kilosPara, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Qué corte de cerdo para chicharrón.
 *
 * Responde la búsqueda y, de paso, la decisión que el cliente tiene delante:
 * panceta especial, panceta común, pierna o bondiola. Los precios y los
 * gramos por persona salen del catálogo.
 */

const post = getPost("que-corte-para-chicharron");

const OPCIONES = [
  {
    nombre: "Panceta Especial",
    resultado: "Capas parejas de carne y grasa. El chicharrón clásico, crocante por fuera y jugoso.",
    cuando: "Cuando quieres el chicharrón de domingo, o lo vas a vender.",
  },
  {
    nombre: "Panceta",
    resultado: "La panceta clásica, de buen sabor. La especial se selecciona por su balance de carne y grasa.",
    cuando: "Chicharrón de comercio y también guisos o frejoles.",
  },
  {
    nombre: "Pierna sin hueso",
    resultado: "Magro. Queda más seco y firme, sin la untuosidad de la grasa.",
    cuando: "Sánguches de chicharrón y quien prefiere comer poca grasa.",
  },
  {
    nombre: "Bondiola sin hueso",
    resultado: "Jugoso y con grasa dentro del músculo; no queda crocante como la panceta.",
    cuando: "Chicharrón blando para sánguche, o cuando no hay panceta.",
  },
];

export default function QueCorteChicharron() {
  if (!post) return null;

  const panceta = corteDe("Panceta Especial");
  const filas = OPCIONES.map((o) => {
    const c = corteDe(o.nombre);
    return [
      c ? (
        <Link key={o.nombre} href={c.ruta} className="font-medium text-brand-ink hover:underline">
          {o.nombre}
        </Link>
      ) : (
        o.nombre
      ),
      c ? soles(c.precio) : "—",
      c?.grasa ?? "—",
      o.resultado,
      o.cuando,
    ];
  });

  return (
    <ArticleLayout
      post={post}
      entradilla="Para un chicharrón de cerdo, el corte es la panceta, porque es la que alterna capas de carne y de grasa. La pierna sirve si lo quieres más magro. Aquí cuándo conviene cada una, cuántos kilos pedir y cómo cocinarlo para que quede crocante."
    >
      <p>
        El chicharrón depende más del corte que de la receta. Con una panceta buena, un método
        simple da un buen resultado. Con un corte magro, la mejor receta del mundo da un chicharrón
        seco. Por eso la primera decisión es qué comprar.
      </p>

      <h2>Qué corte elegir según lo que busques</h2>

      <TablaArticulo
        cabeceras={["Corte", "Precio/kg", "Grasa", "Resultado", "Cuándo elegirlo"]}
        filas={filas}
        nota="Los precios son por kilo y salen del catálogo vigente."
      />

      <p>
        El criterio de fondo: la grasa es lo que fríe al chicharrón por dentro y lo vuelve crocante
        por fuera. Cuanto menos grasa lleva el corte, más hay que cuidar la cocción para que no se
        seque.
      </p>

      <h2>Cómo cocinarlo para que quede crocante</h2>
      <p>
        Es el método más usado en casa, simple y difícil de arruinar. Los tiempos son orientativos
        (en total, de 40 a 60 minutos con panceta).
      </p>
      <ul>
        <li>
          <strong>Corta en trozos parejos.</strong> De unos 4 a 5 cm. Si son desiguales, los
          chicos se secan antes de que los grandes estén listos.
        </li>
        <li>
          <strong>Hierve primero, fríe después.</strong> Pon los trozos en una olla ancha con agua
          que apenas los cubra y sal. Cocina a fuego medio hasta que el agua se evapore del todo.
        </li>
        <li>
          <strong>Fríe en su propia grasa.</strong> Con el agua ya evaporada, la panceta suelta su
          grasa. Deja que se dore en ella, moviendo de vez en cuando, hasta que la superficie esté
          dorada y crujiente.
        </li>
        <li>
          <strong>Sube el fuego al final.</strong> Los últimos minutos a fuego alto sellan el
          exterior. Hacerlo al principio dora por fuera y deja el interior crudo.
        </li>
        <li>
          <strong>Escurre antes de servir.</strong> Sobre papel absorbente o una rejilla, para que
          no se ablande con su propia grasa.
        </li>
      </ul>
      <p>
        Cocinado así, el cerdo supera con holgura los 63 °C en el centro, que es la temperatura
        mínima segura para este tipo de carne.
      </p>

      <h2>Cuántos kilos pedir</h2>
      {panceta && (
        <>
          <p>
            Si el chicharrón es el plato principal, calcula{" "}
            <strong>{panceta.porPersona} de panceta cruda por persona</strong>: pierde mucha grasa y
            agua al cocinarse. Para sánguches o como acompañamiento, la mitad es suficiente.
          </p>
          <TablaArticulo
            cabeceras={["Comensales", "Panceta Especial", "Costo aproximado"]}
            filas={[2, 4, 8, 12, 20].map((n) => {
              const kg = kilosPara(panceta, n) ?? 0;
              return [`${n} personas`, `${kg} kg`, soles(kg * panceta.precio)];
            })}
            nota="Redondeado hacia arriba al medio kilo."
          />
        </>
      )}

      <h2>Qué servir con el chicharrón</h2>
      <p>
        La tradición peruana es camote frito, sarsa criolla (cebolla, ají y limón) y, según la zona,
        canchita o yuca. La acidez de la sarsa corta la grasa y es lo que hace que el plato se pueda
        terminar.
      </p>

      <p>
        Para comparar la panceta con otros cortes de cerdo según el plato, mira{" "}
        <Link href="/blog/panceta-bondiola-chuleta-cual-elegir" className="font-medium text-brand-ink hover:underline">
          panceta, bondiola o chuleta: cuál elegir
        </Link>
        . Y para ver precios actuales,{" "}
        <Link href="/blog/precio-kilo-carne-de-cerdo-lima" className="font-medium text-brand-ink hover:underline">
          cuánto cuesta el kilo de cerdo en Lima
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
