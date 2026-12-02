// POST /api/chat · ChatRequest → ChatResponse (HU-04). El historial llega del navegador; el servidor no guarda nada.
import { dentroDelLimite, respuestaLimite } from "../../../lib/limite";
import type { ChatResponse, MensajeChat } from "../../../lib/contratos";
import { turnoConversacion } from "../../../lib/agente/conversacion";

export async function POST(request: Request) {
  if (!dentroDelLimite(request)) return respuestaLimite();
  let cuerpo: { mensajes?: unknown } | null;
  try {
    cuerpo = (await request.json()) as { mensajes?: unknown };
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON." }, { status: 400 });
  }
  if (!Array.isArray(cuerpo?.mensajes)) return Response.json({ error: "Falta mensajes." }, { status: 400 });
  const mensajes = (cuerpo.mensajes as Partial<MensajeChat>[])
    .filter((m) => (m?.rol === "estudiante" || m?.rol === "rumbo") && typeof m.texto === "string" && m.texto.trim())
    .map((m) => ({ rol: m.rol!, texto: m.texto!.trim().slice(0, 600) }));
  const { fuente, ...respuesta } = await turnoConversacion(mensajes);
  return Response.json(respuesta satisfies ChatResponse, { headers: { "x-rumbo-fuente": fuente } });
}
