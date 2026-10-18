import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { cortesPorTipo } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Calorías, proteína y grasa según el corte.
 *
 * La proteína de la res cambia poco entre cortes; lo que cambia casi todo es la
 * grasa, y con ella las calorías. Por eso la tabla agrupa los cortes del
 * catálogo por nivel de grasa y da rangos de referencia en vez de una cifra
 * falsamente exacta por corte. Los rangos son aproximados para 100 g de carne
 * cocida y varían con el recorte y la cocción.
 */

const post = getPost("beneficios-nutritivos-carne-res");

const NIVELES = [
  { nivel: "Baja", kcal: "150 a 220", proteina: "26 a 30 g", grasa: "3 a 9 g" },
  { nivel: "Media", kcal: "220 a 300", proteina: "24 a 28 g", grasa: "10 a 18 g" },
  { nivel: "Alta", kcal: "300 a 400", proteina: "20 a 26 g", grasa: "20 a 30 g" },
] as const;

export default function NutricionPorCorte() {
  if (!post) return null;

  const res = cortesPorTipo("res");
  const porNivel = (nivel: string) => res.filter((c) => c.grasa === nivel);

  return (
    <ArticleLayout
      post={post}
      entradilla="Cien gramos de carne de res cocida aportan entre 22 y 30 g de proteína, pero entre 150 y 400 calorías. Casi toda esa diferencia es grasa: por eso conviene elegir el corte según el nivel de grasa, y no solo por precio o por dureza."
    >
      <p>
        Cuando alguien dice «la carne engorda» o «la carne es pura proteína», casi siempre habla de
        un corte distinto. Un lomo fino y una tira de asado son carne de res, pero a la hora de
        sumar calorías no se parecen. Esta guía te da un mapa sencillo para elegir.
      </p>

      <h2>Primero, crudo o cocido</h2>
      <p>
        Al cocinarse, la carne pierde agua y se encoge: <strong>alrededor de una cuarta parte de su
        peso</strong>. Cien gramos crudos acaban siendo unos 75 g en el plato. Las tablas
        nutricionales indican a veces el valor crudo y a veces el cocido, y comparar una cifra con
        la otra lleva a errores. Aquí todos los valores son por 100 g de carne ya cocida.
      </p>

      <h2>Qué cambia de un corte a otro</h2>

      <TablaArticulo
        cabeceras={["Nivel de grasa", "Calorías por 100 g", "Proteína", "Grasa total"]}
        filas={NIVELES.map((n) => [n.nivel, n.kcal, n.proteina, n.grasa])}
        nota="Rangos de referencia para carne de res cocida. Varían con el corte exacto, cuánta grasa visible se retire y el método de cocción."
      />

      <p>
        Como se ve, la proteína baja un poco en los cortes grasos, pero no se desploma: lo que se
        dispara es la grasa. Por eso la clasificación que importa es la de grasa.
      </p>

      <h2>Dónde cae cada corte del mostrador</h2>
      {NIVELES.map((n) => {
        const lista = porNivel(n.nivel);
        if (lista.length === 0) return null;
        return (
          <section key={n.nivel}>
            <h3>Grasa {n.nivel.toLowerCase()}</h3>
            <p>
              {lista.map((c, i) => (
                <span key={c.slug}>
                  <Link href={c.ruta} className="font-medium text-brand-ink hover:underline">
                    {c.nombre}
                  </Link>
                  {i < lista.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </section>
        );
      })}
      <p>
        Esta clasificación es la que el catálogo declara en la ficha de cada corte, junto con su
        cocción y el consejo de preparación.
      </p>

      <h2>Cuánta carne roja es razonable</h2>
      <p>
        Hay una discusión científica que conviene contar completa. La Agencia Internacional para la
        Investigación del Cáncer (IARC, de la OMS) clasificó en 2015 el consumo de carne roja como{" "}
        <em>probablemente cancerígeno</em> (grupo 2A) y el de carnes procesadas, como embutidos,
        como <em>cancerígeno</em> (grupo 1). La evidencia es bastante más sólida para las procesadas
        que para la carne fresca.
      </p>
      <p>
        Organizaciones como el Fondo Mundial para la Investigación del Cáncer recomiendan no pasar
        de <strong>350 a 500 g de carne roja cocida por semana</strong> y consumir poco o nada de
        procesada. Son unas tres o cuatro porciones de 100 a 150 g. No es una prohibición, es un
        tope razonable que deja la carne como parte de una dieta variada.
      </p>

      <h2>Cómo reducir la grasa sin perder sabor</h2>
      <ul>
        <li>
          <strong>Elige el corte por su nivel de grasa</strong> cuando la cocción lo permita. Para
          un saltado o un bistec, uno magro funciona; para un guiso largo, el corte con colágeno es
          mejor aunque sea algo más graso.
        </li>
        <li>
          <strong>Deja la grasa de cobertura durante la cocción y retírala al servir.</strong> Le da
          jugosidad al corte; si no quieres comerla, no tienes que hacerlo.
        </li>
        <li>
          <strong>En caldos y guisos, enfría y quita la capa.</strong> La grasa sube y se solidifica
          en la superficie: se levanta con una cuchara.
        </li>
        <li>
          <strong>Prefiere parrilla, plancha u olla</strong> a las frituras con mucho aceite. La
          grasa de la propia carne se queda en la parrilla en vez de en el plato.
        </li>
        <li>
          <strong>Elige bien la molida.</strong> La diferencia entre la especial y la extraespecial
          está explicada en{" "}
          <Link
            href="/blog/tipos-de-carne-molida"
            className="font-medium text-brand-ink hover:underline"
          >
            la guía de carne molida
          </Link>
          .
        </li>
      </ul>

      <p>
        Para saber qué nutrientes específicos aporta la carne (hierro, zinc y B12), mira{" "}
        <Link
          href="/blog/importancia-carne-res"
          className="font-medium text-brand-ink hover:underline"
        >
          hierro, zinc y vitamina B12 en la carne de res
        </Link>
        .
      </p>

      <p className="rounded-xl border border-line bg-surface-2 p-4 text-base">
        Información general. Si sigues una dieta por una condición de salud, consulta con tu médico o
        nutricionista antes de cambiar la cantidad de carne que comes.
      </p>
    </ArticleLayout>
  );
}
