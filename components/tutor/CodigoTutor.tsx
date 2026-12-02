"use client";

import { Icono } from "@/components/ui";
import { crearCodigo } from "@/lib/codigo";
import { registrarEvento } from "@/lib/evento";
import type { Perfil, Recomendacion } from "@/lib/contratos";
import { useState } from "react";

// HU-36 (D-023): el estudiante copia un código anónimo y su tutor lo pega en /tutor. No se envía nada.

export function CodigoTutor({ perfil, recomendaciones }: { perfil: Perfil; recomendaciones: Recomendacion[] }) {
  const codigo = crearCodigo(perfil, recomendaciones);
  const [copiado, setCopiado] = useState(false);
  return (
    <section aria-labelledby="codigo-tutor" className="flex flex-col gap-3 rounded-xl border border-borde-sutil bg-fondo-base p-5 md:p-6 print:hidden">
      <h2 id="codigo-tutor" className="flex items-center gap-2 texto-h4">
        <Icono nombre="birrete" tamano={20} className="text-primario" />
        Para tu tutor o tutora
      </h2>
      <p className="texto-s text-texto-2">
        Si tu colegio usa Rumbo en tutoría, copia este código y pásalo como te diga tu tutor. Solo dice lo que te gusta, lo que te
        preocupa y tus 3 caminos: <strong className="font-semibold text-texto">no tiene tu nombre, tu ciudad ni tus notas</strong>.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <code className="min-w-0 flex-1 truncate rounded-lg bg-fondo-superficie px-3 py-2.5 font-mono texto-pie text-texto-2" title={codigo}>
          {codigo}
        </code>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(codigo);
              setCopiado(true);
              registrarEvento("codigo_copiado", true);
              setTimeout(() => setCopiado(false), 2000);
            } catch {
              // sin portapapeles: el código sigue visible
            }
          }}
          className="flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-borde-fuerte px-4 texto-s font-semibold text-texto hover:bg-fondo-superficie focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-borde-foco"
        >
          <Icono nombre={copiado ? "check" : "copiar"} tamano={16} />
          {copiado ? "Copiado" : "Copiar código"}
        </button>
      </div>
    </section>
  );
}
