// POST /api/recomendar · RecomendarRequest → RecomendarResponse (top 3 primero).
// No usa el modelo: siempre responde el motor (HU-23), así funciona aunque la IA esté caída.
import type { Perfil, RecomendarResponse } from "../../../lib/contratos";
import { recomendar, validarPerfil } from "../../../lib/motor";

function esPerfil(valor: unknown): valor is Perfil {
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

export async function POST(request: Request) {
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON." }, { status: 400 });
  }
  const perfil = (cuerpo as { perfil?: unknown } | null)?.perfil;
  if (!esPerfil(perfil)) {
    return Response.json({ error: "Falta un perfil con el formato de lib/contratos.ts." }, { status: 400 });
  }
  const errores = validarPerfil(perfil);
  if (errores.length) {
    return Response.json({ error: "Perfil inválido.", detalles: errores }, { status: 400 });
  }
  const respuesta: RecomendarResponse = recomendar(perfil);
  return Response.json(respuesta);
}
