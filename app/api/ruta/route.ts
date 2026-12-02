// POST /api/ruta · { carreraId, perfil } → HojaDeRuta (HU-34). Sin modelo y sin guardar nada.
import { esPerfil, hojaDeRuta, validarPerfil } from "../../../lib/motor";

export async function POST(request: Request) {
  let cuerpo: { carreraId?: unknown; perfil?: unknown } | null;
  try {
    cuerpo = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON." }, { status: 400 });
  }
  if (typeof cuerpo?.carreraId !== "string" || !esPerfil(cuerpo.perfil) || validarPerfil(cuerpo.perfil).length) {
    return Response.json({ error: "Faltan carreraId o un perfil válido." }, { status: 400 });
  }
  const ruta = hojaDeRuta(cuerpo.carreraId, cuerpo.perfil);
  if (!ruta) return Response.json({ error: `No existe la carrera ${cuerpo.carreraId}.` }, { status: 404 });
  return Response.json(ruta);
}
