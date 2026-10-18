import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { getPost } from "@/content/posts";

/**
 * Cómo saber si la carne está fresca.
 *
 * Mezcla los tres sentidos (vista, olfato, tacto) y separa las señales que
 * avisan de problema real de las que asustan sin motivo, porque tirar carne
 * buena por un color raro es un error tan frecuente como comer carne mala. Es
 * información general de seguridad alimentaria, no un diagnóstico.
 */

const post = getPost("como-saber-si-la-carne-esta-fresca");

export default function CarneFresca() {
  if (!post) return null;

  return (
    <ArticleLayout
      post={post}
      entradilla="La carne fresca es de color rojo vivo si es de res y rosa pálido si es de cerdo, firme al tacto, casi sin olor y sin baba. El olor agrio o a amoníaco, la textura pegajosa y el exceso de líquido turbio son las señales reales de mal estado. El color solo, en cambio, engaña."
    >
      <p>
        Hay dos errores opuestos: comprar o comer carne en mal estado por no reconocerla, y tirar
        carne buena porque cambió de color. Esta guía ayuda a distinguirlas con los tres sentidos.
      </p>

      <h2>Qué mirar, oler y tocar</h2>

      <TablaArticulo
        cabeceras={["Sentido", "Carne fresca", "Señal de alerta"]}
        filas={[
          [
            "Vista",
            "Res: rojo vivo o cereza. Cerdo: rosa pálido. Grasa blanca o crema, sin amarillear.",
            "Tono verdoso o grisáceo en toda la pieza junto con olor o baba anormales. Grasa muy amarilla y de aspecto rancio.",
          ],
          [
            "Olfato",
            "Casi neutro, ligeramente metálico o a carne cruda.",
            "Olor agrio, a amoníaco, a huevo podrido o dulzón y penetrante.",
          ],
          [
            "Tacto",
            "Firme y elástica: al presionar con el dedo, vuelve a su forma.",
            "Baba o capa pegajosa, textura blanda que se queda hundida al presionar.",
          ],
          [
            "Líquido",
            "Poco, de un rojo claro y transparente.",
            "Charco abundante, turbio o lechoso en la bandeja o bolsa.",
          ],
        ]}
      />

      <h2>Cambios de color que no son mala señal</h2>
      <ul>
        <li>
          <strong>Marrón o grisáceo por fuera.</strong> Al contacto con el aire, la mioglobina se
          oxida y la carne pasa del rojo vivo a un marrón apagado. No indica descomposición por sí
          solo; si el olor y la textura son normales, la carne está bien.
        </li>
        <li>
          <strong>Púrpura oscuro al abrir un empaque al vacío.</strong> Es el color natural de la
          carne sin oxígeno. Al exponerla al aire unos minutos, vuelve al rojo.
        </li>
        <li>
          <strong>Reflejos irisados verdes o azulados.</strong> Es un efecto óptico de la luz sobre
          las fibras cortadas, no moho ni mala señal.
        </li>
      </ul>

      <h2>Señales que no admiten dudas</h2>
      <ul>
        <li>
          <strong>Olor agrio o pútrido.</strong> Es la prueba más fiable. Si huele mal al abrirla,
          se descarta.
        </li>
        <li>
          <strong>Baba pegajosa.</strong> Una capa viscosa que se hace hilos al separar los dedos
          indica proliferación bacteriana.
        </li>
        <li>
          <strong>Manchas de moho</strong> (verdes, blancas o negras y peludas) en cualquier parte.
        </li>
      </ul>
      <p>
        Y una advertencia importante: <strong>cocinar no arregla una carne en mal estado</strong>.
        El calor mata las bacterias, pero algunas dejan toxinas que resisten la cocción y pueden
        enfermar igual. Ante la duda, se tira.
      </p>

      <h2>Cómo reducir el riesgo desde la compra</h2>
      <ul>
        <li>
          <strong>Compra carne cortada el mismo día.</strong> Cuanto más reciente el corte, más
          tiempo útil te queda. En Carnicentro Marcelo se prepara y porciona el día de la
          entrega.
        </li>
        <li>
          <strong>La carne molida es la más perecible.</strong> Al triturarla, la superficie
          expuesta se multiplica y las bacterias avanzan antes: se usa en uno o dos días.
        </li>
        <li>
          <strong>Mantén la cadena de frío.</strong> De la tienda a la refrigeradora no deberían
          pasar más de dos horas, y menos si hace calor. Una bolsa térmica ayuda en trayectos largos.
        </li>
        <li>
          <strong>Separa lo crudo de lo cocido.</strong> En el carrito, en la bolsa y en la
          refrigeradora, para que los jugos de la carne cruda no toquen otros alimentos.
        </li>
      </ul>

      <p>
        Cuánto dura cada tipo de carne y cómo guardarla está en la guía de{" "}
        <Link
          href="/blog/como-conservar-carne-fresca"
          className="font-medium text-brand-ink hover:underline"
        >
          cuánto dura la carne en la refrigeradora y cómo congelarla
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
