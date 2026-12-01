// Pesos de los 4 factores (propuesta: intereses 50 · notas 25 · preferencias 15 · preocupación 10).
import type { Desglose } from "../contratos";

export type Pesos = Desglose;

export const PESOS_POR_DEFECTO: Pesos = {
  intereses: 50,
  notas: 25,
  preferencias: 15,
  preocupacion: 10,
};

/** Valor de cada nota (AD=4, A=3, B=2, C=1). */
export const VALOR_NOTA = { AD: 4, A: 3, B: 2, C: 1 } as const;

/** Hasta cuántos años una carrera cuenta como "corta". */
export const ANIOS_CORTA = 3;
