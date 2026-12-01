import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import type { Preocupacion } from "../lib/contratos";
import {
  MAPEO_INTERESES,
  normalizarIntereses,
  normalizarPreocupacion,
  obtenerEtiquetas,
  perfilEjemplo,
  perfilesEjemplo,
  validarPerfil,
} from "../lib/motor";

describe("perfilesEjemplo", () => {
  const perfiles = perfilesEjemplo();

  it("da P01 a P10 y todos validan", () => {
    expect(perfiles.map((p) => p.id)).toEqual(["P01", "P02", "P03", "P04", "P05", "P06", "P07", "P08", "P09", "P10"]);
    perfiles.forEach((p) => expect(validarPerfil(p)).toEqual([]));
  });

  it("cada perfil tiene las 7 notas", () => {
    perfiles.forEach((p) => expect(Object.keys(p.notas)).toHaveLength(7));
  });

  it("P01 coincide con el mock", () => {
    const { _nota, ...mock } = JSON.parse(readFileSync(join(__dirname, "..", "mocks", "perfil-P01.json"), "utf8"));
    expect(_nota).toBeTypeOf("string");
    expect(perfilEjemplo("P01")).toEqual(mock);
  });

  it("P02 queda como universidad, preocupado por la duración", () => {
    expect(perfilEjemplo("P02")).toMatchObject({
      ciudad: "Arequipa",
      intereses: ["salud", "ayudar a personas", "deporte"],
      preferencias: { duracion: "indiferente", tipo: "universidad" },
      preocupaciones: ["duracion"],
    });
  });

  it("cada perfil tiene la preocupación de la tabla de la propuesta", () => {
    const esperado: Record<string, Preocupacion> = {
      P01: "costo",
      P02: "duracion",
      P03: "familia",
      P04: "mudanza",
      P05: "elegir_mal",
      P06: "notas",
      P07: "no_existe_en_ciudad",
      P08: "familia",
      P09: "costo",
      P10: "indecision",
    };
    perfiles.forEach((p) => expect(p.preocupaciones).toEqual([esperado[p.id!]]));
  });

  it("P06 prefiere programa técnico", () => {
    expect(perfilEjemplo("P06")?.preferencias.tipo).toBe("tecnico");
  });

  it("un id inexistente da null", () => {
    expect(perfilEjemplo("P99")).toBeNull();
  });
});

describe("mapeo de intereses (D-011)", () => {
  it("solo apunta a etiquetas de la lista cerrada", () => {
    const etiquetas = new Set(obtenerEtiquetas());
    Object.values(MAPEO_INTERESES)
      .flat()
      .forEach((t) => expect(etiquetas.has(t)).toBe(true));
  });

  it("mapea, descarta lo desconocido y tolera tildes y mayúsculas", () => {
    expect(normalizarIntereses(["Videojuegos", "varias cosas", "astronomía", "Tecnologia"])).toEqual([
      "tecnología",
      "programar",
    ]);
  });

  it("P10 conserva solo lo que se puede mapear", () => {
    expect(perfilEjemplo("P10")?.intereses).toEqual(["creatividad", "medios"]);
  });

  it("'el costo de mudarse' es mudanza, no costo", () => {
    expect(normalizarPreocupacion("el costo de mudarse")).toEqual(["mudanza"]);
  });
});
