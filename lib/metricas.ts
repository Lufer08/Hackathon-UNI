// HU-38 (D-024) · Medición anónima: contadores por día y por evento de una lista cerrada, en Upstash Redis
// por su API REST (fetch, sin dependencias). No se guarda IP, ids, texto ni perfil. Sin variables, no mide nada.
// Solo servidor.

export const EVENTOS = [
  "conversacion_inicio",
  "perfil_listo",
  "ejemplo_usado",
  "caminos_vistos",
  "simulador_usado",
  "detalle_visto",
  "duda_enviada",
  "resumen_familia",
  "ruta_vista",
  "codigo_copiado",
  "util_si",
  "util_algo",
  "util_no",
] as const;

export type Evento = (typeof EVENTOS)[number];

export const esEvento = (v: unknown): v is Evento => typeof v === "string" && (EVENTOS as readonly string[]).includes(v);

function conexion(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

export const medicionActiva = () => conexion() !== null;

/** 'AAAA-MM-DD' en hora de Lima. */
export function diaLima(fecha = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima", year: "numeric", month: "2-digit", day: "2-digit" }).format(fecha);
}

const clave = (dia: string, evento: Evento) => `rumbo:ev:${dia}:${evento}`;
const UN_ANIO = 60 * 60 * 24 * 400;

async function pipeline(comandos: (string | number)[][]): Promise<{ result?: unknown }[] | null> {
  const c = conexion();
  if (!c) return null;
  const r = await fetch(`${c.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(comandos),
    signal: AbortSignal.timeout(3000),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`Upstash ${r.status}`);
  return (await r.json()) as { result?: unknown }[];
}

/** Suma 1 al contador del evento de hoy. Nunca lanza: medir no puede romper la app. */
export async function registrar(evento: Evento): Promise<boolean> {
  try {
    const k = clave(diaLima(), evento);
    return (await pipeline([["INCR", k], ["EXPIRE", k, UN_ANIO]])) !== null;
  } catch (error) {
    console.error("metricas:", (error as Error).message);
    return false;
  }
}

export type Totales = Record<Evento, number>;

/** Totales de los últimos `dias` días (incluye hoy). null si la medición está apagada o falla. */
export async function totales(dias = 30, hoy = new Date()): Promise<Totales | null> {
  try {
    const fechas = Array.from({ length: dias }, (_, i) => diaLima(new Date(hoy.getTime() - i * 86_400_000)));
    const claves = fechas.flatMap((d) => EVENTOS.map((e) => clave(d, e)));
    const r = await pipeline([["MGET", ...claves]]);
    if (!r) return null;
    const valores = (r[0]?.result as (string | null)[] | undefined) ?? [];
    const suma = Object.fromEntries(EVENTOS.map((e) => [e, 0])) as Totales;
    claves.forEach((_, i) => {
      suma[EVENTOS[i % EVENTOS.length]] += Number(valores[i] ?? 0) || 0;
    });
    return suma;
  } catch (error) {
    console.error("metricas:", (error as Error).message);
    return null;
  }
}
