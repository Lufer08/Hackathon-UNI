import { describe, expect, it } from "vitest";
import { respuestaSinModelo } from "../lib/agente/dudas";
import {
  buscarCarreras,
  carreraMencionada,
  compararCarrera,
  encontrarCarrera,
  herramientasDudas,
  simularEscenario,
} from "../lib/agente/herramientas";
import { perfilConCambios } from "../lib/escenario";
import { cargarCarreras, perfilEjemplo, recomendar, verCarrera } from "../lib/motor";

const P01 = perfilEjemplo("P01")!;
const P02 = perfilEjemplo("P02")!;
const C27 = verCarrera("C27")!;
const C12 = verCarrera("C12")!;
const ids = new Set(cargarCarreras().map((c) => c.id));

describe("HU-31 · herramientas del agente de dudas", () => {
  it("encuentra carreras por id, nombre exacto, sin tildes o aproximado", () => {
    expect(encontrarCarrera("C01")?.id).toBe("C01");
    expect(encontrarCarrera("enfermeria tecnica")?.id).toBe("C34");
    expect(encontrarCarrera("Enfermería")?.id).toBe("C12");
    expect(encontrarCarrera("ingenieria de sistemas")?.id).toBe("C01");
    expect(encontrarCarrera("astronauta")).toBeNull();
  });

  it("compara con datos del CSV y el puntaje del motor para el perfil", () => {
    const r = compararCarrera(C27, P01, "Ingeniería de Sistemas");
    expect(r.encontrada).toBe(true);
    if (!r.encontrada) return;
    expect(r.otra.id).toBe("C01");
    expect(r.elegida.puntajeParaTi).toBeGreaterThan(r.otra.puntajeParaTi);
    expect(r.otra.duracionAnios).toBe(5);
    expect(compararCarrera(C27, P01, "Piloto de aviones").encontrada).toBe(false);
  });

  it("busca solo carreras del CSV que cumplen los filtros, sin la elegida", () => {
    const { carreras } = buscarCarreras(C12, P02, { area: "Salud", duracionMaximaAnios: 3 });
    expect(carreras.map((c) => c.id)).toEqual(["C34"]);
    const publicas = buscarCarreras(C27, P01, { conOpcionPublica: true, tipo: "tecnico" }).carreras;
    expect(publicas.length).toBeGreaterThan(0);
    publicas.forEach((c) => {
      expect(ids.has(c.id)).toBe(true);
      expect(c.id).not.toBe("C27");
      expect(c.pensionMensualReferencial.min).toBe(0);
    });
    expect(buscarCarreras(C27, P01, { area: "Astronomía" }).carreras).toEqual([]);
  });

  it("simula escenarios con el motor sin cambiar el perfil original", () => {
    const sinCosto = perfilConCambios(P01, { preocupacion: "ninguna" });
    expect(sinCosto.preocupaciones).toEqual([]);
    expect(P01.preocupaciones).toEqual(["costo"]);
    const s = simularEscenario(C27, P01, { tipo: "universidad", duracion: "larga" });
    expect(s.caminosAhora.map((c) => c.id)).toEqual(recomendar(P01).map((r) => r.carreraId));
    expect(s.caminosConElCambio).toHaveLength(3);
    expect(s.caminoElegido.puntajeConElCambio).toBeLessThan(s.caminoElegido.puntajeAhora);
  });

  it("anota cada consulta en palabras simples, sin repetir", async () => {
    const consultas: string[] = [];
    const h = herramientasDudas(C27, P01, consultas);
    const opciones = { toolCallId: "t", messages: [] } as never;
    await h.compararCarrera.execute!({ carrera: "C01" }, opciones);
    await h.compararCarrera.execute!({ carrera: "C01" }, opciones);
    await h.becas.execute!({}, opciones);
    expect(consultas).toEqual(["Comparó con Ingeniería de Sistemas", "Revisó Beca 18"]);
  });

  it("sin modelo, compara cuando la pregunta nombra otra carrera de la base", () => {
    expect(carreraMencionada("¿Y si mejor estudio Ingeniería de Sistemas?", "C27")?.id).toBe("C01");
    expect(carreraMencionada("¿Cuánto cuesta estudiarla?", "C27")).toBeNull();
    const r = respuestaSinModelo(C27, "¿y si mejor estudio ingeniería de sistemas?", P01);
    expect(r.respuesta).toMatch(/Ingeniería de Sistemas/);
    expect(r.respuesta).toMatch(/de 100/);
    expect(r.consultas).toEqual(["Comparó con Ingeniería de Sistemas"]);
  });
});
