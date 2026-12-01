import type { ComponentProps, ReactNode } from "react";
import { Icono } from "./Icono";

// Chip de selección del Figma: Estado Default | Seleccionado (con check). Alto 44 px (área táctil).
type Props = { seleccionado?: boolean; children: ReactNode } & Omit<ComponentProps<"button">, "children">;

export function Chip({ seleccionado = false, children, className, ...resto }: Props) {
  return (
    <button
      type="button"
      aria-pressed={seleccionado}
      className={[
        "inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] px-[18px] texto-s font-semibold transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-borde-foco",
        seleccionado
          ? "border-borde-foco bg-primario-suave text-primario"
          : "border-borde-fuerte bg-fondo-base text-texto hover:bg-fondo-superficie",
        className ?? "",
      ].join(" ")}
      {...resto}
    >
      {seleccionado ? <Icono nombre="check" tamano={16} /> : null}
      {children}
    </button>
  );
}
