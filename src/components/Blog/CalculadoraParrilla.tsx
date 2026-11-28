"use client";

import { useMemo, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { DELIVERY, whatsappPedidoUrl } from "@/lib/site";

/**
 * Calculadora de parrilla.
 *
 * Recibe los cortes ya reducidos a lo que necesita (nombre, precio y si se
 * vende con hueso) para no arrastrar al navegador el catálogo entero ni sus
 * imágenes. Todo el cálculo es aritmética sobre esos datos: no hay estimaciones
 * escondidas.
 *
 * Los gramos por adulto son los de una parrilla con guarniciones (papas,
 * ensalada, chorizo o anticuchos aparte). Un niño cuenta como medio adulto.
 */

export type CorteParrilla = {
  slug: string;
  nombre: string;
  precio: number;
  conHueso: boolean;
};

const APETITO = {
  ligero: { etiqueta: "Ligero", gramos: 250 },
  normal: { etiqueta: "Normal", gramos: 350 },
  alto: { etiqueta: "Mucho", gramos: 450 },
} as const;

type Apetito = keyof typeof APETITO;

const campo =
  "w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-base text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export function CalculadoraParrilla({ cortes }: { cortes: CorteParrilla[] }) {
  const [adultos, setAdultos] = useState(6);
  const [ninos, setNinos] = useState(0);
  const [apetito, setApetito] = useState<Apetito>("normal");
  const [elegidos, setElegidos] = useState<string[]>(() =>
    cortes.slice(0, 3).map((c) => c.slug)
  );

  const resultado = useMemo(() => {
    const comensales = adultos + ninos * 0.5;
    const seleccion = cortes.filter((c) => elegidos.includes(c.slug));
    if (seleccion.length === 0 || comensales <= 0) return null;

    // Se redondea el TOTAL al medio kilo y luego se reparte en medios kilos.
    // Redondear cada corte por separado inflaba el pedido hasta un 50 %.
    const totalMedios = Math.ceil((comensales * APETITO[apetito].gramos) / 500);
    const base = Math.floor(totalMedios / seleccion.length);
    const sobran = totalMedios % seleccion.length;

    const todas = seleccion.map((c, i) => {
      const kg = (base + (i < sobran ? 1 : 0)) / 2;
      return { ...c, kg, costo: kg * c.precio };
    });
    const filas = todas.filter((f) => f.kg > 0);

    return {
      filas,
      sinKilos: todas.length - filas.length,
      totalKg: totalMedios / 2,
      total: filas.reduce((suma, f) => suma + f.costo, 0),
    };
  }, [adultos, ninos, apetito, elegidos, cortes]);

  const alternar = (slug: string) =>
    setElegidos((actual) =>
      actual.includes(slug) ? actual.filter((s) => s !== slug) : [...actual, slug]
    );

  const numero = (valor: string) => Math.max(0, Math.min(200, Math.floor(Number(valor) || 0)));

  const mensaje = resultado
    ? `Hola, quiero cotizar una parrilla para ${adultos} adultos${
        ninos ? ` y ${ninos} niños` : ""
      }: ${resultado.filas.map((f) => `${f.kg} kg de ${f.nombre}`).join(", ")}.`
    : "";

  return (
    <div className="not-prose my-8 rounded-2xl border border-line bg-surface-2 p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-3">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
          Adultos
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={200}
            value={adultos}
            onChange={(e) => setAdultos(numero(e.target.value))}
            className={campo}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
          Niños
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={200}
            value={ninos}
            onChange={(e) => setNinos(numero(e.target.value))}
            className={campo}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
          Apetito del grupo
          <select
            value={apetito}
            onChange={(e) => setApetito(e.target.value as Apetito)}
            className={campo}
          >
            {Object.entries(APETITO).map(([clave, { etiqueta, gramos }]) => (
              <option key={clave} value={clave}>
                {etiqueta} ({gramos} g por adulto)
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-ink">Cortes que quieres llevar</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {cortes.map((c) => {
            const activo = elegidos.includes(c.slug);
            return (
              <label
                key={c.slug}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  activo
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-ink-muted hover:border-brand"
                }`}
              >
                <input
                  type="checkbox"
                  checked={activo}
                  onChange={() => alternar(c.slug)}
                  className="sr-only"
                />
                {c.nombre}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7 border-t border-line pt-6" aria-live="polite">
        {resultado ? (
          <>
            <div className="overflow-x-auto rounded-xl border border-line bg-surface">
              <table className="w-full min-w-[360px] border-collapse text-left">
                <thead>
                  <tr className="bg-surface-2 text-xs uppercase tracking-widest text-ink-subtle">
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Corte
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      Kilos
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      Aprox.
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {resultado.filas.map((f) => (
                    <tr key={f.slug}>
                      <td className="px-4 py-3 text-[15px] font-medium text-ink">
                        {f.nombre}
                        {f.conHueso && (
                          <span className="ml-2 text-xs font-normal text-ink-subtle">con hueso</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right text-[15px] tabular-nums text-ink-muted">
                        {f.kg} kg
                      </td>
                      <td className="px-4 py-3 text-right text-[15px] tabular-nums text-ink-muted">
                        S/ {f.costo.toFixed(0)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-surface-2">
                    <th scope="row" className="px-4 py-3 text-left text-[15px] font-bold text-ink">
                      Total
                    </th>
                    <td className="px-4 py-3 text-right text-[15px] font-bold tabular-nums text-ink">
                      {resultado.totalKg} kg
                    </td>
                    <td className="px-4 py-3 text-right text-[15px] font-bold tabular-nums text-ink">
                      S/ {resultado.total.toFixed(0)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <p className="mt-3 text-sm text-ink-subtle">
              Cálculo orientativo con los precios por kilo publicados en la web, sin incluir el envío, que se cobra aparte y aplica a pedidos de más de {DELIVERY.minimoKg} kg. El total se
              redondea hacia arriba al medio kilo y se reparte entre los cortes elegidos.
              {resultado.sinKilos > 0 &&
                " Con tan pocas personas conviene elegir menos cortes: algunos de los marcados se quedaron sin kilos."}
            </p>

            <a
              href={whatsappPedidoUrl(mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              <FaWhatsapp className="text-xl" aria-hidden="true" />
              Cotizar esta parrilla por WhatsApp
            </a>
          </>
        ) : (
          <p className="text-[15px] text-ink-muted">
            Indica cuántas personas son y elige al menos un corte para ver los kilos.
          </p>
        )}
      </div>
    </div>
  );
}
