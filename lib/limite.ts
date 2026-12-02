// HU-41 (D-024) · Límite de uso por IP para las rutas que llaman al modelo, para cuidar la capa gratuita.
// Vive SOLO en la memoria de la instancia: la IP no se guarda en ningún lado y se olvida al pasar la ventana.

const VENTANA_MS = 60_000;
export const MAXIMO_POR_MINUTO = Number(process.env.LIMITE_POR_MINUTO) || 30;

const conteos = new Map<string, { n: number; desde: number }>();

const ipDe = (request: Request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || null;

/** true si la petición puede seguir; false si esa IP pasó el máximo en el último minuto. */
export function dentroDelLimite(request: Request, ahora = Date.now()): boolean {
  if (conteos.size > 5_000) for (const [k, v] of conteos) if (ahora - v.desde > VENTANA_MS) conteos.delete(k);
  const ip = ipDe(request);
  // Sin IP (servidor local o pruebas) no hay límite: en Vercel siempre llega x-forwarded-for.
  if (!ip) return true;
  const c = conteos.get(ip);
  if (!c || ahora - c.desde > VENTANA_MS) {
    conteos.set(ip, { n: 1, desde: ahora });
    return true;
  }
  c.n++;
  return c.n <= MAXIMO_POR_MINUTO;
}

export const respuestaLimite = () =>
  Response.json(
    { error: "Vas muy rápido. Espera un minuto y vuelve a intentarlo." },
    { status: 429, headers: { "Retry-After": "60" } },
  );

/** Solo para pruebas. */
export const reiniciarLimite = () => conteos.clear();
