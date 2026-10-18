import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { getPost } from "@/content/posts";

/**
 * Hierro, zinc y vitamina B12.
 *
 * Escrito desde cero. Las cifras son valores de referencia redondeados para
 * 100 g de carne magra cocida y las necesidades diarias son las ingestas
 * recomendadas (RDA) para adultos; varían según el corte y la cocción, y así
 * se avisa en el texto. No es consejo médico y el artículo lo dice.
 */

const post = getPost("importancia-carne-res");

export default function HierroZincB12() {
  if (!post) return null;

  return (
    <ArticleLayout
      post={post}
      entradilla="Tres nutrientes explican por qué la carne de res sigue en tantas mesas: el hierro que el cuerpo absorbe con facilidad, la vitamina B12 (que casi solo existe en alimentos de origen animal) y el zinc. Cien gramos cocidos cubren buena parte de lo que un adulto necesita por día."
    >
      <p>
        Hablar de «los beneficios de la carne» en general no ayuda a decidir qué poner en el plato.
        Es más útil mirar qué nutrientes concretos aporta, para quién importan más y qué cantidad
        hace falta. Eso es lo que repasa esta guía, con cifras redondeadas de referencia.
      </p>

      <h2>Lo que aporta una porción, de un vistazo</h2>

      <TablaArticulo
        cabeceras={["Nutriente", "Para qué sirve", "100 g cocidos aportan", "Necesidad diaria adulta"]}
        filas={[
          [
            "Hierro",
            "Transporta oxígeno en la sangre",
            "2,5 a 3 mg",
            "8 mg en hombres · 18 mg en mujeres de 19 a 50 años",
          ],
          [
            "Vitamina B12",
            "Formación de glóbulos rojos y sistema nervioso",
            "2 a 3 µg",
            "2,4 µg",
          ],
          [
            "Zinc",
            "Defensas, cicatrización, gusto y olfato",
            "5 a 6 mg",
            "11 mg en hombres · 8 mg en mujeres",
          ],
        ]}
        nota="Valores aproximados para carne magra de res cocida. Cambian según el corte, la edad del animal y la cocción. Las necesidades son las ingestas recomendadas de referencia para adultos sanos."
      />

      <h2>Hierro: la forma en que viene importa</h2>
      <p>
        El hierro de los alimentos viene en dos formas. El <strong>hierro hemo</strong>, propio de
        las carnes, se absorbe aproximadamente entre un 15 % y un 35 %. El <strong>hierro no hemo</strong>,
        el de las legumbres, los cereales y las verduras, se absorbe bastante menos, entre un 2 % y
        un 20 %, y depende mucho de con qué se coma.
      </p>
      <p>
        Esa diferencia pesa donde la falta de hierro es frecuente. La anemia infantil es un problema
        de salud pública en el Perú, y las guías de alimentación complementaria recomiendan incluir
        a diario, desde los seis meses, alimentos de origen animal ricos en hierro, como el hígado,
        la sangrecita y las carnes rojas. También necesitan vigilar su aporte las mujeres con
        menstruaciones abundantes y las embarazadas, cuya necesidad sube a unos 27 mg diarios y debe
        controlarse con su médico.
      </p>

      <h3>Cómo ayudarte a absorber más</h3>
      <ul>
        <li>
          <strong>Suma vitamina C.</strong> Limón, ají, naranja o tomate en la misma comida
          aumentan la absorción del hierro de los demás alimentos del plato.
        </li>
        <li>
          <strong>Deja el té y el café para después.</strong> Sus taninos reducen la absorción si se
          toman junto con la comida. Basta esperar una hora.
        </li>
        <li>
          <strong>Combina con legumbres.</strong> Un guiso de carne con menestras aporta hierro de
          las dos formas, y la carne mejora la absorción del hierro de la legumbre.
        </li>
      </ul>

      <h2>Vitamina B12: casi exclusiva de lo animal</h2>
      <p>
        La B12 es el caso más claro. Los vegetales no la contienen de forma fiable; la encontramos en
        carnes, pescados, huevos y lácteos, y en alimentos fortificados. Con 100 g de res cocida se
        cubre prácticamente la necesidad diaria de un adulto.
      </p>
      <p>
        Dos grupos deben prestarle atención especial. Las personas que no comen productos animales
        necesitan suplemento o alimentos fortificados, siempre con indicación profesional. Y los
        adultos mayores absorben peor la B12 de los alimentos, por lo que una dieta que la incluya
        con regularidad les ayuda.
      </p>

      <h2>Zinc: el que se nota poco hasta que falta</h2>
      <p>
        El zinc participa en las defensas, en la cicatrización de heridas y en el sentido del gusto.
        Una porción de res aporta alrededor de la mitad de lo que necesita un hombre adulto y
        cerca de dos tercios de lo que necesita una mujer. Además, el zinc de la carne se aprovecha mejor
        que el de los cereales integrales, cuyos fitatos lo atrapan.
      </p>

      <h2>Cuánta carne hace falta</h2>
      <p>
        No hace falta mucha. Una porción de <strong>100 a 150 g cocidos</strong>, más o menos el
        tamaño de la palma de la mano sin los dedos, ya cubre una parte importante de los tres
        nutrientes. Comerla todos los días no es lo que las guías recomiendan: la propuesta general
        es incluirla unas cuantas veces por semana y combinarla con verduras, legumbres y cereales.
        La otra cara de la moneda, grasa y moderación, se explica en{" "}
        <Link
          href="/blog/beneficios-nutritivos-carne-res"
          className="font-medium text-brand-ink hover:underline"
        >
          calorías, proteína y grasa de la carne de res según el corte
        </Link>
        .
      </p>

      <p className="rounded-xl border border-line bg-surface-2 p-4 text-base">
        Esta información es general y no reemplaza la consulta con un médico o un nutricionista.
        Si tienes anemia, estás embarazada o das de comer a un bebé, sigue las indicaciones de tu
        profesional de salud.
      </p>
    </ArticleLayout>
  );
}
