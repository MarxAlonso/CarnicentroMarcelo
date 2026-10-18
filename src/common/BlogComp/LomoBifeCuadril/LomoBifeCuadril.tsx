import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, costoPorPersona, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Lomo fino, bife o cuadril.
 *
 * Es la duda que más cambia una compra: tres cortes de bistec con precios muy
 * distintos y la misma pregunta («¿cuál me llevo?»). El criterio que ordena la
 * respuesta es el compromiso entre terneza y sabor. Precios, gramos y tiempos
 * salen del catálogo.
 */

const post = getPost("lomo-fino-bife-o-cuadril");

const NOMBRES = ["Lomo Fino", "Biffe", "Cuadril de cadera", "Tapa de Lomo"] as const;

const PERFIL: Record<string, { terneza: string; sabor: string; ideal: string }> = {
  "Lomo Fino": {
    terneza: "La más alta",
    sabor: "Suave",
    ideal: "Medallones, lomo saltado, platos con salsa",
  },
  Biffe: {
    terneza: "Alta",
    sabor: "Intenso, por el marmoleo",
    ideal: "Parrilla y plancha, bistec de lujo",
  },
  "Cuadril de cadera": {
    terneza: "Media-alta",
    sabor: "Bueno y equilibrado",
    ideal: "Bistec de todos los días, parrilla en pieza",
  },
  "Tapa de Lomo": {
    terneza: "Media",
    sabor: "Franco, de carne",
    ideal: "Lomo saltado económico, bistec fino",
  },
};

export default function LomoBifeCuadril() {
  if (!post) return null;

  const cortes = NOMBRES.map((n) => corteDe(n)).filter((c): c is NonNullable<typeof c> => !!c);
  const lomo = corteDe("Lomo Fino");
  const biffe = corteDe("Biffe");
  const cuadril = corteDe("Cuadril de cadera");

  return (
    <ArticleLayout
      post={post}
      entradilla="Si buscas máxima terneza, el lomo fino. Si buscas sabor, el biffe. Si quieres un buen bistec sin pagar de más, el cuadril de cadera. Los tres son bistecs, pero ninguno es mejor que los otros en todo: cada uno gana en una cosa distinta."
    >
      <p>
        La razón por la que cuesta elegir es que se confunden dos cualidades que casi nunca van
        juntas: <strong>terneza</strong> (lo fácil que se corta y se mastica) y <strong>sabor</strong>{" "}
        (cuánto sabe a carne). El músculo que menos trabaja es tierno pero suave; el que tiene
        veta de grasa es más sabroso pero menos tierno. Eso ordena la comparación.
      </p>

      <h2>Los cuatro, lado a lado</h2>

      <TablaArticulo
        cabeceras={["Corte", "Terneza", "Sabor", "Precio/kg", "Por persona", "Ideal para"]}
        filas={cortes.map((c) => [
          <Link key={c.slug} href={c.ruta} className="font-medium text-brand-ink hover:underline">
            {c.nombre}
          </Link>,
          PERFIL[c.nombre]?.terneza ?? "—",
          PERFIL[c.nombre]?.sabor ?? "—",
          soles(c.precio),
          costoPorPersona(c) !== null ? soles(costoPorPersona(c) ?? 0) : "—",
          PERFIL[c.nombre]?.ideal ?? "—",
        ])}
        nota="«Por persona» es el costo de la porción individual de carne cruda. La terneza y el sabor son valoraciones de uso, no mediciones."
      />

      <h2>Cuándo conviene cada uno</h2>

      {lomo && (
        <>
          <h3>Lomo fino: cuando la terneza manda</h3>
          <p>
            Es el músculo que casi no trabaja, y por eso el más tierno ({soles(lomo.precio)} el
            kilo). Tiene poca grasa, así que su sabor es suave y se luce con una buena salsa o un
            punto exacto. Se sirve en porciones chicas ({lomo.porPersona}) porque es rico en
            proteína y sin desperdicio. Es el corte del saltado clásico, donde la cocción es de
            dos minutos y no hay tiempo de ablandar nada.
          </p>
        </>
      )}

      {biffe && (
        <>
          <h3>Biffe: cuando el sabor manda</h3>
          <p>
            Su veta de grasa interna (marmoleo) es lo que da el sabor y la jugosidad. A{" "}
            {soles(biffe.precio)} el kilo, es el bistec para la parrilla o la plancha bien
            caliente. Un consejo: no le quites la grasa antes de cocinar, porque se derrite hacia
            la carne y la protege. Se retira, si se quiere, al servir.
          </p>
        </>
      )}

      {cuadril && (
        <>
          <h3>Cuadril de cadera: cuando buscas equilibrio</h3>
          <p>
            A {soles(cuadril.precio)} el kilo es el que mejor combina terneza razonable, sabor
            franco y precio. Admite plancha, parrilla y horno, y se puede cocinar en pieza entera y
            cortar al servir. Es el que más se parece a un «bistec de todos los días» sin que se
            note el ahorro.
          </p>
        </>
      )}

      <h2>Tres reglas que valen para los tres</h2>
      <ul>
        <li>
          <strong>Pide el grosor correcto.</strong> Para plancha o parrilla, de 2 a 3 cm. Más fino
          se pasa antes de dorarse; más grueso exige terminar al horno.
        </li>
        <li>
          <strong>Sácalo de la refrigeradora antes.</strong> Unos 20 a 30 minutos a temperatura
          ambiente, para que se cocine parejo.
        </li>
        <li>
          <strong>Dale reposo.</strong> Cinco minutos fuera del fuego antes de cortar, para que los
          jugos no se queden en la tabla.
        </li>
      </ul>
      <p>
        Para llegar al punto exacto, mira{" "}
        <Link
          href="/blog/punto-de-coccion-y-tiempos-por-corte"
          className="font-medium text-brand-ink hover:underline"
        >
          temperaturas y tiempos de cocción por corte
        </Link>
        . Y si el plato es otro, la guía{" "}
        <Link
          href="/blog/que-corte-de-res-para-cada-plato"
          className="font-medium text-brand-ink hover:underline"
        >
          qué corte de res pedir para cada plato
        </Link>{" "}
        lo resuelve.
      </p>
    </ArticleLayout>
  );
}
