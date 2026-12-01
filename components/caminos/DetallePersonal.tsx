"use client";

import { Boton, BotonEnlace, Icono } from "@/components/ui";
import type { Desglose, Recomendacion } from "@/lib/contratos";
import { PESOS_POR_DEFECTO } from "@/lib/motor/pesos";
import { prosContras } from "@/lib/motor/pros-contras";
import { sesion } from "@/lib/sesion";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { COLOR_CAMINO, capital, type NumeroCamino } from "./formato";
import { useMontado } from "./useMontado";

// Partes del Detalle (Figma 05) que dependen del perfil del estudiante: vienen de sessionStorage (D-004).

function useRecomendacion(carreraId: string): { rec: Recomendacion | null; numero: NumeroCamino | null; listo: boolean } {
  const montado = useMontado();
  return useMemo(() => {
    if (!montado) return { rec: null, numero: null, listo: false };
    const recs = sesion.leerRecomendaciones() ?? [];
    const i = recs.findIndex((r) => r.carreraId === carreraId);
    return { rec: i >= 0 ? recs[i] : null, numero: i >= 0 && i < 3 ? ((i + 1) as NumeroCamino) : null, listo: true };
  }, [montado, carreraId]);
}

/** Número de camino y puntaje en el hero, si la carrera está entre los 3 caminos del estudiante. */
export function InsigniaCamino({ carreraId }: { carreraId: string }) {
  const { rec, numero } = useRecomendacion(carreraId);
  if (!rec || !numero) return null;
  const color = COLOR_CAMINO[numero];
  return (
    <span className="flex items-center gap-3">
      <span className={`flex size-9 items-center justify-center rounded-md font-titulo text-lg font-bold ${color.fuerte} ${color.sobreFuerte}`}>
        {numero}
      </span>
      <span className={`texto-etiqueta ${color.texto}`}>Camino {numero}</span>
      <span className="flex items-baseline gap-1">
        <span className={`font-titulo text-2xl font-bold ${color.texto}`}>{rec.puntaje}</span>
        <span className="texto-s font-semibold text-texto-2">/100</span>
      </span>
    </span>
  );
}

const FACTORES: { clave: keyof Desglose; texto: string }[] = [
  { clave: "intereses", texto: "Tus intereses" },
  { clave: "notas", texto: "Tus notas" },
  { clave: "preferencias", texto: "Tus preferencias" },
  { clave: "preocupacion", texto: "Lo que te preocupa" },
];

/** "¿Por qué te lo sugiero?" contraído; al abrirlo, el desglose de los 4 factores y los motivos del motor. */
export function PorQue({ carreraId }: { carreraId: string }) {
  const { rec, numero, listo } = useRecomendacion(carreraId);
  if (!listo) return null;
  const color = COLOR_CAMINO[numero ?? 1];
  return (
    <details className="group rounded-xl border border-borde-sutil bg-fondo-base">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2 texto-h4">
          <Icono nombre="info" tamano={20} className="text-primario" />
          ¿Por qué te lo sugiero?
        </span>
        <Icono nombre="chevron" tamano={20} className="text-texto-3 transition-transform group-open:rotate-180" />
      </summary>
      <div className="flex flex-col gap-5 border-t border-borde-sutil p-5 md:p-6">
        {!rec ? (
          <p className="texto-s text-texto-2">
            Para ver por qué encaja contigo, primero conversa con Rumbo o prueba un perfil de ejemplo desde el inicio.
          </p>
        ) : (
          <>
            <ul className="flex flex-col gap-4">
              {FACTORES.map((f) => {
                const max = PESOS_POR_DEFECTO[f.clave];
                const valor = rec.desglose[f.clave];
                return (
                  <li key={f.clave} className="flex flex-col gap-1.5">
                    <span className="flex justify-between texto-s">
                      <span className="text-texto">{f.texto}</span>
                      <span className="font-semibold text-texto">
                        {valor} <span className="font-normal text-texto-3">de {max}</span>
                      </span>
                    </span>
                    <span className="h-2 overflow-hidden rounded-full bg-fondo-superficie">
                      <span className={`block h-full rounded-full ${color.fuerte}`} style={{ width: `${max ? (valor / max) * 100 : 0}%` }} />
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-col gap-2">
              <span className="texto-etiqueta text-texto-3">Lo que sumó</span>
              <ul className="flex flex-col gap-1.5">
                {rec.motivos.map((m) => (
                  <li key={m} className="flex gap-2 texto-s text-texto-2">
                    <Icono nombre="check" tamano={16} className="mt-0.5 shrink-0 text-camino-3-texto" />
                    {capital(m)}
                  </li>
                ))}
              </ul>
            </div>
            <p className="texto-pie text-texto-3">Puntaje total: {rec.puntaje} de 100 (la suma de los 4 factores).</p>
          </>
        )}
      </div>
    </details>
  );
}

/** Pros y contras del motor (datos del CSV y desglose; nada inventado). */
export function ProsYContras({ carreraId }: { carreraId: string }) {
  const { rec } = useRecomendacion(carreraId);
  if (!rec) return null;
  const { aFavor, aTenerEnCuenta } = prosContras(rec);
  return (
    <section aria-labelledby="pros-contras" className="flex flex-col gap-4">
      <h2 id="pros-contras" className="texto-h3">
        Pros y contras
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-xl bg-camino-3-suave p-5">
          <span className="texto-etiqueta text-camino-3-texto">A favor</span>
          <ul className="flex flex-col gap-2">
            {aFavor.map((t) => (
              <li key={t} className="flex gap-2 texto-s text-texto">
                <Icono nombre="check" tamano={16} className="mt-0.5 shrink-0 text-camino-3-texto" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 rounded-xl bg-camino-2-suave p-5">
          <span className="texto-etiqueta text-camino-2-texto">A tener en cuenta</span>
          <ul className="flex flex-col gap-2">
            {aTenerEnCuenta.map((t) => (
              <li key={t} className="flex gap-2 texto-s text-texto">
                <Icono nombre="info" tamano={16} className="mt-0.5 shrink-0 text-camino-2-texto" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** "Elegir este camino": guarda el camino elegido y lleva al chat de dudas (momento 4). */
export function ElegirCamino({ carreraId }: { carreraId: string }) {
  const router = useRouter();
  return (
    <Boton
      icono="flecha"
      anchoCompleto
      onClick={() => {
        sesion.guardarCaminoElegido(carreraId);
        router.push(`/caminos/${carreraId}/dudas`);
      }}
    >
      Elegir este camino
    </Boton>
  );
}

export function VolverACaminos() {
  return (
    <BotonEnlace href="/caminos" tipo="fantasma" tamano="M" className="-ml-3 w-fit">
      <Icono nombre="atras" tamano={18} /> Tus caminos
    </BotonEnlace>
  );
}
