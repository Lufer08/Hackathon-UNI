import { describe, expect, it } from "vitest";
import { GET as perfiles } from "../app/api/perfiles/route";
import { POST as recomendarRuta } from "../app/api/recomendar/route";
import type { Perfil, Recomendacion } from "../lib/contratos";
import { perfilEjemplo, recomendar } from "../lib/motor";

const post = (cuerpo: unknown) =>
  recomendarRuta(new Request("http://x/api/recomendar", { method: "POST", body: JSON.stringify(cuerpo) }));

describe("GET /api/perfiles", () => {
  it("sin id devuelve los 10 perfiles de ejemplo", async () => {
    const r = await perfiles(new Request("http://x/api/perfiles"));
    const lista = (await r.json()) as Perfil[];
    expect(lista.map((p) => p.id)).toEqual(["P01", "P02", "P03", "P04", "P05", "P06", "P07", "P08", "P09", "P10"]);
  });
  it("con id devuelve ese perfil normalizado y 404 si no existe", async () => {
    const r = await perfiles(new Request("http://x/api/perfiles?id=p01"));
    expect(await r.json()).toEqual(perfilEjemplo("P01"));
    expect((await perfiles(new Request("http://x/api/perfiles?id=P99"))).status).toBe(404);
  });
});

describe("POST /api/recomendar", () => {
  it("con P01 devuelve el mismo top 3 que el motor", async () => {
    const p01 = perfilEjemplo("P01")!;
    const r = await post({ perfil: p01 });
    expect(r.status).toBe(200);
    const recs = (await r.json()) as Recomendacion[];
    expect(recs).toHaveLength(3);
    expect(recs).toEqual(recomendar(p01));
  });
  it("rechaza cuerpos inválidos o etiquetas fuera de la lista cerrada", async () => {
    expect((await post({})).status).toBe(400);
    const malo = { ...perfilEjemplo("P01")!, intereses: ["astronautas inventados"] };
    const r = await post({ perfil: malo });
    expect(r.status).toBe(400);
    expect(((await r.json()) as { detalles: string[] }).detalles[0]).toMatch(/lista cerrada/);
  });
});
