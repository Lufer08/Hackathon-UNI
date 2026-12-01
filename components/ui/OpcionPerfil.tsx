import type { ComponentProps } from "react";
import { Icono } from "./Icono";

// Opción de perfil del Figma: P01–P10 con ciudad y preocupación. Perfiles ficticios del sponsor.
type Props = {
  id: string;
  ciudad: string;
  preocupacion?: string;
  cargando?: boolean;
} & Omit<ComponentProps<"button">, "children" | "id">;

export function OpcionPerfil({ id, ciudad, preocupacion, cargando, className, ...resto }: Props) {
  return (
    <button
      type="button"
      className={[
        "flex min-h-11 w-full items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors",
        "hover:bg-fondo-superficie focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-borde-foco",
        "disabled:pointer-events-none disabled:opacity-60",
        className ?? "",
      ].join(" ")}
      {...resto}
    >
      <span className="flex h-7 w-11 shrink-0 items-center justify-center rounded-full bg-primario-suave texto-etiqueta text-primario">
        {id}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="texto-s font-semibold text-texto">{ciudad}</span>
        {preocupacion && <span className="texto-pie text-texto-3">Le preocupa: {preocupacion}</span>}
      </span>
      <Icono nombre={cargando ? "reloj" : "flecha"} tamano={18} className="shrink-0 text-texto-3" />
    </button>
  );
}
