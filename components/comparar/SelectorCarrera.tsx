"use client";

import { Chip } from "@/components/ui";
import type { Recomendacion } from "@/lib/contratos";

// Chips con los 3 caminos del estudiante (si los hay) y una lista con las 40 carreras del CSV.
export type CarreraBreve = { id: string; nombre: string };

export function SelectorCarrera({
  carreras,
  recomendaciones,
  actual,
  onCambiar,
}: {
  carreras: CarreraBreve[];
  recomendaciones: Recomendacion[] | null;
  actual: string;
  onCambiar: (id: string) => void;
}) {
  const mias = (recomendaciones ?? []).slice(0, 3);
  return (
    <div className="flex flex-col gap-3">
      {mias.length > 0 && (
        <div className="flex flex-wrap gap-2" aria-label="Tus caminos">
          {mias.map((r, i) => (
            <Chip key={r.carreraId} seleccionado={r.carreraId === actual} onClick={() => onCambiar(r.carreraId)}>
              {i + 1} · {r.nombre}
            </Chip>
          ))}
        </div>
      )}
      <label className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
        <span className="texto-s text-texto-2">{mias.length ? "U otra carrera:" : "Elige una carrera:"}</span>
        <select
          value={actual}
          onChange={(e) => onCambiar(e.target.value)}
          className="h-11 rounded-lg border-[1.5px] border-borde-fuerte bg-fondo-base px-3 texto-s text-texto focus-visible:outline-2 focus-visible:outline-borde-foco"
        >
          {carreras.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
