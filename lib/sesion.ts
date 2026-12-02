"use client";

// Estado compartido entre pantallas, SOLO en el navegador (sessionStorage).
// No se guarda nada en servidor: cumple "No guardamos tus datos". Se borra al cerrar la pestaña.
// Compartido por los 3 frentes: cambia solo con acuerdo (memoria/DECISIONES.md).
import type { Cita, MensajeChat, Perfil, Recomendacion } from "./contratos";

const CLAVES = {
  perfil: "rumbo:perfil",
  recomendaciones: "rumbo:recomendaciones",
  conversacion: "rumbo:conversacion",
  caminoElegido: "rumbo:camino-elegido",
  cita: "rumbo:cita",
  ruta: "rumbo:ruta", // HU-34 (D-023): pasos marcados de la hoja de ruta, por carrera
} as const;

function leer<T>(clave: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const crudo = window.sessionStorage.getItem(clave);
    return crudo ? (JSON.parse(crudo) as T) : null;
  } catch {
    return null;
  }
}

function escribir(clave: string, valor: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // sin almacenamiento disponible: la app sigue funcionando en memoria
  }
}

export const sesion = {
  leerPerfil: () => leer<Perfil>(CLAVES.perfil),
  guardarPerfil: (p: Perfil) => escribir(CLAVES.perfil, p),
  leerRecomendaciones: () => leer<Recomendacion[]>(CLAVES.recomendaciones),
  guardarRecomendaciones: (r: Recomendacion[]) => escribir(CLAVES.recomendaciones, r),
  leerConversacion: () => leer<MensajeChat[]>(CLAVES.conversacion) ?? [],
  guardarConversacion: (m: MensajeChat[]) => escribir(CLAVES.conversacion, m),
  leerCaminoElegido: () => leer<string>(CLAVES.caminoElegido),
  guardarCaminoElegido: (carreraId: string) => escribir(CLAVES.caminoElegido, carreraId),
  leerCita: () => leer<Cita>(CLAVES.cita),
  guardarCita: (c: Cita) => escribir(CLAVES.cita, c),
  leerRuta: (carreraId: string) => leer<Record<string, string[]>>(CLAVES.ruta)?.[carreraId] ?? [],
  guardarRuta: (carreraId: string, hechos: string[]) =>
    escribir(CLAVES.ruta, { ...(leer<Record<string, string[]>>(CLAVES.ruta) ?? {}), [carreraId]: hechos }),
  borrarTodo: () => {
    if (typeof window === "undefined") return;
    Object.values(CLAVES).forEach((c) => window.sessionStorage.removeItem(c));
  },
};
