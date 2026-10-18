import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, gramosPorPersona, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Lomo saltado: receta con criterio de carnicero.
 *
 * Hay mil recetas de lomo saltado. Lo que casi ninguna cuenta es lo que decide
 * el resultado antes de encender la cocina: el corte, el grosor y el corte
 * contra la fibra. Por eso el artículo empieza ahí. Las cantidades son para
 * cuatro personas y el costo de la carne sale del catálogo.
 */

const post = getPost("lomo-saltado-receta-del-carnicero");

export default function LomoSaltado() {
  if (!post) return null;

  const lomo = corteDe("Lomo Fino");
  const tapa = corteDe("Tapa de Lomo");

  const gLomo = lomo ? (gramosPorPersona(lomo) ?? 150) * 4 : 600;
  const gTapa = tapa ? (gramosPorPersona(tapa) ?? 180) * 4 : 720;

  return (
    <ArticleLayout
      post={post}
      entradilla="El secreto de un buen lomo saltado no está en la salsa sino en la carne: lomo fino cortado en tiras gruesas contra la fibra, salteado en tandas a fuego muy alto y servido al instante. Receta para cuatro personas, con el corte y el costo de la carne."
    >
      <p>
        El lomo saltado se cocina en minutos, y justamente por eso el corte pesa tanto: no hay tiempo
        de ablandar nada. Si la carne ya no es tierna al empezar, no lo será al servir. Esta receta
        arranca por ahí y termina en el plato.
      </p>

      <h2>La carne: qué pedir y cuánto</h2>
      {lomo && (
        <p>
          Para cuatro personas, <strong>{gLomo} g de {lomo.nombre.toLowerCase()}</strong>, que hoy
          cuestan {soles((gLomo * lomo.precio) / 1000)}. Pídelo en un solo trozo, no ya cortado: tú
          lo cortas en casa y te aseguras del sentido de la fibra.
        </p>
      )}
      {tapa && (
        <p>
          Si el presupuesto aprieta, la <strong>tapa de lomo</strong> ({gTapa} g para cuatro, unos{" "}
          {soles((gTapa * tapa.precio) / 1000)}) queda muy cerca cuando se corta fino y contra la
          fibra. Es la alternativa honesta: cambia un poco la terneza, no el plato.
        </p>
      )}

      <h2>Ingredientes para 4 personas</h2>
      <ul>
        <li>{gLomo} g de lomo fino (o {gTapa} g de tapa de lomo)</li>
        <li>2 cebollas rojas grandes, en pluma gruesa</li>
        <li>2 tomates firmes, en gajos gruesos</li>
        <li>1 ají amarillo (opcional), en tiras</li>
        <li>2 dientes de ajo picados</li>
        <li>3 cucharadas de sillao (salsa de soya)</li>
        <li>1 cucharada de vinagre</li>
        <li>Comino, pimienta y sal</li>
        <li>3 cucharadas de aceite</li>
        <li>Culantro picado</li>
        <li>600 g de papas amarillas fritas y arroz blanco para acompañar</li>
      </ul>

      <h2>Paso a paso</h2>
      <ol className="mb-5 list-decimal space-y-4 pl-6 text-lg text-ink-muted">
        <li>
          <strong className="text-ink">Corta la carne contra la fibra.</strong> Fíjate en la
          dirección de los hilos del músculo y corta atravesándolos, en tiras de 1,5 cm de grosor.
          Más finas se secan antes de dorarse.
        </li>
        <li>
          <strong className="text-ink">Sazona y seca.</strong> Sal, pimienta, comino y ajo. Seca la
          carne con papel: la humedad hace que se cueza al vapor en vez de dorarse.
        </li>
        <li>
          <strong className="text-ink">Calienta el sartén o wok al máximo.</strong> Debe humear antes
          de poner el aceite. Es la condición más importante de toda la receta.
        </li>
        <li>
          <strong className="text-ink">Sella en tandas.</strong> Pon solo una capa de carne a la vez,
          de 30 a 45 segundos por lado. Si amontonas, el sartén se enfría y la carne suelta agua.
          Retira cada tanda a un plato.
        </li>
        <li>
          <strong className="text-ink">Saltea las verduras.</strong> En el mismo sartén, la cebolla
          y el ají por un minuto, y el tomate por 30 segundos. Deben quedar crocantes, no blandas.
        </li>
        <li>
          <strong className="text-ink">Une y termina.</strong> Regresa la carne, añade el sillao y el
          vinagre, mueve 20 segundos y apaga. Agrega el culantro.
        </li>
        <li>
          <strong className="text-ink">Sirve de inmediato.</strong> Con las papas fritas y el arroz.
          El lomo saltado no espera: se ablanda y suelta jugo en minutos.
        </li>
      </ol>

      <h2>Los cuatro errores más comunes</h2>
      <TablaArticulo
        cabeceras={["Error", "Qué provoca", "Cómo evitarlo"]}
        filas={[
          ["Sartén poco caliente", "La carne se cuece al vapor y queda gris", "Calentar hasta que humee"],
          ["Todo junto en el sartén", "Baja la temperatura y suelta agua", "Cocinar en tandas"],
          ["Cortar a favor de la fibra", "Cada bocado es una hebra larga y dura", "Cortar atravesando las fibras"],
          ["Tiras muy finas", "Se pasan de cocción antes de dorarse", "Mantener 1,5 cm de grosor"],
        ]}
      />

      <p>
        Si quieres entender por qué se elige el lomo fino y cuáles son los sustitutos, la guía{" "}
        <Link
          href="/blog/lomo-fino-bife-o-cuadril"
          className="font-medium text-brand-ink hover:underline"
        >
          lomo fino, bife o cuadril
        </Link>{" "}
        compara los tres. Y para otros platos,{" "}
        <Link
          href="/blog/que-corte-de-res-para-cada-plato"
          className="font-medium text-brand-ink hover:underline"
        >
          qué corte de res pedir para cada plato peruano
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
