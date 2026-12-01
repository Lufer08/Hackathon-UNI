import { describe, expect, it } from "vitest";
import type { Perfil } from "../lib/contratos";
import { cargarCarreras, PESOS_POR_DEFECTO, perfilEjemplo, perfilesEjemplo, puntuarTodas, recomendar } from "../lib/motor";

const P01 = perfilEjemplo("P01")!;
const P02 = perfilEjemplo("P02")!;
const ids = (recs: { carreraId: string }[]) => recs.map((r) => r.carreraId);

describe("motor de puntaje", () => {
  it("puntaje entero de 0 a 100 igual a la suma del desglose, sin pasar los pesos", () => {
    perfilesEjemplo().forEach((p) =>
      puntuarTodas(p).forEach((r) => {
        const d = r.desglose;
        expect(r.puntaje).toBe(d.intereses + d.notas + d.preferencias + d.preocupacion);
        expect(Number.isInteger(r.puntaje)).toBe(true);
        expect(r.puntaje).toBeGreaterThanOrEqual(0);
        expect(r.puntaje).toBeLessThanOrEqual(100);
        (Object.keys(d) as (keyof typeof d)[]).forEach((k) => expect(d[k]).toBeLessThanOrEqual(PESOS_POR_DEFECTO[k]));
      }),
    );
  });

  it("puntúa las 40 carreras del CSV, ordenadas de mayor a menor", () => {
    const todas = puntuarTodas(P01);
    expect(new Set(ids(todas))).toEqual(new Set(ids(cargarCarreras().map((c) => ({ carreraId: c.id })))));
    expect([...todas].sort((a, b) => b.puntaje - a.puntaje).map((r) => r.puntaje)).toEqual(todas.map((r) => r.puntaje));
  });

  it("devuelve 3 por defecto o los que se pidan", () => {
    expect(recomendar(P01)).toHaveLength(3);
    expect(recomendar(P01, 5)).toHaveLength(5);
  });

  it("los pesos son configurables", () => {
    const soloIntereses = { intereses: 100, notas: 0, preferencias: 0, preocupacion: 0 };
    recomendar(P01, 40, soloIntereses).forEach((r) => expect(r.puntaje).toBe(r.desglose.intereses));
  });

  it("sin notas usa un valor neutro y no inventa motivos de notas", () => {
    const sinNotas: Perfil = { ...P01, notas: {} };
    const [r] = recomendar(sinNotas);
    expect(r.desglose.notas).toBe(Math.round(PESOS_POR_DEFECTO.notas / 2));
    expect(r.motivos.some((m) => /curso/.test(m))).toBe(false);
  });
});

describe("P01 · Lima · programar · carrera corta · le preocupa el costo", () => {
  const top = recomendar(P01);

  it("tiene Desarrollo de Software (C27) en su top 3", () => {
    expect(ids(top)).toContain("C27");
  });

  it("explica C27 con hechos de los 4 factores", () => {
    const c27 = top.find((r) => r.carreraId === "C27")!;
    expect(c27.motivos).toEqual([
      "interés 'programar' coincide",
      "AD en Matemática y A en Inglés, cursos relacionados",
      "dura 3 años: preferías una carrera corta",
      "pensión desde S/ 0: te preocupa el costo",
    ]);
    expect(c27.datos).toMatchObject({ tipo: "Programa técnico", duracionAnios: 3, pensionMin: 0, pensionMax: 900 });
  });
});

describe("P02 · Arequipa · salud · le preocupa una carrera larga", () => {
  const top = recomendar(P02);

  it("compara Enfermería (C12) con Enfermería Técnica (C34) en su top 3", () => {
    expect(ids(top)).toEqual(expect.arrayContaining(["C12", "C34"]));
  });

  it("la preocupación por la duración favorece a la técnica de 3 años", () => {
    const c34 = top.find((r) => r.carreraId === "C34")!;
    const c12 = top.find((r) => r.carreraId === "C12")!;
    expect(c34.desglose.preocupacion).toBeGreaterThan(c12.desglose.preocupacion);
    expect(c12.motivos).toContain("es carrera universitaria, como preferías");
  });
});
