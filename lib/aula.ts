// HU-36 · Resumen del aula para el tutor: suma códigos anónimos en el navegador. Puro y sin red.
import type { Preocupacion } from "./contratos";
import type { ResumenAnonimo } from "./codigo";

export interface Conteo {
  clave: string;
  texto: string;
  n: number;
}

export interface ResumenAula {
  alumnos: number;
  preocupaciones: Conteo[];
  intereses: Conteo[];
  areas: Conteo[];
  caminos: Conteo[];
  tipo: Conteo[];
  duracion: Conteo[];
  sugerencias: { preocupacion: string; n: number; texto: string }[];
}

export const TEXTO_PREOCUPACION: Record<Preocupacion, string> = {
  costo: "El costo",
  duracion: "Que dure mucho",
  familia: "Presión o expectativas de la familia",
  mudanza: "Tener que mudarse",
  elegir_mal: "Elegir mal",
  notas: "Que sus notas no alcancen",
  no_existe_en_ciudad: "Que no exista en su ciudad",
  indecision: "No saber qué le gusta",
};

/** Ideas para la tutoría según lo que preocupa al grupo (orientación general, no datos). */
export const SUGERENCIA: Record<Preocupacion, string> = {
  costo: "Dedica una sesión a Beca 18 (pronabec.gob.pe) y a las opciones públicas sin pensión.",
  duracion: "Compara con ellos carreras cortas y largas del mismo campo: técnico de 3 años frente a universidad de 5.",
  familia: "Considera una reunión con las familias. Si alguien siente presión fuerte, deriva al psicólogo del colegio.",
  mudanza: "Revisen juntos qué opciones hay en la región y qué implica mudarse (costos, vivienda, apoyo).",
  elegir_mal: "Trabaja la idea de explorar antes de decidir: pros y contras, y conversar con estudiantes de la carrera.",
  notas: "Destaca otras fortalezas del grupo y las distintas formas de ingreso, no solo el examen.",
  no_existe_en_ciudad: "Busquen dónde se estudia cerca y qué alternativas parecidas hay en la ciudad.",
  indecision: "Propón actividades para explorar sin apurar: talleres, charlas con estudiantes y probar cosas nuevas.",
};

const TEXTO_TIPO = { tecnico: "Técnico", universidad: "Universidad", indiferente: "Le da igual" } as const;
const TEXTO_DURACION = { corta: "Corta", larga: "Larga", indiferente: "Le da igual" } as const;

function contar(claves: string[], texto: (k: string) => string): Conteo[] {
  const m = new Map<string, number>();
  claves.forEach((k) => m.set(k, (m.get(k) ?? 0) + 1));
  return [...m].map(([clave, n]) => ({ clave, texto: texto(clave), n })).sort((a, b) => b.n - a.n || a.texto.localeCompare(b.texto));
}

export function resumirAula(alumnos: ResumenAnonimo[], carreras: Map<string, { nombre: string; area: string }>): ResumenAula {
  const preocupaciones = contar(alumnos.flatMap((a) => a.preocupaciones), (k) => TEXTO_PREOCUPACION[k as Preocupacion] ?? k);
  return {
    alumnos: alumnos.length,
    preocupaciones,
    intereses: contar(alumnos.flatMap((a) => a.intereses), (k) => k),
    areas: contar(alumnos.map((a) => carreras.get(a.caminos[0])?.area ?? "—"), (k) => k),
    caminos: contar(alumnos.flatMap((a) => a.caminos), (k) => carreras.get(k)?.nombre ?? k),
    tipo: contar(alumnos.map((a) => a.tipo), (k) => TEXTO_TIPO[k as keyof typeof TEXTO_TIPO]),
    duracion: contar(alumnos.map((a) => a.duracion), (k) => TEXTO_DURACION[k as keyof typeof TEXTO_DURACION]),
    sugerencias: preocupaciones.map((p) => ({ preocupacion: p.texto, n: p.n, texto: SUGERENCIA[p.clave as Preocupacion] })),
  };
}

/** CSV del resumen (sin datos personales) para descargar. */
export function aulaACsv(r: ResumenAula): string {
  const filas: string[][] = [["seccion", "valor", "alumnos"], ["total", "alumnos", String(r.alumnos)]];
  const agregar = (seccion: string, c: Conteo[]) => c.forEach((x) => filas.push([seccion, x.texto, String(x.n)]));
  agregar("preocupacion", r.preocupaciones);
  agregar("interes", r.intereses);
  agregar("area del camino 1", r.areas);
  agregar("camino (entre sus 3)", r.caminos);
  agregar("tipo preferido", r.tipo);
  agregar("duracion preferida", r.duracion);
  return filas.map((f) => f.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
}
