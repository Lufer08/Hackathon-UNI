// Recuperación local (RAG liviano, D-020): busca información relevante en el catálogo validado
// antes de llamar al LLM. No usa datos personales, no agrega dependencias y nunca inventa carreras.
import type { FuenteChat } from "../contratos";
import { cargarCarreras, infoBecas } from "../motor";

const VACIAS = new Set([
  "a",
  "al",
  "como",
  "con",
  "cual",
  "de",
  "del",
  "el",
  "en",
  "es",
  "esta",
  "la",
  "las",
  "lo",
  "los",
  "me",
  "para",
  "por",
  "que",
  "quiero",
  "se",
  "un",
  "una",
  "y",
]);

const ALIASES: Record<string, string[]> = {
  programacion: ["programar", "software", "tecnología"],
  programador: ["programar", "software"],
  computacion: ["computación", "tecnología"],
  sistemas: ["sistemas", "software", "tecnología"],
  dibujo: ["dibujar", "diseño", "arte"],
  diseno: ["diseño", "dibujar", "creatividad"],
  medicina: ["salud", "medicina"],
  psicologia: ["psicología", "salud", "personas"],
  negocios: ["administración", "negocios", "emprendimiento"],
};

const sinTildes = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function terminos(texto: string): string[] {
  const base = sinTildes(texto)
    .split(/[^a-z0-9]+/)
    .filter((p) => p.length > 2 && !VACIAS.has(p));
  const expandidos = base.flatMap((p) => [p, ...(ALIASES[p] ?? []).map(sinTildes)]);
  return [...new Set(expandidos)];
}

const soles = (n: number) => `S/ ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")}`;

const FUENTE_SUNEDU: FuenteChat = {
  titulo: "SUNEDU · Universidades licenciadas",
  url: "https://www.sunedu.gob.pe/lista-de-universidades-licenciadas/",
};
const FUENTE_MI_CARRERA: FuenteChat = {
  titulo: "MTPE · Mi Carrera",
  url: "https://micarrera.trabajo.gob.pe/",
};

export interface ConocimientoRecuperado {
  texto: string;
  resumen: string;
  fuentes: FuenteChat[];
}

/** Recupera hasta tres carreras relacionadas y conocimiento oficial ya aprobado en el repo. */
export function recuperarConocimiento(consulta: string): ConocimientoRecuperado {
  const consultaNormalizada = sinTildes(consulta);
  const palabras = terminos(consulta);
  const buscaCorta = /carrera corta|dura menos|pocos anos|2 a 3 anos/.test(consultaNormalizada);
  const buscaTecnica = /tecnic[ao]|instituto/.test(consultaNormalizada);
  const buscaEconomica = /barat|econom|presupuesto|pension baja|menor costo/.test(consultaNormalizada);
  const carreras = cargarCarreras()
    .map((c) => {
      const nombre = sinTildes(c.nombre);
      const campos = [c.nombre, c.area, ...c.interesesAfines, ...c.cursosRelacionados, ...c.salidasLaborales, ...c.requisitos].map(sinTildes);
      let puntaje = palabras.reduce((total, palabra) => {
        if (nombre.includes(palabra)) return total + 6;
        return total + campos.filter((campo) => campo.includes(palabra)).length;
      }, nombre && consultaNormalizada.includes(nombre) ? 20 : 0);
      if (buscaCorta && c.duracionAnios <= 3) puntaje += 5;
      if (buscaTecnica && c.tipo === "Programa técnico") puntaje += 5;
      if (buscaEconomica && c.pensionMin === 0) puntaje += 5;
      return { c, puntaje };
    })
    .filter((x) => x.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje || a.c.nombre.localeCompare(b.c.nombre))
    .slice(0, 3)
    .map(({ c }) => c);

  const fragmentos = carreras.map(
    (c) =>
      `${c.nombre} (${c.id}) es ${c.tipo.toLowerCase()} del área ${c.area}; dura ${c.duracionAnios} años. ` +
      `Intereses afines: ${c.interesesAfines.join(", ")}. Cursos relacionados: ${c.cursosRelacionados.join(", ")}. ` +
      `Salidas laborales: ${c.salidasLaborales.join(", ")}. Pensión del dataset: ${soles(c.pensionMin)} a ${soles(c.pensionMax)} al mes (referencial).`,
  );

  const fuentes: FuenteChat[] = [];
  if (/beca|pronabec|financi/.test(consultaNormalizada)) {
    const beca = infoBecas();
    fragmentos.push(`${beca.nombre}: ${beca.descripcion}`);
    fuentes.push({ titulo: "PRONABEC · Beca 18", url: beca.enlace });
  }
  if (/universidad|instituto|licenciad|sunedu|donde estudiar/.test(consultaNormalizada)) {
    fragmentos.push("La biblioteca local no confirma la oferta actual de cada institución. Verifica el licenciamiento en la lista oficial de SUNEDU y el programa en la web oficial de la institución.");
    fuentes.push(FUENTE_SUNEDU);
  }
  if (/sueldo|salario|demanda laboral|mercado laboral|empleo|trabajo/.test(consultaNormalizada)) {
    fragmentos.push("Los datos actuales de empleo y remuneración deben verificarse en el portal oficial Mi Carrera del Ministerio de Trabajo.");
    fuentes.push(FUENTE_MI_CARRERA);
  }

  const principal = carreras[0];
  const resumen = principal
    ? `${principal.nombre} es ${principal.tipo.toLowerCase()} del área ${principal.area}, dura ${principal.duracionAnios} años y tiene salidas como ${principal.salidasLaborales.slice(0, 3).join(", ")}.`
    : fragmentos.length
      ? fragmentos[0]
      : "";
  return { texto: fragmentos.join("\n"), resumen, fuentes: fuentes.filter((f, i) => fuentes.findIndex((x) => x.url === f.url) === i) };
}

export function parecePregunta(texto: string): boolean {
  return /[?¿]|\b(que|cual|como|donde|cuando|cuanto|por que|puedo|conviene)\b/i.test(sinTildes(texto));
}
