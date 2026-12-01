import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icono, type NombreIcono } from "./Icono";

// Botón del Figma: Tipo Primario | Secundario | Fantasma · Tamaño L (52 px) | M (44 px)
type Tipo = "primario" | "secundario" | "fantasma";
type Tamano = "L" | "M";

const BASE =
  "inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-borde-foco disabled:opacity-50 disabled:pointer-events-none";
const TIPOS: Record<Tipo, string> = {
  primario: "bg-primario text-texto-sobre-oscuro hover:bg-[#2c2fb8]",
  secundario: "bg-fondo-base text-texto border-[1.5px] border-borde-fuerte hover:bg-fondo-superficie",
  fantasma: "text-primario hover:bg-primario-suave",
};
const TAMANOS: Record<Tamano, string> = {
  L: "h-[52px] px-6 texto-m",
  M: "h-11 px-[18px] texto-s",
};

type Comunes = {
  tipo?: Tipo;
  tamano?: Tamano;
  icono?: NombreIcono | false;
  anchoCompleto?: boolean;
  children: ReactNode;
  className?: string;
};

export function clasesBoton({ tipo = "primario", tamano = "L", anchoCompleto, className }: Omit<Comunes, "children" | "icono">) {
  return [BASE, TIPOS[tipo], TAMANOS[tamano], anchoCompleto ? "w-full" : "", className ?? ""].join(" ");
}

export function Boton({
  tipo,
  tamano,
  icono = false,
  anchoCompleto,
  className,
  children,
  ...resto
}: Comunes & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button type="button" className={clasesBoton({ tipo, tamano, anchoCompleto, className })} {...resto}>
      {children}
      {icono ? <Icono nombre={icono} tamano={20} /> : null}
    </button>
  );
}

export function BotonEnlace({
  href,
  tipo,
  tamano,
  icono = false,
  anchoCompleto,
  className,
  children,
}: Comunes & { href: string }) {
  return (
    <Link href={href} className={clasesBoton({ tipo, tamano, anchoCompleto, className })}>
      {children}
      {icono ? <Icono nombre={icono} tamano={20} /> : null}
    </Link>
  );
}
