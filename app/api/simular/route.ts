// POST /api/simular · { perfil, cambios } → Simulacion (HU-32, simulador "¿Y si…?"). Sin modelo y sin guardar nada.
import { cambiosEscenario } from "../../../lib/escenario";
import { esPerfil, simular, validarPerfil } from "../../../lib/motor";

export async function POST(request: Request) {
  let cuerpo: { perfil?: unknown; cambios?: unknown } | null;
  try {
    cuerpo = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON." }, { status: 400 });
  }
  if (!esPerfil(cuerpo?.perfil) || validarPerfil(cuerpo.perfil).length) {
    return Response.json({ error: "Falta un perfil válido." }, { status: 400 });
  }
  const cambios = cambiosEscenario.safeParse(cuerpo?.cambios ?? {});
  if (!cambios.success) return Response.json({ error: "Cambios inválidos." }, { status: 400 });
  return Response.json(simular(cuerpo.perfil, cambios.data));
}
