import Link from "next/link";
import { MdCalculate, MdPlace, MdPriceChange, MdTranslate } from "react-icons/md";
import { getPost } from "@/content/posts";

/**
 * Puerta de entrada a las guías y herramientas desde el inicio.
 *
 * El inicio es la página con más enlaces entrantes; sin esta franja, las
 * herramientas y los artículos solo se alcanzaban desde el menú. Los artículos
 * se eligen por slug y se validan contra el registro: si uno deja de existir,
 * simplemente no se pinta.
 */

const HERRAMIENTAS = [
  {
    href: "/precio-del-kilo-de-bistec-en-lima",
    icono: MdPriceChange,
    titulo: "Precio del kilo de bistec",
    texto: "Cuánto está hoy, corte por corte, y cuál conviene según el plato.",
  },
  {
    href: "/calculadora-de-parrilla",
    icono: MdCalculate,
    titulo: "Calculadora de parrilla",
    texto: "Cuántos kilos comprar según invitados y apetito, con el costo por corte.",
  },
  {
    href: "/glosario-de-cortes",
    icono: MdTranslate,
    titulo: "Cortes y equivalencias",
    texto: "Cómo se llaman los cortes peruanos en Argentina, México, España y EE. UU.",
  },
  {
    href: "/carniceria-en-san-martin-de-porres",
    icono: MdPlace,
    titulo: "Dónde estamos",
    texto: "Dirección, horario y mapa del local para llegar sin dar vueltas.",
  },
];

const GUIAS = [
  "precio-kilo-carne-de-res-lima",
  "lomo-saltado-receta-del-carnicero",
  "punto-de-coccion-y-tiempos-por-corte",
  "como-ablandar-la-carne-dura",
];

export function GuiasYHerramientas() {
  const guias = GUIAS.map((s) => getPost(s)).filter((p): p is NonNullable<typeof p> => !!p);

  return (
    <section className="bg-surface-2 py-20" aria-labelledby="guias-titulo">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-brand-ink">
          Guías y herramientas
        </p>
        <h2
          id="guias-titulo"
          className="font-display text-4xl font-bold leading-tight text-brand-ink-deep md:text-5xl"
        >
          Antes de pedir, resuelve tus dudas
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {HERRAMIENTAS.map(({ href, icono: Icono, titulo, texto }) => (
            <Link
              key={href}
              href={href}
              className="group flex gap-4 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-2xl text-brand-ink">
                <Icono aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-bold text-ink">{titulo}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{texto}</span>
              </span>
            </Link>
          ))}
        </div>

        {guias.length > 0 && (
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {guias.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="flex h-full flex-col gap-1 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand"
                >
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-ink">
                    {p.categoria}
                  </span>
                  <span className="font-bold leading-snug text-ink">{p.titulo}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6">
          <Link href="/blog" className="font-semibold text-brand-ink hover:underline">
            Ver todas las guías →
          </Link>
        </p>
      </div>
    </section>
  );
}
