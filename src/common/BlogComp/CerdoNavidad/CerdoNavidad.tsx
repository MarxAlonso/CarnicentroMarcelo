import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, costoPorPersona, kilosPara, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";
import { whatsappPedidoUrl } from "@/lib/site";

/**
 * Cerdo para Navidad.
 *
 * Es la pieza de campaña: cantidades por número de invitados, qué corte entra
 * en un horno de casa y cómo organizar la compra. Los gramos y precios salen
 * del catálogo; la fecha límite de pedidos no se publica aquí porque depende
 * del abastecimiento de cada año y se confirma por WhatsApp.
 */

const post = getPost("cerdo-para-navidad-lima");

const INVITADOS = [6, 10, 15, 20];

export default function CerdoNavidad() {
  if (!post) return null;

  const pierna = corteDe("Pierna sin hueso");
  const bondiola = corteDe("Bondiola sin hueso");
  const panceta = corteDe("Panceta Especial");
  const opciones = [pierna, bondiola, panceta].filter((c): c is NonNullable<typeof c> => !!c);

  return (
    <ArticleLayout
      post={post}
      entradilla="Para la cena de Navidad calcula entre 200 y 280 gramos de cerdo por invitado. La pierna sin hueso es la opción clásica de horno, la bondiola es la más difícil de arruinar, y en diciembre conviene reservar con tiempo porque la demanda supera al abastecimiento."
    >
      <p>
        La cena de Nochebuena suele tener un solo protagonista, y el error más común es comprar de
        menos o escoger un corte que se seca en el horno. Esta guía resuelve las dos cosas: cuántos
        kilos y qué pieza.
      </p>

      <h2>Cuántos kilos pedir por invitados</h2>
      <p>
        Las cantidades suponen que hay guarniciones (papas, ensalada, panetón, ponche) y que la
        carne es el plato central. Se redondean hacia arriba al medio kilo.
      </p>

      <TablaArticulo
        cabeceras={["Invitados", ...opciones.map((c) => `${c.nombre} (${c.porPersona})`)]}
        filas={INVITADOS.map((n) => [
          `${n} personas`,
          ...opciones.map((c) => {
            const kg = kilosPara(c, n) ?? 0;
            return `${kg} kg · ${soles(kg * c.precio)}`;
          }),
        ])}
        nota="Precio estimado con el valor por kilo vigente en el catálogo. Si hay muchos niños, cuenta cada uno como medio invitado."
      />

      <h2>Qué corte elegir para el horno</h2>
      {pierna && (
        <>
          <h3>Pierna sin hueso: la clásica</h3>
          <p>
            A {soles(pierna.precio)} el kilo, se presenta bien en la mesa y se corta en láminas
            parejas. Es magra, así que se seca con facilidad: hornéala cubierta y destapa solo al
            final para dorar. Si tienes poca práctica con el horno, no es la más segura.
          </p>
        </>
      )}
      {bondiola && (
        <>
          <h3>Bondiola sin hueso: la que casi no falla</h3>
          <p>
            A {soles(bondiola.precio)} el kilo. Tiene la grasa dentro del músculo y perdona
            cocciones largas, por eso es la mejor para quien hornea una vez al año. Queda jugosa y,
            si se cocina más tiempo, se deshilacha fácilmente para sánguches al día siguiente.
          </p>
        </>
      )}
      {panceta && (
        <>
          <h3>Panceta especial: para quien busca lo crocante</h3>
          <p>
            A {soles(panceta.precio)} el kilo, con la costra crujiente como sello. Rinde menos por
            la grasa que pierde ({panceta.porPersona} por persona) y se suele servir como acompañante
            de otra pieza más que como único plato.
          </p>
        </>
      )}

      <h2>Cómo organizar la compra</h2>
      <ol className="mb-5 list-decimal space-y-3 pl-6 text-lg text-ink-muted">
        <li>
          <strong className="text-ink">Define la cantidad de invitados con margen.</strong> Cuenta
          a los que seguro vienen y suma uno o dos más. Sobrar carne es mejor que quedarse corto, y
          el cerdo asado sirve de sánguche al día siguiente.
        </li>
        <li>
          <strong className="text-ink">Reserva con tiempo.</strong> En diciembre la demanda de
          cerdo supera al abastecimiento. Lo más seguro es confirmar el pedido durante noviembre.
          Los pedidos se confirman con un día de anticipación como mínimo.
        </li>
        <li>
          <strong className="text-ink">Marina el día anterior.</strong> Un adobo de ajo, comino, ají
          panca, sal y vinagre, de 12 a 24 horas en la refrigeradora, deja la carne con sabor hasta
          el centro.
        </li>
        <li>
          <strong className="text-ink">Saca la pieza antes de hornear.</strong> Unos 30 a 45
          minutos fuera de la refrigeradora, para que el horno la cueza de forma pareja.
        </li>
      </ol>

      <h2>Horno: tiempo y temperatura</h2>
      <ul>
        <li>
          <strong>Horno lento.</strong> Entre 2 y 3 horas a fuego moderado (unos 160 °C),
          cubierta con papel aluminio durante la mayor parte. El tiempo exacto depende del peso y
          del grosor.
        </li>
        <li>
          <strong>Destapa para dorar.</strong> Los últimos 20 a 30 minutos, sin cubrir y con el
          horno más fuerte, para que la superficie quede dorada.
        </li>
        <li>
          <strong>Guíate por la temperatura, no por el reloj.</strong> El cerdo está seguro a partir
          de <strong>63 °C</strong> en el centro, con tres minutos de reposo. Para que quede tan
          tierno que se deshaga, la bondiola llega hasta unos 90 °C.
        </li>
        <li>
          <strong>Reposa antes de cortar.</strong> De 15 a 20 minutos tapada con papel aluminio.
          Cortar de inmediato deja los jugos en la tabla.
        </li>
      </ul>

      <h2>Si el pedido es grande</h2>
      <p>
        Escríbenos con el número de invitados y el corte que te interesa y calculamos el pedido por
        gramaje.{" "}
        <a
          href={whatsappPedidoUrl("Hola, quiero reservar cerdo para Navidad. Somos __ invitados.")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand-ink hover:underline"
        >
          Reservar por WhatsApp
        </a>
        .
      </p>

      <p>
        Más información: la diferencia entre los cortes en{" "}
        <Link href="/blog/panceta-bondiola-chuleta-cual-elegir" className="font-medium text-brand-ink hover:underline">
          panceta, bondiola o chuleta
        </Link>
        , y los precios actualizados en{" "}
        <Link href="/blog/precio-kilo-carne-de-cerdo-lima" className="font-medium text-brand-ink hover:underline">
          cuánto cuesta el kilo de cerdo en Lima
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
