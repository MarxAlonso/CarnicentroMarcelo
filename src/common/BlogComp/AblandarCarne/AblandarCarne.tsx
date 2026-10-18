import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { getPost } from "@/content/posts";

/**
 * Cómo ablandar la carne dura.
 *
 * La clave del artículo es separar los dos tipos de dureza, porque se resuelven
 * con técnicas opuestas: la de un corte magro que se pasó de cocción no tiene
 * arreglo, y la de un corte con colágeno se arregla con tiempo.
 */

const post = getPost("como-ablandar-la-carne-dura");

export default function AblandarCarne() {
  if (!post) return null;

  return (
    <ArticleLayout
      post={post}
      entradilla="Depende de por qué es dura. Si el corte tiene mucho tejido conectivo (guiso, pecho, aguja), se ablanda con cocción lenta y húmeda. Si es un corte tierno que se pasó de punto, ya no tiene arreglo. Y casi siempre ayuda cortar contra la fibra."
    >
      <p>
        «Esta carne salió dura» tiene dos orígenes muy distintos, y confundirlos es la causa de que
        los trucos no funcionen. Primero hay que saber cuál es el tuyo.
      </p>

      <h2>Los dos tipos de dureza</h2>

      <TablaArticulo
        cabeceras={["Origen", "Qué pasó", "Se arregla con", "Cortes típicos"]}
        filas={[
          [
            "Mucho tejido conectivo",
            "El corte viene de un músculo que trabaja y está lleno de colágeno",
            "Cocción lenta, húmeda y a fuego bajo. Tiempo.",
            "Guiso de paleta, aguja, huachalomo, pecho, falda",
          ],
          [
            "Se pasó de cocción",
            "Un corte magro y tierno perdió su humedad por exceso de calor",
            "Nada. Se evita eligiendo bien el punto.",
            "Lomo fino, tapa de lomo, bola de lomo, chuleta de lomo",
          ],
        ]}
        nota="Cocinar más tiempo una carne magra pasada de punto solo la endurece más."
      />

      <h2>Si es un corte con colágeno</h2>
      <p>
        El colágeno se transforma en gelatina cuando se cocina de forma prolongada con humedad, y esa
        gelatina es la que vuelve melosa una carne que cruda era durísima. Por eso un seco de res o un
        estofado exigen una hora y media o más.
      </p>
      <ul>
        <li>
          <strong>Fuego bajo, burbujeo suave.</strong> Un hervor violento contrae las fibras y las
          endurece. El caldo debe moverse apenas.
        </li>
        <li>
          <strong>Olla tapada y con líquido.</strong> La carne debe estar casi cubierta. Sin humedad,
          el colágeno no se disuelve.
        </li>
        <li>
          <strong>Paciencia, no más fuego.</strong> Si a la hora y media el tenedor aún resiste,
          falta tiempo, no calor.
        </li>
        <li>
          <strong>Olla a presión.</strong> Reduce el tiempo de forma notable y funciona muy bien con
          cortes como el huachalomo.
        </li>
      </ul>

      <h2>Técnicas que ayudan a casi cualquier corte</h2>

      <h3>1. Corta contra la fibra</h3>
      <p>
        La fibra son los hilos del músculo. Si cortas en el mismo sentido, cada bocado es una hebra
        larga y difícil de masticar; si cortas atravesándolas, las acortas y el bocado se deshace.
        Es especialmente importante en la entraña, la malaya y la falda.
      </p>

      <h3>2. Sal con tiempo</h3>
      <p>
        Salar la carne entre 40 minutos y 24 horas antes de cocinarla (en la refrigeradora, sin
        tapar) hace que absorba los jugos de nuevo y quede más jugosa y sabrosa. Salar justo antes de
        poner en el fuego no consigue lo mismo.
      </p>

      <h3>3. Marinada, con tino</h3>
      <p>
        Vinagre, limón o vino acidifican la superficie, pero casi no penetran: más de unas pocas
        horas deja una capa pastosa por fuera, no una carne más tierna por dentro. Úsalas para dar
        sabor, de 30 minutos a 2 horas, y no esperes milagros.
      </p>

      <h3>4. Enzimas naturales, en poco tiempo</h3>
      <p>
        La papaya verde, la piña y el kiwi contienen enzimas que rompen las proteínas. Funcionan,
        pero con una dosis de 20 a 30 minutos: pasado ese tiempo la carne se vuelve blanda y
        farinosa.
      </p>

      <h3>5. Bicarbonato para cortes finos</h3>
      <p>
        Es el truco que usan muchas cocinas de saltado. Una pizca (media cucharadita por cada 450 g)
        sobre las tiras de carne durante 15 a 20 minutos, y luego se enjuagan y se secan. Ablanda la
        superficie y ayuda a que quede jugosa en el wok. Con demasiado, la carne sabe a jabón.
      </p>

      <h3>6. Lamina o golpea</h3>
      <p>
        Un corte grueso y fibroso se vuelve apto para plancha si se corta en láminas finas o se
        aplana con un mazo. Es lo que se hace con la bola de lomo para milanesas.
      </p>

      <h2>Lo que no funciona</h2>
      <ul>
        <li>
          <strong>Hervir violentamente «para ablandar».</strong> Endurece más.
        </li>
        <li>
          <strong>Marinar toda la noche en vinagre.</strong> Reseca la superficie.
        </li>
        <li>
          <strong>Cocinar más un bistec pasado de punto.</strong> Un lomo sin grasa que se secó no
          vuelve atrás.
        </li>
      </ul>

      <p>
        La forma más fácil de evitar una carne dura es elegir el corte para el plato desde el
        principio. La guía{" "}
        <Link
          href="/blog/que-corte-de-res-para-cada-plato"
          className="font-medium text-brand-ink hover:underline"
        >
          qué corte de res pedir para cada plato peruano
        </Link>{" "}
        lo hace por ti, y{" "}
        <Link
          href="/blog/punto-de-coccion-y-tiempos-por-corte"
          className="font-medium text-brand-ink hover:underline"
        >
          los tiempos por corte
        </Link>{" "}
        te dicen cuánto cocinar cada uno.
      </p>
    </ArticleLayout>
  );
}
