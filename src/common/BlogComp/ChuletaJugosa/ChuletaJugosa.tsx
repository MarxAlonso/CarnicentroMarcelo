import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Chuleta de cerdo jugosa.
 *
 * La queja más repetida con la chuleta es que sale seca. Casi siempre es un
 * problema de cocción, no de corte, y se resuelve con tres cosas: el corte
 * correcto, un poco de sal con tiempo y retirarla a la temperatura adecuada.
 */

const post = getPost("chuleta-de-cerdo-jugosa");

export default function ChuletaJugosa() {
  if (!post) return null;

  const lomo = corteDe("Chuleta de Lomo");
  const bondiola = corteDe("Chuleta de Bondiola");

  return (
    <ArticleLayout
      post={post}
      entradilla="Una chuleta de cerdo jugosa se saca del fuego a 63 °C en el centro, con un leve rosado, después de una salmuera corta y con 3 a 5 minutos de reposo. La causa de la chuleta seca es casi siempre el exceso de cocción, no el corte. Si dudas, la de bondiola perdona más."
    >
      <p>
        Durante años se enseñó a cocinar el cerdo hasta que no quedara nada de rosa. El resultado
        fue una generación convencida de que la chuleta es seca por naturaleza. No lo es: es magra,
        y la carne magra pasa en un minuto de jugosa a seca. Estas son las claves.
      </p>

      <h2>Elige bien el corte</h2>
      {lomo && bondiola && (
        <TablaArticulo
          cabeceras={["Corte", "Grasa", "Cocción", "Tiempo", "Precio/kg", "Cuándo elegirla"]}
          filas={[
            [
              <Link key="l" href={lomo.ruta} className="font-medium text-brand-ink hover:underline">
                {lomo.nombre}
              </Link>,
              lomo.grasa ?? "—",
              lomo.coccion ?? "—",
              lomo.tiempo ?? "—",
              soles(lomo.precio),
              "Magra y tierna; exige atención al punto.",
            ],
            [
              <Link key="b" href={bondiola.ruta} className="font-medium text-brand-ink hover:underline">
                {bondiola.nombre}
              </Link>,
              bondiola.grasa ?? "—",
              bondiola.coccion ?? "—",
              bondiola.tiempo ?? "—",
              soles(bondiola.precio),
              "Más grasa: perdona unos minutos de más.",
            ],
          ]}
        />
      )}

      <h2>El método, en seis pasos</h2>
      <ol className="mb-5 list-decimal space-y-4 pl-6 text-lg text-ink-muted">
        <li>
          <strong className="text-ink">Grosor de 2 a 3 cm.</strong> Una chuleta fina se pasa antes
          de dorarse. Pídela de ese espesor.
        </li>
        <li>
          <strong className="text-ink">Salmuera suave.</strong> Unos 50 g de sal por litro de agua,
          durante 30 a 60 minutos en la refrigeradora. La carne absorbe agua y sal, y queda más
          jugosa y sazonada por dentro. Seca bien antes de cocinar.
        </li>
        <li>
          <strong className="text-ink">Atempera.</strong> Sácala 20 minutos antes del fuego. Una
          chuleta helada se cuece mal por dentro cuando por fuera ya está hecha.
        </li>
        <li>
          <strong className="text-ink">Sartén o parrilla muy caliente.</strong> De 3 a 4 minutos por
          lado para sellar y dorar. No la muevas ni la pinches mientras se dora.
        </li>
        <li>
          <strong className="text-ink">Retira a 63 °C.</strong> Con termómetro, en la parte más
          gruesa y sin tocar el hueso. Si es muy gruesa, termina unos minutos en el horno a unos
          180 °C.
        </li>
        <li>
          <strong className="text-ink">Reposa de 3 a 5 minutos.</strong> Tapada con papel aluminio.
          Los jugos se reparten y no quedan en el plato.
        </li>
      </ol>

      <h2>Preguntas frecuentes</h2>
      <h3>¿Es seguro comer cerdo con un poco de rosa?</h3>
      <p>
        Sí, a partir de 63 °C en el centro y con tres minutos de reposo, que es la temperatura que
        recomiendan las guías de inocuidad actuales para cortes enteros de cerdo. Hasta hace unos
        años se pedían 71 °C por precaución, y de ahí viene el miedo al rosado.
      </p>
      <h3>¿La chuleta de cerdo se marina o se sala?</h3>
      <p>
        Las dos cosas ayudan. La salmuera mejora la jugosidad; la marinada aporta sabor. Si usas
        marinada ácida (limón, vinagre), que no pase de un par de horas.
      </p>
      <h3>¿Qué hago si ya se pasó?</h3>
      <p>
        No tiene arreglo, pero se disimula: córtala en láminas y sírvela con una salsa, un sudado o
        encima de un plato con jugo.
      </p>

      <p>
        Para ver todos los cortes de cerdo y qué plato pide cada uno, mira{" "}
        <Link
          href="/blog/panceta-bondiola-chuleta-cual-elegir"
          className="font-medium text-brand-ink hover:underline"
        >
          panceta, bondiola o chuleta: cuál elegir según el plato
        </Link>
        . Los puntos de cocción y los tiempos de cada corte están en{" "}
        <Link
          href="/blog/punto-de-coccion-y-tiempos-por-corte"
          className="font-medium text-brand-ink hover:underline"
        >
          punto de cocción y tiempos por corte
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
