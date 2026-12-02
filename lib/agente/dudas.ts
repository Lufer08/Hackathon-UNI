// Momento 4 · dudas sobre el camino elegido (HU-13) con resumen para papás a pedido (HU-14, D-006, D-007).
// Solo servidor. El modelo solo ve los datos de la carrera (CSV + muestra ficticia); si no hay modelo, responde el plan B.
import { generateText, isStepCount, Output } from "ai";
import { z } from "zod";
import type { Carrera, DudasRequest, DudasResponse, MensajeChat, Perfil } from "../contratos";
import { infoBecas, infoExtra, opcionesCerca, puntuar, resumenPapas, verCarrera } from "../motor";
import { PROMPT_DUDAS } from "../../prompts/dudas";
import { explicar } from "./explicar";
import { hayRiesgo, respuestaCrisis } from "./crisis";
import type { CambiosEscenario } from "../escenario";
import { ciudadesMuestra } from "../motor/muestra";
import { carreraMencionada, compararCarrera, herramientasDudas, simularEscenario } from "./herramientas";
import { conRespaldo, SinModeloError } from "./modelo";
import { esPedidoPorque, esPedidoPapas, hayAngustia, sinTildes } from "./pedidos";

export { esPedidoPapas, hayAngustia };

const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const soles = (n: number) => `S/ ${miles(n)}`;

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

/** "¿Y si no me preocupara el costo?", "¿y si estudio en la universidad?", "¿y si me mudo a Lima?" → cambios del escenario. */
export function cambiosEnTexto(pregunta: string): CambiosEscenario | null {
  const t = sinTildes(pregunta);
  if (!/\by si\b|\bsi no me preocupara\b/.test(t)) return null;
  const c: CambiosEscenario = {};
  if (/no me preocupar|sin preocupa|nada me preocupa/.test(t)) c.preocupacion = "ninguna";
  if (/universidad/.test(t)) c.tipo = "universidad";
  else if (/tecnic|instituto/.test(t)) c.tipo = "tecnico";
  if (/\bcort[ao]\b/.test(t)) c.duracion = "corta";
  else if (/\blarg[ao]\b|5 anos/.test(t)) c.duracion = "larga";
  const ciudad = ciudadesMuestra().find((x) => t.includes(sinTildes(x)));
  if (ciudad && /mud|vivo en|viviera|estudio en|estudiar en/.test(t)) c.ciudad = ciudad;
  return Object.keys(c).length ? c : null;
}

/** Plan B sin modelo: responde por palabras clave con los mismos datos; si no encaja, dice "No lo sé". */
export function respuestaSinModelo(carrera: Carrera, pregunta: string, perfil: Perfil): DudasResponse {
  const t = sinTildes(pregunta);
  const extra = infoExtra(carrera.id);
  const previo = hayAngustia(pregunta) ? `${CUIDADO}\n\n` : "";
  const con = (r: DudasResponse): DudasResponse => ({ ...r, respuesta: previo + r.respuesta });

  // HU-31 sin modelo: "¿y si…?" con un cambio reconocible se simula con el motor (mismo cálculo que el simulador).
  const cambios = cambiosEnTexto(pregunta);
  if (cambios && !carreraMencionada(pregunta, carrera.id)) {
    const s = simularEscenario(carrera, perfil, cambios);
    const antes = new Set(s.caminosAhora.slice(0, 3).map((c) => c.id));
    const nuevos = s.caminosConElCambio.slice(0, 3).filter((c) => !antes.has(c.id));
    return con({
      respuesta: [
        `Lo simulé con el motor. Con ese cambio, tus 3 caminos serían: ${s.caminosConElCambio
          .slice(0, 3)
          .map((c, i) => `${i + 1}. ${c.nombre} (${c.puntaje})`)
          .join(", ")}.`,
        nuevos.length ? `Entra${nuevos.length > 1 ? "n" : ""}: ${nuevos.map((c) => c.nombre).join(", ")}.` : "Tus 3 caminos se mantienen.",
        `${carrera.nombre} pasaría de ${s.caminoElegido.puntajeAhora} a ${s.caminoElegido.puntajeConElCambio} de 100. Puedes probar más cambios en "¿Y si…?" de Tus 3 caminos.`,
      ].join("\n"),
      datosClave: [`${s.caminoElegido.puntajeAhora} → ${s.caminoElegido.puntajeConElCambio} de 100`],
      consultas: ["Simuló otro escenario con el motor"],
    });
  }
  // HU-31 sin modelo: si nombra otra carrera de la base, se compara con datos del CSV y el motor.
  const otra = carreraMencionada(pregunta, carrera.id);
  if (otra) {
    const r = compararCarrera(carrera, perfil, otra.id);
    if (r.encontrada) {
      const f = (x: typeof r.elegida) =>
        `${x.nombre}: ${x.tipo.toLowerCase()}, ${x.duracionAnios} años, pensión desde ${soles(x.pensionMensualReferencial.min)}, encaja ${x.puntajeParaTi} de 100 con tu perfil`;
      return con({
        respuesta: [
          "Te comparo las dos con los datos de la base:",
          `• ${f(r.elegida)}.`,
          `• ${f(r.otra)}.`,
          "El puntaje no es una nota: solo dice cuánto encaja cada una con lo que me contaste. La decisión es tuya.",
        ].join("\n"),
        etiqueta: "referencial",
        datosClave: [`${r.elegida.puntajeParaTi} vs ${r.otra.puntajeParaTi} de 100`],
        consultas: [`Comparó con ${r.otra.nombre}`],
      });
    }
  }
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

const AVISO_FICTICIO = "Ojo: son datos ficticios de la demo; confírmalos con la institución.";

/** Salvaguarda sin modelo: si la respuesta da fechas o sueldos y no dice que son ficticios, lo agrega (regla 12, D-005). */
export function conAvisoFicticio(r: DudasResponse): DudasResponse {
  const t = sinTildes(r.respuesta);
  const daFechaOSueldo = /\b20\d\d\b|enero|febrero|marzo|abril|mayo|junio|julio|agosto|setiembre|septiembre|octubre|noviembre|diciembre|sueldo|salario/.test(t);
  if (!daFechaOSueldo || /ficti|de la demo/.test(t)) return r;
  return { ...r, respuesta: `${r.respuesta} ${AVISO_FICTICIO}`, etiqueta: r.etiqueta ?? "referencial" };
}

const esquema = z.object({
  respuesta: z.string().min(1),
  etiqueta: z.enum(["referencial", "no-lo-se", "ninguna"]),
  datosClave: z.array(z.string()).max(3),
});

const aMensajes = (historial: MensajeChat[]) =>
  historial.slice(-6).map((m) => ({ role: m.rol === "estudiante" ? ("user" as const) : ("assistant" as const), content: m.texto }));

export type ResultadoDudas = DudasResponse & { fuente: "motor" | "gemini" | "groq" | "sin-modelo" | "crisis" };

/** Responde una duda. Devuelve null si el carreraId no está en el CSV. */
export async function responderDuda({ carreraId, pregunta, perfil, historial = [] }: DudasRequest): Promise<ResultadoDudas | null> {
  const carrera = verCarrera(carreraId);
  if (!carrera) return null;
  if (hayRiesgo(pregunta)) return { respuesta: respuestaCrisis(), fuente: "crisis" };
  if (esPedidoPapas(pregunta)) return { ...respuestaPapas(carreraId, perfil), fuente: "motor" };
  if (esPedidoPorque(pregunta)) {
    // HU-06: el porqué sale del desglose del motor, no del modelo.
    return { respuesta: explicar(puntuar(carrera, perfil)), fuente: "motor" };
  }

  try {
    let consultas: string[] = [];
    const { resultado, proveedor } = await conRespaldo((model, abortSignal) => {
      // Cada intento (Gemini, luego Groq) empieza con su propia lista de consultas.
      consultas = [];
      return generateText({
        model,
        abortSignal,
        maxRetries: 0,
        instructions: `${PROMPT_DUDAS}\n\nDATOS:\n${JSON.stringify(datosDeLaCarrera(carrera, perfil))}`,
        messages: [...aMensajes(historial), { role: "user", content: pregunta }],
        tools: herramientasDudas(carrera, perfil, consultas),
        stopWhen: isStepCount(5),
        output: Output.object({ schema: esquema }),
      });
    });
    const { respuesta, etiqueta, datosClave } = resultado.output;
    return {
      ...conAvisoFicticio({
        respuesta,
        etiqueta: etiqueta === "ninguna" ? undefined : etiqueta,
        datosClave: datosClave.length ? datosClave : undefined,
      }),
      ...(consultas.length ? { consultas } : {}),
      fuente: proveedor as "gemini" | "groq",
    };
  } catch (error) {
    if (!(error instanceof SinModeloError)) console.error("dudas:", error);
    return { ...respuestaSinModelo(carrera, pregunta, perfil), fuente: "sin-modelo" };
  }
}
