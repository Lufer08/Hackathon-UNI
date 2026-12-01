// T-A-10 · HU-20: tabla de resultados de los 10 perfiles, generada desde el motor para la slide.
// Regenerar: GENERAR_RESULTADOS=1 npx vitest run tests/resultados.test.ts (en PowerShell: $env:GENERAR_RESULTADOS=1; npx vitest run tests/resultados.test.ts)
// Sin la variable, la prueba verifica que docs/pitch/resultados.md siga al día con el motor.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { leerCsv } from "../lib/motor/csv";
import { cargarCarreras, opcionesCerca, perfilesEjemplo, recomendar } from "../lib/motor";

const ARCHIVO = "docs/pitch/resultados.md";

/** Qué debía hacer la herramienta con cada perfil (tabla de docs/fuentes/propuesta.md). */
function esperadoPorPerfil(): Record<string, string> {
  const texto = readFileSync("docs/fuentes/propuesta.md", "utf8");
  const filas = texto.split("\n").filter((l) => /^\| P\d{2} \|/.test(l));
  return Object.fromEntries(filas.map((l) => l.split("|").map((c) => c.trim())).map((c) => [c[1], c[4]]));
}

/** Motivos del factor preocupación (los que responden a lo que le preocupa al estudiante). */
const esDePreocupacion = (m: string) =>
  /te preocupa|contar en casa|mudarte|cambias de rumbo|examen de admisión|evaluación de ingreso/.test(m);

export function generarResultados(): string {
  const esperado = esperadoPorPerfil();
  const textos = Object.fromEntries(leerCsv("manantial-perfiles.csv").map((f) => [f.id, f.preocupacion]));
  const filas = perfilesEjemplo().map((p) => {
    const recs = recomendar(p);
    const top = recs.map((r, i) => `${i + 1}. ${r.nombre} (${r.puntaje})`).join("<br>");
    const reaccion = [...new Set(recs.flatMap((r) => r.motivos.filter(esDePreocupacion).map((m) => `${r.nombre}: ${m}`)))]
      .slice(0, 2)
      .join("<br>");
    const extra: string[] = [];
    if (p.preocupaciones.includes("no_existe_en_ciudad")) {
      const cerca = opcionesCerca(p.ciudad, recs[0].carreraId);
      if (cerca) extra.push(`${recs[0].nombre}: ${cerca.resumen}`);
    }
    if (p.preocupaciones.includes("indecision")) {
      const area = new Map(cargarCarreras().map((c) => [c.id, c.area]));
      extra.push(`3 caminos de áreas distintas (${recs.map((r) => area.get(r.carreraId)).join(", ")}), sin forzar uno`);
    }
    const celda = [reaccion, ...extra].filter(Boolean).join("<br>") || "—";
    return `| ${p.id} | ${p.ciudad} | ${textos[p.id!]} | ${top} | ${celda} | ${esperado[p.id!] ?? "—"} |`;
  });
  return [
    "# Resultados de los 10 perfiles",
    "",
    "Generado desde el motor (`lib/motor`) con `tests/resultados.test.ts`. No se edita a mano: si cambia el motor, se regenera.",
    "Pesos: intereses 50 · notas 25 · preferencias 15 · preocupación 10. Puntaje sobre 100.",
    "",
    "| Perfil | Ciudad | Le preocupa | Top 3 (puntaje) | Cómo responde a su preocupación | Qué pedía la propuesta |",
    "| --- | --- | --- | --- | --- | --- |",
    ...filas,
    "",
    "Además de esto, en el chat: P03 y P08 pueden pedir un resumen para sus papás; P08 recibe una respuesta cuidadosa y la sugerencia de hablar con su tutor o el psicólogo del colegio; P10 recibe repreguntas con ejemplos y 3 caminos de áreas distintas.",
    "",
  ].join("\n");
}

describe("docs/pitch/resultados.md (HU-20)", () => {
  it("está al día con el motor", () => {
    const contenido = generarResultados();
    if (process.env.GENERAR_RESULTADOS === "1") {
      mkdirSync("docs/pitch", { recursive: true });
      writeFileSync(ARCHIVO, contenido);
    }
    expect(existsSync(ARCHIVO), "Falta el archivo: regenerarlo con GENERAR_RESULTADOS=1").toBe(true);
    expect(readFileSync(ARCHIVO, "utf8").replace(/\r\n/g, "\n")).toBe(contenido);
  });
});
