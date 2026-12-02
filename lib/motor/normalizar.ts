// Perfiles del CSV → Perfil del contrato. Las tablas de mapeo son explícitas (D-011) y las usa también B.
import type { Nota, Perfil, Preocupacion } from "../contratos";
import { leerCsv, lista, obtenerEtiquetas } from "./csv";

const NOTAS: Nota[] = ["AD", "A", "B", "C"];
export const PREOCUPACIONES: Preocupacion[] = [
  "costo",
  "duracion",
  "familia",
  "mudanza",
  "elegir_mal",
  "notas",
  "no_existe_en_ciudad",
  "indecision",
];

/** Compara sin mayúsculas, tildes ni espacios sobrantes. */
const clave = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

/**
 * Intereses que no están en la lista cerrada → etiquetas que sí están (D-011).
 * Lista vacía = se descarta. Nunca se agrega una etiqueta nueva.
 */
export const MAPEO_INTERESES: Record<string, string[]> = {
  // De los perfiles del CSV
  videojuegos: ["tecnología", "programar"],
  música: ["creatividad"],
  videos: ["medios"],
  "varias cosas": [],
  // Sinónimos frecuentes en la conversación (B)
  programación: ["programar"],
  computadoras: ["tecnología"],
  computación: ["tecnología"],
  arte: ["creatividad"],
  dibujo: ["dibujar"],
  cocina: ["cocinar"],
  enseñanza: ["enseñar"],
  ayudar: ["ayudar a personas"],
  medicina: ["salud"],
  ecología: ["medio ambiente"],
  matemática: ["números"],
  matemáticas: ["números"],
  carros: ["autos"],
  robots: ["robótica"],
};

const mapeo = new Map(Object.entries(MAPEO_INTERESES).map(([k, v]) => [clave(k), v]));

/** Textos libres de intereses → solo etiquetas de la lista cerrada, sin duplicados. */
export function normalizarIntereses(textos: string[]): string[] {
  const etiquetas = new Map(obtenerEtiquetas().map((t) => [clave(t), t]));
  const salida = textos.flatMap((texto) => {
    const k = clave(texto);
    const directa = etiquetas.get(k);
    if (directa) return [directa];
    return mapeo.get(k) ?? [];
  });
  return [...new Set(salida)];
}

/** Columna 'preferencia' → preferencias del contrato. Lo que no se menciona queda "indiferente". */
export function normalizarPreferencia(texto: string): Perfil["preferencias"] {
  const t = clave(texto);
  return {
    duracion: /\bcorta\b/.test(t) ? "corta" : /\blarga\b/.test(t) ? "larga" : "indiferente",
    tipo: /tecnic/.test(t) ? "tecnico" : /universidad/.test(t) ? "universidad" : "indiferente",
  };
}

/** Reglas en orden: gana la primera que coincide ("el costo de mudarse" es mudanza, no costo). */
const REGLAS_PREOCUPACION: [RegExp, Preocupacion][] = [
  [/mudar|mudanza/, "mudanza"],
  [/no haya|no exist/, "no_existe_en_ciudad"],
  [/elegir mal|equivocar/, "elegir_mal"],
  [/larga|aguant|duracion/, "duracion"],
  [/familia|en casa|papas|padres/, "familia"],
  [/nota|rendimiento|letras/, "notas"],
  [/\bcar[ao]s?\b|pagar|pension|costo|plata|dinero/, "costo"],
  [/decidi|no se que|indecis/, "indecision"],
];

/** Columna 'preocupacion' → tipo de preocupación (lista vacía si no se reconoce). */
export function normalizarPreocupacion(texto: string): Preocupacion[] {
  const t = clave(texto);
  const regla = REGLAS_PREOCUPACION.find(([re]) => re.test(t));
  return regla ? [regla[1]] : [];
}

/** Errores de un Perfil contra la lista cerrada y los valores del contrato (vacío = válido). */
export function validarPerfil(perfil: Perfil): string[] {
  const etiquetas = new Set(obtenerEtiquetas());
  const errores: string[] = [];
  if (!perfil.ciudad) errores.push("falta la ciudad");
  if (!perfil.intereses.length) errores.push("no tiene intereses");
  perfil.intereses.forEach((t) => etiquetas.has(t) || errores.push(`interés fuera de la lista cerrada: "${t}"`));
  Object.entries(perfil.notas).forEach(([curso, n]) => NOTAS.includes(n) || errores.push(`nota inválida en ${curso}: "${n}"`));
  perfil.preocupaciones.forEach((p) => PREOCUPACIONES.includes(p) || errores.push(`preocupación desconocida: "${p}"`));
  return errores;
}

function aPerfil(fila: Record<string, string>): Perfil {
  const notas: Record<string, Nota> = {};
  Object.entries(fila)
    .filter(([col]) => col.startsWith("nota_"))
    .forEach(([col, valor]) => {
      if (!NOTAS.includes(valor as Nota)) throw new Error(`${fila.id}: nota inválida en ${col} ("${valor}")`);
      notas[col.slice("nota_".length)] = valor as Nota;
    });
  return {
    id: fila.id,
    edad: Number(fila.edad),
    grado: fila.grado,
    ciudad: fila.ciudad,
    intereses: normalizarIntereses(lista(fila.intereses)),
    fortalezas: lista(fila.fortalezas),
    notas,
    preferencias: normalizarPreferencia(fila.preferencia),
    preferenciaTexto: fila.preferencia,
    presupuestoMensual: Number(fila.presupuesto_mensual_soles),
    preocupaciones: normalizarPreocupacion(fila.preocupacion),
    preocupacionTexto: fila.preocupacion,
  };
}

let perfiles: Perfil[] | undefined;

/** P01 a P10 de data/manantial-perfiles.csv, normalizados. */
export function perfilesEjemplo(): Perfil[] {
  perfiles ??= leerCsv("manantial-perfiles.csv").map(aPerfil);
  return perfiles;
}

/** Un perfil de ejemplo por id ('P01'), o null si no existe. */
export function perfilEjemplo(id: string): Perfil | null {
  return perfilesEjemplo().find((p) => p.id === id.trim().toUpperCase()) ?? null;
}

/** Forma mínima de un Perfil que llega por una ruta /api (antes de validarPerfil). */
export function esPerfil(valor: unknown): valor is Perfil {
  if (!valor || typeof valor !== "object") return false;
  const p = valor as Partial<Perfil>;
  return (
    typeof p.ciudad === "string" &&
    Array.isArray(p.intereses) &&
    Array.isArray(p.fortalezas) &&
    typeof p.notas === "object" &&
    p.notas !== null &&
    typeof p.preferencias === "object" &&
    p.preferencias !== null &&
    Array.isArray(p.preocupaciones)
  );
}
