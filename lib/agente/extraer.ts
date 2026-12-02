// Extracción del Perfil (HU-05): lo que devuelve el modelo se valida con zod y contra la lista cerrada del CSV.
// Las etiquetas que no están se mapean con la tabla de A (D-011) o se descartan. Nunca se inventa nada.
import { z } from "zod";
import type { ChatResponse, Nota, Perfil, Preocupacion } from "../contratos";
import { normalizarIntereses, normalizarPreocupacion, recomendar } from "../motor";
import { CURSOS } from "../../prompts/conversacion";

const NOTAS = ["AD", "A", "B", "C"] as const;
const PREOCUPACIONES = [
  "costo",
  "duracion",
  "familia",
  "mudanza",
  "elegir_mal",
  "notas",
  "no_existe_en_ciudad",
  "indecision",
] as const satisfies readonly Preocupacion[];

/** Lo que el modelo devuelve en cada turno de la conversación. */
export const esquemaTurno = z.object({
  respuesta: z.string().min(1),
  opciones: z.array(z.string()).max(6),
  multiple: z.boolean(),
  entendido: z.array(z.string()).max(4),
  perfil: z.object({
    intereses: z.array(z.string()),
    fortalezas: z.array(z.string()),
    notas: z.array(z.object({ curso: z.string(), nota: z.string() })),
    duracion: z.enum(["corta", "larga", "indiferente"]).nullable(),
    tipo: z.enum(["tecnico", "universidad", "indiferente"]).nullable(),
    ciudad: z.string().nullable(),
    preocupaciones: z.array(z.string()),
    preocupacionTexto: z.string().nullable(),
  }),
  listo: z.boolean(),
});
export type Turno = z.infer<typeof esquemaTurno>;
export type Borrador = Turno["perfil"];

const clave = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const CURSO_POR_CLAVE = new Map(CURSOS.map((c) => [clave(c), c]));
export const ALIAS_CURSO: Record<string, string> = {
  matematicas: "Matemática",
  mate: "Matemática",
  lenguaje: "Comunicación",
  ciencias: "Ciencia y Tecnología",
  "ciencia y ambiente": "Ciencia y Tecnología",
  sociales: "Ciencias Sociales",
  historia: "Ciencias Sociales",
  arte: "Arte y Cultura",
  ept: "Educación para el Trabajo",
};

/** Borrador del modelo → partes válidas del Perfil (solo lo que pasa la validación). */
export function limpiar(b: Borrador) {
  const notas: Record<string, Nota> = {};
  for (const { curso, nota } of b.notas) {
    const c = CURSO_POR_CLAVE.get(clave(curso)) ?? ALIAS_CURSO[clave(curso)];
    const n = nota.trim().toUpperCase();
    if (c && (NOTAS as readonly string[]).includes(n)) notas[c] = n as Nota;
  }
  const texto = b.preocupacionTexto?.trim() || null;
  const tipadas = b.preocupaciones.filter((p): p is Preocupacion => (PREOCUPACIONES as readonly string[]).includes(p));
  // Si el modelo no tipificó la preocupación, se usan las mismas reglas del motor sobre sus palabras.
  const preocupaciones = [...new Set(tipadas.length ? tipadas : texto ? normalizarPreocupacion(texto) : [])];
  return {
    intereses: normalizarIntereses(b.intereses),
    fortalezas: b.fortalezas.map((f) => f.trim()).filter(Boolean).slice(0, 5),
    notas,
    // Temer una carrera larga no es preferirla: el modelo a veces copia "larga" de la preocupación (eval HU-39, P02).
    duracion: b.duracion === "larga" && preocupaciones.includes("duracion") ? "indiferente" : b.duracion,
    tipo: b.tipo,
    // "lima" → "Lima": la ciudad se muestra y se compara con los datos de muestra.
    ciudad: b.ciudad?.trim() ? b.ciudad.trim().toLowerCase().replace(/(^|\s)\p{L}/gu, (l) => l.toUpperCase()) : null,
    preocupaciones,
    preocupacionTexto: texto,
  };
}

/** Qué partes del perfil ya se entendieron (panel "Lo que voy entendiendo de ti"). */
export function avance(l: ReturnType<typeof limpiar>): NonNullable<ChatResponse["avance"]> {
  return {
    intereses: l.intereses.length > 0,
    fortalezas: Object.keys(l.notas).length > 0 || l.fortalezas.length > 0,
    preferencias: l.duracion !== null && l.tipo !== null,
    preocupacion: l.preocupaciones.length > 0 || Boolean(l.preocupacionTexto),
  };
}

/**
 * Perfil final validado. `forzar` (tope de turnos) completa con "indiferente" lo que no se dijo,
 * pero nunca inventa intereses ni ciudad: sin ellos devuelve null y el agente repregunta.
 */
export function aPerfil(l: ReturnType<typeof limpiar>, forzar = false): Perfil | null {
  const a = avance(l);
  if (!l.intereses.length || !l.ciudad) return null;
  if (!forzar && !(a.fortalezas && a.preferencias && a.preocupacion)) return null;
  return {
    ciudad: l.ciudad,
    intereses: l.intereses,
    fortalezas: l.fortalezas,
    notas: l.notas,
    preferencias: { duracion: l.duracion ?? "indiferente", tipo: l.tipo ?? "indiferente" },
    preocupaciones: l.preocupaciones,
    ...(l.preocupacionTexto ? { preocupacionTexto: l.preocupacionTexto } : {}),
  };
}

/**
 * HU-33 (D-022): los 3 caminos del motor con lo entendido hasta ahora. Solo si ya hay intereses;
 * lo que falta cuenta como "indiferente" y no se muestra como perfil final.
 */
export function caminosProvisionales(l: ReturnType<typeof limpiar>): ChatResponse["caminosProvisionales"] {
  if (!l.intereses.length) return undefined;
  const perfil: Perfil = {
    ciudad: l.ciudad ?? "",
    intereses: l.intereses,
    fortalezas: l.fortalezas,
    notas: l.notas,
    preferencias: { duracion: l.duracion ?? "indiferente", tipo: l.tipo ?? "indiferente" },
    preocupaciones: l.preocupaciones,
  };
  return recomendar(perfil).map((r) => ({ carreraId: r.carreraId, nombre: r.nombre, puntaje: r.puntaje }));
}
