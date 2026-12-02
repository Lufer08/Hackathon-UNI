// Datos ficticios de la demo (D-005), generados por scripts/generar-muestra.mjs. Todo registro trae esFicticio: true.
// Se importan como JSON (sin fs): este módulo se puede usar en componentes cliente y viaja con el build a Vercel.
// Fechas en ISO 'AAAA-MM-DD'. En carreras sin examen, proximoExamen es la fecha del próximo proceso de admisión.
import type { DatoFicticio, EstudianteGuia, InfoExtraCarrera, OpcionComparada } from "../contratos";
import estudiantes from "../../data/muestra/estudiantes.json";
import infoCarreras from "../../data/muestra/info-carreras.json";
import opcionesCiudad from "../../data/muestra/opciones-ciudad.json";
import universidades from "../../data/muestra/universidades.json";

/** Una de las 9 ciudades de los perfiles, con las ciudades cercanas donde buscar si la carrera no está. */
export interface CiudadMuestra extends DatoFicticio {
  ciudad: string;
  region: string;
  cercanas: string[];
  nota?: string;
}

// El JSON tipa esFicticio como boolean; las pruebas (tests/muestra.test.ts) verifican que siempre sea true.
const INFO = infoCarreras as InfoExtraCarrera[];
const OPCIONES = universidades as OpcionComparada[];
const ESTUDIANTES = estudiantes as EstudianteGuia[];
const CIUDADES = opcionesCiudad as CiudadMuestra[];

/** Sueldo referencial, admisión, beneficios y dónde estudiar (ficticios) de una carrera, o null si el id no existe. */
export const infoExtra = (carreraId: string): InfoExtraCarrera | null => INFO.find((i) => i.carreraId === carreraId) ?? null;

/** Las opciones donde se estudia una carrera (4 por carrera, sin ranking: el orden no es una calificación). */
export const opcionesComparadas = (carreraId: string): OpcionComparada[] => OPCIONES.filter((o) => o.carreraId === carreraId);

/** Estudiantes guía ficticios (5.° ciclo o más), de una carrera o todos. */
export const estudiantesGuia = (carreraId?: string): EstudianteGuia[] =>
  carreraId ? ESTUDIANTES.filter((e) => e.carreraId === carreraId) : ESTUDIANTES;

/** Quita tildes y mayúsculas para comparar nombres de ciudad ("cusco" = "Cusco"). */
export const claveCiudad = (ciudad: string) =>
  ciudad
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .toLowerCase();

/** Datos de una ciudad de la muestra, o null si no está entre las 9 de los perfiles. */
export const ciudadMuestra = (ciudad: string): CiudadMuestra | null =>
  CIUDADES.find((c) => claveCiudad(c.ciudad) === claveCiudad(ciudad)) ?? null;

/** Las 9 ciudades de la muestra (las de los perfiles), para elegir en el simulador. */
export const ciudadesMuestra = (): string[] => CIUDADES.map((c) => c.ciudad);
