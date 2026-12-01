import { describe, expect, it } from "vitest";
import type { Perfil } from "../lib/contratos";
import {
  cargarCarreras,
  PESOS_POR_DEFECTO,
  perfilEjemplo,
  perfilesEjemplo,
  prosContras,
  puntuarTodas,
  recomendar,
} from "../lib/motor";

const P01 = perfilEjemplo("P01")!;
const P02 = perfilEjemplo("P02")!;
const ids = (recs: { carreraId: string }[]) => recs.map((r) => r.carreraId);
const carrera = (id: string) => cargarCarreras().find((c) => c.id === id)!;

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

  it("la preocupación solo suma en carreras con algún interés en común", () => {
    perfilesEjemplo().forEach((p) =>
      puntuarTodas(p).forEach((r) => {
        if (r.desglose.intereses === 0) expect(r.desglose.preocupacion).toBe(0);
      }),
    );
  });

  it("los 10 perfiles devuelven 3 caminos distintos del CSV", () => {
    perfilesEjemplo().forEach((p) => {
      const top = recomendar(p);
      expect(new Set(ids(top)).size).toBe(3);
      top.forEach((r) => expect(carrera(r.carreraId)).toBeDefined());
    });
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

describe("P03 · Trujillo · en casa creen que el arte no da trabajo", () => {
  const top = recomendar(perfilEjemplo("P03")!);

  it("sube carreras creativas y muestra sus salidas laborales para explicar en casa", () => {
    top.forEach((r) => {
      expect(carrera(r.carreraId).area).toBe("Arte y diseño");
      expect(r.motivos.some((m) => m.startsWith("salidas laborales para contar en casa"))).toBe(true);
    });
  });
});

describe("P04 · Cusco · el costo de mudarse", () => {
  const top = recomendar(perfilEjemplo("P04")!);

  it("prioriza Turismo y Hotelería (3 años, desde S/ 0) y la mudanza no sube carreras que no le gustan", () => {
    expect(top[0].carreraId).toBe("C40");
    expect(top[0].motivos).toContain("dura 3 años y pensión desde S/ 0: menos gastos si tienes que mudarte");
    // Solo 2 carreras del CSV comparten sus intereses (C40 y C20); el tercer camino no recibe puntos por la mudanza.
    expect(ids(top).slice(0, 2)).toEqual(["C40", "C20"]);
    expect(top[2].desglose.preocupacion).toBe(0);
  });
});

describe("P05 · Piura · elegir mal y perder dinero", () => {
  const top = recomendar(perfilEjemplo("P05")!);

  it("muestra la versión técnica y la universitaria como plan B escalonado", () => {
    expect(ids(top)).toEqual(expect.arrayContaining(["C36", "C16"]));
    const c36 = top.find((r) => r.carreraId === "C36")!;
    const c16 = top.find((r) => r.carreraId === "C16")!;
    expect(c36.desglose.preocupacion).toBeGreaterThan(c16.desglose.preocupacion);
  });

  it("marca pros y contras de cada camino", () => {
    top.forEach((r) => {
      const { aFavor, aTenerEnCuenta } = prosContras(r);
      expect(aFavor.length).toBeGreaterThan(0);
      expect(aTenerEnCuenta.length).toBeGreaterThan(0);
    });
    expect(prosContras(top.find((r) => r.carreraId === "C16")!).aTenerEnCuenta).toContain("Dura 5 años");
  });
});

describe("P06 · Huancayo · sus notas en letras no alcanzan", () => {
  const top = recomendar(perfilEjemplo("P06")!);

  it("destaca su AD en Educación para el Trabajo y técnicos sin examen de admisión", () => {
    top.forEach((r) => expect(r.datos.tipo).toBe("Programa técnico"));
    expect(top[0].motivos.some((m) => m.includes("AD en Educación para el Trabajo"))).toBe(true);
    expect(top.some((r) => r.motivos.includes("solo pide secundaria completa, sin examen de admisión"))).toBe(true);
  });
});

describe("P07 · Iquitos · su carrera no existe en su ciudad", () => {
  const top = recomendar(perfilEjemplo("P07")!);

  it("recomienda por intereses y no afirma nada de ciudades (eso lo responde opcionesCerca)", () => {
    expect(top[0].carreraId).toBe("C09");
    top.forEach((r) => {
      expect(r.desglose.preocupacion).toBe(0);
      expect(r.motivos.some((m) => /ciudad|Iquitos/i.test(m))).toBe(false);
    });
  });
});

describe("P08 · Chiclayo · presión familiar por estudiar Medicina", () => {
  const P08 = perfilEjemplo("P08")!;

  it("no sube Medicina por la presión: queda fuera del top 3 y sin puntos de preocupación", () => {
    expect(ids(recomendar(P08))).not.toContain("C11");
    expect(puntuarTodas(P08).find((r) => r.carreraId === "C11")!.desglose.preocupacion).toBe(0);
  });

  it("sus caminos salen de lo que le gusta", () => {
    expect(recomendar(P08)[0].carreraId).toBe("C21");
  });
});

describe("P09 · Puno · no poder pagar la pensión", () => {
  it("todo su top 3 tiene pensión desde S/ 0", () => {
    recomendar(perfilEjemplo("P09")!).forEach((r) => {
      expect(r.datos.pensionMin).toBe(0);
      expect(r.motivos).toContain("pensión desde S/ 0: te preocupa el costo");
    });
  });
});

describe("P10 · Lima · todos decidieron menos él o ella", () => {
  const top = recomendar(perfilEjemplo("P10")!);

  it("da un resultado variado, de 3 áreas distintas, sin forzar con puntos de preocupación", () => {
    expect(new Set(top.map((r) => carrera(r.carreraId).area)).size).toBe(3);
    top.forEach((r) => expect(r.desglose.preocupacion).toBe(0));
  });

  it("si se piden más caminos que áreas, completa sin repetir", () => {
    expect(new Set(ids(recomendar(perfilEjemplo("P10")!, 40))).size).toBe(40);
  });
});
