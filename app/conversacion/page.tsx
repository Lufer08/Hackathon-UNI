"use client";

import { useMontado } from "@/components/caminos/useMontado";
import { Conversacion } from "@/components/chat/Conversacion";
import { EncabezadoApp } from "@/components/ui";

// Figma 03 · Te conozco (`/conversacion`, HU-04). La conversación se monta solo en el navegador (sessionStorage).
export default function PaginaConversacion() {
  const montado = useMontado();
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <EncabezadoApp seccion="orientacion" paso={1} />
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-6 md:px-12 md:py-8">
        <div className="flex flex-col gap-2">
          <span className="texto-etiqueta text-primario">Momento 1 · Te conozco</span>
          <h1 className="texto-h2">Conversemos un rato</h1>
        </div>
        {montado ? <Conversacion /> : <p className="texto-m text-texto-3">Cargando…</p>}
      </main>
    </div>
  );
}
