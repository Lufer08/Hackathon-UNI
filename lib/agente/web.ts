// Búsqueda web actualizada (D-020). Solo Gemini usa Google Search; si no está disponible,
// la conversación continúa con la biblioteca local y el respaldo Groq/plan B.
import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import type { FuenteChat } from "../contratos";
import { modoOffline } from "./modelo";

const sinTildes = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Solo busca cuando el estudiante pide datos que pueden cambiar con el tiempo. */
export function debeBuscarWeb(texto: string): boolean {
  if (process.env.BUSQUEDA_WEB === "0") return false;
  const t = sinTildes(texto);
  const pideRespuesta = /[?¿]|\b(busca|dime|quiero saber|cual|cuando|cuanto|donde|como)\b/.test(t);
  const datoCambiante = /\b(actual|actualmente|hoy|este ano|202[0-9]|universidad|universidades|instituto|institutos|beca|pronabec|convocatoria|admision|examen|pension|costo|precio|licenciada|sunedu|sueldo|salario|demanda laboral|donde estudiar)\b/.test(t);
  return pideRespuesta && datoCambiante;
}

export interface ResultadoWeb {
  texto: string;
  fuentes: FuenteChat[];
}

export function ocultarDatosSensibles(texto: string): string {
  return texto
    .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, "[correo omitido]")
    .replace(/(?:\+?51\s*)?(?:9\d{8}|\d{3}[\s-]\d{3}[\s-]\d{3})/g, "[teléfono omitido]")
    .replace(/\b\d{8}\b/g, "[documento omitido]")
    .replace(/\b(?:me llamo|mi nombre es)\s+[\p{L}]+(?:\s+[\p{L}]+){0,3}/giu, "[nombre omitido]");
}

function fuenteHttp(fuente: { sourceType: string; url?: string; title?: string }): FuenteChat[] {
  if (fuente.sourceType !== "url" || !fuente.url) return [];
  try {
    const url = new URL(fuente.url);
    if (url.protocol !== "https:" && url.protocol !== "http:") return [];
    return [{ titulo: (fuente.title?.trim() || url.hostname).slice(0, 80), url: url.toString() }];
  } catch {
    return [];
  }
}

export async function buscarWeb(consulta: string): Promise<ResultadoWeb | null> {
  if (!debeBuscarWeb(consulta) || modoOffline() || !process.env.GOOGLE_GENERATIVE_AI_API_KEY) return null;
  try {
    const consultaSegura = ocultarDatosSensibles(consulta).slice(0, 500);
    const resultado = await generateText({
      model: google(process.env.MODELO_GEMINI_BUSQUEDA || process.env.MODELO_GEMINI || "gemini-3.5-flash-lite"),
      abortSignal: AbortSignal.timeout(Number(process.env.BUSQUEDA_WEB_ESPERA_MS) || 9000),
      maxRetries: 0,
      tools: { google_search: google.tools.googleSearch({}) },
      prompt: `Busca información actualizada para responder esta pregunta de orientación vocacional en Perú: "${consultaSegura}".
Prioriza SUNEDU, PRONABEC, gob.pe, MTPE/Mi Carrera y páginas oficiales de universidades o institutos.
Resume solo datos verificables en máximo 900 caracteres. Incluye fechas cuando sean relevantes. Si no hay una fuente oficial suficiente, dilo claramente. No solicites ni repitas datos personales.`,
    });
    const fuentes: FuenteChat[] = resultado.sources
      .flatMap(fuenteHttp)
      .filter((f, i, todas) => todas.findIndex((x) => x.url === f.url) === i)
      .slice(0, 5);
    return resultado.text.trim() ? { texto: resultado.text.trim(), fuentes } : null;
  } catch (error) {
    console.error("busqueda-web:", (error as Error)?.message ?? error);
    return null;
  }
}
