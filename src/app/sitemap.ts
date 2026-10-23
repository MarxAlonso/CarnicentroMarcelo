import type { MetadataRoute } from "next";
import { PRECIOS_ACTUALIZADOS, SITE } from "@/lib/site";
import { PILARES_LISTA } from "@/lib/pilares";
import { postsPublicados } from "@/content/posts";
import { CATALOGO } from "@/content/catalogo";

/**
 * Sitemap generado en el build a partir de las rutas reales.
 *
 * Antes era un XML escrito a mano en /public: cada página nueva había que
 * agregarla a mano y las fechas de modificacion eran fijas. Ahora una pieza
 * nueva entra al sitemap por el solo hecho de existir en el registro.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, SITE.url).toString();
  // Fechas reales y estables. Con `new Date()` todas las URL decían haber
  // cambiado en cada build, y Google acaba ignorando un `lastmod` que miente.
  const precios = new Date(PRECIOS_ACTUALIZADOS);
  const ultimoArticulo = postsPublicados.reduce(
    (max, p) => Math.max(max, new Date(p.actualizado ?? p.publicado).getTime()),
    0
  );

  const estaticas: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: precios, changeFrequency: "weekly", priority: 1 },
    { url: url("/nosotros"), lastModified: precios, changeFrequency: "monthly", priority: 0.6 },
    { url: url("/contacto"), lastModified: precios, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/blog"), lastModified: new Date(ultimoArticulo), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/carniceria-en-san-martin-de-porres"), lastModified: precios, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/precio-del-kilo-de-bistec-en-lima"), lastModified: precios, changeFrequency: "weekly", priority: 0.8 },
    { url: url("/calculadora-de-parrilla"), lastModified: precios, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/glosario-de-cortes"), lastModified: precios, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/politica-de-privacidad"), changeFrequency: "yearly", priority: 0.2 },
  ];

  // Los pilares son el destino de todo el enlazado interno: prioridad alta.
  const pilares: MetadataRoute.Sitemap = PILARES_LISTA.map((p) => ({
    url: url(p.ruta),
    lastModified: precios,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const articulos: MetadataRoute.Sitemap = postsPublicados.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.actualizado ?? post.publicado),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Una entrada por corte. Son 31 paginas que antes no existian: el catalogo
  // vivia dentro de un filtro de JavaScript, sin URL propia.
  const fichas: MetadataRoute.Sitemap = CATALOGO.map((corte) => ({
    url: url(corte.ruta),
    lastModified: precios,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...estaticas, ...pilares, ...fichas, ...articulos];
}
