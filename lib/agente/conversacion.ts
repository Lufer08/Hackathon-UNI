// Momento 1 · Te conozco (HU-04): un turno de conversación → ChatResponse. Solo servidor y sin estado:
// el historial llega del navegador (D-004) y en cada turno se vuelve a extraer el perfil de toda la charla.
import { generateText, Output } from "ai";
import type { ChatResponse, FuenteChat, MensajeChat } from "../contratos";
import { obtenerEtiquetas } from "../motor";
import { conContextoRecuperado, promptConversacion } from "../../prompts/conversacion";
import { parecePregunta, recuperarConocimiento } from "./conocimiento";
import { aPerfil, avance, caminosProvisionales, esquemaTurno, limpiar } from "./extraer";
import { conRespaldo, SinModeloError } from "./modelo";
import { hayRiesgo, respuestaCrisis } from "./crisis";
import { hayAngustia } from "./pedidos";
import { turnoSinModelo } from "./offline";
import { SALUDO } from "./saludo";
import { buscarWeb } from "./web";

/** Tope de mensajes del estudiante: al llegar, se cierra con lo que haya (plan de B). */
export const TOPE_TURNOS = 14;

export { SALUDO };

/** Si el modelo cierra antes de tiempo, se pregunta lo que falta (nunca se rellena). */
const FALTA: { parte: "intereses" | "ciudad" | "fortalezas" | "preferencias" | "preocupacion"; pregunta: string; opciones: string[]; multiple: boolean }[] = [
  { parte: "intereses", pregunta: "Antes de seguir, cuéntame un poco más: un sábado sin tareas, ¿en qué se te van las horas?", opciones: ["Videojuegos o la compu", "Dibujo y diseño", "Ayudar a personas", "Números y negocios", "Ni idea, la verdad"], multiple: true },
  { parte: "fortalezas", pregunta: "¿Y en el cole? ¿Qué curso te sale casi sin estudiar y cuál te cuesta más?", opciones: ["Matemática", "Comunicación", "Ciencia y Tecnología", "Arte y Cultura", "Inglés"], multiple: true },
  { parte: "preferencias", pregunta: "Cuando acabes el colegio, ¿te ves con algo corto (2 a 3 años) o te animas a 5 años de universidad?", opciones: ["Algo corto y técnico", "Universidad, 5 años", "Me da igual"], multiple: false },
  { parte: "ciudad", pregunta: "¿Y desde qué ciudad me escribes?", opciones: ["Lima", "Arequipa", "Trujillo", "Cusco", "Otra"], multiple: false },
  { parte: "preocupacion", pregunta: "Última: cuando piensas en elegir qué estudiar, ¿qué es lo que más te da vueltas en la cabeza?", opciones: ["Que sea muy caro", "Una carrera muy larga", "Lo que diga mi familia", "Elegir mal", "Tener que mudarme"], multiple: false },
];

const aMensajes = (mensajes: MensajeChat[]) =>
  mensajes.map((m) => ({ role: m.rol === "estudiante" ? ("user" as const) : ("assistant" as const), content: m.texto }));

/** HU-15: si hay angustia y el modelo no la atendió, se responde primero con cuidado (no depende del modelo). */
export const CUIDADO_CHAT =
  "Gracias por contármelo. Lo que sientes es válido y la decisión es tuya: aquí no hay respuestas equivocadas. Si te sirve, conversa con tu tutor o tutora, o con el psicólogo del colegio; también pueden ayudarte a hablarlo en casa.";

function conCuidado(respuesta: string, mensajes: MensajeChat[]): string {
  const ultimo = mensajes.filter((m) => m.rol === "estudiante").at(-1)?.texto ?? "";
  return hayAngustia(ultimo) && !/tutor|psic/i.test(respuesta) ? `${CUIDADO_CHAT}\n\n${respuesta}` : respuesta;
}

export type ResultadoChat = ChatResponse & { fuente: "saludo" | "gemini" | "groq" | "sin-modelo" | "crisis" };

function fuentesUnicas(fuentes: FuenteChat[]): FuenteChat[] {
  return fuentes.filter((f, i) => fuentes.findIndex((x) => x.url === f.url) === i).slice(0, 5);
}

export async function turnoConversacion(mensajes: MensajeChat[]): Promise<ResultadoChat> {
  const delEstudiante = mensajes.filter((m) => m.rol === "estudiante").length;
  if (delEstudiante === 0) return { ...SALUDO, fuente: "saludo" };
  // HU-40: ante una señal de riesgo, la respuesta es fija y no pasa por el modelo.
  const ultimo = mensajes.filter((m) => m.rol === "estudiante").at(-1)?.texto ?? "";
  if (hayRiesgo(ultimo)) return { respuesta: respuestaCrisis(), opciones: [], fuente: "crisis" };

  const biblioteca = recuperarConocimiento(ultimo);
  const web = await buscarWeb(ultimo);
  const fuentes = fuentesUnicas([...biblioteca.fuentes, ...(web?.fuentes ?? [])]);
  const instrucciones = conContextoRecuperado(promptConversacion(obtenerEtiquetas()), {
    biblioteca: biblioteca.texto,
    web: web?.texto,
  });

  let turno;
  let proveedor: string;
  try {
    const r = await conRespaldo((model, abortSignal) =>
      generateText({
        model,
        abortSignal,
        maxRetries: 0,
        instructions: instrucciones,
        messages: aMensajes(mensajes.slice(-28)),
        output: Output.object({ schema: esquemaTurno }),
      }),
    );
    turno = r.resultado.output;
    proveedor = r.proveedor;
  } catch (error) {
    if (!(error instanceof SinModeloError)) console.error("chat:", error);
    // Plan B (D-016): entrevista guiada sin IA con las mismas reglas del motor.
    const r = turnoSinModelo(mensajes);
    const contexto = [web?.texto, biblioteca.resumen].filter(Boolean).join("\n");
    const respuesta = parecePregunta(ultimo) && contexto ? `Sobre tu pregunta: ${contexto}\n\nPara seguir con tu orientación: ${r.respuesta}` : r.respuesta;
    return {
      ...r,
      respuesta: conCuidado(respuesta, mensajes),
      ...(fuentes.length ? { fuentes } : {}),
      fuente: "sin-modelo",
    };
  }

  const limpio = limpiar(turno.perfil);
  const av = avance(limpio);
  const tope = delEstudiante >= TOPE_TURNOS;
  const perfil = turno.listo || tope ? aPerfil(limpio, tope) : null;
  const provisionales = caminosProvisionales(limpio);
  const base = {
    entendido: turno.entendido.slice(0, 4),
    avance: av,
    ...(provisionales ? { caminosProvisionales: provisionales } : {}),
    ...(fuentes.length ? { fuentes } : {}),
    fuente: proveedor as "gemini" | "groq",
  };

  if (perfil) {
    return {
      ...base,
      respuesta: conCuidado(
        turno.listo ? turno.respuesta : "¡Gracias por contarme todo esto! Con lo que me dijiste ya puedo mostrarte 3 caminos para explorar.",
        mensajes,
      ),
      perfil,
    };
  }
  if (turno.listo || tope) {
    const falta = FALTA.find((f) => (f.parte === "ciudad" ? !limpio.ciudad : !av[f.parte]))!;
    return { ...base, respuesta: conCuidado(falta.pregunta, mensajes), opciones: falta.opciones, multiple: falta.multiple };
  }
  const opciones = turno.opciones.slice(0, 5);
  return { ...base, respuesta: conCuidado(turno.respuesta, mensajes), opciones, ...(turno.multiple && opciones.length > 1 ? { multiple: true } : {}) };
}
