import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Platos del Perú con res o cerdo y el corte de cada uno, por región.
 *
 * Busca a quien cocina un plato regional lejos de su tierra (en otra región o
 * en otro país) y se pregunta qué comprar. La tabla da una recomendación de
 * corte, no «la receta oficial»: cada familia y cada pueblo tiene su variante.
 * Los enlaces a la ficha salen del catálogo.
 */

const post = getPost("platos-del-peru-con-res-y-cerdo-por-region");

type Plato = {
  region: string;
  plato: string;
  carne: string;
  cortes: string[];
  nota: string;
};

const PLATOS: Plato[] = [
  {
    region: "Lima y costa",
    plato: "Lomo saltado",
    carne: "Res",
    cortes: ["Lomo Fino", "Tapa de Lomo"],
    nota: "Cocción de minutos: pide un corte ya tierno.",
  },
  {
    region: "Lima y costa",
    plato: "Seco de res",
    carne: "Res",
    cortes: ["Guiso de Paleta", "Aguja"],
    nota: "Cocción larga con culantro: el colágeno liga la salsa.",
  },
  {
    region: "Lima y costa",
    plato: "Sancochado",
    carne: "Res",
    cortes: ["Pecho", "Falda", "Osobuco de brazo"],
    nota: "El caldo sale del hueso y de la grasa, no de la carne magra.",
  },
  {
    region: "Lima y costa",
    plato: "Pan con chicharrón",
    carne: "Cerdo",
    cortes: ["Pierna sin hueso", "Panceta"],
    nota: "La pierna da un sánguche más magro; la panceta, más untuoso.",
  },
  {
    region: "Norte (Piura, Lambayeque, La Libertad)",
    plato: "Seco con frejoles",
    carne: "Res",
    cortes: ["Guiso de Paleta", "Huachalomo"],
    nota: "La versión norteña clásica es de cabrito; la de res es la más común en la ciudad.",
  },
  {
    region: "Arequipa",
    plato: "Adobo arequipeño",
    carne: "Cerdo",
    cortes: ["Brazuelo deshuesado", "Pierna sin hueso"],
    nota: "Se marina con ají panca y chicha de jora y cuece lento.",
  },
  {
    region: "Arequipa",
    plato: "Rocoto relleno",
    carne: "Res",
    cortes: ["Carne molida Especial"],
    nota: "El relleno lleva carne molida: la especial, con algo de grasa, queda más jugosa.",
  },
  {
    region: "Ayacucho",
    plato: "Puca picante",
    carne: "Cerdo",
    cortes: ["Brazuelo deshuesado", "Pierna sin hueso"],
    nota: "Cerdo guisado con papa, maní y ají panca.",
  },
  {
    region: "Ayacucho y Andes",
    plato: "Carapulcra",
    carne: "Cerdo",
    cortes: ["Brazuelo deshuesado", "Pierna sin hueso"],
    nota: "La carapulcra tradicional lleva cerdo; en Lima también se hace con res.",
  },
  {
    region: "Sierra central y Andes",
    plato: "Pachamanca",
    carne: "Res y cerdo",
    cortes: ["Tira de Asado", "Costilla", "Panceta"],
    nota: "Cortes con hueso y grasa, que aguantan horas de cocción en la tierra.",
  },
  {
    region: "Todo el país, en fiestas",
    plato: "Cerdo o pierna al horno",
    carne: "Cerdo",
    cortes: ["Pierna sin hueso", "Bondiola sin hueso"],
    nota: "La bondiola perdona el horno; la pierna es magra y se seca más.",
  },
];

export default function PlatosPorRegion() {
  if (!post) return null;

  const regiones = Array.from(new Set(PLATOS.map((p) => p.region)));

  const celdaCortes = (nombres: string[]) =>
    nombres.map((n, i) => {
      const c = corteDe(n);
      return (
        <span key={n}>
          {c ? (
            <Link href={c.ruta} className="font-medium text-brand-ink hover:underline">
              {c.nombre}
            </Link>
          ) : (
            n
          )}
          {i < nombres.length - 1 ? ", " : ""}
        </span>
      );
    });

  return (
    <ArticleLayout
      post={post}
      entradilla="Cada región del Perú cocina la carne a su manera, pero el corte correcto sigue una lógica simple: cocción corta, corte tierno; cocción larga, corte con colágeno y hueso. Aquí, once platos de la costa, el norte, Arequipa, Ayacucho y la sierra con el corte que conviene para cada uno."
    >
      <p>
        Si vives lejos de tu tierra, o cocinas un plato de otra región, la pregunta es siempre la
        misma: ¿qué corte compro? Esta guía junta los platos más pedidos con res y con cerdo, región
        por región. Son recomendaciones de corte, no recetas oficiales: cada familia tiene su variante.
      </p>

      <h2>Platos por región y su corte</h2>

      {regiones.map((region) => (
        <section key={region}>
          <h3>{region}</h3>
          <TablaArticulo
            cabeceras={["Plato", "Carne", "Corte recomendado", "Por qué"]}
            filas={PLATOS.filter((p) => p.region === region).map((p) => [
              p.plato,
              p.carne,
              celdaCortes(p.cortes),
              p.nota,
            ])}
          />
        </section>
      ))}

      <h2>La regla que explica casi todo</h2>
      <p>
        Mira el tiempo de cocción antes de elegir el corte:
      </p>
      <ul>
        <li>
          <strong>Minutos (saltado, plancha, parrilla):</strong> corte tierno y de poca grasa, o con
          grasa que se funda rápido.
        </li>
        <li>
          <strong>Más de una hora (secos, guisos, adobos, carapulcra):</strong> corte con colágeno,
          que se vuelve melosa con el tiempo y es, además, el más económico.
        </li>
        <li>
          <strong>Horas con hueso (caldos, sancochados, pachamanca):</strong> corte con hueso y
          grasa, que aportan el sabor y la untuosidad.
        </li>
      </ul>

      <h2>Si cocinas fuera del Perú</h2>
      <p>
        Los cortes cambian de nombre y de despiece en cada país, pero la lógica es la misma. Para
        ubicar tu corte con otro nombre, consulta la tabla de{" "}
        <Link href="/glosario-de-cortes" className="font-medium text-brand-ink hover:underline">
          cortes peruanos y sus equivalencias en otros países
        </Link>
        . Y si no sabes cómo se llama, pide por el plato: «para un seco» o «para un adobo» le dice al
        carnicero lo que necesita saber.
      </p>

      <p>
        Para el detalle de cada plato de la costa, mira{" "}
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
