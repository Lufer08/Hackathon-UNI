import { describe, expect, it } from "vitest";
import { cargarCarreras, obtenerEtiquetas } from "../lib/motor";

describe("cargarCarreras", () => {
  const carreras = cargarCarreras();

  it("da 40 carreras con ids únicos C01 a C40", () => {
    expect(carreras).toHaveLength(40);
    expect(new Set(carreras.map((c) => c.id)).size).toBe(40);
    expect(carreras[0].id).toBe("C01");
    expect(carreras[39].id).toBe("C40");
  });

  it("C27 es Desarrollo de Software, programa técnico de 3 años", () => {
    const c27 = carreras.find((c) => c.id === "C27");
    expect(c27).toMatchObject({
      nombre: "Desarrollo de Software",
      tipo: "Programa técnico",
      duracionAnios: 3,
      pensionMin: 0,
      pensionMax: 900,
      cursosRelacionados: ["Matemática", "Inglés"],
      interesesAfines: ["programar", "crear aplicaciones"],
    });
  });

  it("separa las listas y deja números en duración y pensiones", () => {
    carreras.forEach((c) => {
      expect(c.duracionAnios).toBeGreaterThan(0);
      expect(c.pensionMin).toBeLessThanOrEqual(c.pensionMax);
      [c.requisitos, c.interesesAfines, c.salidasLaborales].forEach((l) => {
        expect(l.length).toBeGreaterThan(0);
        l.forEach((v) => expect(v).toBe(v.trim()));
      });
    });
  });

  it("no deja BOM en el primer id", () => {
    expect(carreras[0].id.charCodeAt(0)).toBe("C".charCodeAt(0));
  });
});

describe("obtenerEtiquetas", () => {
  const etiquetas = obtenerEtiquetas();

  it("da etiquetas únicas, sin espacios sobrantes", () => {
    expect(new Set(etiquetas).size).toBe(etiquetas.length);
    etiquetas.forEach((t) => expect(t).toBe(t.trim()));
    expect(etiquetas).toEqual(expect.arrayContaining(["programar", "tecnología", "salud", "ayudar a personas"]));
  });

  it("incluye todas las etiquetas de intereses_afines", () => {
    const set = new Set(etiquetas);
    cargarCarreras().forEach((c) => c.interesesAfines.forEach((t) => expect(set.has(t)).toBe(true)));
  });
});
