import { readFileSync } from "node:fs";
import { join } from "node:path";
import Papa from "papaparse";
import { describe, expect, it } from "vitest";
import type { Perfil, Recomendacion } from "../lib/contratos";

// Guardas de la Fase 0: los datos del sponsor están completos y los mocks no inventan carreras.
const leerCsv = (archivo: string) =>
  Papa.parse<Record<string, string>>(readFileSync(join(__dirname, "..", "data", archivo), "utf8").replace(/^﻿/, ""), {
    header: true,
    skipEmptyLines: true,
  }).data;

const carreras = leerCsv("manantial-carreras.csv");
const perfiles = leerCsv("manantial-perfiles.csv");
const etiquetas = new Set(carreras.flatMap((c) => c.intereses_afines.split(";").map((t) => t.trim())));

describe("datos del sponsor", () => {
  it("tiene 40 carreras y los perfiles P01 a P10", () => {
    expect(carreras).toHaveLength(40);
    expect(perfiles.map((p) => p.id)).toEqual(["P01", "P02", "P03", "P04", "P05", "P06", "P07", "P08", "P09", "P10"]);
  });
});

describe("mocks de P01", () => {
  const perfil = JSON.parse(readFileSync(join(__dirname, "..", "mocks", "perfil-P01.json"), "utf8")) as Perfil;
  const recs = JSON.parse(readFileSync(join(__dirname, "..", "mocks", "recomendaciones-P01.json"), "utf8")) as Recomendacion[];

  it("usa solo etiquetas de la lista cerrada", () => {
    perfil.intereses.forEach((t) => expect(etiquetas.has(t)).toBe(true));
  });

  it("recomienda solo carreras del CSV, ordenadas y con puntaje = suma del desglose", () => {
    const ids = new Set(carreras.map((c) => c.id));
    recs.forEach((r) => {
      expect(ids.has(r.carreraId)).toBe(true);
      const d = r.desglose;
      expect(d.intereses + d.notas + d.preferencias + d.preocupacion).toBe(r.puntaje);
    });
    expect([...recs].sort((a, b) => b.puntaje - a.puntaje)).toEqual(recs);
    expect(recs.some((r) => r.nombre === "Desarrollo de Software")).toBe(true);
  });
});
