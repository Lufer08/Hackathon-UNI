// POST /api/evento · { evento } → 204 (HU-38, D-024). Solo suma un contador anónimo por día; no guarda IP, ids ni texto.
import { esEvento, registrar } from "../../../lib/metricas";

export async function POST(request: Request) {
  let cuerpo: { evento?: unknown } | null;
  try {
    cuerpo = JSON.parse(await request.text());
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON." }, { status: 400 });
  }
  if (!esEvento(cuerpo?.evento)) return Response.json({ error: "Evento desconocido." }, { status: 400 });
  await registrar(cuerpo.evento);
  return new Response(null, { status: 204 });
}
