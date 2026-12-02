// Plan B sin IA (HU-23, D-016): entrevista guiada con preguntas fijas y chips. Las respuestas se leen con las
// mismas reglas del motor (lista cerrada + mapeo D-011, notas, preferencia, preocupación). Nunca inventa:
// lo que no entiende lo vuelve a preguntar una vez y, si sigue sin entender, lo deja vacío.
import type { ChatResponse, MensajeChat, Nota } from "../contratos";
import { MAPEO_INTERESES, normalizarPreferencia, normalizarPreocupacion, obtenerEtiquetas } from "../motor";
import { CURSOS } from "../../prompts/conversacion";
import { ALIAS_CURSO, aPerfil, avance, caminosProvisionales } from "./extraer";
import { sinTildes } from "./pedidos";
import { SALUDO } from "./saludo";

type Paso = "intereses" | "fortalezas" | "preferencias" | "ciudad" | "preocupacion";

export const PREGUNTAS: Record<Paso, { texto: string; repregunta: string; opciones: string[] }> = {
  intereses: {
    texto: SALUDO.respuesta,
    repregunta:
      "Tranquilo, es normal no tenerlo claro. Piensa en un sábado libre: ¿qué de esto te llama más? Puedes elegir varias.",
    opciones: ["Crear aplicaciones", "Dibujar", "Ayudar a personas", "Armar cosas", "Investigar"],
  },
  fortalezas: {
    texto: "¡Bien! Ahora, ¿en qué cursos del colegio te va mejor y qué nota sueles tener (AD, A, B o C)?",
    repregunta: "Cuéntamelo así, por ejemplo: \"Matemática AD, Comunicación A\". ¿En cuáles te va mejor?",
    opciones: ["Matemática AD", "Comunicación A", "Ciencia y Tecnología A", "Arte y Cultura A"],
  },
  preferencias: {
    texto: "¿Prefieres una carrera corta (2 a 3 años) o larga (5 años)? ¿Técnico o universidad?",
    repregunta: "¿Corta o larga? ¿Técnico o universidad? Si te da igual, también vale.",
    opciones: ["Corta y técnica", "Larga, universidad", "Corta, me da igual el tipo", "Me da igual"],
  },
  ciudad: {
    texto: "¿En qué ciudad vives?",
    repregunta: "¿En qué ciudad vives?",
    opciones: ["Lima", "Arequipa", "Trujillo", "Cusco", "Piura"],
  },
  preocupacion: {
    texto: "Última pregunta: ¿qué es lo que más te preocupa al elegir qué estudiar?",
    repregunta: "¿Qué te preocupa más: el costo, que dure mucho, lo que piense tu familia, mudarte o elegir mal?",
    opciones: ["El costo", "Que dure mucho", "Lo que piense mi familia", "Elegir mal", "Mudarme"],
  },
};
const ORDEN: Paso[] = ["intereses", "fortalezas", "preferencias", "ciudad", "preocupacion"];

const escapar = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const contiene = (texto: string, frase: string) => new RegExp(`(^|[^a-z])${escapar(sinTildes(frase))}([^a-z]|$)`).test(texto);

/** Etiquetas de la lista cerrada (o de la tabla de mapeo) que aparecen en el texto. */
export function interesesEnTexto(texto: string): string[] {
  const t = sinTildes(texto);
  const directas = obtenerEtiquetas().filter((e) => contiene(t, e));
  const mapeadas = Object.entries(MAPEO_INTERESES).flatMap(([k, v]) => (contiene(t, k) ? v : []));
  const plural = obtenerEtiquetas().filter((e) => contiene(t, `${e}s`) || contiene(t, e.replace(/r$/, "ndo")));
  return [...new Set([...directas, ...mapeadas, ...plural])];
}

/** "Matemática AD, me va bien en Inglés" → { Matemática: "AD", Inglés: "A" }. */
export function notasEnTexto(texto: string): Record<string, Nota> {
  const t = sinTildes(texto);
  const cursos: [string, string][] = [...CURSOS.map((c) => [sinTildes(c), c] as [string, string]), ...Object.entries(ALIAS_CURSO)];
  const notas: Record<string, Nota> = {};
  for (const [clave, curso] of cursos.sort((a, b) => b[0].length - a[0].length)) {
    const m = t.match(new RegExp(`(^|[^a-z])${escapar(clave)}[^a-z,.;]*?\\b(ad|a|b|c)\\b`));
    if (m && !notas[curso]) notas[curso] = m[2].toUpperCase() as Nota;
    else if (!notas[curso] && contiene(t, clave)) notas[curso] = "A"; // "me va bien en X" sin nota
  }
  return notas;
}

const CIUDADES = ["Lima", "Arequipa", "Trujillo", "Cusco", "Piura", "Huancayo", "Iquitos", "Chiclayo", "Puno"];

/** Respuestas del estudiante agrupadas por la pregunta que las precedió. */
function respuestasPorPaso(mensajes: MensajeChat[]) {
  const r: Record<Paso, string[]> = { intereses: [], fortalezas: [], preferencias: [], ciudad: [], preocupacion: [] };
  const preguntas: Record<Paso, number> = { intereses: 0, fortalezas: 0, preferencias: 0, ciudad: 0, preocupacion: 0 };
  let paso: Paso | null = null;
  for (const m of mensajes) {
    if (m.rol === "rumbo") {
      paso = ORDEN.find((p) => m.texto.includes(PREGUNTAS[p].texto) || m.texto.includes(PREGUNTAS[p].repregunta)) ?? paso;
      if (paso) preguntas[paso]++;
    } else if (paso) r[paso].push(m.texto);
  }
  return { r, preguntas };
}

export function turnoSinModelo(mensajes: MensajeChat[]): ChatResponse {
  const { r, preguntas } = respuestasPorPaso(mensajes);
  const unir = (p: Paso) => r[p].join(". ");
  const ciudadTexto = r.ciudad.at(-1)?.trim() ?? "";
  const preferencia = unir("preferencias");
  const igual = /igual|indiferente|no se|cualquier/.test(sinTildes(preferencia));
  const pref = normalizarPreferencia(preferencia);
  const limpio = {
    intereses: interesesEnTexto(unir("intereses")),
    fortalezas: [] as string[],
    notas: notasEnTexto(unir("fortalezas")),
    duracion: r.preferencias.length ? pref.duracion : null,
    tipo: r.preferencias.length ? (pref.tipo !== "indiferente" || igual || pref.duracion !== "indiferente" ? pref.tipo : null) : null,
    ciudad: ciudadTexto ? (CIUDADES.find((c) => contiene(sinTildes(ciudadTexto), c)) ?? ciudadTexto.slice(0, 40)) : null,
    preocupaciones: normalizarPreocupacion(unir("preocupacion")),
    preocupacionTexto: r.preocupacion.at(-1)?.trim() || null,
  };
  if (limpio.preocupacionTexto && !limpio.preocupaciones.length && /no se|decid/.test(sinTildes(unir("intereses")))) {
    limpio.preocupaciones = ["indecision"];
  }
  const av = avance(limpio);
  const provisionales = caminosProvisionales(limpio);
  const extra = provisionales ? { caminosProvisionales: provisionales } : {};
  const lleno: Record<Paso, boolean> = {
    intereses: av.intereses,
    fortalezas: av.fortalezas,
    preferencias: av.preferencias,
    ciudad: Boolean(limpio.ciudad),
    preocupacion: av.preocupacion,
  };
  // Intereses y ciudad se repreguntan hasta tenerlos; el resto, una sola repregunta.
  const siguiente = ORDEN.find((p) => !lleno[p] && (p === "intereses" || p === "ciudad" || preguntas[p] < 2));
  const entendido = [...limpio.intereses.slice(0, 2), ...Object.entries(limpio.notas).slice(0, 2).map(([c, n]) => `${n} en ${c}`)];

  if (!siguiente) {
    const perfil = aPerfil(limpio, true)!;
    return {
      respuesta: "¡Gracias por contarme todo esto! Con lo que me dijiste ya puedo mostrarte 3 caminos para explorar.",
      entendido,
      avance: av,
      ...extra,
      perfil,
    };
  }
  const q = PREGUNTAS[siguiente];
  return { respuesta: preguntas[siguiente] > 0 ? q.repregunta : q.texto, opciones: q.opciones, entendido, avance: av, ...extra };
}
