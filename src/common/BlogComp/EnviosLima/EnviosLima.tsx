import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { BotonWhatsApp } from "@/components/WhatsApp/BotonWhatsApp";
import { getPost } from "@/content/posts";
import { DELIVERY, FORMAS_DE_PAGO, SITE } from "@/lib/site";

const post = getPost("envios-a-todo-lima");

export default function EnviosLima() {
  if (!post) return null;

  return (
    <ArticleLayout
      post={post}
      entradilla={`Sí, enviamos carne de res y cerdo a todo Lima en pedidos de más de ${DELIVERY.minimoKg} kilos. El envío no está incluido en el precio por kilo: se cobra aparte y coordinamos su costo contigo por WhatsApp, según tu distrito.`}
    >
      <h2>Desde cuántos kilos enviamos</h2>
      <p>
        Hacemos envíos para pedidos de <strong>más de {DELIVERY.minimoKg} kilos</strong>. Puedes
        combinar varios cortes de res y cerdo para completarlos. Si tu pedido es menor, puedes
        recogerlo en el local.
      </p>

      <h2>Qué pagas en un pedido con envío</h2>
      <TablaArticulo
        cabeceras={["Concepto", "Cuánto es", "Dónde lo ves"]}
        filas={[
          ["La carne", "Precio por kilo del corte, según el peso", "Publicado en esta web"],
          ["El envío", "Costo adicional, según tu distrito", "Te lo confirmamos por WhatsApp"],
        ]}
        nota="Los totales que muestra la web corresponden solo a la carne."
      />

      <h2>Cómo pedir con envío</h2>
      <ul>
        <li>
          <strong>Escríbenos por WhatsApp</strong> al {SITE.phoneLocal} con los cortes, los kilos,
          tu distrito y la fecha en que quieres recibir el pedido.
        </li>
        <li>
          <strong>Te respondemos</strong> con la disponibilidad, el total de la carne, el costo del
          envío y la hora aproximada de entrega.
        </li>
        <li>
          <strong>Confirmas</strong> el pedido con {DELIVERY.anticipacionHoras} horas de
          anticipación.
        </li>
        <li>
          <strong>Recibes</strong> la carne empacada y en contenedor térmico. Alguien tiene que
          estar para recibirla.
        </li>
      </ul>

      <h2>Formas de pago</h2>
      <p>
        Aceptamos {FORMAS_DE_PAGO.join(", ")}. El detalle del pago se confirma al cerrar el pedido
        por WhatsApp.
      </p>

      <h2>Pregunta el costo a tu distrito</h2>
      <p>Envíanos tu pedido y te decimos cuánto sale el envío antes de que confirmes.</p>
      <BotonWhatsApp mensaje="Hola, quiero hacer un pedido con envío.">
        Consultar envío por WhatsApp
      </BotonWhatsApp>
    </ArticleLayout>
  );
}
