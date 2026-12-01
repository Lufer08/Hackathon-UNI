// Momento 1 · Te conozco (HU-04): un turno de conversación → ChatResponse. Solo servidor y sin estado:
// el historial llega del navegador (D-004) y en cada turno se vuelve a extraer el perfil de toda la charla.
import { generateText, Output } from "ai";
import type { ChatResponse, MensajeChat } from "../contratos";
import { obtenerEtiquetas } from "../motor";
import { promptConversacion } from "../../prompts/conversacion";
import { aPerfil, avance, esquemaTurno, limpiar } from "./extraer";
import { conRespaldo, SinModeloError } from "./modelo";
import { hayAngustia } from "./pedidos";

/** Tope de mensajes del estudiante: al llegar, se cierra con lo que haya (plan de B). */
export const TOPE_TURNOS = 10;

export const SALUDO: ChatResponse = {
  respuesta:
    "¡Hola! Soy Rumbo. Vamos a conversar un rato para conocerte y mostrarte 3 caminos que podrían ir contigo. No hay respuestas correctas y no guardo tus datos. Para empezar: ¿qué haces en tu tiempo libre que se te pasan las horas?",
  opciones: ["Videojuegos o tecnología", "Dibujar o diseñar", "Ayudar a otras personas", "Hacer deporte", "No sé todavía"],
  avance: { intereses: false, fortalezas: false, preferencias: false, preocupacion: false },
};

/** Si el modelo cierra antes de tiempo, se pregunta lo que falta (nunca se rellena). */
const FALTA: { parte: "intereses" | "ciudad" | "fortalezas" | "preferencias" | "preocupacion"; pregunta: string; opciones: string[] }[] = [
  { parte: "intereses", pregunta: "Antes de seguir, cuéntame un poco más: ¿qué te gusta hacer?", opciones: ["Tecnología", "Arte o diseño", "Ayudar a personas", "Números", "No sé todavía"] },
  { parte: "fortalezas", pregunta: "¿En qué cursos del colegio te va mejor y qué nota sueles tener?", opciones: ["Matemática", "Comunicación", "Ciencia y Tecnología", "Arte y Cultura"] },
  { parte: "preferencias", pregunta: "¿Prefieres una carrera corta (2 a 3 años) o larga (5 años)? ¿Técnico o universidad?", opciones: ["Corta y técnica", "Larga, universidad", "Me da igual"] },
  { parte: "ciudad", pregunta: "¿En qué ciudad vives?", opciones: ["Lima", "Arequipa", "Trujillo", "Cusco", "Otra"] },
  { parte: "preocupacion", pregunta: "Última: ¿qué es lo que más te preocupa al elegir qué estudiar?", opciones: ["El costo", "Que dure mucho", "Lo que piense mi familia", "Elegir mal", "Mudarme"] },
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

export type ResultadoChat = ChatResponse & { fuente: "saludo" | "gemini" | "groq" | "sin-modelo" };

export async function turnoConversacion(mensajes: MensajeChat[]): Promise<ResultadoChat> {
  const delEstudiante = mensajes.filter((m) => m.rol === "estudiante").length;
  if (delEstudiante === 0) return { ...SALUDO, fuente: "saludo" };

  let turno;
  let proveedor: string;
  try {
    const r = await conRespaldo((model, abortSignal) =>
      generateText({
        model,
        abortSignal,
        maxRetries: 0,
        instructions: promptConversacion(obtenerEtiquetas()),
        messages: aMensajes(mensajes.slice(-20)),
        output: Output.object({ schema: esquemaTurno }),
      }),
    );
    turno = r.resultado.output;
    proveedor = r.proveedor;
  } catch (error) {
    if (!(error instanceof SinModeloError)) console.error("chat:", error);
    return {
      respuesta:
        "Ahora mismo no puedo conversar (el servicio de IA no responde). Mientras tanto, puedes volver al inicio y probar con un perfil de ejemplo para ver cómo funciona.",
      fuente: "sin-modelo",
    };
  }

  const limpio = limpiar(turno.perfil);
  const av = avance(limpio);
  const tope = delEstudiante >= TOPE_TURNOS;
  const perfil = turno.listo || tope ? aPerfil(limpio, tope) : null;
  const base = { entendido: turno.entendido.slice(0, 4), avance: av, fuente: proveedor as "gemini" | "groq" };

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
    return { ...base, respuesta: conCuidado(falta.pregunta, mensajes), opciones: falta.opciones };
  }
  return { ...base, respuesta: conCuidado(turno.respuesta, mensajes), opciones: turno.opciones.slice(0, 5) };
}
