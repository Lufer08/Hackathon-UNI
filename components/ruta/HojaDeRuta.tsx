"use client";

import { useMontado } from "@/components/caminos/useMontado";
import { CodigoTutor } from "@/components/tutor/CodigoTutor";
import { Boton, BotonEnlace, Etiqueta, Icono } from "@/components/ui";
import type { Perfil } from "@/lib/contratos";
import type { HojaDeRuta as Ruta } from "@/lib/motor/ruta";
import { sesion } from "@/lib/sesion";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

// HU-34 · Mi hoja de ruta (D-020: diseñada en código con los tokens del sistema). Los pasos los arma el motor
// (/api/ruta); lo que marcas vive solo en esta pestaña (sessionStorage).

export function HojaDeRuta({ carreraId }: { carreraId: string }) {
  const montado = useMontado();
  const perfil = useMemo<Perfil | null>(() => (montado ? sesion.leerPerfil() : null), [montado]);
  const recomendaciones = useMemo(() => (montado ? sesion.leerRecomendaciones() : null), [montado]);
  const [ruta, setRuta] = useState<Ruta | null>(null);
  const [error, setError] = useState(false);
  const [hechos, setHechos] = useState<string[] | null>(null);
  const marcados = hechos ?? (montado ? sesion.leerRuta(carreraId) : []);

  useEffect(() => {
    if (!perfil) return;
    let vigente = true;
    fetch("/api/ruta", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ carreraId, perfil }) })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Ruta) => vigente && setRuta(d))
      .catch(() => vigente && setError(true));
    return () => {
      vigente = false;
    };
  }, [carreraId, perfil]);

  function marcar(id: string) {
    const nuevos = marcados.includes(id) ? marcados.filter((h) => h !== id) : [...marcados, id];
    setHechos(nuevos);
    sesion.guardarRuta(carreraId, nuevos);
  }

  if (!montado) return <p className="texto-m text-texto-3">Cargando…</p>;
  if (!perfil) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-xl border border-borde-sutil bg-fondo-base p-6">
        <p className="texto-m text-texto-2">Para armar tu hoja de ruta, primero conversa con Rumbo o prueba un perfil de ejemplo.</p>
        <BotonEnlace href="/conversacion" icono="flecha">
          Empezar a conversar
        </BotonEnlace>
      </div>
    );
  }
  if (error) return <p className="texto-m text-texto-2">No pude armar tu hoja de ruta ahora. Prueba de nuevo en un momento.</p>;
  if (!ruta) return <p className="texto-m text-texto-3">Armando tu hoja de ruta…</p>;

  const hechosEnRuta = ruta.pasos.filter((p) => marcados.includes(p.id)).length;
  const porcentaje = Math.round((hechosEnRuta / ruta.pasos.length) * 100);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-xl border border-borde-sutil bg-fondo-base p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <div className="flex flex-col gap-2 md:w-1/2">
          <span className="texto-s text-texto-2">
            <span className="font-semibold text-texto">
              {hechosEnRuta} de {ruta.pasos.length}
            </span>{" "}
            pasos hechos
          </span>
          <div className="h-2 overflow-hidden rounded-full bg-fondo-superficie" role="progressbar" aria-valuenow={porcentaje} aria-valuemin={0} aria-valuemax={100} aria-label="Avance de tu hoja de ruta">
            <div className="h-full rounded-full bg-camino-3 transition-all" style={{ width: `${porcentaje}%` }} />
          </div>
        </div>
        <Boton tipo="secundario" tamano="M" onClick={() => window.print()} className="print:hidden">
          Imprimir o guardar en PDF
        </Boton>
      </div>

      <ol className="flex flex-col gap-3">
        {ruta.pasos.map((p, i) => {
          const hecho = marcados.includes(p.id);
          return (
            <li key={p.id} className={`flex gap-4 rounded-xl border bg-fondo-base p-5 break-inside-avoid ${hecho ? "border-camino-3" : "border-borde-sutil"}`}>
              <button
                type="button"
                onClick={() => marcar(p.id)}
                aria-pressed={hecho}
                aria-label={hecho ? `Desmarcar: ${p.titulo}` : `Marcar como hecho: ${p.titulo}`}
                className={`flex size-11 shrink-0 items-center justify-center rounded-full border-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-borde-foco ${
                  hecho ? "border-camino-3 bg-camino-3-suave text-camino-3-texto" : "border-borde-fuerte text-texto-3"
                }`}
              >
                {hecho ? <Icono nombre="check" tamano={20} /> : <span className="texto-s font-semibold">{i + 1}</span>}
              </button>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Icono nombre={p.icono} tamano={18} className="text-primario" />
                  <h2 className={`texto-m font-semibold ${hecho ? "text-texto-3 line-through" : "text-texto"}`}>{p.titulo}</h2>
                  {p.etiqueta && <Etiqueta tipo={p.etiqueta} />}
                </div>
                <p className="texto-s text-texto-2">{p.detalle}</p>
                {p.enlace &&
                  (p.enlace.externo ? (
                    <a href={p.enlace.href} target="_blank" rel="noreferrer" className="flex w-fit items-center gap-1.5 texto-s font-semibold text-primario hover:underline">
                      {p.enlace.texto} <Icono nombre="externo" tamano={14} />
                    </a>
                  ) : (
                    <Link href={p.enlace.href} className="flex w-fit items-center gap-1.5 texto-s font-semibold text-primario hover:underline print:hidden">
                      {p.enlace.texto} <Icono nombre="flecha" tamano={14} />
                    </Link>
                  ))}
              </div>
            </li>
          );
        })}
      </ol>
      {recomendaciones?.length ? <CodigoTutor perfil={perfil} recomendaciones={recomendaciones} /> : null}
      <p className="flex items-center gap-1.5 texto-pie text-texto-3">
        <Icono nombre="candado" tamano={14} /> Lo que marcas se guarda solo en esta pestaña y se borra al cerrarla.
      </p>
    </div>
  );
}
