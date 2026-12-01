import type { ReactNode } from "react";
import { MarcaRumbo } from "./Logo";

// Burbuja de chat del Figma: Autor Rumbo (blanca, borde, con avatar) | Estudiante (azul, a la derecha)
export function Burbuja({ autor, children }: { autor: "rumbo" | "estudiante"; children: ReactNode }) {
  if (autor === "estudiante") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[min(460px,85%)] rounded-[20px] rounded-br-md bg-primario px-[18px] py-3.5 texto-m text-texto-sobre-oscuro">
          {children}
        </p>
      </div>
    );
  }
  return (
    <div className="flex items-end gap-3">
      <span className="shrink-0">
        <MarcaRumbo tamano={32} />
      </span>
      <div className="max-w-[min(560px,85%)] rounded-[20px] rounded-bl-md border border-borde-sutil bg-fondo-base px-[18px] py-3.5 texto-m text-texto">
        {children}
      </div>
    </div>
  );
}
