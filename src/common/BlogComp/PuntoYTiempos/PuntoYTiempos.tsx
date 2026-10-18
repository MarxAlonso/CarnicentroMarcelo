import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { cortesPorTipo, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Punto de cocción y tiempos por corte.
 *
 * Dos tablas de referencia: las temperaturas internas de cada punto y el método
 * y tiempo de cada corte del catálogo. La segunda sale de los datos de la
 * ficha de cada corte, así que no puede contradecirla.
 */

const post = getPost("punto-de-coccion-y-tiempos-por-corte");

export default function PuntoYTiempos() {
  if (!post) return null;

  const res = cortesPorTipo("res").filter((c) => c.coccion && c.tiempo);
  const cerdo = cortesPorTipo("cerdo").filter((c) => c.coccion && c.tiempo);

  const fila = (c: (typeof res)[number]) => [
    <Link key={c.slug} href={c.ruta} className="font-medium text-brand-ink hover:underline">
      {c.nombre}
    </Link>,
    c.coccion,
    c.tiempo,
    soles(c.precio),
  ];

  return (
    <ArticleLayout
      post={post}
      entradilla="Un bistec jugoso está entre 54 y 57 °C en el centro, uno a término medio entre 60 y 63 °C, y uno bien cocido pasa de 71 °C. Para cortes enteros, la temperatura mínima segura es de 63 °C con tres minutos de reposo. Abajo, la tabla de tiempos de cada corte del mostrador."
    >
      <p>
        «Término medio» significa cosas distintas en cada cocina, y el reloj miente: el tiempo
        depende del grosor, del fuego y de qué tan fría estaba la carne. La temperatura interna es la
        única medida que no engaña. Un termómetro de cocina cuesta poco y sirve para siempre.
      </p>

      <h2>Los puntos de cocción y su temperatura</h2>

      <TablaArticulo
        cabeceras={["Punto", "Temperatura al retirar", "Cómo se ve por dentro"]}
        filas={[
          ["Poco hecho (azul / rojo)", "50 a 52 °C", "Rojo intenso, casi crudo en el centro"],
          ["Jugoso", "54 a 57 °C", "Rosado fuerte, muy jugoso"],
          ["Término medio", "60 a 63 °C", "Rosado claro, firme y jugoso"],
          ["Tres cuartos", "65 a 68 °C", "Apenas rosa en el centro"],
          ["Bien cocido", "71 °C o más", "Sin rosa, más firme y seco"],
        ]}
        nota="La carne sigue subiendo entre 3 y 5 °C durante el reposo: retira el corte un poco antes del punto que buscas."
      />

      <h3>Qué es seguro y qué no</h3>
      <p>
        Las guías de inocuidad recomiendan <strong>63 °C</strong> en el centro, con tres minutos de
        reposo, para cortes enteros de res y de cerdo. Los puntos más crudos (jugoso y poco hecho) se
        sirven por preferencia, pero tienen un riesgo algo mayor; conviene evitarlos en niños,
        embarazadas, adultos mayores y personas con defensas bajas. La <strong>carne molida</strong>{" "}
        (hamburguesas, albóndigas) debe llegar siempre a <strong>71 °C</strong>, porque el
        exterior se mezcla con el interior al triturarla.
      </p>
      <p>
        El cerdo moderno puede servirse con un leve tono rosado al llegar a 63 °C. El miedo a comerlo
        «rosado» viene de cuando se cocía hasta los 71 °C por precaución, y hoy no es necesario.
      </p>

      <h2>Cómo medir bien</h2>
      <ul>
        <li>
          <strong>Mide en la parte más gruesa.</strong> Clava la punta del termómetro en el centro,
          sin tocar el hueso ni atravesar la pieza.
        </li>
        <li>
          <strong>Deja que se estabilice.</strong> Espera unos segundos a que el número deje de
          subir.
        </li>
        <li>
          <strong>Reposa siempre.</strong> Entre 3 y 5 minutos para un bistec, de 15 a 20 para un
          asado grande. Los jugos se redistribuyen y se pierden menos al cortar.
        </li>
        <li>
          <strong>Sin termómetro: la prueba del tacto es solo una referencia.</strong> Aprieta el
          corte: muy blando es poco hecho, algo elástico es término medio, firme es bien cocido.
          Sirve para orientarse, no reemplaza a la medición.
        </li>
      </ul>

      <h2>Tiempos de cocción por corte de res</h2>
      <p>
        Son los tiempos orientativos de cada ficha. Cambian con el grosor y el fuego: úsalos para
        organizarte y confirma con la temperatura.
      </p>

      <TablaArticulo
        cabeceras={["Corte", "Método", "Tiempo aproximado", "Precio/kg"]}
        filas={res.map(fila)}
      />

      <h2>Tiempos de cocción por corte de cerdo</h2>

      <TablaArticulo
        cabeceras={["Corte", "Método", "Tiempo aproximado", "Precio/kg"]}
        filas={cerdo.map(fila)}
      />

      <p>
        Los cortes de cocción larga (más de una hora) no se miden por punto sino por terneza: están
        listos cuando el tenedor entra sin resistencia. Para entender por qué, mira{" "}
        <Link
          href="/blog/como-ablandar-la-carne-dura"
          className="font-medium text-brand-ink hover:underline"
        >
          cómo ablandar la carne dura
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
