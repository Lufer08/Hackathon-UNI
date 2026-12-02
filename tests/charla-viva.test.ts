import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { POST as chat } from "../app/api/chat/route";
import { SALUDO } from "../lib/agente/conversacion";
import { interesesEnTexto, notasEnTexto, PREGUNTAS, turnoSinModelo } from "../lib/agente/offline";
import type { ChatResponse, MensajeChat } from "../lib/contratos";
import { normalizarPreocupacion } from "../lib/motor";

describe("HU-43 · charla viva, no un test", () => {
  it("deduce la nota de cómo lo dice, sin pedir letras", () => {
    expect(notasEnTexto("Mate fácil, Inglés me cuesta")).toEqual({ Matemática: "A", Inglés: "B" });
    expect(notasEnTexto("Matemática y Comunicación me cuestan")).toEqual({ Matemática: "B", Comunicación: "B" });
    expect(notasEnTexto("en arte soy el mejor, historia la jalo")).toEqual({ "Arte y Cultura": "AD", "Ciencias Sociales": "C" });
    expect(notasEnTexto("Matemática AD, Comunicación A")).toEqual({ Matemática: "AD", Comunicación: "A" });
    expect(notasEnTexto("Ciencia y Tecnología, a veces Inglés")).toEqual({ "Ciencia y Tecnología": "A", Inglés: "A" });
  });

  it("las preguntas no son de formulario: ninguna pide la nota con letras", () => {
    for (const q of [SALUDO.respuesta, ...Object.values(PREGUNTAS).flatMap((p) => [p.texto, p.repregunta])]) {
      expect(q).not.toMatch(/AD, A, B o C|qué nota/i);
    }
  });

  it("cada opción del plan B se entiende con las mismas reglas del motor", () => {
    for (const o of SALUDO.opciones!.filter((o) => !/ni idea/i.test(o))) expect(interesesEnTexto(o).length, o).toBeGreaterThan(0);
    for (const o of PREGUNTAS.intereses.opciones) expect(interesesEnTexto(o).length, o).toBeGreaterThan(0);
    for (const o of PREGUNTAS.preocupacion.opciones) expect(normalizarPreocupacion(o).length, o).toBe(1);
    for (const o of PREGUNTAS.fortalezas.opciones) expect(Object.keys(notasEnTexto(o)), o).toHaveLength(1);
    expect(SALUDO.multiple).toBe(true);
    expect(PREGUNTAS.fortalezas.multiple).toBe(true);
    expect(PREGUNTAS.ciudad.multiple).toBe(false);
  });

  it("plan B reacciona con lo que entendió antes de la siguiente pregunta", () => {
    const m: MensajeChat[] = [
      { rol: "rumbo", texto: SALUDO.respuesta },
      { rol: "estudiante", texto: "Videojuegos o la compu, Hacer deporte" },
    ];
    const r1 = turnoSinModelo(m);
    expect(r1.respuesta).toMatch(/^Anoto: /);
    expect(r1.respuesta).toMatch(/tecnología/);
    expect(r1.respuesta).toMatch(/deporte/);
    expect(r1.respuesta).toContain(PREGUNTAS.fortalezas.texto);
    expect(r1.multiple).toBe(true);
    const r2 = turnoSinModelo([...m, { rol: "rumbo", texto: r1.respuesta }, { rol: "estudiante", texto: "Mate fácil, Inglés me cuesta" }]);
    expect(r2.respuesta).toMatch(/^Matemática te sale bien y Inglés te cuesta un poco más, anotado\./);
    expect(r2.entendido).toContain("B en Inglés");
  });

  describe("la charla completa con chips (plan B)", () => {
    let antes: string | undefined;
    beforeEach(() => {
      antes = process.env.DEMO_OFFLINE;
      process.env.DEMO_OFFLINE = "1";
    });
    afterEach(() => {
      process.env.DEMO_OFFLINE = antes;
    });
    it("P02 con palabras propias llega a un perfil con la nota deducida y la preocupación tipificada", async () => {
      const mensajes: MensajeChat[] = [];
      const post = async () =>
        (await (await chat(new Request("http://x/api/chat", { method: "POST", body: JSON.stringify({ mensajes }) }))).json()) as ChatResponse;
      let d = await post();
      for (const texto of ["Ayudar o escuchar a alguien, Hacer deporte", "Ciencia y Tecnología, Matemática me cuesta", "Universidad, 5 años", "Arequipa", "Una carrera muy larga"]) {
        mensajes.push({ rol: "rumbo", texto: d.respuesta }, { rol: "estudiante", texto });
        d = await post();
        if (d.perfil) break;
      }
      expect(d.perfil).toBeDefined();
      expect(d.perfil!.notas).toMatchObject({ "Ciencia y Tecnología": "A", Matemática: "B" });
      expect(d.perfil!.preferencias).toEqual({ duracion: "larga", tipo: "universidad" });
      expect(d.perfil!.preocupaciones).toEqual(["duracion"]);
    });
  });
});

describe("HU-31 · ¿Y si…? también sin modelo", () => {
  it("simula con el motor y no se confunde con comparar otra carrera", async () => {
    const { respuestaSinModelo, cambiosEnTexto } = await import("../lib/agente/dudas");
    const { perfilEjemplo, verCarrera, simular } = await import("../lib/motor");
    const p = perfilEjemplo("P01")!;
    const c27 = verCarrera("C27")!;
    expect(cambiosEnTexto("¿Y si no me preocupara el costo?")).toEqual({ preocupacion: "ninguna" });
    expect(cambiosEnTexto("¿y si me mudo a Arequipa para estudiar en la universidad?")).toEqual({ tipo: "universidad", ciudad: "Arequipa" });
    expect(cambiosEnTexto("¿Cuánto cuesta?")).toBeNull();
    const r = respuestaSinModelo(c27, "¿Y si no me preocupara el costo, qué caminos me saldrían?", p);
    expect(r.consultas).toEqual(["Simuló otro escenario con el motor"]);
    const esperado = simular(p, { preocupacion: "ninguna" }).caminos[0].recomendacion.nombre;
    expect(r.respuesta).toContain(`1. ${esperado}`);
    const comp = respuestaSinModelo(c27, "¿Y si mejor estudio Ingeniería de Sistemas en la universidad?", p);
    expect(comp.consultas?.[0]).toMatch(/^Comparó con Ingeniería de Sistemas/);
  });
});
