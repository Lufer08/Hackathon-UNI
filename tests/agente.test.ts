import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { POST as chat } from "../app/api/chat/route";
import { SALUDO } from "../lib/agente/conversacion";
import { explicar, frasesDelPorque } from "../lib/agente/explicar";
import { aPerfil, avance, limpiar, type Borrador } from "../lib/agente/extraer";
import { esPedidoPorque } from "../lib/agente/pedidos";
import type { ChatResponse } from "../lib/contratos";
import { cargarCarreras, obtenerEtiquetas, perfilEjemplo, recomendar, validarPerfil } from "../lib/motor";

const vacio: Borrador = {
  intereses: [],
  fortalezas: [],
  notas: [],
  duracion: null,
  tipo: null,
  ciudad: null,
  preocupaciones: [],
  preocupacionTexto: null,
};

describe("extracción del perfil (HU-05)", () => {
  it("solo deja etiquetas de la lista cerrada: mapea sinónimos y descarta lo inventado", () => {
    const l = limpiar({ ...vacio, intereses: ["programar", "videojuegos", "astronauta espacial", "Tecnología"] });
    expect(l.intereses).toEqual(["programar", "tecnología"]);
    const etiquetas = new Set(obtenerEtiquetas());
    l.intereses.forEach((i) => expect(etiquetas.has(i)).toBe(true));
  });
  it("valida cursos y notas, y tipifica la preocupación con las reglas del motor", () => {
    const l = limpiar({
      ...vacio,
      notas: [
        { curso: "matemáticas", nota: "ad" },
        { curso: "Cocina", nota: "A" },
        { curso: "Inglés", nota: "Z" },
      ],
      preocupacionTexto: "siento que todos ya decidieron menos yo",
    });
    expect(l.notas).toEqual({ Matemática: "AD" });
    expect(l.preocupaciones).toEqual(["indecision"]);
  });
  it("no cierra el perfil si falta algo, y con el tope completa preferencias pero nunca intereses ni ciudad", () => {
    const parcial = limpiar({ ...vacio, intereses: ["programar"], ciudad: "Lima" });
    expect(avance(parcial)).toEqual({ intereses: true, fortalezas: false, preferencias: false, preocupacion: false });
    expect(aPerfil(parcial)).toBeNull();
    const forzado = aPerfil(parcial, true)!;
    expect(forzado.preferencias).toEqual({ duracion: "indiferente", tipo: "indiferente" });
    expect(validarPerfil(forzado)).toEqual([]);
    expect(aPerfil(limpiar({ ...vacio, ciudad: "Lima" }), true)).toBeNull();
  });
  it("un perfil completo pasa la validación del motor", () => {
    const p = aPerfil(
      limpiar({
        ...vacio,
        intereses: ["programar", "tecnología"],
        notas: [{ curso: "Matemática", nota: "AD" }],
        duracion: "corta",
        tipo: "indiferente",
        ciudad: "Lima",
        preocupaciones: ["costo"],
      }),
    )!;
    expect(validarPerfil(p)).toEqual([]);
    expect(recomendar(p)[0].carreraId).toBe("C27");
  });
});

describe("POST /api/chat", () => {
  let antes: string | undefined;
  beforeEach(() => {
    antes = process.env.DEMO_OFFLINE;
    process.env.DEMO_OFFLINE = "1";
  });
  afterEach(() => {
    process.env.DEMO_OFFLINE = antes;
  });
  const post = (cuerpo: unknown) => chat(new Request("http://x/api/chat", { method: "POST", body: JSON.stringify(cuerpo) }));

  it("el primer turno saluda con una pregunta y opciones, sin llamar al modelo", async () => {
    const r = await post({ mensajes: [] });
    expect(r.headers.get("x-rumbo-fuente")).toBe("saludo");
    expect(((await r.json()) as ChatResponse).opciones).toEqual(SALUDO.opciones);
  });
  it("sin modelo responde con honestidad y no inventa un perfil", async () => {
    const r = await post({ mensajes: [{ rol: "rumbo", texto: SALUDO.respuesta }, { rol: "estudiante", texto: "me gusta programar" }] });
    const d = (await r.json()) as ChatResponse;
    expect(d.perfil).toBeUndefined();
    expect(d.respuesta).toMatch(/perfil de ejemplo/);
  });
  it("rechaza cuerpos inválidos", async () => {
    expect((await post({})).status).toBe(400);
  });
});

describe("explicación desde el desglose (HU-06)", () => {
  const ids = new Set(cargarCarreras().map((c) => c.id));
  it("cada frase sale de un motivo y solo nombra carreras del CSV", () => {
    for (const p of ["P01", "P04", "P08", "P10"]) {
      for (const r of recomendar(perfilEjemplo(p)!)) {
        expect(ids.has(r.carreraId)).toBe(true);
        const intereses = r.motivos.filter((m) => m.startsWith("interés")).length;
        const { aFavor, aTenerEnCuenta } = frasesDelPorque(r);
        expect(aFavor.length + aTenerEnCuenta.length).toBe(r.motivos.length - intereses + (intereses ? 1 : 0));
        const texto = explicar(r);
        expect(texto).toContain(r.nombre);
        expect(texto).not.toMatch(/\bdebes\b/i);
      }
    }
  });
  it("P01: Desarrollo de Software por programar, AD en Matemática, duración y costo", () => {
    const t = explicar(recomendar(perfilEjemplo("P01")!)[0]);
    expect(t).toMatch(/^Te puede interesar Desarrollo de Software porque te gusta/);
    expect(t).toMatch(/AD en Matemática/);
    expect(t).toMatch(/3 años/);
  });
  it("los hechos en contra van en 'ten en cuenta', no como razones", () => {
    const sistemas = recomendar(perfilEjemplo("P01")!).find((r) => r.carreraId === "C25" || /Sistemas/.test(r.nombre))!;
    const t = explicar(sistemas);
    expect(t).toMatch(/Ten en cuenta: dura 5 años y preferías una carrera corta/);
    expect(t.split("Ten en cuenta")[0]).not.toMatch(/dura 5 años/);
  });
  it("reconoce '¿por qué me lo sugieres?'", () => {
    expect(esPedidoPorque("¿Por qué me lo sugieres?")).toBe(true);
    expect(esPedidoPorque("¿porque me recomiendas esta?")).toBe(true);
    expect(esPedidoPorque("¿cuánto cuesta?")).toBe(false);
  });
});
