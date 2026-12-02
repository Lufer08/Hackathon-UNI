"use client";

import { Boton, Icono } from "@/components/ui";
import { useState } from "react";

// HU-35 (D-023): compartir con el menú nativo del celular (Web Share); si no hay, copiar el link. Sin WhatsApp directo.

export function Compartir({ titulo, texto }: { titulo: string; texto: string }) {
  const [aviso, setAviso] = useState<string | null>(null);

  async function compartir() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: titulo, text: texto, url });
        return;
      }
      await navigator.clipboard.writeText(`${texto}\n${url}`);
      setAviso("Link copiado: pégalo donde quieras.");
    } catch {
      // El estudiante canceló o no hay portapapeles: no pasa nada.
    }
  }

  return (
    <div className="flex flex-col gap-2 print:hidden">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Boton tamano="M" onClick={compartir}>
          <Icono nombre="externo" tamano={18} /> Compartir
        </Boton>
        <Boton tamano="M" tipo="secundario" onClick={() => window.print()}>
          Imprimir o guardar en PDF
        </Boton>
      </div>
      <p className="texto-pie text-texto-3" aria-live="polite">
        {aviso ?? "El link solo dice la carrera y la ciudad: ningún dato tuyo."}
      </p>
    </div>
  );
}
