// HU-31 (D-021): herramientas del agente de dudas. Todas son deterministas y salen del motor y del CSV:
// el modelo solo decide cuáles usar y explica el resultado. Cada uso queda en `consultas` ("Rumbo consultó: …").
import { tool } from "ai";
import { z } from "zod";
import type { Carrera, Perfil, Preocupacion, Recomendacion } from "../contratos";
import { cargarCarreras, infoBecas, opcionesCerca, PREOCUPACIONES, puntuar, recomendar } from "../motor";
import { sinTildes } from "./pedidos";

const corto = (c: Carrera, perfil: Perfil) => ({
  id: c.id,
  nombre: c.nombre,
  tipo: c.tipo,
  area: c.area,
  duracionAnios: c.duracionAnios,
  pensionMensualReferencial: { min: c.pensionMin, max: c.pensionMax },
  puntajeParaTi: puntuar(c, perfil).puntaje,
});

/** Busca una carrera del CSV por id (C01) o por nombre aproximado. null si no está en las 40. */
export function encontrarCarrera(texto: string): Carrera | null {
  const carreras = cargarCarreras();
  const t = sinTildes(texto.trim());
  if (!t) return null;
  const porId = carreras.find((c) => c.id.toLowerCase() === t);
  if (porId) return porId;
  const exacta = carreras.find((c) => sinTildes(c.nombre) === t);
  if (exacta) return exacta;
  const contiene = carreras.filter((c) => sinTildes(c.nombre).includes(t) || t.includes(sinTildes(c.nombre)));
  if (contiene.length) return contiene.sort((a, b) => a.nombre.length - b.nombre.length)[0];
  // Por palabras: la que comparte más palabras de 4 letras o más.
  const palabras = t.split(/\W+/).filter((p) => p.length >= 4);
  let mejor: Carrera | null = null;
  let max = 0;
  for (const c of carreras) {
    const n = sinTildes(c.nombre);
    const comunes = palabras.filter((p) => n.includes(p)).length;
    if (comunes > max) [mejor, max] = [c, comunes];
  }
  return mejor;
}

/** Carrera de la base cuyo nombre aparece tal cual en el texto (sin modelo), distinta de la elegida. */
export function carreraMencionada(texto: string, distintaDe: string): Carrera | null {
  const t = sinTildes(texto);
  const candidatas = cargarCarreras().filter((c) => c.id !== distintaDe && t.includes(sinTildes(c.nombre)));
  return candidatas.sort((a, b) => b.nombre.length - a.nombre.length)[0] ?? null;
}

/** Compara la carrera elegida con otra del CSV, con el puntaje y el desglose de cada una para este perfil. */
export function compararCarrera(elegida: Carrera, perfil: Perfil, otra: string) {
  const c = encontrarCarrera(otra);
  if (!c) return { encontrada: false as const, nota: `"${otra}" no está en nuestra base de 40 carreras. Dilo con claridad y no inventes datos.` };
  const a = puntuar(elegida, perfil);
  const b = puntuar(c, perfil);
  const ficha = (x: Carrera, r: Recomendacion) => ({
    ...corto(x, perfil),
    desglose: r.desglose,
    requisitos: x.requisitos,
    salidasLaborales: x.salidasLaborales,
    motivos: r.motivos,
  });
  return { encontrada: true as const, elegida: ficha(elegida, a), otra: ficha(c, b) };
}

export const filtrosBusqueda = z.object({
  area: z.string().optional().describe("Área exacta de la lista de áreas"),
  tipo: z.enum(["tecnico", "universidad"]).optional(),
  duracionMaximaAnios: z.number().int().min(1).max(7).optional(),
  conOpcionPublica: z.boolean().optional().describe("true: solo carreras con pensión mínima 0 (opción pública)"),
  interes: z.string().optional().describe("Una etiqueta de interés de la lista cerrada"),
});

/** Hasta 5 carreras del CSV que cumplen los filtros, ordenadas por puntaje para este perfil. */
export function buscarCarreras(elegida: Carrera, perfil: Perfil, f: z.infer<typeof filtrosBusqueda>) {
  const area = f.area ? sinTildes(f.area) : null;
  const encontradas = cargarCarreras()
    .filter((c) => c.id !== elegida.id)
    .filter((c) => !area || sinTildes(c.area) === area)
    .filter((c) => !f.tipo || (f.tipo === "tecnico") === (c.tipo === "Programa técnico"))
    .filter((c) => !f.duracionMaximaAnios || c.duracionAnios <= f.duracionMaximaAnios)
    .filter((c) => !f.conOpcionPublica || c.pensionMin === 0)
    .filter((c) => !f.interes || c.interesesAfines.includes(f.interes))
    .map((c) => corto(c, perfil))
    .sort((a, b) => b.puntajeParaTi - a.puntajeParaTi)
    .slice(0, 5);
  return encontradas.length
    ? { carreras: encontradas }
    : { carreras: [], nota: "Ninguna carrera de la base cumple esos filtros. Dilo y sugiere relajar un filtro." };
}

export const cambiosEscenario = z.object({
  preocupacion: z.enum([...PREOCUPACIONES, "ninguna"] as unknown as [string, ...string[]]).optional(),
  duracion: z.enum(["corta", "larga", "indiferente"]).optional(),
  tipo: z.enum(["tecnico", "universidad", "indiferente"]).optional(),
  ciudad: z.string().optional(),
});

/** Aplica cambios hipotéticos al perfil (el simulador "¿Y si…?" usa la misma regla). */
export function perfilConCambios(perfil: Perfil, cambios: z.infer<typeof cambiosEscenario>): Perfil {
  const p: Perfil = { ...perfil, preferencias: { ...perfil.preferencias } };
  if (cambios.preocupacion) {
    p.preocupaciones = cambios.preocupacion === "ninguna" ? [] : [cambios.preocupacion as Preocupacion];
    delete p.preocupacionTexto;
  }
  if (cambios.duracion) p.preferencias.duracion = cambios.duracion;
  if (cambios.tipo) p.preferencias.tipo = cambios.tipo;
  if (cambios.ciudad?.trim()) p.ciudad = cambios.ciudad.trim();
  return p;
}

/** Qué pasa con los 3 caminos (y con el elegido) si cambia la preocupación, la duración, el tipo o la ciudad. */
export function simularEscenario(elegida: Carrera, perfil: Perfil, cambios: z.infer<typeof cambiosEscenario>) {
  const otro = perfilConCambios(perfil, cambios);
  const top = (p: Perfil) => recomendar(p).map((r) => ({ id: r.carreraId, nombre: r.nombre, puntaje: r.puntaje }));
  return {
    cambios,
    caminosAhora: top(perfil),
    caminosConElCambio: top(otro),
    caminoElegido: { nombre: elegida.nombre, puntajeAhora: puntuar(elegida, perfil).puntaje, puntajeConElCambio: puntuar(elegida, otro).puntaje },
  };
}

/** Herramientas para generateText. `consultas` acumula lo que el agente consultó, en palabras simples. */
export function herramientasDudas(elegida: Carrera, perfil: Perfil, consultas: string[]) {
  const anotar = (t: string) => consultas.includes(t) || consultas.push(t);
  const areas = [...new Set(cargarCarreras().map((c) => c.area))];
  return {
    compararCarrera: tool({
      description: "Compara el camino elegido con otra carrera de la base (por id o nombre): datos del CSV y puntaje de cada una para el estudiante.",
      inputSchema: z.object({ carrera: z.string().describe("Id (p. ej. C01) o nombre de la otra carrera") }),
      execute: async ({ carrera }) => {
        const r = compararCarrera(elegida, perfil, carrera);
        anotar(r.encontrada ? `Comparó con ${r.otra.nombre}` : `Buscó "${carrera}" en la base`);
        return r;
      },
    }),
    buscarCarreras: tool({
      description: `Busca otras carreras de la base de 40 con filtros (área, tipo, duración máxima, opción pública, interés). Áreas: ${areas.join(", ")}.`,
      inputSchema: filtrosBusqueda,
      execute: async (f) => {
        anotar(`Buscó carreras parecidas${f.area ? ` de ${f.area}` : ""}`);
        return buscarCarreras(elegida, perfil, f);
      },
    }),
    dondeEstudiar: tool({
      description: "Dónde se estudia el camino elegido en una ciudad y en las cercanas (datos ficticios de la demo).",
      inputSchema: z.object({ ciudad: z.string() }),
      execute: async ({ ciudad }) => {
        anotar(`Revisó opciones en ${ciudad}`);
        return opcionesCerca(ciudad, elegida.id) ?? { nota: "Sin datos." };
      },
    }),
    simularEscenario: tool({
      description: "Recalcula los 3 caminos del estudiante si cambiara su preocupación, la duración, el tipo o la ciudad (¿y si…?).",
      inputSchema: cambiosEscenario,
      execute: async (cambios) => {
        anotar("Simuló otro escenario con el motor");
        return simularEscenario(elegida, perfil, cambios);
      },
    }),
    becas: tool({
      description: "Información referencial de Beca 18 (PRONABEC) y su enlace oficial.",
      inputSchema: z.object({}),
      execute: async () => {
        anotar("Revisó Beca 18");
        return infoBecas();
      },
    }),
  };
}
