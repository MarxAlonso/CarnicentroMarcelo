/**
 * Fuente única de verdad del negocio.
 *
 * Todo lo que aparece en metadatos, JSON-LD, sitemap y pie de página sale de
 * aquí. Si un dato cambia (un precio, un horario, un distrito), se cambia en
 * este archivo y se propaga solo. Nada de datos del negocio escritos a mano
 * dentro de un componente.
 */

export const SITE = {
  name: "Carnicentro Marcelo",
  legalName: "Carnicentro Marcelo",
  url: "https://carnicentromarcelo.com",
  locale: "es_PE",
  description:
    "Carnicería en Caquetá, San Martín de Porres (Lima, Perú) con cortes frescos de res y cerdo. Precios por kilo, delivery y pedidos por WhatsApp.",
  phone: "+51984620910",
  phoneDisplay: "+51 984 620 910",
  /** Como lo marca y lo dicta alguien desde Lima, sin prefijo de país. */
  phoneLocal: "984 620 910",
  whatsapp: "51984620910",
  logo: "/logo-carnicentromarcelo.png",
  ogImage: "/logo-carnicentromarcelo.png",
} as const;

/**
 * Otros nombres con los que la gente busca el negocio.
 *
 * Search Console lo muestra claro: «carnicería marcelo», «carnes marcelo» y
 * «carnicentro caquetá» suman más impresiones que el nombre oficial. Si estas
 * variantes no aparecen en el título, el schema (`alternateName`) y el texto
 * visible, Google y los asistentes de IA no tienen cómo saber que son el
 * mismo sitio. Solo nombres reales por los que ya preguntan; nada inventado.
 */
export const ALIAS = ["Carnicería Marcelo", "Carnes Marcelo", "Carnicentro Caquetá"] as const;

/**
 * PENDIENTE — enlace a la ficha de Google Business Profile (el que da
 * «Compartir» en Google Maps, o el corto `https://g.page/...`).
 *
 * Con él, el schema declara `sameAs` y Google puede unir la web con la ficha
 * sin ambigüedad. Vacío = no se emite.
 */
export const GOOGLE_BUSINESS_URL = "";

/**
 * Dirección del local, tal como la declaró el negocio.
 *
 * De aquí salen el pie de página, el mapa, la página de contacto y el
 * `LocalBusiness` del JSON-LD, que es lo que Google usa para la ficha del
 * negocio y para «carnicería cerca de mí».
 *
 * Pendiente que solo el negocio puede aportar:
 *   · `lat` y `lng`: las coordenadas. El mapa funciona sin ellas (busca por
 *     nombre y dirección), pero con ellas el schema gana el bloque `geo`.
 */
export const ADDRESS = {
  street: "Jr. Mártir Olaya N° 396",
  district: "San Martín de Porres",
  /** Zona por la que el barrio es conocido; se usa en textos, no en el schema. */
  zona: "Caquetá",
  city: "Lima",
  region: "Lima",
  postalCode: "15102",
  country: "PE",
  lat: null as number | null,
  lng: null as number | null,
} as const;

/** «Jr. Mártir Olaya N° 396, Lima 15102». */
export function direccionCompleta() {
  const ciudad = [ADDRESS.district, ADDRESS.city].filter(Boolean).join(", ");
  return `${ADDRESS.street}, ${ciudad}${ADDRESS.postalCode ? ` ${ADDRESS.postalCode}` : ""}`;
}

/**
 * Enlaces a Google Maps sin API key. Se busca por nombre del negocio más
 * dirección: si la ficha de Google coincide, el pin cae sobre ella; si no, cae
 * sobre la dirección.
 */
const consultaMapa = () =>
  encodeURIComponent(
    [SITE.name, ADDRESS.street, ADDRESS.district, ADDRESS.city, "Perú"].filter(Boolean).join(", ")
  );

export const mapaEmbedUrl = () => `https://www.google.com/maps?q=${consultaMapa()}&output=embed`;
export const mapaUrl = () => `https://www.google.com/maps/search/?api=1&query=${consultaMapa()}`;
export const comoLlegarUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${consultaMapa()}`;

export const HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "14:00" },
  { days: ["Saturday"], opens: "07:00", closes: "14:30" },
  { days: ["Sunday"], opens: "06:00", closes: "14:30" },
] as const;

export const HOURS_DISPLAY = [
  { label: "Lunes a viernes", value: "7:00 a. m. – 2:00 p. m." },
  { label: "Sábados", value: "7:00 a. m. – 2:30 p. m." },
  { label: "Domingos", value: "6:00 a. m. – 2:30 p. m." },
] as const;

/**
 * PENDIENTE — lista real de reparto, confirmada por Carnicentro Marcelo.
 *
 * De esta lista salen: el `areaServed` del schema, el listado visible del pilar
 * de delivery y, en el mes 2, una página por distrito. Escribir "Lima
 * Metropolitana" a secas no posiciona en ninguna búsqueda por zona; el nombre
 * del distrito, sí.
 */
export const DISTRITOS: string[] = [];

/**
 * Fecha de la última revisión de precios, en formato ISO.
 *
 * Se pinta visible sobre cada tabla de precios. Actualizar este valor cada vez
 * que se toquen los precios de `productosRes` o `productosCerdo`: una tabla sin
 * fecha envejece en silencio y hace más daño que no publicarla.
 */
export const PRECIOS_ACTUALIZADOS = "2026-09-13";

/**
 * Condiciones de reparto. Solo hay envío para pedidos de más de `minimoKg`.
 * `costoEnvioSoles` en `null` = el monto no se publica.
 */
export const DELIVERY = {
  minimoKg: 3,
  costoEnvioSoles: null as number | null,
  anticipacionHoras: 24,
} as const;

/**
 * Condición del envío: se reparte a todo Lima los pedidos de más de 3 kilos y
 * se cobra aparte del precio por kilo. El monto no se publica; se coordina por
 * WhatsApp según el distrito.
 */
export const ENVIO = {
  corto: `Envío en pedidos de más de ${DELIVERY.minimoKg} kg, con costo adicional`,
  detalle: `Enviamos a todo Lima los pedidos de más de ${DELIVERY.minimoKg} kilos. El envío se cobra aparte del precio de la carne y su costo se coordina por WhatsApp según tu distrito.`,
  ruta: "/blog/envios-a-todo-lima",
} as const;

/** Publicadas también en el pilar de delivery: si cambian, cambian aquí. */
export const FORMAS_DE_PAGO = ["Efectivo", "Yape", "Plin"] as const;

/**
 * Cuenta de AdSense.
 *
 * De aquí salen el script de anuncios del layout y el `/ads.txt`. Si se cambia
 * de cuenta, se cambia este valor y nada más. Va sin el prefijo `ca-`: el
 * script lo antepone, el `ads.txt` lo usa tal cual.
 */
export const ADSENSE_PUB_ID = "pub-7330512160006531";

export function whatsappUrl(mensaje?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

/** Enlace para pedidos: pregunta el costo del envío en el mismo mensaje. */
export function whatsappPedidoUrl(mensaje: string) {
  return whatsappUrl(
    `${mensaje}\n\nSi es con envío (pedidos de más de ${DELIVERY.minimoKg} kg), mi distrito es: \n(Sé que el envío se cobra aparte, ¿cuánto sale?)`
  );
}

export function absoluteUrl(path = "/") {
  return new URL(path, SITE.url).toString();
}

/** «13 de septiembre de 2026» a partir de una fecha ISO. */
export function fechaLarga(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
