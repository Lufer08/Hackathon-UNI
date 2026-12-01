"use client";

import Link from "next/link";
import { useState } from "react";
import { Icono, type NombreIcono } from "./Icono";
import { Logo } from "./Logo";
import { Progreso, type Paso } from "./Progreso";

// Encabezado de la app del Figma: navbar (72 px) con las secciones + subbarra "Tu recorrido" (52 px).
// En móvil: logo + botón menú (☰) y la subbarra debajo.
export type Seccion = "orientacion" | "caminos" | "comparar" | "estudiantes";

const SECCIONES: { id: Seccion; texto: string; href: string; icono: NombreIcono }[] = [
  { id: "orientacion", texto: "Mi orientación", href: "/conversacion", icono: "chat" },
  { id: "caminos", texto: "Mis caminos", href: "/caminos", icono: "brujula" },
  { id: "comparar", texto: "Comparar universidades", href: "/comparar", icono: "comparar" },
  { id: "estudiantes", texto: "Habla con un estudiante", href: "/estudiantes", icono: "familia" },
];

export function EncabezadoApp({ seccion, paso }: { seccion: Seccion; paso: Paso }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  return (
    <header className="w-full bg-fondo-base">
      <div className="flex h-[72px] items-center justify-between gap-6 border-b border-borde-sutil px-5 md:px-12">
        <Logo />
        <nav aria-label="Secciones" className="hidden items-center gap-1 lg:flex">
          {SECCIONES.map((s) => (
            <Link
              key={s.id}
              href={s.href}
              aria-current={s.id === seccion ? "page" : undefined}
              className={`flex items-center gap-2 rounded-full px-3.5 py-2 texto-s font-semibold ${
                s.id === seccion ? "bg-primario-suave text-primario" : "text-texto-2 hover:bg-fondo-superficie"
              }`}
            >
              <Icono nombre={s.icono} tamano={18} />
              {s.texto}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <span className="flex items-center gap-1.5 rounded-full bg-fondo-superficie px-3 py-[7px] texto-s text-texto-2">
            <Icono nombre="candado" tamano={16} />
            No guardamos tus datos
          </span>
          <Link href="/" className="rounded-lg px-[18px] py-2.5 texto-s font-semibold text-primario hover:bg-primario-suave">
            Salir
          </Link>
        </div>
        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-lg bg-fondo-superficie text-texto lg:hidden"
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          onClick={() => setMenuAbierto((v) => !v)}
        >
          <Icono nombre={menuAbierto ? "cerrar" : "menu"} tamano={22} />
        </button>
      </div>
      {menuAbierto && (
        <nav aria-label="Secciones" className="flex flex-col gap-1 border-b border-borde-sutil p-3 lg:hidden">
          {SECCIONES.map((s) => (
            <Link
              key={s.id}
              href={s.href}
              aria-current={s.id === seccion ? "page" : undefined}
              className={`flex h-11 items-center gap-2 rounded-lg px-3 texto-s font-semibold ${
                s.id === seccion ? "bg-primario-suave text-primario" : "text-texto-2"
              }`}
            >
              <Icono nombre={s.icono} tamano={18} />
              {s.texto}
            </Link>
          ))}
          <span className="flex items-center gap-1.5 px-3 pt-2 texto-pie text-texto-3">
            <Icono nombre="candado" tamano={14} />
            No guardamos tus datos
          </span>
        </nav>
      )}
      <div className="flex min-h-[52px] items-center gap-5 border-b border-borde-sutil px-5 py-2 md:px-12">
        <span className="hidden texto-etiqueta text-texto-3 sm:inline">Tu recorrido</span>
        <Progreso paso={paso} />
      </div>
    </header>
  );
}
