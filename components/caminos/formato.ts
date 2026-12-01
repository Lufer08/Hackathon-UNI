// Formatos de texto para las pantallas de caminos. Puro: sirve en servidor y en cliente.
import type { Recomendacion } from "@/lib/contratos";

/** 1800 → "1 800" (separador de miles con espacio, como en los datos de la demo). */
export const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/** Rango de pensión del CSV: "S/ 0 – 900 al mes". */
export const rangoPension = (min: number, max: number) =>
  min === max ? `S/ ${miles(min)} al mes` : `S/ ${miles(min)} – ${miles(max)} al mes`;

/** Rango de sueldo referencial: "S/ 1 800 – 3 000". */
export const rangoSueldo = (s: { min: number; max: number }) => `S/ ${miles(s.min)} – ${miles(s.max)}`;

export const duracion = (anios: number) => `${anios} ${anios === 1 ? "año" : "años"}`;

/** Primera letra en mayúscula ("interés 'programar' coincide" → "Interés 'programar' coincide"). */
export const capital = (t: string) => (t ? t[0].toUpperCase() + t.slice(1) : t);

/** "Opción pública" cuando la pensión mínima del CSV es 0. */
export const esPublica = (r: Recomendacion) => r.datos.pensionMin === 0;

export type NumeroCamino = 1 | 2 | 3;

/** Clases de color por camino (Figma: cada camino conserva su color y siempre va con su número). */
export const COLOR_CAMINO: Record<NumeroCamino, { fuerte: string; suave: string; texto: string; sobreFuerte: string }> = {
  1: { fuerte: "bg-camino-1", suave: "bg-camino-1-suave", texto: "text-camino-1-texto", sobreFuerte: "text-texto-sobre-oscuro" },
  2: { fuerte: "bg-camino-2", suave: "bg-camino-2-suave", texto: "text-camino-2-texto", sobreFuerte: "text-texto" },
  3: { fuerte: "bg-camino-3", suave: "bg-camino-3-suave", texto: "text-camino-3-texto", sobreFuerte: "text-texto" },
};
