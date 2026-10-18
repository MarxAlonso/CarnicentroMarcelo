import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { getPost } from "@/content/posts";

/**
 * Cuánto dura la carne y cómo congelarla.
 *
 * Los plazos siguen las tablas de almacenamiento del Servicio de Inocuidad y
 * Inspección de Alimentos del USDA, que son la referencia más usada. Hablan de
 * refrigeradora a 4 °C o menos y congelador a -18 °C. En el congelador los
 * plazos son de calidad, no de seguridad: pasado el tiempo, la carne sigue
 * siendo segura pero pierde sabor y textura.
 */

const post = getPost("como-conservar-carne-fresca");

export default function ConservarCarne() {
  if (!post) return null;

  return (
    <ArticleLayout
      post={post}
      entradilla="Carne molida: uno o dos días en la refrigeradora. Bistecs, chuletas y asados: tres a cinco. Si no la vas a usar en ese plazo, congélala el mismo día, en porciones, sin aire y con la fecha escrita. Nunca la descongeles en el microondas ni sobre la mesa."
    >
      <p>
        La carne fresca es perecible, y cómo la guardas importa tanto como dónde la compraste. Esta
        guía reúne los plazos que sirven de referencia, cómo congelar para no echar a perder el
        corte y cómo descongelar sin riesgos.
      </p>

      <h2>Cuánto dura en la refrigeradora</h2>
      <p>
        Los plazos valen para una refrigeradora a <strong>4 °C o menos</strong>. Muchas de casa
        trabajan por encima de esa temperatura sin que se note: un termómetro de refrigeradora es
        barato y vale la pena.
      </p>

      <TablaArticulo
        cabeceras={["Tipo de carne cruda", "Refrigeradora (4 °C)", "Congelador (-18 °C)"]}
        filas={[
          ["Carne molida (res o cerdo)", "1 a 2 días", "3 a 4 meses"],
          ["Bistecs y cortes de plancha", "3 a 5 días", "6 a 12 meses"],
          ["Chuletas de cerdo", "3 a 5 días", "4 a 6 meses"],
          ["Asados y piezas enteras", "3 a 5 días", "4 a 12 meses"],
          ["Cortes para guiso, en trozos", "1 a 2 días", "3 a 4 meses"],
          ["Carne ya cocinada", "3 a 4 días", "2 a 3 meses"],
        ]}
        nota="En el congelador los plazos son de calidad, no de seguridad. Pasado el tiempo, la carne no se vuelve peligrosa, pero pierde sabor y se reseca."
      />

      <h2>Cómo congelar sin arruinar el corte</h2>
      <ul>
        <li>
          <strong>Congela el mismo día.</strong> Si sabes que no la usarás en el plazo de la
          refrigeradora, congélala cuanto antes. La carne que ya pasó días en la heladera congela
          peor.
        </li>
        <li>
          <strong>Porciona antes.</strong> Divide en las raciones que usarás: una comida por bolsa.
          Así descongelas solo lo necesario y no recongelas. Si lo pides por gramaje, ya llega
          dividido.
        </li>
        <li>
          <strong>Saca el aire.</strong> El aire dentro de la bolsa reseca la superficie
          («quemadura de congelador»). Usa bolsas para congelar, exprime el aire y ciérralas bien.
        </li>
        <li>
          <strong>Aplana las porciones.</strong> Una porción plana congela y descongela más rápido
          y parejo que un bloque grueso.
        </li>
        <li>
          <strong>Escribe la fecha.</strong> Con corte y fecha en la bolsa. Dos meses después nadie
          recuerda qué era ni desde cuándo está ahí.
        </li>
        <li>
          <strong>No amontones al principio.</strong> Un congelador muy lleno de golpe sube de
          temperatura y la carne congela lenta. Mete de a poco y deja circular el frío.
        </li>
      </ul>

      <h2>Cómo descongelar (y cómo no)</h2>
      <TablaArticulo
        cabeceras={["Método", "Cómo", "Cuándo usarlo"]}
        filas={[
          [
            "En la refrigeradora",
            "En un plato con borde, en el estante de abajo, sin destapar. Calcula todo un día para una pieza grande y una noche para una porción.",
            "El mejor método. Se puede recongelar sin cocinar, aunque con pérdida de calidad.",
          ],
          [
            "En agua fría",
            "En una bolsa sellada, sumergida en agua fría que se cambia cada 30 minutos.",
            "Cuando necesitas la carne en pocas horas. Se cocina enseguida.",
          ],
          [
            "En el microondas",
            "Con la función descongelar, y se cocina de inmediato.",
            "Solo si vas a cocinarla ya. Algunas zonas empiezan a cocerse.",
          ],
          [
            "Sobre la mesa",
            "—",
            "Nunca. La superficie se calienta mientras el centro sigue helado.",
          ],
        ]}
      />

      <h2>La regla de las dos horas</h2>
      <p>
        Entre 4 °C y 60 °C las bacterias se multiplican rápido. La carne no debería pasar más de{" "}
        <strong>dos horas</strong> a temperatura ambiente, y solo una hora si hace más de 32 °C. Esto
        incluye el trayecto desde que la recibes: guárdala en la refrigeradora al llegar, sin
        dejarla sobre la mesa mientras ordenas lo demás.
      </p>

      <h2>Lo que nunca conviene hacer</h2>
      <ul>
        <li>
          <strong>Lavar la carne cruda.</strong> No elimina bacterias y salpica jugos a lo largo de
          la cocina. El calor de la cocción es lo que la deja segura.
        </li>
        <li>
          <strong>Mezclar crudo con cocido.</strong> Usa tablas, cuchillos y platos distintos, o
          lávalos con agua caliente y jabón entre uno y otro.
        </li>
        <li>
          <strong>Guardar sin tapar.</strong> La carne al aire se reseca y absorbe olores de otros
          alimentos.
        </li>
        <li>
          <strong>Fiarse solo del color.</strong> Una carne puede oscurecerse por el aire sin estar
          mala, y estar mala sin verse distinta. Olor agrio, textura babosa o pegajosa: descártala.
        </li>
      </ul>

      <p>
        Nuestra carne se corta y se porciona el día de la entrega y llega empacada y con cadena de
        frío: lo que sigue depende de guardarla bien al llegar. Para saber qué cortes conviene
        pedir según el plato,{" "}
        <Link href="/blog/que-corte-de-res-para-cada-plato" className="font-medium text-brand-ink hover:underline">
          mira esta guía
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
