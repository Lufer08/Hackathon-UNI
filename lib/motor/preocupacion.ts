// Factor preocupación: cuánto responde una carrera a lo que le preocupa al estudiante.
// Solo usa columnas del CSV. Lo que el CSV no sabe (en qué ciudad se estudia) lo responde opcionesCerca.
import type { Carrera, Perfil, Preocupacion } from "../contratos";
import { ANIOS_CORTA } from "./pesos";

export interface Factor {
  fraccion: number; // 0 a 1, se multiplica por el peso
  motivos: string[];
}

type Regla = (carrera: Carrera, perfil: Perfil) => Factor;

const listar = (partes: string[]) =>
  partes.length > 1 ? `${partes.slice(0, -1).join(", ")} y ${partes.at(-1)}` : partes[0];

/** Mitad por durar 3 años o menos, mitad por pensión desde S/ 0. */
function cortaYGratis(c: Carrera): { fraccion: number; hechos: string[] } {
  const hechos: string[] = [];
  let fraccion = 0;
  if (c.duracionAnios <= ANIOS_CORTA) {
    fraccion += 0.5;
    hechos.push(`dura ${c.duracionAnios} años`);
  }
  if (c.pensionMin === 0) {
    fraccion += 0.5;
    hechos.push("pensión desde S/ 0");
  }
  return { fraccion, hechos };
}

const REGLAS: Partial<Record<Preocupacion, Regla>> = {
  // El presupuesto es informativo y no filtra carreras (propuesta): solo cuenta la opción desde S/ 0.
  costo: (c) =>
    c.pensionMin === 0
      ? { fraccion: 1, motivos: ["pensión desde S/ 0: te preocupa el costo"] }
      : { fraccion: 0, motivos: [`pensión desde S/ ${c.pensionMin}: te preocupa el costo`] },
  duracion: (c) =>
    c.duracionAnios <= ANIOS_CORTA
      ? { fraccion: 1, motivos: [`dura ${c.duracionAnios} años: te preocupa una carrera larga`] }
      : { fraccion: 0, motivos: [`dura ${c.duracionAnios} años: te preocupa una carrera larga`] },
  // Como todas las reglas, solo suma en carreras que le gustan, no en las que se esperan en casa (P08 no sube Medicina).
  familia: (c) => ({ fraccion: 1, motivos: [`salidas laborales para contar en casa: ${listar(c.salidasLaborales)}`] }),
  mudanza: (c) => {
    const { fraccion, hechos } = cortaYGratis(c);
    return { fraccion, motivos: hechos.length ? [`${listar(hechos)}: menos gastos si tienes que mudarte`] : [] };
  },
  elegir_mal: (c) => {
    const { fraccion, hechos } = cortaYGratis(c);
    return { fraccion, motivos: hechos.length ? [`${listar(hechos)}: arriesgas menos dinero si cambias de rumbo`] : [] };
  },
  notas: (c) => {
    const req = c.requisitos.join("; ");
    if (/examen de admisión/.test(req)) return { fraccion: 0, motivos: [] };
    if (/evaluación de ingreso|aptitud/.test(req))
      return { fraccion: 0.5, motivos: ["pide evaluación de ingreso, no examen de admisión"] };
    return { fraccion: 1, motivos: ["solo pide secundaria completa, sin examen de admisión"] };
  },
  // no_existe_en_ciudad: el CSV no tiene ciudades; responde opcionesCerca (HU-12).
  // indecision: no suma puntos; recomendar() muestra áreas distintas para no forzar un resultado.
};

/**
 * Promedio de las reglas de sus preocupaciones; sin regla aplicable, 0 y sin motivos.
 * Solo cuenta en carreras con al menos un interés en común: la preocupación ordena lo que le gusta, no lo reemplaza.
 */
export function factorPreocupacion(carrera: Carrera, perfil: Perfil): Factor {
  if (!perfil.intereses.some((t) => carrera.interesesAfines.includes(t))) return { fraccion: 0, motivos: [] };
  const resultados = perfil.preocupaciones.flatMap((p) => {
    const regla = REGLAS[p];
    return regla ? [regla(carrera, perfil)] : [];
  });
  if (!resultados.length) return { fraccion: 0, motivos: [] };
  return {
    fraccion: resultados.reduce((s, r) => s + r.fraccion, 0) / resultados.length,
    motivos: resultados.flatMap((r) => r.motivos),
  };
}
