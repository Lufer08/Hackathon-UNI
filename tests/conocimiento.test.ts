import { afterEach, describe, expect, it } from "vitest";
import { parecePregunta, recuperarConocimiento } from "../lib/agente/conocimiento";
import { debeBuscarWeb, ocultarDatosSensibles } from "../lib/agente/web";

describe("RAG local de orientación vocacional (HU-31)", () => {
  it("recupera carreras del CSV por nombre y campos relacionados", () => {
    const r = recuperarConocimiento("¿Qué se estudia en Ingeniería de Sistemas?");
    expect(r.texto).toMatch(/Ingeniería de Sistemas/);
    expect(r.texto).toMatch(/Salidas laborales/);
    expect(r.texto).toMatch(/referencial/);
  });

  it("recupera Beca 18 con su fuente oficial", () => {
    const r = recuperarConocimiento("¿Cómo funciona Beca 18?");
    expect(r.texto).toMatch(/PRONABEC/);
    expect(r.fuentes).toContainEqual(expect.objectContaining({ url: "https://www.pronabec.gob.pe/beca-18/" }));
  });

  it("ofrece fuentes oficiales aunque Google Search no tenga cuota", () => {
    const universidades = recuperarConocimiento("¿Qué universidades licenciadas enseñan Sistemas?");
    expect(universidades.fuentes).toContainEqual(expect.objectContaining({ url: expect.stringContaining("sunedu.gob.pe") }));
    expect(universidades.texto).toMatch(/oficial de SUNEDU/);

    const empleo = recuperarConocimiento("¿Cuál es el sueldo y la demanda laboral de Sistemas?");
    expect(empleo.fuentes).toContainEqual(expect.objectContaining({ url: "https://micarrera.trabajo.gob.pe/" }));
  });

  it("entiende filtros sencillos aunque no nombren una carrera", () => {
    const r = recuperarConocimiento("¿Qué carrera corta podría estudiar?");
    expect(r.texto).toMatch(/dura [23] años/);
  });

  it("no inventa conocimiento para una conversación sin relación", () => {
    expect(recuperarConocimiento("hola, ¿cómo estás?").texto).toBe("");
    expect(parecePregunta("¿Qué carrera dura menos?")).toBe(true);
  });
});

describe("detección de consultas web cambiantes (HU-31)", () => {
  const antes = process.env.BUSQUEDA_WEB;
  afterEach(() => {
    process.env.BUSQUEDA_WEB = antes;
  });

  it("busca universidades, becas y admisión; no busca gustos personales", () => {
    process.env.BUSQUEDA_WEB = "1";
    expect(debeBuscarWeb("¿Qué universidades licenciadas enseñan Medicina actualmente?")).toBe(true);
    expect(debeBuscarWeb("¿Cuándo abre la convocatoria de Beca 18 este año?")).toBe(true);
    expect(debeBuscarWeb("Me gusta programar y dibujar")).toBe(false);
  });

  it("se puede desactivar por entorno", () => {
    delete process.env.BUSQUEDA_WEB;
    expect(debeBuscarWeb("universidades actuales")).toBe(false);
  });

  it("no envía correos ni teléfonos a la búsqueda", () => {
    expect(ocultarDatosSensibles("Escríbeme a menor@example.com o al 987654321")).toBe("Escríbeme a [correo omitido] o al [teléfono omitido]");
    expect(ocultarDatosSensibles("Mi nombre es Ana Pérez, DNI 12345678")).toBe("[nombre omitido], DNI [documento omitido]");
  });
});
