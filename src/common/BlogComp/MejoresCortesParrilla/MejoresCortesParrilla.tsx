import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { corteDe, costoPorPersona, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Los mejores cortes para parrilla.
 *
 * La tabla combina datos del catálogo (método, tiempo, grasa, precio) con un
 * criterio que el catálogo no tiene: cuánto perdona cada corte un fuego
 * irregular, que es lo que decide la elección de quien no vive en la parrilla.
 */

const post = getPost("mejores-cortes-para-parrilla");

const CORTES: { nombre: string; perdona: string; nota: string }[] = [
  {
    nombre: "Tira de Asado",
    perdona: "Mucho",
    nota: "El hueso y la grasa la protegen del fuego irregular. Es la mejor opción para quien empieza, y la que más rinde en una reunión grande.",
  },
  {
    nombre: "Chuleta de Bondiola",
    perdona: "Mucho",
    nota: "De cerdo, con grasa dentro del músculo. Aguanta unos minutos de más sin secarse, a diferencia de la chuleta de lomo.",
  },
  {
    nombre: "Cuadril de cadera",
    perdona: "Medio",
    nota: "Terneza y precio en equilibrio. Se puede cocinar entero y cortar al servir, estilo picanha, o en bistecs.",
  },
  {
    nombre: "Biffe",
    perdona: "Medio",
    nota: "Su marmoleo da el sabor: no le quites la grasa antes de cocinarlo. Fuego fuerte y punto atento.",
  },
  {
    nombre: "Malaya",
    perdona: "Medio",
    nota: "Fibra larga y mucha grasa. Cocínala sin apuro y córtala siempre contra la fibra al servir.",
  },
  {
    nombre: "Entraña",
    perdona: "Poco",
    nota: "Fuego muy fuerte y pocos minutos. Pasada de punto se endurece sin remedio. Es la que se sirve la última.",
  },
  {
    nombre: "Panceta Especial",
    perdona: "Mucho",
    nota: "Soporta fuego largo y suelta grasa que hay que controlar: ponla en una zona sin llamas directas.",
  },
];

export default function MejoresCortesParrilla() {
  if (!post) return null;

  const filas = CORTES.map((x) => {
    const c = corteDe(x.nombre);
    if (!c) return null;
    const costo = costoPorPersona(c);
    return [
      <Link key={c.slug} href={c.ruta} className="font-medium text-brand-ink hover:underline">
        {c.nombre}
      </Link>,
      c.coccion ?? "—",
      c.tiempo ?? "—",
      c.grasa ?? "—",
      x.perdona,
      `${soles(c.precio)} · ${costo !== null ? soles(costo) : "—"}`,
    ];
  }).filter((f): f is NonNullable<typeof f> => f !== null);

  return (
    <ArticleLayout
      post={post}
      entradilla="Si es tu primera parrilla o no quieres arriesgar, lleva tira de asado: perdona el fuego irregular y rinde. Para algo más fino, cuadril o biffe. La entraña es deliciosa pero la más exigente. Aquí la tabla completa con tiempos, grasa y precio."
    >
      <p>
        Un buen corte para parrilla es el que aguanta el fuego que tienes, no el más caro. Con
        brasas parejas y práctica, casi cualquiera sale bien; con fuego irregular y un grupo
        esperando, importa más cuánto <strong>perdona</strong> el corte que lo tierno que sea.
      </p>

      <h2>Los siete cortes, comparados</h2>

      <TablaArticulo
        cabeceras={[
          "Corte",
          "Cocción",
          "Tiempo",
          "Grasa",
          "Perdona el fuego",
          "Precio/kg · por persona",
        ]}
        filas={filas}
        nota="«Por persona» es el costo de la porción individual de carne cruda, según los gramos por comensal de cada corte."
      />

      <h2>Corte por corte</h2>
      <div className="my-6 flex flex-col gap-4">
        {CORTES.map((x) => {
          const c = corteDe(x.nombre);
          if (!c) return null;
          return (
            <div key={x.nombre} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="!mb-0 !mt-0 text-xl font-bold text-brand-ink-deep">{c.nombre}</h3>
              <p className="!mb-0 !mt-3 !text-[15px] text-ink-muted">{x.nota}</p>
            </div>
          );
        })}
      </div>

      <h2>Cómo organizar el fuego</h2>
      <ul>
        <li>
          <strong>Dos zonas.</strong> Brasas fuertes de un lado y más suaves del otro. Lo que se
          dora demasiado rápido se pasa a la zona suave en vez de quemarse.
        </li>
        <li>
          <strong>Espera la brasa, no la llama.</strong> Cuando las brasas están cubiertas de
          ceniza blanca, el calor es parejo. Las llamas dejan el exterior negro y el interior crudo.
        </li>
        <li>
          <strong>Orden de cocción.</strong> Primero lo que tarda más (tira de asado, panceta),
          luego chuleta, cuadril y biffe, y al final la entraña, que necesita solo unos minutos.
        </li>
        <li>
          <strong>Sal gruesa y sin pinchar.</strong> Sala antes o al momento, y voltea con pinzas:
          cada pinchazo es un escape de jugo.
        </li>
        <li>
          <strong>Reposo.</strong> Cinco minutos fuera del fuego antes de cortar, para que los jugos
          se redistribuyan y no se queden en la tabla.
        </li>
      </ul>

      <h2>Qué temperatura es segura</h2>
      <p>
        Para cortes enteros de res y de cerdo, la temperatura mínima interna recomendada es de{" "}
        <strong>63 °C</strong> seguida de tres minutos de reposo. La carne molida (hamburguesas) debe
        llegar a <strong>71 °C</strong> en el centro, porque el exterior contaminado se mezcla con el
        interior al moler. Un termómetro de cocina cuesta poco y evita adivinar.
      </p>

      <p>
        Antes de pedir, calcula los kilos en la{" "}
        <Link href="/blog/cuanta-carne-por-persona-parrilla" className="font-medium text-brand-ink hover:underline">
          calculadora de parrilla
        </Link>
        . Y si el presupuesto manda, mira los precios completos en{" "}
        <Link href="/blog/precio-kilo-carne-de-res-lima" className="font-medium text-brand-ink hover:underline">
          cuánto cuesta el kilo de carne de res en Lima
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
