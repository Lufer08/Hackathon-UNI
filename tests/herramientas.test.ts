import { describe, expect, it } from "vitest";
import { fechaLarga, infoBecas, opcionesCerca, perfilEjemplo, resumenPapas, verCarrera } from "../lib/motor";

// T-A-06: herramientas del agente. Un id inválido da null; los datos ficticios lo dicen.
const P01 = perfilEjemplo("P01")!;
const P09 = perfilEjemplo("P09")!;

describe("verCarrera", () => {
  it("devuelve la carrera del CSV o null", () => {
    expect(verCarrera("C27")?.nombre).toBe("Desarrollo de Software");
    expect(verCarrera("C99")).toBeNull();
    expect(verCarrera("")).toBeNull();
  });
});

describe("infoBecas", () => {
  it("Beca 18 con enlace a PRONABEC y etiqueta referencial", () => {
    const b = infoBecas();
    expect(b.nombre).toContain("Beca 18");
    expect(b.enlace).toBe("https://www.pronabec.gob.pe/beca-18/");
    expect(b.etiqueta).toBe("referencial");
  });
});

describe("opcionesCerca (HU-12)", () => {
  it("P04 (Cusco) tiene Turismo y Hotelería en su ciudad", () => {
    const r = opcionesCerca("Cusco", "C40")!;
    expect(r.enTuCiudad).toBe(true);
    expect(r.enCiudad.every((o) => o.sede === "Cusco")).toBe(true);
    expect(r.esFicticio).toBe(true);
  });

  it("P07 (Iquitos) no tiene Ingeniería Ambiental: dice dónde se estudia y que implica mudarse", () => {
    const r = opcionesCerca("Iquitos", "C09")!;
    expect(r.enTuCiudad).toBe(false);
    expect(r.cercanas.map((c) => c.ciudad)).toEqual(["Lima"]);
    expect(r.resumen).toContain("Lima");
    expect(r.resumen).toContain("mudarse");
    expect(r.resumen).toContain("Datos ficticios");
  });

  it("acepta la ciudad sin tildes ni mayúsculas y una ciudad fuera de la muestra", () => {
    expect(opcionesCerca("lima", "C27")!.enTuCiudad).toBe(true);
    const fuera = opcionesCerca("Tacna", "C27")!;
    expect(fuera.enTuCiudad).toBe(false);
    expect(fuera.dondeSeEstudia.length).toBeGreaterThan(0);
    expect(fuera.resumen).toContain("Se estudia en");
  });

  it("responde para las ciudades de los 10 perfiles y da null con un id inválido", () => {
    ["Lima", "Arequipa", "Trujillo", "Cusco", "Piura", "Huancayo", "Iquitos", "Chiclayo", "Puno"].forEach((c) =>
      expect(opcionesCerca(c, "C27")).not.toBeNull(),
    );
    expect(opcionesCerca("Lima", "C99")).toBeNull();
  });
});

describe("resumenPapas (HU-14)", () => {
  it("P01 y C27: duración, costo, presupuesto, trabajo, sueldo ficticio, ciudad y Beca 18", () => {
    const r = resumenPapas("C27", P01)!;
    const texto = r.puntos.join(" ");
    expect(texto).toContain("programa técnico de 3 años");
    expect(texto).toContain("sin pensión");
    expect(texto).toContain("presupuesto de S/ 800");
    expect(texto).toContain("En qué se trabaja: Programación");
    expect(texto).toContain("dato ficticio");
    expect(texto).toContain("En Lima hay");
    expect(texto).toContain("pronabec.gob.pe/beca-18");
    expect(r.datosClave).toEqual(["3 años", "Desde S/ 0", "Sueldo S/ 1 500 – 2 800 (ref.)"]);
  });

  it("P09 y una carrera con pensión mínima mayor a su presupuesto sugiere Beca 18", () => {
    const r = resumenPapas("C03", P09)!;
    expect(r.puntos.join(" ")).toContain("supera el presupuesto de S/ 300");
  });

  it("solo usa carreras del CSV: id inválido da null", () => {
    expect(resumenPapas("C99", P01)).toBeNull();
  });
});

describe("fechaLarga", () => {
  it("formatea fechas ISO en español", () => {
    expect(fechaLarga("2027-03-09")).toBe("9 de marzo de 2027");
    expect(fechaLarga("2026-12-02", true)).toBe("2 de diciembre");
    expect(fechaLarga("sin fecha")).toBe("sin fecha");
  });
});
