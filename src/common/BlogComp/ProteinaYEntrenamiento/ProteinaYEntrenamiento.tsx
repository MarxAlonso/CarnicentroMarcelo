import Link from "next/link";
import { ArticleLayout, TablaArticulo } from "@/components/Blog/ArticleLayout";
import { CATALOGO, soles } from "@/content/catalogo";
import { getPost } from "@/content/posts";

/**
 * Proteína y entrenamiento: cuánta necesitas y qué corte rinde más por sol.
 *
 * Los rangos de proteína siguen la postura del International Society of Sports
 * Nutrition (2017): 1,4 a 2,0 g por kilo al día y 0,25 a 0,4 g por kilo en cada
 * comida. La carne magra cruda aporta aproximadamente 21 g de proteína por
 * cada 100 g; por eso 150 g crudos equivalen a unos 30 g. El costo sale del
 * precio por kilo del catálogo, así que se actualiza solo.
 */

const post = getPost("beneficios-carne-gym");

const PROTEINA_POR_GRAMO_CRUDO = 0.21;
const aDiez = (n: number) => Math.round(n / 10) * 10;

export default function ProteinaYEntrenamiento() {
  if (!post) return null;

  // Cortes magros y sin hueso: la comparación por proteína solo tiene sentido
  // cuando casi todo el peso es carne.
  const magros = CATALOGO.filter((c) => c.grasa === "Baja" && !/hueso/i.test(c.porPersona ?? ""))
    .map((c) => ({ ...c, costo30: c.precio * 0.15 }))
    .sort((a, b) => a.costo30 - b.costo30);
  const barato = magros[0];
  const caro = magros[magros.length - 1];

  return (
    <ArticleLayout
      post={post}
      entradilla="Quien entrena fuerza necesita, según la evidencia, entre 1,4 y 2,0 g de proteína por kilo de peso al día. Un corte magro de res o de cerdo da unos 30 g de proteína por cada 150 g crudos. Y el corte más barato por gramo de proteína no es el que la mayoría piensa."
    >
      <p>
        Entrenar con pesas sin comer suficiente proteína es remar con un solo remo. Pero tampoco
        hace falta comer cantidades absurdas ni gastar en el corte más caro. Esta guía te da los
        números de referencia y los convierte en gramos de carne y en soles.
      </p>

      <h2>Cuánta proteína necesitas</h2>
      <p>
        La postura de la Sociedad Internacional de Nutrición Deportiva (ISSN, 2017) fija el rango
        para personas que entrenan en <strong>1,4 a 2,0 g de proteína por kilo de peso corporal al
        día</strong>, repartidos en varias comidas, con unos <strong>0,25 a 0,4 g por kilo en cada
        una</strong>. Por encima de ese rango no se ha demostrado de forma consistente un beneficio
        adicional.
      </p>

      <TablaArticulo
        cabeceras={["Tu peso", "Proteína al día", "Por comida", "Carne cruda magra por comida"]}
        filas={[60, 70, 80, 90].map((kg) => [
          `${kg} kg`,
          `${Math.round(kg * 1.4)} a ${Math.round(kg * 2)} g`,
          `${Math.round(kg * 0.25)} a ${Math.round(kg * 0.4)} g`,
          `${aDiez((kg * 0.25) / PROTEINA_POR_GRAMO_CRUDO)} a ${aDiez(
            (kg * 0.4) / PROTEINA_POR_GRAMO_CRUDO
          )} g`,
        ])}
        nota="Valores de referencia para personas sanas que entrenan fuerza. Si tienes una condición de salud, consulta a un profesional. La carne no es la única fuente: huevos, lácteos, pescado y legumbres también suman."
      />

      <p>
        Es decir, una persona de 70 kg necesita en cada comida con proteína unos 18 a 28 g, que
        equivalen a entre 80 y 130 g de carne magra cruda. Una porción ordinaria, nada exagerado.
        El resto del total diario sale de las demás comidas y de otras fuentes.
      </p>

      <h2>Qué corte te da más proteína por sol</h2>
      <p>
        Con carne magra cruda, 150 g aportan unos 30 g de proteína. Esta es la lista de cortes
        magros del catálogo, ordenada de menor a mayor costo por esos 30 g:
      </p>

      <TablaArticulo
        cabeceras={["Corte", "Precio/kg", "Costo de 150 g (≈ 30 g de proteína)"]}
        filas={magros.map((c) => [
          <Link key={c.slug} href={c.ruta} className="font-medium text-brand-ink hover:underline">
            {c.nombre}
          </Link>,
          soles(c.precio),
          soles(c.costo30),
        ])}
        nota="Cortes magros sin hueso. Para cortes con hueso o con mucha grasa, el peso comestible es menor y la comparación deja de ser justa."
      />

      <p>
        Dos cosas se ven en la tabla. Primero, la distancia entre el corte más barato (
        {barato.nombre.toLowerCase()}, {soles(barato.costo30)}) y el más caro (
        {caro.nombre.toLowerCase()}, {soles(caro.costo30)}) es grande para exactamente la misma
        cantidad de proteína: si el objetivo es proteína y no ternura, no hace falta pagar el
        corte premium. Segundo, el cerdo magro compite de igual a igual con la res en proteína y
        suele costar menos por kilo.
      </p>

      <h2>Mitos frecuentes</h2>
      <ul>
        <li>
          <strong>«La carne tiene creatina suficiente para no suplementar».</strong> Contiene
          creatina, pero poca: del orden de medio gramo por 100 g de carne cruda. Alcanzar una dosis
          de 3 a 5 g al día solo con carne obligaría a comer cerca de un kilo.
        </li>
        <li>
          <strong>«Hay que tomar la proteína inmediatamente después de entrenar».</strong> La
          «ventana» es mucho más amplia de lo que se pensaba: importa más el total del día y
          repartirlo bien que los minutos exactos.
        </li>
        <li>
          <strong>«Más proteína siempre es mejor».</strong> Pasado el rango recomendado, el cuerpo no
          construye más músculo; lo que sobra se usa como energía. Los carbohidratos y el descanso
          pesan igual de fuerte en el resultado.
        </li>
      </ul>

      <h2>Cómo cocinarla sin arruinar el objetivo</h2>
      <p>
        Parrilla, plancha, horno u olla mantienen el aporte de proteína y no suman aceite. Cocina
        los cortes magros con cuidado de no pasarte del punto: sin grasa que los proteja, se secan
        rápido. Si preparas varias porciones a la semana, aprovecha para pedirlas por gramaje y
        congelarlas por raciones; en{" "}
        <Link
          href="/blog/como-conservar-carne-fresca"
          className="font-medium text-brand-ink hover:underline"
        >
          esta guía de conservación
        </Link>{" "}
        explicamos cómo hacerlo bien.
      </p>

      <p className="rounded-xl border border-line bg-surface-2 p-4 text-base">
        Información general. No sustituye la orientación de un nutricionista deportivo, sobre todo si
        tienes alguna condición de salud o tomas medicación.
      </p>
    </ArticleLayout>
  );
}
