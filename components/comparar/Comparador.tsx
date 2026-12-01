"use client";

import { useMontado } from "@/components/caminos/useMontado";
import { Etiqueta, Icono } from "@/components/ui";
import type { OpcionComparada } from "@/lib/contratos";
import { fechaLarga } from "@/lib/motor/fechas";
import { opcionesComparadas } from "@/lib/motor/muestra";
import { sesion } from "@/lib/sesion";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { SelectorCarrera, type CarreraBreve } from "./SelectorCarrera";

// Figma 06 · Comparar universidades (HU-29, D-005). Datos ficticios, nombres genéricos y sin ranking.
const MAXIMO = 3;

const lista = (xs: string[]) =>
  xs.length ? (
    <ul className="flex flex-col gap-1">
      {xs.map((x) => (
        <li key={x} className="flex gap-1.5">
          <span aria-hidden="true" className="text-texto-3">
            •
          </span>
          {x}
        </li>
      ))}
    </ul>
  ) : (
    <span className="text-texto-3">—</span>
  );

const FILAS: { titulo: string; valor: (o: OpcionComparada) => ReactNode }[] = [
  { titulo: "Pensión", valor: (o) => o.pensionRef },
  { titulo: "Duración", valor: (o) => o.duracion },
  { titulo: "Próximo examen", valor: (o) => fechaLarga(o.proximoExamen) },
  { titulo: "Fecha ideal para postular", valor: (o) => fechaLarga(o.fechaIdeal) },
  { titulo: "Otras formas de ingreso", valor: (o) => lista(o.otrasFormasIngreso) },
  { titulo: "Becas", valor: (o) => lista(o.becas) },
  { titulo: "Descuentos", valor: (o) => lista(o.descuentos) },
  { titulo: "Otros beneficios", valor: (o) => lista(o.beneficios) },
  {
    titulo: "Malla curricular",
    valor: (o) => (
      <a href={o.mallaUrl} className="inline-flex items-center gap-1 font-semibold text-primario hover:underline">
        Ver malla <Icono nombre="externo" tamano={14} />
      </a>
    ),
  },
];

function Tabla({ carreraId }: { carreraId: string }) {
  const todas = opcionesComparadas(carreraId);
  const [ids, setIds] = useState(() => todas.slice(0, MAXIMO).map((o) => o.id));
  const elegidas = ids.map((id) => todas.find((o) => o.id === id)!).filter(Boolean);
  const disponibles = todas.filter((o) => !ids.includes(o.id));

  return (
    <div className="overflow-x-auto rounded-xl border border-borde-sutil bg-fondo-base">
      <table className="w-full min-w-[720px] border-collapse text-left texto-s">
        <caption className="sr-only">Comparación de opciones (datos ficticios, sin ranking)</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[180px] p-4 align-bottom texto-etiqueta text-texto-3">
              Opción
            </th>
            {elegidas.map((o) => (
              <th key={o.id} scope="col" className="p-4 align-top">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1.5">
                    <span className="texto-h4 text-texto">{o.nombre}</span>
                    <span className="font-normal text-texto-2">
                      {o.sede} · {o.licenciada ? "Licenciada" : "Sin licencia"}
                    </span>
                    {o.gestion === "publica" && (
                      <span>
                        <Etiqueta tipo="publica" />
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Quitar ${o.nombre}`}
                    onClick={() => setIds((xs) => xs.filter((x) => x !== o.id))}
                    className="flex size-11 shrink-0 items-center justify-center rounded-md text-texto-3 hover:bg-fondo-superficie"
                  >
                    <Icono nombre="cerrar" tamano={18} />
                  </button>
                </div>
              </th>
            ))}
            {elegidas.length < MAXIMO && disponibles.length > 0 && (
              <th scope="col" className="p-4 align-top">
                <label className="flex flex-col gap-2 font-normal">
                  <span className="flex items-center gap-1.5 font-semibold text-primario">
                    <Icono nombre="mas" tamano={16} /> Agregar opción
                  </span>
                  <select
                    value=""
                    onChange={(e) => e.target.value && setIds((xs) => [...xs, e.target.value].slice(0, MAXIMO))}
                    className="h-11 rounded-lg border-[1.5px] border-borde-fuerte bg-fondo-base px-3 text-texto"
                  >
                    <option value="">Elegir…</option>
                    {disponibles.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.nombre} · {o.sede}
                      </option>
                    ))}
                  </select>
                </label>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {FILAS.map((f) => (
            <tr key={f.titulo} className="border-t border-borde-sutil">
              <th scope="row" className="p-4 align-top font-semibold text-texto">
                {f.titulo}
              </th>
              {elegidas.map((o) => (
                <td key={o.id} className="p-4 align-top text-texto-2">
                  {f.valor(o)}
                </td>
              ))}
              {elegidas.length < MAXIMO && disponibles.length > 0 && <td />}
            </tr>
          ))}
        </tbody>
      </table>
      {elegidas.length === 0 && <p className="p-4 texto-s text-texto-2">Agrega una opción para comparar.</p>}
    </div>
  );
}

export function Comparador({ carreras }: { carreras: CarreraBreve[] }) {
  const router = useRouter();
  const parametros = useSearchParams();
  const montado = useMontado();
  const recomendaciones = useMemo(() => (montado ? sesion.leerRecomendaciones() : null), [montado]);
  const pedida = parametros.get("carrera") ?? "";
  const actual = carreras.some((c) => c.id === pedida)
    ? pedida
    : (recomendaciones?.[0]?.carreraId ?? carreras[0].id);

  return (
    <div className="flex flex-col gap-5">
      <SelectorCarrera
        carreras={carreras}
        recomendaciones={recomendaciones}
        actual={actual}
        onCambiar={(id) => router.replace(`/comparar?carrera=${id}`, { scroll: false })}
      />
      <Tabla key={actual} carreraId={actual} />
    </div>
  );
}
