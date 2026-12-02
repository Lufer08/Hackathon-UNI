// lib/contratos.ts — lo único compartido por los 3 frentes.
// Cambia SOLO con acuerdo de los 3, registrado en memoria/DECISIONES.md.
// Ajustado a las columnas reales de data/manantial-carreras.csv y data/manantial-perfiles.csv (D-007).

export type Nota = "AD" | "A" | "B" | "C";

export type Preocupacion =
  | "costo"
  | "duracion"
  | "familia"
  | "mudanza"
  | "elegir_mal"
  | "notas"
  | "no_existe_en_ciudad"
  | "indecision";

export type TipoCarrera = "Carrera universitaria" | "Programa técnico";

/** Fila de manantial-carreras.csv ya procesada (las listas separadas por ";" pasan a arreglos). */
export interface Carrera {
  id: string; // 'C01' a 'C40'
  nombre: string;
  tipo: TipoCarrera;
  area: string;
  duracionAnios: number;
  pensionMin: number; // pension_mensual_min_soles_ref
  pensionMax: number; // pension_mensual_max_soles_ref
  requisitos: string[];
  cursosRelacionados: string[];
  interesesAfines: string[]; // etiquetas de la lista cerrada
  salidasLaborales: string[];
}

/** Perfil del estudiante: lo arma el agente (B) en la conversación o sale de manantial-perfiles.csv (A). */
export interface Perfil {
  id?: string; // 'P01' si viene del CSV de ejemplo
  edad?: number;
  grado?: string; // '5.° de secundaria'
  ciudad: string;
  intereses: string[]; // SOLO etiquetas de la lista cerrada (interesesAfines del CSV de carreras)
  fortalezas: string[]; // 'lógica', 'paciencia'
  notas: Record<string, Nota>; // { 'Matemática': 'AD', ... } (columnas nota_<curso>)
  preferencias: {
    duracion: "corta" | "larga" | "indiferente";
    tipo: "tecnico" | "universidad" | "indiferente";
  };
  preferenciaTexto?: string; // columna 'preferencia' tal cual
  presupuestoMensual?: number; // informativo: NO filtra carreras (decisión de la propuesta)
  preocupaciones: Preocupacion[];
  preocupacionTexto?: string; // columna 'preocupacion' tal cual
}

/** Puntos por factor. Máximos: intereses 50 · notas 25 · preferencias 15 · preocupación 10. */
export interface Desglose {
  intereses: number;
  notas: number;
  preferencias: number;
  preocupacion: number;
}

export interface Recomendacion {
  carreraId: string;
  nombre: string;
  puntaje: number; // 0 a 100 = suma del desglose
  desglose: Desglose;
  motivos: string[]; // hechos verificables: "interés 'programar' coincide", "AD en Matemática"
  datos: {
    tipo: TipoCarrera;
    duracionAnios: number;
    requisitos: string[];
    salidas: string[];
    pensionMin: number;
    pensionMax: number;
  };
}

// ---------- API ----------

export interface MensajeChat {
  rol: "estudiante" | "rumbo";
  texto: string;
  fuentes?: FuenteChat[];
}

export interface FuenteChat {
  titulo: string;
  url: string;
}

/** POST /api/chat (dueño B) */
export interface ChatRequest {
  mensajes: MensajeChat[];
}
export interface ChatResponse {
  respuesta: string;
  opciones?: string[]; // respuestas rápidas (chips de selección)
  multiple?: boolean; // HU-43 (D-027): las opciones se pueden marcar varias y enviar juntas
  entendido?: string[]; // etiquetas que el agente entendió del último mensaje ("Entendí →")
  avance?: { intereses: boolean; fortalezas: boolean; preferencias: boolean; preocupacion: boolean };
  perfil?: Perfil; // llega cuando la conversación termina
  caminosProvisionales?: { carreraId: string; nombre: string; puntaje: number }[]; // HU-33 (D-022): top 3 del motor con lo entendido hasta ahora
  fuentes?: FuenteChat[]; // fuentes oficiales cuando se usó búsqueda web o la biblioteca local
}

/** POST /api/recomendar (motor de A, ruta de B) */
export interface RecomendarRequest {
  perfil: Perfil;
}
export type RecomendarResponse = Recomendacion[]; // top 3 primero

/** POST /api/dudas (dueño B). También responde "¿cómo se lo explico a mis papás?" (D-006). */
export interface DudasRequest {
  carreraId: string;
  pregunta: string;
  perfil: Perfil;
  historial?: MensajeChat[];
}
export interface DudasResponse {
  respuesta: string;
  etiqueta?: "referencial" | "no-lo-se";
  datosClave?: string[]; // p. ej. ["3 años", "Desde S/ 0", "Sueldo S/ 1 800 – 3 000 (ref.)"]
  consultas?: string[]; // HU-31 (D-021): herramientas que usó el agente, en palabras simples ("Comparó con Enfermería")
}

// ---------- Datos ficticios para la demo (D-005) ----------
// Viven en data/muestra/*.json. Todo registro lleva esFicticio: true y la UI muestra su etiqueta.

export interface DatoFicticio {
  esFicticio: true;
  fuenteSugerida?: string; // dónde estaría el dato real (SUNEDU, Ponte en Carrera, web de la universidad)
}

export interface InfoExtraCarrera extends DatoFicticio {
  carreraId: string;
  sueldoRef?: { min: number; max: number }; // soles al mes, primeros años
  admision?: { proximoExamen: string; fechaIdeal: string; segundaOportunidad?: string };
  beneficios?: string[]; // becas y descuentos posibles
  dondeEstudiar?: { ciudad: string; tipo: string; costo: string }[];
}

export interface OpcionComparada extends DatoFicticio {
  id: string;
  carreraId: string;
  nombre: string; // genérico: "Universidad Pública A"
  gestion: "publica" | "privada";
  licenciada: boolean;
  sede: string;
  pensionRef: string;
  duracion: string;
  proximoExamen: string;
  fechaIdeal: string;
  otrasFormasIngreso: string[];
  becas: string[];
  descuentos: string[];
  beneficios: string[];
  mallaUrl: string;
}

export interface EstudianteGuia extends DatoFicticio {
  id: string;
  alias: string; // "Valeria R."
  ciclo: number; // 5 o más
  universidad: string;
  carreraId: string;
  frase: string;
  temas: string[];
  horarios: { fecha: string; horas: string[] }[]; // fecha ISO 'AAAA-MM-DD'
  verificado: boolean;
}

/** Cita simulada: vive solo en el navegador, no se envía ni se guarda en servidor. */
export interface Cita extends DatoFicticio {
  estudianteId: string;
  fecha: string;
  hora: string;
  pregunta?: string;
  consentimiento: boolean;
}
