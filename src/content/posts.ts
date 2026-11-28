/**
 * Registro de artículos del blog.
 *
 * Es la única lista: de aquí salen el listado, las rutas estáticas, el sitemap
 * y los metadatos de cada pieza. Las piezas en estado "planificado" viven aquí
 * desde ya —así el plan editorial está en el código y no en una hoja aparte—
 * pero no se generan como ruta ni entran al sitemap hasta tener cuerpo.
 *
 * `pilar` es lo que sostiene el enlazado: cada artículo enlaza a su página
 * pilar y la página pilar enlaza de vuelta.
 */

export type Intencion = "compra" | "comparacion" | "informacion";
export type Pilar = "res" | "cerdo" | "delivery";
export type Estado = "publicado" | "planificado";

export type Post = {
  slug: string;
  titulo: string;
  descripcion: string;
  /** Búsqueda principal que esta pieza quiere responder. Una sola, por pieza. */
  objetivo: string;
  intencion: Intencion;
  pilar: Pilar;
  estado: Estado;
  categoria: string;
  publicado: string;
  actualizado?: string;
  autor?: string;
  /** Ruta pública de la imagen de cabecera. */
  imagen?: string;
};

export const POSTS: Post[] = [
  // ─────────── Publicados ───────────
  {
    slug: "envios-a-todo-lima",
    titulo: "Enviamos carne a todo Lima: cómo se pide y cómo se cobra el envío",
    descripcion:
      "Repartimos a todo Lima pedidos de más de 3 kilos. El envío se cobra aparte y su costo se coordina por WhatsApp.",
    objetivo: "envío de carne a todo Lima",
    intencion: "compra",
    pilar: "delivery",
    estado: "publicado",
    categoria: "Envíos",
    publicado: "2026-11-28",
  },
  {
    slug: "importancia-carne-res",
    titulo: "Hierro, zinc y vitamina B12: lo que aporta la carne de res",
    descripcion:
      "Qué cantidad de hierro, zinc y B12 da una porción de res, para quién importan más y cómo ayudar a absorberlos.",
    objetivo: "hierro zinc y vitamina b12 carne de res",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Salud y nutrición",
    publicado: "2026-10-18",
    imagen: "/blog/blog_header_nutrition_beef.webp",
  },
  {
    slug: "beneficios-nutritivos-carne-res",
    titulo: "Calorías, proteína y grasa de la carne de res según el corte",
    descripcion:
      "Qué cambia de un corte a otro: la grasa. Rangos de calorías y proteína por nivel de grasa, y cuánta carne roja es razonable.",
    objetivo: "calorías y proteína de la carne de res",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Nutrición",
    publicado: "2026-10-18",
    imagen: "/blog/nutricion_carne_header.webp",
  },
  {
    slug: "beneficios-carne-gym",
    titulo: "Proteína y entrenamiento: cuánta necesitas y qué corte rinde más por sol",
    descripcion:
      "Gramos de proteína al día para quien entrena según el peso, y la lista de cortes magros ordenados por costo de 30 g de proteína.",
    objetivo: "cuánta proteína necesito si entreno",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Fitness",
    publicado: "2026-10-18",
    imagen: "/blog/gym_blog_header.webp",
  },

  {
    slug: "lomo-fino-bife-o-cuadril",
    titulo: "Lomo fino, bife o cuadril: cuál elegir para tu bistec",
    descripcion:
      "Terneza, sabor, precio y costo por persona de los cuatro cortes de bistec, y cuál conviene según el plato y el presupuesto.",
    objetivo: "lomo fino vs bife vs cuadril",
    intencion: "comparacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Guías",
    publicado: "2026-10-18",
  },
  {
    slug: "como-ablandar-la-carne-dura",
    titulo: "Cómo ablandar la carne dura: qué funciona y qué no",
    descripcion:
      "Por qué la carne sale dura según el corte, y las técnicas que sí ablandan: cocción lenta, corte contra la fibra, sal, enzimas y bicarbonato.",
    objetivo: "cómo ablandar la carne",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Cocina",
    publicado: "2026-10-18",
  },
  {
    slug: "como-saber-si-la-carne-esta-fresca",
    titulo: "Cómo saber si la carne está fresca (y cuándo tirarla)",
    descripcion:
      "Color, olor y textura de la carne fresca, qué cambios de color no son mala señal y qué hacer ante la duda.",
    objetivo: "cómo saber si la carne está mala",
    intencion: "informacion",
    pilar: "delivery",
    estado: "publicado",
    categoria: "Seguridad alimentaria",
    publicado: "2026-10-18",
  },
  {
    slug: "punto-de-coccion-y-tiempos-por-corte",
    titulo: "Punto de cocción de la carne: temperaturas y tiempos por corte",
    descripcion:
      "Temperaturas de cada punto (jugoso, término medio, bien cocido), cuál es seguro y tabla de tiempos de cocción de cada corte de res y cerdo.",
    objetivo: "punto de cocción de la carne",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Cocina",
    publicado: "2026-10-18",
  },
  {
    slug: "lomo-saltado-receta-del-carnicero",
    titulo: "Lomo saltado: receta para 4 con el corte y el costo de la carne",
    descripcion:
      "Qué corte pedir, cómo cortarlo y cómo saltearlo para un lomo saltado tierno. Ingredientes y paso a paso para cuatro personas.",
    objetivo: "receta de lomo saltado",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Recetas",
    publicado: "2026-10-18",
  },
  {
    slug: "platos-del-peru-con-res-y-cerdo-por-region",
    titulo: "Platos del Perú con res y cerdo: el corte que pide cada región",
    descripcion:
      "Lomo saltado, adobo arequipeño, puca picante, carapulcra, pachamanca y más: qué corte comprar para cada plato regional.",
    objetivo: "carne para platos peruanos",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Cocina",
    publicado: "2026-10-18",
  },
  {
    slug: "carne-para-caldo-sopa-y-sancochado",
    titulo: "Qué carne usar para caldo, sopa y sancochado",
    descripcion:
      "Cortes con hueso y colágeno que dan cuerpo al caldo, cómo cocinarlos y cuánto tiempo, con precio por kilo.",
    objetivo: "carne para caldo de res",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Cocina",
    publicado: "2026-10-18",
  },
  {
    slug: "chuleta-de-cerdo-jugosa",
    titulo: "Cómo cocinar una chuleta de cerdo jugosa (sin que se seque)",
    descripcion:
      "Elección del corte, salmuera corta, temperatura de 63 °C y reposo para una chuleta de cerdo jugosa y segura.",
    objetivo: "chuleta de cerdo jugosa",
    intencion: "informacion",
    pilar: "cerdo",
    estado: "publicado",
    categoria: "Cocina",
    publicado: "2026-10-18",
  },

  // ─────────── Planificados · pilar RES ───────────
  {
    slug: "precio-kilo-carne-de-res-lima",
    titulo: "¿Cuánto cuesta el kilo de carne de res en Lima?",
    descripcion:
      "Precio por kilo de los 23 cortes de res, actualizado cada mes. Lomo fino, bife, asado de tira, osobuco y carne molida.",
    objetivo: "precio carne de res Lima",
    intencion: "compra",
    pilar: "res",
    estado: "publicado",
    categoria: "Precios",
    publicado: "2026-10-18",
  },
  {
    slug: "que-corte-de-res-para-cada-plato",
    titulo: "Qué corte de res pedir para cada plato peruano",
    descripcion:
      "Lomo saltado, bistec a lo pobre, seco de res, carapulcra y sancochado: el corte exacto que pide cada plato y cuánto cuesta.",
    objetivo: "qué corte de res para lomo saltado",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Cocina",
    publicado: "2026-09-13",
  },
  {
    slug: "cortes-de-carne-de-res-peru",
    titulo: "Los cortes de res en Perú, explicados uno por uno",
    descripcion:
      "Guía con foto de los 23 cortes de res que se venden en Perú, para qué sirve cada uno y cómo se llaman en Argentina y Chile.",
    objetivo: "cortes de carne de res Perú",
    intencion: "informacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Guías",
    publicado: "2026-09-13",
  },
  {
    slug: "tipos-de-carne-molida",
    titulo: "Carne molida corriente, especial y extra especial: la diferencia",
    descripcion:
      "Cuánta grasa lleva cada tipo de carne molida, para qué plato sirve y por qué la extra especial no siempre es la que conviene.",
    objetivo: "diferencia carne molida especial",
    intencion: "comparacion",
    pilar: "res",
    estado: "publicado",
    categoria: "Guías",
    publicado: "2026-09-13",
  },

  // ─────────── Planificados · pilar CERDO ───────────
  {
    slug: "precio-kilo-carne-de-cerdo-lima",
    titulo: "¿Cuánto cuesta el kilo de cerdo en Lima?",
    descripcion:
      "Precio por kilo de panceta, bondiola, chuleta, pierna y brazuelo de cerdo, actualizado cada mes.",
    objetivo: "precio carne de cerdo Lima",
    intencion: "compra",
    pilar: "cerdo",
    estado: "publicado",
    categoria: "Precios",
    publicado: "2026-10-18",
  },
  {
    slug: "que-corte-para-chicharron",
    titulo: "Qué corte de cerdo comprar para un buen chicharrón",
    descripcion:
      "Panceta o pierna, con hueso o sin hueso, cuánta grasa necesita y cuántos kilos pedir por comensal para un chicharrón peruano.",
    objetivo: "qué carne se usa para chicharrón",
    intencion: "informacion",
    pilar: "cerdo",
    estado: "publicado",
    categoria: "Cocina",
    publicado: "2026-10-18",
  },
  {
    slug: "panceta-bondiola-chuleta-cual-elegir",
    titulo: "Panceta, bondiola o chuleta: cuál elegir según el plato",
    descripcion:
      "Tabla de decisión por método de cocción, grasa y tiempo, con los cortes de cerdo que hay en stock hoy y su precio.",
    objetivo: "diferencia panceta y bondiola",
    intencion: "comparacion",
    pilar: "cerdo",
    estado: "publicado",
    categoria: "Guías",
    publicado: "2026-09-13",
  },
  {
    slug: "cerdo-para-navidad-lima",
    titulo: "Cerdo para Navidad en Lima: cuánto pedir y con cuánta anticipación",
    descripcion:
      "Cuántos kilos de cerdo por invitado, qué corte entra en el horno de casa y hasta qué fecha se reciben pedidos de campaña.",
    objetivo: "cerdo para navidad Lima",
    intencion: "compra",
    pilar: "cerdo",
    estado: "publicado",
    categoria: "Campaña",
    publicado: "2026-10-18",
  },

  // ─────────── Planificados · pilar DELIVERY ───────────
  {
    slug: "cuanta-carne-por-persona-parrilla",
    titulo: "Cuánta carne por persona para una parrilla",
    descripcion:
      "Calculadora de parrilla para Perú: invitados, apetito y acompañamientos, y te devuelve los kilos exactos por corte.",
    objetivo: "cuánta carne por persona parrilla",
    intencion: "informacion",
    pilar: "delivery",
    estado: "publicado",
    categoria: "Herramientas",
    publicado: "2026-10-18",
  },
  {
    slug: "mejores-cortes-para-parrilla",
    titulo: "Los mejores cortes para parrilla en Lima",
    descripcion:
      "Asado de tira, entraña, bife, malaya y cuadril: cuál elegir según el fuego, el tiempo y el presupuesto, con precio por kilo.",
    objetivo: "mejores cortes para parrilla",
    intencion: "comparacion",
    pilar: "delivery",
    estado: "publicado",
    categoria: "Parrilla",
    publicado: "2026-10-18",
  },
  {
    slug: "como-conservar-carne-fresca",
    titulo: "Cuánto dura la carne en la refrigeradora y cómo congelarla bien",
    descripcion:
      "Días de duración por tipo de corte, cómo porcionar antes de congelar y por qué nunca se descongela en el microondas.",
    objetivo: "cuánto dura la carne en el refrigerador",
    intencion: "informacion",
    pilar: "delivery",
    estado: "publicado",
    categoria: "Guías",
    publicado: "2026-10-18",
  },
  {
    slug: "carne-por-mayor-restaurantes-lima",
    titulo: "Carne al por mayor para restaurantes y pollerías en Lima",
    descripcion:
      "Volúmenes, frecuencia de entrega, cortes estandarizados por gramaje y facturación para negocios de comida en Lima.",
    objetivo: "carne al por mayor Lima",
    intencion: "compra",
    pilar: "delivery",
    estado: "planificado",
    categoria: "Mayorista",
    publicado: "2026-10-27",
  },
];

export const postsPublicados = POSTS.filter((p) => p.estado === "publicado");

export const postsPlanificados = POSTS.filter((p) => p.estado === "planificado");

export function getPost(slug: string) {
  return postsPublicados.find((p) => p.slug === slug);
}

/** Artículos que alimentan un pilar, para el enlazado de vuelta. */
export function postsDePilar(pilar: Pilar, soloPublicados = true) {
  const base = soloPublicados ? postsPublicados : POSTS;
  return base.filter((p) => p.pilar === pilar);
}
