import { describe, expect, it } from "vitest";
import { POST as simularRuta } from "../app/api/simular/route";
import { hayCambios, perfilConCambios } from "../lib/escenario";
import { perfilEjemplo, recomendar, simular } from "../lib/motor";
import type { Simulacion } from "../lib/motor/simular";

const P01 = perfilEjemplo("P01")!;
const P04 = perfilEjemplo("P04")!;
const post = (cuerpo: unknown) => simularRuta(new Request("http://x/api/simular", { method: "POST", body: JSON.stringify(cuerpo) }));

describe("HU-32 · simulador ¿Y si…?", () => {
  it("sin cambios, los caminos son los mismos y no hay movimientos", () => {
    const s = simular(P01, {});
    expect(s.caminos.map((c) => c.recomendacion.carreraId)).toEqual(recomendar(P01).map((r) => r.carreraId));
    s.caminos.forEach((c, i) => {
      expect(c.puestoAntes).toBe(i + 1);
      expect(c.cambios).toEqual([]);
    });
    expect(s.salen).toEqual([]);
    expect(hayCambios({})).toBe(false);
  });

  it("P01 queriendo universidad larga: cambian los caminos y cada cambio sale del desglose", () => {
    const s = simular(P01, { tipo: "universidad", duracion: "larga" });
    expect(s.perfil.preferencias).toEqual({ duracion: "larga", tipo: "universidad" });
    expect(s.caminos.some((c) => c.puestoAntes === null)).toBe(true);
    expect(s.salen.length).toBeGreaterThan(0);
    const nuevo = s.caminos.find((c) => c.puestoAntes === null)!;
    expect(nuevo.recomendacion.puntaje).toBeGreaterThan(nuevo.puntajeAntes);
    expect(nuevo.cambios.join(" ")).toMatch(/Preferencias \+\d+/);
  });

  it("no modifica el perfil original", () => {
    const copia = structuredClone(P04);
    perfilConCambios(P04, { preocupacion: "ninguna", ciudad: "Lima" });
    simular(P04, { preocupacion: "costo" });
    expect(P04).toEqual(copia);
  });

  it("la ruta valida el perfil y los cambios", async () => {
    expect((await post({ perfil: P01, cambios: { preocupacion: "ninguna" } })).status).toBe(200);
    const s = (await (await post({ perfil: P01, cambios: { preocupacion: "ninguna" } })).json()) as Simulacion;
    expect(s.perfil.preocupaciones).toEqual([]);
    expect((await post({ perfil: { ciudad: "Lima" }, cambios: {} })).status).toBe(400);
    expect((await post({ perfil: P01, cambios: { preocupacion: "dinero" } })).status).toBe(400);
  });
});
