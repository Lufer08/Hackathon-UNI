import { Comparador } from "@/components/comparar/Comparador";
import { EncabezadoApp, Etiqueta, Icono } from "@/components/ui";
import { cargarCarreras } from "@/lib/motor";
import { Suspense } from "react";

// Figma 06 · Comparar universidades (`/comparar?carrera=`, HU-29). Datos ficticios (D-005).
export default function Comparar() {
  const carreras = cargarCarreras().map((c) => ({ id: c.id, nombre: c.nombre }));
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <EncabezadoApp seccion="comparar" paso={3} />
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-6 md:px-12 md:py-8">
        <div className="flex flex-col gap-3">
          <h1 className="texto-h2">Comparar dónde estudiar</h1>
          <p className="texto-m text-texto-2">Compara hasta 3 opciones de la carrera que elijas. Quita o agrega las que quieras.</p>
          <div className="flex flex-wrap items-center gap-2">
            <Etiqueta tipo="ficticio" />
            <span className="flex items-center gap-1.5 rounded-full bg-camino-3-suave px-3 py-1 texto-s font-semibold text-camino-3-texto">
              <Icono nombre="balanza" tamano={16} /> Ninguna paga por aparecer
            </span>
            <span className="texto-s text-texto-3">El orden no es un ranking.</span>
          </div>
        </div>
        <Suspense fallback={<p className="texto-m text-texto-3">Cargando…</p>}>
          <Comparador carreras={carreras} />
        </Suspense>
        <p className="texto-pie text-texto-3">
          Nombres genéricos y datos ficticios para la demo. Los datos reales están en SUNEDU, MINEDU y la web de cada
          institución.
        </p>
      </main>
    </div>
  );
}
