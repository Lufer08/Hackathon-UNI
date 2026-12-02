"use client";

import { Chip, Icono } from "@/components/ui";
import { registrarEvento, yaRegistrado } from "@/lib/evento";
import { useState } from "react";

// HU-38 · "¿Te ayudó Rumbo?" (D-024): una respuesta anónima por pestaña; solo suma un contador.

const OPCIONES = [
  { evento: "util_si", texto: "Sí" },
  { evento: "util_algo", texto: "Más o menos" },
  { evento: "util_no", texto: "No" },
] as const;

export function TeAyudo() {
  const [respondido, setRespondido] = useState(() => yaRegistrado(["util_si", "util_algo", "util_no"]));
  return (
    <section aria-label="¿Te ayudó Rumbo?" className="flex flex-col gap-3 rounded-xl border border-borde-sutil bg-fondo-base p-5 sm:flex-row sm:items-center sm:justify-between">
      {respondido ? (
        <p className="flex items-center gap-2 texto-s text-texto-2" aria-live="polite">
          <Icono nombre="corazon" tamano={18} className="text-texto-apoyo" /> ¡Gracias! Tu respuesta es anónima y nos ayuda a mejorar.
        </p>
      ) : (
        <>
          <p className="texto-s font-semibold text-texto">¿Te ayudó Rumbo hasta aquí?</p>
          <div className="flex flex-wrap gap-2">
            {OPCIONES.map((o) => (
              <Chip
                key={o.evento}
                onClick={() => {
                  registrarEvento(o.evento, true);
                  setRespondido(true);
                }}
              >
                {o.texto}
              </Chip>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
