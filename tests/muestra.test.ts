import { describe, expect, it } from "vitest";
import estudiantesJson from "../data/muestra/estudiantes.json";
import infoJson from "../data/muestra/info-carreras.json";
import ciudadesJson from "../data/muestra/opciones-ciudad.json";
import universidadesJson from "../data/muestra/universidades.json";
import { cargarCarreras, estudiantesGuia, infoExtra, opcionesComparadas, perfilesEjemplo, recomendar } from "../lib/motor";

// T-A-07: los datos ficticios (D-005) solo usan carreras del CSV, llevan su marca y no parecen un ranking.
const carreras = cargarCarreras();
const ids = new Set(carreras.map((c) => c.id));
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const numeros = (texto: string) => (texto.match(/\d[\d ]*/g) ?? []).map((n) => Number(n.replace(/ /g, "")));
const todos = [...estudiantesJson, ...infoJson, ...ciudadesJson, ...universidadesJson];

describe("datos ficticios de data/muestra", () => {
  it("todo registro lleva esFicticio: true", () => {
    todos.forEach((r) => expect(r.esFicticio).toBe(true));
  });

  it("info-carreras cubre las 40 carreras del CSV, con sueldo y fechas", () => {
    expect(infoJson.map((i) => i.carreraId).sort()).toEqual([...ids].sort());
    infoJson.forEach((i) => {
      expect(i.sueldoRef.min).toBeLessThan(i.sueldoRef.max);
      expect(i.admision.proximoExamen).toMatch(ISO);
      expect(i.admision.fechaIdeal < i.admision.proximoExamen).toBe(true);
    });
  });

  it("cada carrera tiene 4 opciones genéricas en 4 ciudades distintas, con ids válidos", () => {
    carreras.forEach((c) => {
      const opciones = opcionesComparadas(c.id);
      expect(opciones).toHaveLength(4);
      expect(new Set(opciones.map((o) => o.sede)).size).toBe(4);
    });
    universidadesJson.forEach((o) => {
      expect(ids.has(o.carreraId)).toBe(true);
      expect(o.nombre).toMatch(/^(Universidad (Pública|Privada)|Instituto (Público|Privado)) [A-I]$/);
      expect(o.proximoExamen).toMatch(ISO);
      expect(o.fechaIdeal < o.proximoExamen).toBe(true);
      expect(o).not.toHaveProperty("sueldoRef"); // el sueldo no va en la tabla comparativa
    });
    expect(new Set(universidadesJson.map((o) => o.id)).size).toBe(universidadesJson.length);
  });

  it("las pensiones respetan el rango referencial del CSV y las públicas solo existen si el CSV dice desde S/ 0", () => {
    universidadesJson.forEach((o) => {
      const c = carreras.find((x) => x.id === o.carreraId)!;
      if (o.gestion === "publica") {
        expect(c.pensionMin).toBe(0);
        expect(o.pensionRef).toBe("Sin pensión (pública)");
      } else {
        numeros(o.pensionRef).forEach((n) => {
          expect(n).toBeGreaterThanOrEqual(c.pensionMin);
          expect(n).toBeLessThanOrEqual(c.pensionMax);
        });
      }
    });
  });

  it("los estudiantes son de 5.° ciclo o más, verificados, con horarios en fecha ISO", () => {
    estudiantesJson.forEach((e) => {
      expect(ids.has(e.carreraId)).toBe(true);
      expect(e.ciclo).toBeGreaterThanOrEqual(5);
      expect(e.verificado).toBe(true);
      e.horarios.forEach((h) => {
        expect(h.fecha).toMatch(ISO);
        expect(h.horas.length).toBeGreaterThan(0);
      });
      expect(opcionesComparadas(e.carreraId).some((o) => o.nombre === e.universidad)).toBe(true);
    });
  });

  it("cada camino del top 3 de los 10 perfiles tiene opciones, info y al menos un estudiante", () => {
    perfilesEjemplo().forEach((p) => {
      recomendar(p).forEach((r) => {
        expect(infoExtra(r.carreraId), `${p.id} ${r.carreraId}`).not.toBeNull();
        expect(opcionesComparadas(r.carreraId).length).toBeGreaterThanOrEqual(3);
        expect(estudiantesGuia(r.carreraId).length, `${p.id} ${r.carreraId}`).toBeGreaterThan(0);
      });
    });
  });

  it("cubre las ciudades de los 10 perfiles", () => {
    const ciudades = new Set(ciudadesJson.map((c) => c.ciudad));
    perfilesEjemplo().forEach((p) => expect(ciudades.has(p.ciudad)).toBe(true));
  });

  it("un id que no existe no rompe nada", () => {
    expect(infoExtra("C99")).toBeNull();
    expect(opcionesComparadas("C99")).toEqual([]);
    expect(estudiantesGuia("C99")).toEqual([]);
    expect(estudiantesGuia()).toHaveLength(estudiantesJson.length);
  });
});
