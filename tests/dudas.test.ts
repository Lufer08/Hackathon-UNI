import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { POST as dudas } from "../app/api/dudas/route";
import { conAvisoFicticio, esPedidoPapas, hayAngustia, respuestaSinModelo } from "../lib/agente/dudas";
import type { DudasResponse } from "../lib/contratos";
import { perfilEjemplo, verCarrera } from "../lib/motor";

const P01 = perfilEjemplo("P01")!;
const C27 = verCarrera("C27")!;
const post = (cuerpo: unknown) => dudas(new Request("http://x/api/dudas", { method: "POST", body: JSON.stringify(cuerpo) }));

describe("detección de pedidos", () => {
  it("reconoce el pedido de resumen para papás y sus variantes", () => {
    ["¿Cómo se lo explico a mis papás?", "como le digo a mi mamá", "ayúdame a contarle a mi familia", "resumen para mis padres"].forEach((p) =>
      expect(esPedidoPapas(p), p).toBe(true),
    );
    ["¿cuánto cuesta?", "¿mis papás pagan la pensión?"].forEach((p) => expect(esPedidoPapas(p), p).toBe(false));
  });
  it("detecta angustia o presión", () => {
    expect(hayAngustia("mis papás me obligan a estudiar Medicina")).toBe(true);
    expect(hayAngustia("¿cuánto dura?")).toBe(false);
  });
});

describe("aviso de datos ficticios", () => {
  it("agrega el aviso si el modelo da una fecha o un sueldo sin decir que es ficticio", () => {
    const r = conAvisoFicticio({ respuesta: "El examen de admisión está programado para el 07 de diciembre de 2026." });
    expect(r.respuesta).toMatch(/ficticios de la demo/);
    expect(r.etiqueta).toBe("referencial");
  });
  it("no toca respuestas que ya lo dicen o que no dan fechas ni sueldos", () => {
    const ya = { respuesta: "El próximo examen es el 2027-02-08 (fecha ficticia de la demo).", etiqueta: "referencial" as const };
    expect(conAvisoFicticio(ya)).toEqual(ya);
    const sin = { respuesta: "Dura 3 años." };
    expect(conAvisoFicticio(sin)).toEqual(sin);
  });
});

describe("plan B sin modelo", () => {
  it("responde costo, duración y trabajo con datos del CSV", () => {
    expect(respuestaSinModelo(C27, "¿cuánto cuesta?", P01).respuesta).toMatch(/S\/ 900/);
    expect(respuestaSinModelo(C27, "¿cuánto dura?", P01).datosClave).toEqual(["3 años"]);
    expect(respuestaSinModelo(C27, "¿de qué voy a trabajar?", P01).respuesta).toMatch(/Programación/);
  });
  it("dice 'No lo sé' y sugiere a quién preguntar cuando no tiene el dato", () => {
    const r = respuestaSinModelo(C27, "¿hay laboratorios de robótica?", P01);
    expect(r.etiqueta).toBe("no-lo-se");
    expect(r.respuesta).toMatch(/No lo sé/);
  });
  it("con angustia responde con cuidado y sugiere tutor o psicólogo", () => {
    expect(respuestaSinModelo(C27, "siento mucha presión en casa", P01).respuesta).toMatch(/psicólogo/);
  });
});

describe("POST /api/dudas", () => {
  let antes: string | undefined;
  beforeEach(() => {
    antes = process.env.DEMO_OFFLINE;
    process.env.DEMO_OFFLINE = "1";
  });
  afterEach(() => {
    process.env.DEMO_OFFLINE = antes;
  });

  it("el resumen para papás da duración, costo, trabajo y Beca 18", async () => {
    const r = await post({ carreraId: "C27", pregunta: "¿Cómo se lo explico a mis papás?", perfil: P01 });
    expect(r.status).toBe(200);
    const d = (await r.json()) as DudasResponse;
    expect(d.respuesta).toMatch(/3 años/);
    expect(d.respuesta).toMatch(/S\/ 0|sin pensión/);
    expect(d.respuesta).toMatch(/Programación/);
    expect(d.respuesta).toMatch(/Beca 18/);
    expect(d.etiqueta).toBe("referencial");
  });
  it("valida el carreraId contra el CSV y el cuerpo", async () => {
    expect((await post({ carreraId: "C99", pregunta: "hola", perfil: P01 })).status).toBe(404);
    expect((await post({ carreraId: "C27", perfil: P01 })).status).toBe(400);
  });
  it("sin modelo (DEMO_OFFLINE=1) igual responde", async () => {
    const r = await post({ carreraId: "C27", pregunta: "¿cuánto dura?", perfil: P01 });
    expect(r.headers.get("x-rumbo-fuente")).toBe("sin-modelo");
    expect(((await r.json()) as DudasResponse).respuesta).toMatch(/3 años/);
  });
});
