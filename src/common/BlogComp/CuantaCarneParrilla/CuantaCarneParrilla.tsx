import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { getPost } from "@/content/posts";

/**
 * Cuánta carne por persona para una parrilla.
 *
 * La calculadora vive en su propia página (`/calculadora-de-parrilla`) para no
 * duplicar la herramienta. Aquí va la explicación de dónde salen los números,
 * para que quien prefiera hacer la cuenta a mano pueda hacerla.
 */

const post = getPost("cuanta-carne-por-persona-parrilla");

export default function CuantaCarneParrilla() {
  if (!post) return null;

  return (
    <ArticleLayout
      post={post}
      entradilla="Para una parrilla calcula entre 250 y 450 gramos de carne cruda por adulto, según el apetito y cuántos acompañamientos haya. Un niño cuenta como medio adulto. La calculadora te da los kilos por corte y su costo."
    >
      <p>
        La pregunta que más se repite antes de una parrilla es «¿cuánto compro?». Quedarse corto
        arruina la reunión y pasarse deja carne que nadie quería. Aquí tienes el razonamiento
        para hacer la cuenta a mano, y una calculadora que la hace por ti.
      </p>

      <div className="my-8 rounded-2xl border border-brand/20 bg-surface-warm/50 p-6">
        <p className="!mb-3 !text-lg font-semibold text-ink">
          ¿Prefieres que la cuenta la haga una herramienta?
        </p>
        <Link
          href="/calculadora-de-parrilla"
          className="inline-block rounded-lg bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-deep"
        >
          Abrir la calculadora de parrilla
        </Link>
      </div>

      <h2>De dónde salen los números</h2>
      <TablaArticulo
        cabeceras={["Apetito", "Gramos por adulto", "Cuándo aplica"]}
        filas={[
          ["Ligero", "250 g", "Hay muchos acompañamientos o la reunión es larga y se picotea."],
          ["Normal", "350 g", "Parrilla con papas, ensalada y algo de chorizo o anticuchos."],
          ["Mucho", "450 g", "La carne es casi lo único que se come, o el grupo come bien."],
        ]}
        nota="Son gramos de carne cruda en total, repartidos entre los cortes que elijas."
      />

      <p>
        La cuenta es sencilla: <strong>(adultos + niños ÷ 2) × gramos por adulto</strong>. Para seis
        adultos y apetito normal son 6 × 350 = 2,1 kg, que se redondea a medio kilo hacia arriba
        porque nadie pide 2,1.
      </p>

      <h2>Qué ajusta la cantidad</h2>
      <ul>
        <li>
          <strong>El hueso.</strong> En un corte con hueso, parte del peso no se come. Si la
          parrilla es principalmente tira de asado o chuleta, ajusta hacia arriba.
        </li>
        <li>
          <strong>La duración.</strong> Una parrilla de tarde larga, con la gente repitiendo,
          consume más que una comida de una hora.
        </li>
        <li>
          <strong>Los otros platos.</strong> Chorizo, morcilla, pollo o anticuchos reducen la carne
          que se come. Si los hay, baja un nivel de apetito.
        </li>
        <li>
          <strong>Quién viene.</strong> Un grupo de deportistas o de gente joven come más que el
          promedio. Si dudas, mejor sube un nivel.
        </li>
      </ul>

      <h2>Cuántos cortes llevar</h2>
      <p>
        Entre dos y cuatro cortes es lo razonable. Uno solo cansa; más de cuatro complica el manejo
        del fuego, porque cada corte pide un tiempo distinto. Una combinación que funciona es un
        corte de cocción larga (tira de asado), uno de fuego fuerte y rápido (entraña) y uno
        intermedio (cuadril). La guía de{" "}
        <Link href="/blog/mejores-cortes-para-parrilla" className="font-medium text-brand-ink hover:underline">
          mejores cortes para parrilla
        </Link>{" "}
        explica cuál elegir según el fuego, el tiempo y el presupuesto.
      </p>

      <p>
        Si la parrilla es para muchas personas, escríbenos con el número de invitados y te armamos
        el pedido por gramaje. Recuerda que los pedidos se confirman con un día de anticipación.
      </p>
    </ArticleLayout>
  );
}
