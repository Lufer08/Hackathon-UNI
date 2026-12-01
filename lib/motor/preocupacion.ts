// Factor preocupación: cuánto responde una carrera a lo que le preocupa al estudiante.
// T-A-03 cubre costo y duración; T-A-05 completa los 8 tipos.
import type { Carrera, Perfil, Preocupacion } from "../contratos";
import { ANIOS_CORTA } from "./pesos";

export interface Factor {
  fraccion: number; // 0 a 1, se multiplica por el peso
  motivos: string[];
}

type Regla = (carrera: Carrera, perfil: Perfil) => Factor;

const REGLAS: Partial<Record<Preocupacion, Regla>> = {
  costo: (c) =>
    c.pensionMin === 0
      ? { fraccion: 1, motivos: ["pensión desde S/ 0: te preocupa el costo"] }
      : { fraccion: 0, motivos: [`pensión desde S/ ${c.pensionMin}: te preocupa el costo`] },
  duracion: (c) =>
    c.duracionAnios <= ANIOS_CORTA
      ? { fraccion: 1, motivos: [`dura ${c.duracionAnios} años: te preocupa una carrera larga`] }
      : { fraccion: 0, motivos: [`dura ${c.duracionAnios} años: te preocupa una carrera larga`] },
};

/** Promedio de las reglas de sus preocupaciones; sin regla aplicable, 0 y sin motivos. */
export function factorPreocupacion(carrera: Carrera, perfil: Perfil): Factor {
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
