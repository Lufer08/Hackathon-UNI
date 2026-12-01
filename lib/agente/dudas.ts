// Momento 4 · dudas sobre el camino elegido (HU-13) con resumen para papás a pedido (HU-14, D-006, D-007).
// Solo servidor. El modelo solo ve los datos de la carrera (CSV + muestra ficticia); si no hay modelo, responde el plan B.
import { generateText, Output } from "ai";
import { z } from "zod";
import type { Carrera, DudasRequest, DudasResponse, MensajeChat, Perfil } from "../contratos";
import { infoBecas, infoExtra, opcionesCerca, resumenPapas, verCarrera } from "../motor";
import { PROMPT_DUDAS } from "../../prompts/dudas";
import { conRespaldo, SinModeloError } from "./modelo";

const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const soles = (n: number) => `S/ ${miles(n)}`;
const sinTildes = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** "¿Cómo se lo explico a mis papás?" y variantes: mención de la familia + verbo de contar/explicar. */
export function esPedidoPapas(pregunta: string): boolean {
  const t = sinTildes(pregunta);
  return /\b(papas?|mamas?|padres?|familia|apoderad[oa]s?|en casa)\b/.test(t) && /(explic|cont|dig|deci|resum|convenc|entiend|muestr|ensen)/.test(t);
}

/** Señales de angustia o presión (HU-15): el chat responde con cuidado y sugiere tutor o psicólogo. */
export function hayAngustia(pregunta: string): boolean {
  return /(presion|me obligan|obligad|ansie|angusti|miedo|triste|llor|no puedo mas|decepcion|estres|me da panico|no se que hacer)/.test(
    sinTildes(pregunta),
  );
}

/** Datos que el modelo puede usar: la carrera del CSV, la muestra ficticia y Beca 18. */
export function datosDeLaCarrera(carrera: Carrera, perfil: Perfil) {
  const extra = infoExtra(carrera.id);
  const cerca = perfil.ciudad ? opcionesCerca(perfil.ciudad, carrera.id) : null;
  return {
    carrera: {
      nombre: carrera.nombre,
      tipo: carrera.tipo,
      area: carrera.area,
      duracionAnios: carrera.duracionAnios,
      pensionMensualReferencial: { min: carrera.pensionMin, max: carrera.pensionMax, nota: "0 = hay opción pública sin pensión" },
      requisitos: carrera.requisitos,
      cursosRelacionados: carrera.cursosRelacionados,
      salidasLaborales: carrera.salidasLaborales,
    },
    datosFicticiosDeLaDemo: extra
      ? {
          sueldoMensualPrimerosAnios: extra.sueldoRef,
          admision: extra.admision,
          beneficios: extra.beneficios,
          dondeEstudiar: extra.dondeEstudiar,
          enLaCiudadDelEstudiante: cerca?.resumen,
        }
      : null,
    beca18: infoBecas(),
    estudiante: { ciudad: perfil.ciudad, intereses: perfil.intereses, preocupacion: perfil.preocupacionTexto ?? perfil.preocupaciones },
  };
}

const CUIDADO =
  "Lo que sientes es válido, y está bien tomarte tu tiempo: la decisión es tuya. Si te sirve, conversa con tu tutor o tutora, o con el psicólogo del colegio; también pueden ayudarte a hablarlo en casa.";

/** Resumen para papás: solo datos del motor (resumenPapas), sin modelo. */
function respuestaPapas(carreraId: string, perfil: Perfil): DudasResponse {
  const r = resumenPapas(carreraId, perfil)!;
  const respuesta = [
    `Aquí tienes un resumen de ${r.nombre} para leerlo con tu familia (puedes copiarlo):`,
    ...r.puntos.map((p) => `• ${p}`),
    "Los costos son referenciales y el sueldo es un dato ficticio de la demo.",
  ].join("\n");
  return { respuesta, etiqueta: "referencial", datosClave: r.datosClave };
}

/** Plan B sin modelo: responde por palabras clave con los mismos datos; si no encaja, dice "No lo sé". */
export function respuestaSinModelo(carrera: Carrera, pregunta: string, perfil: Perfil): DudasResponse {
  const t = sinTildes(pregunta);
  const extra = infoExtra(carrera.id);
  const previo = hayAngustia(pregunta) ? `${CUIDADO}\n\n` : "";
  const con = (r: DudasResponse): DudasResponse => ({ ...r, respuesta: previo + r.respuesta });

  if (/(cost|pension|plata|dinero|pagar|cara|caro|precio|cuanto cuesta)/.test(t)) {
    return con({
      respuesta:
        carrera.pensionMin === 0
          ? `${carrera.nombre} tiene opción pública sin pensión. En privadas, la pensión llega hasta ${soles(carrera.pensionMax)} al mes (referencial). Si te preocupa pagarla, revisa Beca 18 en la web de PRONABEC.`
          : `La pensión de ${carrera.nombre} va de ${soles(carrera.pensionMin)} a ${soles(carrera.pensionMax)} al mes (referencial). Si te preocupa pagarla, revisa Beca 18 en la web de PRONABEC.`,
      etiqueta: "referencial",
      datosClave: [`Desde ${soles(carrera.pensionMin)}`, `Hasta ${soles(carrera.pensionMax)}`],
    });
  }
  if (/(beca|pronabec|financ|credito)/.test(t)) {
    const b = infoBecas();
    return con({ respuesta: `${b.descripcion} Más información: ${b.enlace}`, etiqueta: "referencial", datosClave: [b.nombre] });
  }
  if (/(sueldo|gan|salario|pagan)/.test(t) && extra?.sueldoRef) {
    return con({
      respuesta: `En los primeros años, el sueldo va de ${soles(extra.sueldoRef.min)} a ${soles(extra.sueldoRef.max)} al mes. Es un dato ficticio de la demo: el real lo puedes revisar en Ponte en Carrera.`,
      etiqueta: "referencial",
      datosClave: [`Sueldo ${soles(extra.sueldoRef.min)} – ${miles(extra.sueldoRef.max)} (ref.)`],
    });
  }
  if (/(trabaj|chamba|empleo|salida|de que)/.test(t)) {
    return con({
      respuesta: `Con ${carrera.nombre} puedes trabajar en: ${carrera.salidasLaborales.join(", ")}.`,
      datosClave: carrera.salidasLaborales.slice(0, 3),
    });
  }
  if (/(dura|anos|tiempo|cuanto demora)/.test(t)) {
    return con({
      respuesta: `${carrera.nombre} dura ${carrera.duracionAnios} años (${carrera.tipo.toLowerCase()}).`,
      datosClave: [`${carrera.duracionAnios} años`],
    });
  }
  if (/(requisit|necesito|ingres|postul|examen|admision|fecha|cuando)/.test(t)) {
    const fechas = extra?.admision
      ? ` Fechas de la demo (ficticias): fecha ideal para postular ${extra.admision.fechaIdeal}, próximo examen o proceso ${extra.admision.proximoExamen}.`
      : "";
    return con({
      respuesta: `Para ${carrera.nombre} te piden: ${carrera.requisitos.join(", ")}.${fechas} Confirma las fechas reales con la oficina de admisión.`,
      etiqueta: fechas ? "referencial" : undefined,
      datosClave: carrera.requisitos.slice(0, 3),
    });
  }
  if (/(donde|ciudad|mudar|cerca|universidad|instituto)/.test(t) && perfil.ciudad) {
    const cerca = opcionesCerca(perfil.ciudad, carrera.id);
    if (cerca) return con({ respuesta: cerca.resumen, etiqueta: "referencial" });
  }
  if (/(curso|materia|estudia|malla|llevo)/.test(t)) {
    return con({
      respuesta: `Se relaciona con estos cursos del colegio: ${carrera.cursosRelacionados.join(", ")}. La malla completa no la tengo: revísala en la web de cada institución.`,
      etiqueta: "referencial",
    });
  }
  if (previo) return { respuesta: CUIDADO };
  return {
    respuesta: `No lo sé con certeza. Para eso te conviene preguntar a tu tutor o tutora, o a la oficina de admisión de la institución donde quieras estudiar ${carrera.nombre}.`,
    etiqueta: "no-lo-se",
  };
}

const esquema = z.object({
  respuesta: z.string().min(1),
  etiqueta: z.enum(["referencial", "no-lo-se", "ninguna"]),
  datosClave: z.array(z.string()).max(3),
});

const aMensajes = (historial: MensajeChat[]) =>
  historial.slice(-6).map((m) => ({ role: m.rol === "estudiante" ? ("user" as const) : ("assistant" as const), content: m.texto }));

export type ResultadoDudas = DudasResponse & { fuente: "motor" | "gemini" | "groq" | "sin-modelo" };

/** Responde una duda. Devuelve null si el carreraId no está en el CSV. */
export async function responderDuda({ carreraId, pregunta, perfil, historial = [] }: DudasRequest): Promise<ResultadoDudas | null> {
  const carrera = verCarrera(carreraId);
  if (!carrera) return null;
  if (esPedidoPapas(pregunta)) return { ...respuestaPapas(carreraId, perfil), fuente: "motor" };

  try {
    const { resultado, proveedor } = await conRespaldo((model, abortSignal) =>
      generateText({
        model,
        abortSignal,
        maxRetries: 0,
        instructions: `${PROMPT_DUDAS}\n\nDATOS:\n${JSON.stringify(datosDeLaCarrera(carrera, perfil))}`,
        messages: [...aMensajes(historial), { role: "user", content: pregunta }],
        output: Output.object({ schema: esquema }),
      }),
    );
    const { respuesta, etiqueta, datosClave } = resultado.output;
    return {
      respuesta,
      etiqueta: etiqueta === "ninguna" ? undefined : etiqueta,
      datosClave: datosClave.length ? datosClave : undefined,
      fuente: proveedor as "gemini" | "groq",
    };
  } catch (error) {
    if (!(error instanceof SinModeloError)) console.error("dudas:", error);
    return { ...respuestaSinModelo(carrera, pregunta, perfil), fuente: "sin-modelo" };
  }
}
