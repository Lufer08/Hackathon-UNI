// Escenarios "¿Y si…?" (HU-31, HU-32): cambios hipotéticos sobre el perfil. Puro y sin fs: lo usan el simulador
// (cliente), la ruta /api/simular y las herramientas del agente de dudas.
import { z } from "zod";
import type { Perfil, Preocupacion } from "./contratos";

export const PREOCUPACIONES_ESCENARIO = [
  "costo",
  "duracion",
  "familia",
  "mudanza",
  "elegir_mal",
  "notas",
  "no_existe_en_ciudad",
  "indecision",
] as const satisfies readonly Preocupacion[];

export const cambiosEscenario = z.object({
  preocupacion: z.enum([...PREOCUPACIONES_ESCENARIO, "ninguna"]).optional(),
  duracion: z.enum(["corta", "larga", "indiferente"]).optional(),
  tipo: z.enum(["tecnico", "universidad", "indiferente"]).optional(),
  ciudad: z.string().max(40).optional(),
});

export type CambiosEscenario = z.infer<typeof cambiosEscenario>;

/** Perfil con los cambios aplicados. No modifica el original. */
export function perfilConCambios(perfil: Perfil, cambios: CambiosEscenario): Perfil {
  const p: Perfil = { ...perfil, preferencias: { ...perfil.preferencias } };
  if (cambios.preocupacion) {
    p.preocupaciones = cambios.preocupacion === "ninguna" ? [] : [cambios.preocupacion];
    delete p.preocupacionTexto;
  }
  if (cambios.duracion) {
    p.preferencias.duracion = cambios.duracion;
    delete p.preferenciaTexto;
  }
  if (cambios.tipo) {
    p.preferencias.tipo = cambios.tipo;
    delete p.preferenciaTexto;
  }
  if (cambios.ciudad?.trim()) p.ciudad = cambios.ciudad.trim();
  return p;
}

export const hayCambios = (c: CambiosEscenario) => Object.values(c).some((v) => v !== undefined && v !== "");
