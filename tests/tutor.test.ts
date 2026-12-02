import { describe, expect, it } from "vitest";
import { aulaACsv, resumirAula } from "../lib/aula";
import { crearCodigo, leerCodigo, PREFIJO, separarCodigos } from "../lib/codigo";
import { cargarCarreras, obtenerEtiquetas, perfilEjemplo, perfilesEjemplo, recomendar } from "../lib/motor";

const ids = new Set(cargarCarreras().map((c) => c.id));
const tags = new Set(obtenerEtiquetas());
const mapa = new Map(cargarCarreras().map((c) => [c.id, { nombre: c.nombre, area: c.area }]));

describe("HU-36 · código anónimo y panel del tutor", () => {
  it("el código va y vuelve sin perder intereses, preocupaciones, preferencias ni caminos", () => {
    const p = perfilEjemplo("P01")!;
    const recs = recomendar(p);
    const codigo = crearCodigo(p, recs);
    expect(codigo.startsWith(PREFIJO)).toBe(true);
    expect(leerCodigo(codigo, ids, tags)).toEqual({
      intereses: p.intereses,
      preocupaciones: p.preocupaciones,
      duracion: p.preferencias.duracion,
      tipo: p.preferencias.tipo,
      caminos: recs.map((r) => r.carreraId),
    });
  });

  it("no lleva ciudad, notas, fortalezas ni texto libre", () => {
    const p = { ...perfilEjemplo("P08")!, ciudad: "Chiclayo", preocupacionTexto: "mi papá quiere Medicina" };
    const crudo = Buffer.from(crearCodigo(p, recomendar(p)).slice(PREFIJO.length), "base64url").toString("utf8");
    expect(crudo).not.toMatch(/Chiclayo|Medicina|papá|AD|Matemática/);
  });

  it("rechaza códigos inventados o con datos fuera del CSV", () => {
    const falso = (d: unknown) => PREFIJO + Buffer.from(JSON.stringify(d)).toString("base64url");
    expect(leerCodigo("hola", ids, tags)).toBeNull();
    expect(leerCodigo(PREFIJO + "%%%", ids, tags)).toBeNull();
    expect(leerCodigo(falso({ i: [], p: [], d: "c", t: "t", c: ["C99"] }), ids, tags)).toBeNull();
    const raro = leerCodigo(falso({ i: ["hackear", "tecnología"], p: [0, 42], d: "c", t: "t", c: ["C27"] }), ids, tags)!;
    expect(raro.intereses).toEqual(["tecnología"]);
    expect(raro.preocupaciones).toEqual(["costo"]);
  });

  it("los 10 perfiles como aula: cuenta preocupaciones, áreas y caminos, con ideas para la tutoría", () => {
    const texto = perfilesEjemplo()
      .map((p) => crearCodigo(p, recomendar(p)))
      .join("\n");
    const codigos = separarCodigos(texto + "\nbasura");
    expect(codigos).toHaveLength(10);
    const aula = resumirAula(codigos.map((c) => leerCodigo(c, ids, tags)!), mapa);
    expect(aula.alumnos).toBe(10);
    expect(aula.preocupaciones.reduce((s, c) => s + c.n, 0)).toBeGreaterThanOrEqual(10);
    expect(aula.areas.reduce((s, c) => s + c.n, 0)).toBe(10);
    expect(aula.caminos.reduce((s, c) => s + c.n, 0)).toBe(30);
    expect(aula.sugerencias[0].texto.length).toBeGreaterThan(20);
    expect(aulaACsv(aula).split("\n")[1]).toBe('"total","alumnos","10"');
  });
});
