// Cliente del modelo con respaldo (D-002): Gemini (principal) → Groq (respaldo) → plan B sin IA.
// Solo servidor: las claves viven en variables de entorno (.env.local y Vercel), nunca en el código.
import { google } from "@ai-sdk/google";
import { groq } from "@ai-sdk/groq";
import type { LanguageModel } from "ai";

/** Proveedores en orden de preferencia. Los ids se pueden cambiar por entorno sin tocar código. */
export function proveedores(): { nombre: string; modelo: () => LanguageModel; disponible: boolean }[] {
  return [
    {
      nombre: "gemini",
      modelo: () => google(process.env.MODELO_GEMINI || "gemini-3.5-flash-lite"),
      disponible: Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY),
    },
    {
      nombre: "groq",
      modelo: () => groq(process.env.MODELO_GROQ || "openai/gpt-oss-120b"),
      disponible: Boolean(process.env.GROQ_API_KEY),
    },
  ];
}

/** Ningún proveedor respondió (o DEMO_OFFLINE=1): quien llama usa las respuestas guardadas / el plan B. */
export class SinModeloError extends Error {
  constructor(public readonly causas: string[]) {
    super(`Sin modelo disponible: ${causas.join(" · ") || "modo offline"}`);
    this.name = "SinModeloError";
  }
}

export const modoOffline = () => process.env.DEMO_OFFLINE === "1";

/** true si el error es un límite de uso (429) del proveedor. */
export function esLimite(error: unknown): boolean {
  const e = error as { statusCode?: number; lastError?: { statusCode?: number }; message?: string } | null;
  return e?.statusCode === 429 || e?.lastError?.statusCode === 429 || /429|quota|rate limit/i.test(e?.message ?? "");
}

/** Tiempo máximo por proveedor antes de pasar al siguiente (la demo no puede quedarse colgada). */
const ESPERA_MS = Number(process.env.MODELO_ESPERA_MS) || 15000;

/**
 * Ejecuta `llamar` con cada proveedor disponible hasta que uno responda.
 * Ante error, límite (429) o demora pasa al siguiente; si ninguno responde lanza SinModeloError.
 */
export async function conRespaldo<T>(
  llamar: (modelo: LanguageModel, señal: AbortSignal) => Promise<T>,
): Promise<{ resultado: T; proveedor: string }> {
  if (modoOffline()) throw new SinModeloError(["DEMO_OFFLINE=1"]);
  const causas: string[] = [];
  for (const p of proveedores()) {
    if (!p.disponible) {
      causas.push(`${p.nombre}: sin clave`);
      continue;
    }
    try {
      const resultado = await llamar(p.modelo(), AbortSignal.timeout(ESPERA_MS));
      return { resultado, proveedor: p.nombre };
    } catch (error) {
      causas.push(`${p.nombre}: ${esLimite(error) ? "límite 429" : ((error as Error)?.message ?? "error").slice(0, 120)}`);
    }
  }
  throw new SinModeloError(causas);
}
