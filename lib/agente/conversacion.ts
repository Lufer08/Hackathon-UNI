// Momento 1 · Te conozco (HU-04): un turno de conversación → ChatResponse. Solo servidor y sin estado:
// el historial llega del navegador (D-004) y en cada turno se vuelve a extraer el perfil de toda la charla.
import { generateText, Output } from "ai";
import type { ChatResponse, FuenteChat, MensajeChat } from "../contratos";
import { obtenerEtiquetas } from "../motor";
import { conContextoRecuperado, promptConversacion } from "../../prompts/conversacion";
import { parecePregunta, recuperarConocimiento } from "./conocimiento";
import { aPerfil, avance, esquemaTurno, limpiar } from "./extraer";
import { conRespaldo, SinModeloError } from "./modelo";
import { hayAngustia } from "./pedidos";
import { turnoSinModelo } from "./offline";
import { SALUDO } from "./saludo";
import { buscarWeb } from "./web";

/** Tope de mensajes del estudiante: al llegar, se cierra con lo que haya (plan de B). */
export const TOPE_TURNOS = 14;

export { SALUDO };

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

function fuentesUnicas(fuentes: FuenteChat[]): FuenteChat[] {
  return fuentes.filter((f, i) => fuentes.findIndex((x) => x.url === f.url) === i).slice(0, 5);
}

export async function turnoConversacion(mensajes: MensajeChat[]): Promise<ResultadoChat> {
  const delEstudiante = mensajes.filter((m) => m.rol === "estudiante").length;
  if (delEstudiante === 0) return { ...SALUDO, fuente: "saludo" };

  const ultimo = mensajes.filter((m) => m.rol === "estudiante").at(-1)?.texto ?? "";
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
  const base = {
    entendido: turno.entendido.slice(0, 4),
    avance: av,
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
    return { ...base, respuesta: conCuidado(falta.pregunta, mensajes), opciones: falta.opciones };
  }
  return { ...base, respuesta: conCuidado(turno.respuesta, mensajes), opciones: turno.opciones.slice(0, 5) };
}
