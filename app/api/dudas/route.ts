// POST /api/dudas · DudasRequest → DudasResponse (HU-13). También el resumen para papás a pedido (D-006, D-007).
// Valida el carreraId contra el CSV antes de responder. No guarda nada: el historial llega del navegador.
import { dentroDelLimite, respuestaLimite } from "../../../lib/limite";
import type { DudasRequest, DudasResponse } from "../../../lib/contratos";
import { responderDuda } from "../../../lib/agente/dudas";

export async function POST(request: Request) {
  if (!dentroDelLimite(request)) return respuestaLimite();
  let cuerpo: Partial<DudasRequest> | null;
  try {
    cuerpo = (await request.json()) as Partial<DudasRequest>;
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON." }, { status: 400 });
  }
  const pregunta = typeof cuerpo?.pregunta === "string" ? cuerpo.pregunta.trim().slice(0, 500) : "";
  if (!cuerpo?.carreraId || !pregunta || !cuerpo.perfil || typeof cuerpo.perfil.ciudad !== "string") {
    return Response.json({ error: "Faltan carreraId, pregunta o perfil." }, { status: 400 });
  }
  const historial = Array.isArray(cuerpo.historial)
    ? cuerpo.historial.filter((m) => (m?.rol === "estudiante" || m?.rol === "rumbo") && typeof m.texto === "string")
    : [];
  const resultado = await responderDuda({ carreraId: cuerpo.carreraId, pregunta, perfil: cuerpo.perfil, historial });
  if (!resultado) return Response.json({ error: `No existe la carrera ${cuerpo.carreraId}.` }, { status: 404 });
  const { fuente, ...respuesta } = resultado;
  return Response.json(respuesta satisfies DudasResponse, { headers: { "x-rumbo-fuente": fuente } });
}
