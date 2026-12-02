"use client";

import { AsiTeEntendi } from "@/components/caminos/AsiTeEntendi";
import { Simulador } from "@/components/caminos/Simulador";
import { CodigoTutor } from "@/components/tutor/CodigoTutor";
import { RegistrarVista } from "@/components/impacto/RegistrarVista";
import { TeAyudo } from "@/components/impacto/TeAyudo";
import { TarjetaCamino } from "@/components/caminos/TarjetaCamino";
import { useMontado } from "@/components/caminos/useMontado";
import { BotonEnlace, EncabezadoApp, Etiqueta, Icono } from "@/components/ui";
import { infoExtra } from "@/lib/motor/muestra";
import { PESOS_POR_DEFECTO } from "@/lib/motor/pesos";
import { sesion } from "@/lib/sesion";
import { useMemo, useState } from "react";

// Figma 04 · Tus 3 caminos (HU-17). Lee el perfil y las recomendaciones de sessionStorage (D-004).

const PESOS = [
  { texto: "Intereses", valor: PESOS_POR_DEFECTO.intereses },
  { texto: "Notas", valor: PESOS_POR_DEFECTO.notas },
  { texto: "Preferencias", valor: PESOS_POR_DEFECTO.preferencias },
  { texto: "Preocupación", valor: PESOS_POR_DEFECTO.preocupacion },
];

function SinPerfil() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-xl border border-borde-sutil bg-fondo-base p-8 text-center">
      <span className="flex size-12 items-center justify-center rounded-lg bg-primario-suave text-primario">
        <Icono nombre="brujula" tamano={24} />
      </span>
      <h1 className="texto-h3">Aún no conocemos tus caminos</h1>
      <p className="texto-m text-texto-2">
        Conversa con Rumbo para armar tu perfil, o prueba con un perfil de ejemplo desde el inicio.
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <BotonEnlace href="/conversacion" icono="flecha">
          Empezar a conversar
        </BotonEnlace>
        <BotonEnlace href="/" tipo="secundario">
          Probar un perfil de ejemplo
        </BotonEnlace>
      </div>
    </div>
  );
}

export default function Caminos() {
  const montado = useMontado();
  const [version, setVersion] = useState(0);
  const datos = useMemo(
    () => (montado && version >= 0 ? { perfil: sesion.leerPerfil(), recomendaciones: sesion.leerRecomendaciones() } : null),
    [montado, version],
  );
  const listo = datos?.perfil && datos.recomendaciones?.length;

  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <EncabezadoApp seccion="caminos" paso={2} />
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-4 py-8 md:px-12 md:py-10">
        {!datos ? (
          <p className="texto-m text-texto-3" aria-live="polite">
            Cargando tus caminos…
          </p>
        ) : !listo ? (
          <SinPerfil />
        ) : (
          <>
            <div className="flex flex-col gap-2">
              <h1 className="texto-h2 md:texto-h1">Tus 3 caminos</h1>
              <p className="texto-m text-texto-2">
                Ordenados por cuánto encajan con lo que nos contaste. Son opciones para explorar: la decisión es tuya.
              </p>
            </div>
            <AsiTeEntendi perfil={datos.perfil!} />
            <div className="grid gap-5 lg:grid-cols-3" key={version}>
              {datos.recomendaciones!.slice(0, 3).map((r, i) => (
                <TarjetaCamino
                  key={r.carreraId}
                  numero={(i + 1) as 1 | 2 | 3}
                  recomendacion={r}
                  sueldoRef={infoExtra(r.carreraId)?.sueldoRef}
                />
              ))}
            </div>
            <Simulador
              key={`sim-${version}`}
              perfil={datos.perfil!}
              onAdoptar={(perfil, recomendaciones) => {
                sesion.guardarPerfil(perfil);
                sesion.guardarRecomendaciones(recomendaciones);
                setVersion((v) => v + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            <RegistrarVista evento="caminos_vistos" />
            <TeAyudo />
            <CodigoTutor perfil={datos.perfil!} recomendaciones={datos.recomendaciones!} />
            <aside className="flex flex-col gap-4 rounded-xl bg-fondo-base p-5 md:flex-row md:items-center md:justify-between md:p-6">
              <div className="flex gap-3">
                <Icono nombre="info" tamano={20} className="mt-0.5 shrink-0 text-primario" />
                <div className="flex flex-col gap-1">
                  <p className="texto-s font-semibold text-texto">Cómo calculamos el puntaje</p>
                  <p className="texto-s text-texto-2">
                    Sumamos 4 factores sobre 100 puntos. Las notas pesan poco a propósito: muestran rendimiento, no vocación.
                  </p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2">
                {PESOS.map((p) => (
                  <li key={p.texto} className="rounded-full bg-fondo-superficie px-3 py-1.5 texto-s text-texto-2">
                    {p.texto} <span className="font-semibold text-texto">{p.valor} %</span>
                  </li>
                ))}
              </ul>
            </aside>
            <p className="flex flex-wrap items-center gap-2 texto-pie text-texto-3">
              <Etiqueta tipo="ficticio" />
              Carreras, requisitos, duración y costos vienen de la lista del reto; los sueldos son datos ficticios de la demo.
            </p>
          </>
        )}
      </main>
    </div>
  );
}
