// Herramientas que usa el agente (B) y las pantallas: solo datos del CSV y de data/muestra (ficticios, D-005).
// Un carreraId que no existe devuelve null, nunca un error sin controlar.
import type { Carrera, DatoFicticio, OpcionComparada, Perfil } from "../contratos";
import { cargarCarreras } from "./csv";
import { ciudadMuestra, claveCiudad, infoExtra, opcionesComparadas } from "./muestra";

const listar = (partes: string[]) =>
  partes.length > 1 ? `${partes.slice(0, -1).join(", ")} y ${partes.at(-1)}` : partes[0];
const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const soles = (n: number) => `S/ ${miles(n)}`;

/** Una carrera del CSV, o null si el id no existe. */
export const verCarrera = (id: string): Carrera | null => cargarCarreras().find((c) => c.id === id) ?? null;

export interface InfoBecas {
  nombre: string;
  descripcion: string;
  enlace: string;
  etiqueta: "referencial";
}

/** Beca 18 con texto referencial: los requisitos y fechas reales están en la web de PRONABEC. */
export const infoBecas = (): InfoBecas => ({
  nombre: "Beca 18 (PRONABEC)",
  descripcion:
    "Beca del Estado peruano, a cargo de PRONABEC, para estudiar en universidades e institutos elegibles. Está pensada para estudiantes con buen rendimiento y pocos recursos económicos. Revisa en la web oficial los requisitos, las fechas y si tu carrera e institución son elegibles.",
  enlace: "https://www.pronabec.gob.pe/beca-18/",
  etiqueta: "referencial",
});

export interface OpcionesCerca extends DatoFicticio {
  ciudad: string;
  carreraId: string;
  enTuCiudad: boolean;
  enCiudad: OpcionComparada[];
  /** Ciudades cercanas (de la más a la menos cercana) que sí tienen la carrera. */
  cercanas: { ciudad: string; opciones: OpcionComparada[] }[];
  /** Todas las ciudades de la muestra donde se estudia. */
  dondeSeEstudia: string[];
  nota?: string;
  /** Frase lista para el chat, con la aclaración de datos ficticios. */
  resumen: string;
}

const nombres = (opciones: OpcionComparada[]) => listar(opciones.map((o) => `${o.nombre} (${o.pensionRef})`));

/** Dónde se estudia una carrera respecto de la ciudad del estudiante (HU-12, P04 y P07). null si el id no existe. */
export function opcionesCerca(ciudad: string, carreraId: string): OpcionesCerca | null {
  const carrera = verCarrera(carreraId);
  if (!carrera) return null;
  const opciones = opcionesComparadas(carreraId);
  const datosCiudad = ciudadMuestra(ciudad);
  const nombreCiudad = datosCiudad?.ciudad ?? ciudad.trim();
  const enCiudad = opciones.filter((o) => claveCiudad(o.sede) === claveCiudad(ciudad));
  const cercanas = (datosCiudad?.cercanas ?? [])
    .map((c) => ({ ciudad: c, opciones: opciones.filter((o) => o.sede === c) }))
    .filter((c) => c.opciones.length);
  const dondeSeEstudia = [...new Set(opciones.map((o) => o.sede))];

  let resumen: string;
  if (enCiudad.length) {
    resumen = `En ${nombreCiudad} se estudia ${carrera.nombre} en ${nombres(enCiudad)}.`;
  } else {
    resumen = `En ${nombreCiudad} no encontramos ${carrera.nombre} en nuestra muestra.`;
    resumen += cercanas.length
      ? ` Lo más cercano: ${cercanas.map((c) => `${c.ciudad}, en ${nombres(c.opciones)}`).join("; ")}.`
      : ` Se estudia en ${listar(dondeSeEstudia)}.`;
    if (datosCiudad?.nota) resumen += ` ${datosCiudad.nota}`;
  }
  resumen += " (Datos ficticios de la demo.)";

  return {
    esFicticio: true,
    fuenteSugerida: "SUNEDU y MINEDU (instituciones licenciadas por ciudad)",
    ciudad: nombreCiudad,
    carreraId,
    enTuCiudad: enCiudad.length > 0,
    enCiudad,
    cercanas,
    dondeSeEstudia,
    nota: datosCiudad?.nota,
    resumen,
  };
}

export interface ResumenPapas {
  carreraId: string;
  nombre: string;
  /** Frases cortas para leer en casa: duración, costo, en qué se trabaja, sueldo, dónde y Beca 18. */
  puntos: string[];
  /** Para DudasResponse.datosClave: ["3 años", "Desde S/ 0", "Sueldo S/ 1 500 – 2 800 (ref.)"]. */
  datosClave: string[];
  etiqueta: "referencial";
}

/** Resumen para papás (HU-14, D-006/D-007): solo datos del CSV, infoExtra (ficticio) y Beca 18. null si el id no existe. */
export function resumenPapas(carreraId: string, perfil: Perfil): ResumenPapas | null {
  const c = verCarrera(carreraId);
  if (!c) return null;
  const extra = infoExtra(carreraId);
  const becas = infoBecas();
  const puntos = [`${c.nombre} es ${c.tipo === "Programa técnico" ? "un programa técnico" : "una carrera universitaria"} de ${c.duracionAnios} años.`];

  puntos.push(
    c.pensionMin === 0
      ? `Hay opción pública sin pensión; en privadas, la pensión llega hasta ${soles(c.pensionMax)} al mes (referencial).`
      : `La pensión va de ${soles(c.pensionMin)} a ${soles(c.pensionMax)} al mes (referencial).`,
  );
  if (perfil.presupuestoMensual !== undefined) {
    puntos.push(
      c.pensionMin <= perfil.presupuestoMensual
        ? `Entra en el presupuesto de ${soles(perfil.presupuestoMensual)} al mes: hay opciones desde ${soles(c.pensionMin)}.`
        : `La pensión más baja (${soles(c.pensionMin)}) supera el presupuesto de ${soles(perfil.presupuestoMensual)} al mes: conviene revisar Beca 18.`,
    );
  }
  if (c.salidasLaborales.length) puntos.push(`En qué se trabaja: ${listar(c.salidasLaborales)}.`);
  if (extra?.sueldoRef) {
    puntos.push(`Sueldo de los primeros años: ${soles(extra.sueldoRef.min)} – ${soles(extra.sueldoRef.max)} al mes (dato ficticio de la demo).`);
  }
  const cerca = perfil.ciudad ? opcionesCerca(perfil.ciudad, carreraId) : null;
  if (cerca) {
    puntos.push(
      cerca.enTuCiudad
        ? `En ${cerca.ciudad} hay ${cerca.enCiudad.length} ${cerca.enCiudad.length === 1 ? "opción" : "opciones"} para estudiarla (datos ficticios).`
        : `No la encontramos en ${cerca.ciudad}; se estudia en ${listar(cerca.cercanas.length ? cerca.cercanas.map((x) => x.ciudad) : cerca.dondeSeEstudia)} (datos ficticios).`,
    );
  }
  puntos.push(`${becas.nombre} puede cubrir los estudios si cumples los requisitos: ${becas.enlace}`);

  const datosClave = [`${c.duracionAnios} años`, `Desde ${soles(c.pensionMin)}`];
  if (extra?.sueldoRef) datosClave.push(`Sueldo ${soles(extra.sueldoRef.min)} – ${miles(extra.sueldoRef.max)} (ref.)`);

  return { carreraId, nombre: c.nombre, puntos, datosClave, etiqueta: "referencial" };
}
