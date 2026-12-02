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

export const PREGUNTAS: Record<Paso, { texto: string; repregunta: string; opciones: string[]; multiple: boolean }> = {
  intereses: {
    texto: SALUDO.respuesta,
    repregunta: "Tranqui, es normal no tenerlo claro: a muchos les pasa. Probemos así: ¿qué de esto te sale más natural? Marca las que quieras.",
    opciones: ["Armar cosas o arreglarlas", "Dibujo y diseño", "Ayudar a personas", "Investigar cómo funciona algo", "Números y negocios"],
    multiple: true,
  },
  fortalezas: {
    texto: "¿Y en el cole? ¿Qué cursos te salen casi sin estudiar? Márcalos, o escríbeme también cuál te cuesta (por ejemplo: \"Mate fácil, Inglés me cuesta\").",
    repregunta: "Cuéntamelo con tus palabras, por ejemplo: \"Comunicación fácil, Matemática me cuesta\". ¿Cuáles te salen mejor?",
    opciones: ["Matemática", "Comunicación", "Ciencia y Tecnología", "Arte y Cultura", "Inglés"],
    multiple: true,
  },
  preferencias: {
    texto: "Cuando acabes el colegio, ¿te ves trabajando rápido con algo corto (2 a 3 años) o te animas a 5 años de universidad?",
    repregunta: "¿Algo corto (2 a 3 años) o largo (5 años)? ¿Técnico o universidad? Si te da igual, también vale.",
    opciones: ["Algo corto y técnico", "Universidad, 5 años", "Corto, el tipo me da igual", "Me da igual"],
    multiple: false,
  },
  ciudad: {
    texto: "¿Y desde qué ciudad me escribes?",
    repregunta: "¿En qué ciudad vives?",
    opciones: ["Lima", "Arequipa", "Trujillo", "Cusco", "Piura"],
    multiple: false,
  },
  preocupacion: {
    texto: "Última: cuando piensas en elegir qué estudiar, ¿qué es lo que más te da vueltas en la cabeza?",
    repregunta: "¿Qué pesa más para ti: el costo, que la carrera sea muy larga, lo que diga tu familia, mudarte o elegir mal?",
    opciones: ["Que sea muy caro", "Una carrera muy larga", "Lo que diga mi familia", "Elegir mal", "Tener que mudarme"],
    multiple: false,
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

/** Nota deducida de cómo lo dice (HU-43): "me cuesta" → B, "lo jalo" → C, "facilísimo" → AD; si no dice nada, A. */
function notaPorPalabras(tramo: string): Nota | null {
  if (/jal|desaprob|repruebo|reprob/.test(tramo)) return "C";
  if (/cuesta|dificil|me va mal|no me va|complica|odio/.test(tramo)) return "B";
  if (/facilisim|el mejor|la mejor|siempre ad|excelente|muy bien|lo maximo/.test(tramo)) return "AD";
  if (/facil|bien|me gusta|me sale/.test(tramo)) return "A";
  return null;
}

/** "Matemática AD, Inglés me cuesta" → { Matemática: "AD", Inglés: "B" }. Cada curso lee el tramo hasta el siguiente. */
export function notasEnTexto(texto: string): Record<string, Nota> {
  const t = sinTildes(texto);
  const cursos: [string, string][] = [...CURSOS.map((c) => [sinTildes(c), c] as [string, string]), ...Object.entries(ALIAS_CURSO)];
  const hallados: { curso: string; desde: number; hasta: number }[] = [];
  for (const [clave, curso] of cursos.sort((a, b) => b[0].length - a[0].length)) {
    for (const m of t.matchAll(new RegExp(`(^|[^a-z])(${escapar(clave)})(?=[^a-z]|$)`, "g"))) {
      const desde = m.index + m[1].length;
      const hasta = desde + clave.length;
      if (!hallados.some((h) => desde < h.hasta && hasta > h.desde)) hallados.push({ curso, desde, hasta });
    }
  }
  hallados.sort((a, b) => a.desde - b.desde);
  const tramos = hallados.map((h, i) => ({ curso: h.curso, resto: t.slice(h.hasta, hallados[i + 1]?.desde ?? t.length) }));
  const notas: Record<string, Nota> = {};
  // De atrás hacia adelante: "Matemática y Comunicación me cuestan" → las dos heredan el "me cuestan".
  let siguiente: Nota | null = null;
  for (let i = tramos.length - 1; i >= 0; i--) {
    const { curso, resto } = tramos[i];
    // Nota escrita justo después del curso ("Matemática AD", "inglés: b"); "a veces" no cuenta como nota.
    const explicita = resto.match(/^[^a-z,.;]*?\b(ad|a|b|c)\b(?!\s+(veces|ver|mi|la|el|los|las|que)\b)/);
    // Solo "Mate y Comu me cuestan" hereda la nota del siguiente; con coma, cada curso va aparte.
    const conector = /^\s*(y|e|o)\s*$/.test(resto);
    const nota: Nota = explicita ? (explicita[1].toUpperCase() as Nota) : (notaPorPalabras(resto) ?? (conector ? siguiente : null) ?? "A");
    siguiente = nota;
    notas[curso] ??= nota;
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
  return { r, preguntas, ultimo: paso };
}

export function turnoSinModelo(mensajes: MensajeChat[]): ChatResponse {
  const { r, preguntas, ultimo } = respuestasPorPaso(mensajes);
  const unir = (p: Paso) => r[p].join(". ");
  const ciudadTexto = r.ciudad.at(-1)?.trim() ?? "";
  // "algo corto" o "5 años" también cuentan como duración (HU-43).
  const preferencia = sinTildes(unir("preferencias"))
    .replace(/\bcorto\b/g, "corta")
    .replace(/\blargo\b|5 anos/g, "larga");
  const igual = /igual|indiferente|no se|cualquier/.test(preferencia);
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
  if (limpio.preocupacionTexto && !limpio.preocupaciones.length && /no se|ni idea|decid/.test(sinTildes(unir("intereses")))) {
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
  // "Entendí →" muestra solo lo que salió de la última respuesta (la del paso que se acaba de preguntar).
  const deLaUltima: Record<Paso, string[]> = {
    intereses: limpio.intereses.slice(0, 4),
    fortalezas: Object.entries(limpio.notas).slice(0, 4).map(([c, n]) => `${n} en ${c}`),
    preferencias: limpio.duracion ? [limpio.duracion === "indiferente" ? "duración: me da igual" : `carrera ${limpio.duracion}`] : [],
    ciudad: limpio.ciudad ? [limpio.ciudad] : [],
    preocupacion: limpio.preocupacionTexto ? [limpio.preocupacionTexto.slice(0, 30)] : [],
  };
  const entendido = ultimo ? deLaUltima[ultimo] : [];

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
  const pregunta = preguntas[siguiente] > 0 ? q.repregunta : q.texto;
  const eco = ultimo && ultimo !== siguiente ? reaccion(ultimo, limpio) : "";
  return { respuesta: eco ? `${eco} ${pregunta}` : pregunta, opciones: q.opciones, multiple: q.multiple, entendido, avance: av, ...extra };
}

/** HU-43: el plan B también reacciona con lo que entendió de la respuesta anterior (solo datos ya validados). */
function reaccion(paso: Paso, l: { intereses: string[]; notas: Record<string, Nota>; duracion: string | null; tipo: string | null; ciudad: string | null }): string {
  const lista = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} y ${xs.at(-1)}` : xs[0]);
  if (paso === "intereses" && l.intereses.length) return `Anoto: ${lista(l.intereses.slice(0, 3))}.`;
  if (paso === "fortalezas") {
    const notas = Object.entries(l.notas);
    if (!notas.length) return "";
    const faciles = notas.filter(([, n]) => n === "AD" || n === "A").map(([c]) => c);
    const cuestan = notas.filter(([, n]) => n === "B" || n === "C").map(([c]) => c);
    return [faciles.length ? `${lista(faciles)} te sale${faciles.length > 1 ? "n" : ""} bien` : "", cuestan.length ? `${lista(cuestan)} te cuesta${cuestan.length > 1 ? "n" : ""} un poco más` : ""]
      .filter(Boolean)
      .join(" y ")
      .replace(/^./, (c) => c.toUpperCase())
      .concat(", anotado.");
  }
  if (paso === "preferencias" && l.duracion) {
    return l.duracion === "corta" ? "Algo corto para empezar pronto, entendido." : l.duracion === "larga" ? "Sin miedo a 5 años, entendido." : "Te da igual cuánto dure, vale.";
  }
  if (paso === "ciudad" && l.ciudad) return `${l.ciudad}, anotado.`;
  return "";
}
