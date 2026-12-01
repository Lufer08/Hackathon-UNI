// GET /api/perfiles?id=P01 · Perfil normalizado (o Perfil[] sin id) de data/manantial-perfiles.csv.
// Solo perfiles ficticios del sponsor; nunca datos reales de menores.
import { perfilEjemplo, perfilesEjemplo } from "../../../lib/motor";

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json(perfilesEjemplo());
  const perfil = perfilEjemplo(id);
  if (!perfil) return Response.json({ error: `No existe el perfil ${id}.` }, { status: 404 });
  return Response.json(perfil);
}
