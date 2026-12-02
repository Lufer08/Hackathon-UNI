"use client";

import { registrarEvento } from "@/lib/evento";
import { Icono, OpcionPerfil, clasesBoton } from "@/components/ui";
import type { Perfil, Recomendacion } from "@/lib/contratos";
import { sesion } from "@/lib/sesion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Figma 02 · Perfiles de ejemplo: menú discreto bajo el botón con P01 a P10 (HU-08).
// Al elegir uno: GET /api/perfiles?id= → POST /api/recomendar → sessionStorage → /caminos.
export type ResumenPerfil = { id: string; ciudad: string; preocupacion?: string };

export function MenuPerfiles({ perfiles, anchoCompleto }: { perfiles: ResumenPerfil[]; anchoCompleto?: boolean }) {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const [cargando, setCargando] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !caja.current?.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener("mousedown", cerrar);
    document.addEventListener("keydown", cerrar);
    return () => {
      document.removeEventListener("mousedown", cerrar);
      document.removeEventListener("keydown", cerrar);
    };
  }, [abierto]);

  async function elegir(id: string) {
    setCargando(id);
    setError(null);
    try {
      const rPerfil = await fetch(`/api/perfiles?id=${encodeURIComponent(id)}`);
      if (!rPerfil.ok) throw new Error();
      const perfil = (await rPerfil.json()) as Perfil;
      const rRecs = await fetch("/api/recomendar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ perfil }),
      });
      if (!rRecs.ok) throw new Error();
      const recomendaciones = (await rRecs.json()) as Recomendacion[];
      sesion.borrarTodo();
      sesion.guardarPerfil(perfil);
      registrarEvento("ejemplo_usado");
      sesion.guardarRecomendaciones(recomendaciones);
      router.push("/caminos");
    } catch {
      setError("No pudimos cargar ese perfil. Intenta de nuevo.");
      setCargando(null);
    }
  }

  return (
    <div ref={caja} className={`relative ${anchoCompleto ? "w-full sm:w-auto" : ""}`}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={abierto}
        onClick={() => setAbierto((v) => !v)}
        className={clasesBoton({ tipo: "secundario", anchoCompleto })}
      >
        Probar con un perfil de ejemplo
        <Icono nombre="chevron" tamano={20} className={`transition-transform ${abierto ? "rotate-180" : ""}`} />
      </button>
      {abierto && (
        <div className="absolute left-0 z-20 mt-2 w-full min-w-[300px] rounded-lg border border-borde-sutil bg-fondo-base p-2 shadow-flotante sm:w-[340px]">
          <p className="px-3 pt-1.5 pb-2 texto-pie text-texto-3">Perfiles ficticios del reto. Elige uno para ver sus 3 caminos.</p>
          <ul className="flex max-h-[360px] flex-col overflow-y-auto">
            {perfiles.map((p) => (
              <li key={p.id}>
                <OpcionPerfil
                  id={p.id}
                  ciudad={p.ciudad}
                  preocupacion={p.preocupacion}
                  cargando={cargando === p.id}
                  disabled={cargando !== null}
                  onClick={() => elegir(p.id)}
                />
              </li>
            ))}
          </ul>
          {error && (
            <p role="alert" className="px-3 py-2 texto-pie text-camino-2-texto">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
