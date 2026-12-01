// Explicación de un camino (HU-06): cada frase sale de un motivo del motor (un factor del desglose).
// Pura y determinista: no nombra nada que no esté en la Recomendacion, que a su vez sale del CSV.
// El motor también anota hechos en contra ("dura 5 años: preferías una carrera corta"): van aparte, en "ten en cuenta".
import type { Recomendacion } from "../contratos";

const ANIOS_CORTA = 3; // igual que lib/motor/pesos.ts

const listar = (partes: string[]) =>
  partes.length > 1 ? `${partes.slice(0, -1).join(", ")} y ${partes.at(-1)}` : (partes[0] ?? "");

/** true si el motivo suma a favor; false si es un hecho a tener en cuenta. */
export function esAFavor(motivo: string): boolean {
  let m = motivo.match(/^pensión desde S\/ (\d+): te preocupa el costo$/);
  if (m) return Number(m[1]) === 0;
  m = motivo.match(/^dura (\d+) años: te preocupa una carrera larga$/);
  if (m) return Number(m[1]) <= ANIOS_CORTA;
  m = motivo.match(/^dura (\d+) años: preferías una carrera (corta|larga)$/);
  if (m) return (Number(m[1]) <= ANIOS_CORTA) === (m[2] === "corta");
  if (/^es .+: preferías /.test(motivo)) return false;
  return true;
}

function aFrase(m: string): string {
  const notas = m.match(/^(.+), (cursos? relacionados?)$/);
  if (notas) return `tienes ${notas[1]}, ${notas[2].startsWith("cursos") ? "cursos que se usan" : "un curso que se usa"} en esta carrera`;
  return m;
}

/** Motivos del motor → frases a favor (intereses agrupados en una) y frases "a tener en cuenta". */
export function frasesDelPorque(r: Recomendacion): { aFavor: string[]; aTenerEnCuenta: string[] } {
  const intereses = r.motivos.map((m) => m.match(/^interés '(.+)' coincide$/)?.[1]).filter((x): x is string => Boolean(x));
  const otros = r.motivos.filter((m) => !/^interés '/.test(m));
  const aFavor = intereses.length ? [`te gusta ${listar(intereses.map((i) => `"${i}"`))}`] : [];
  aFavor.push(...otros.filter(esAFavor).map(aFrase));
  return { aFavor, aTenerEnCuenta: otros.filter((m) => !esAFavor(m)).map((m) => aFrase(m).replace(": ", " y ")) };
}

/** "Te puede interesar X porque …". Sin órdenes: orienta, no decide (principio 1). */
export function explicar(r: Recomendacion): string {
  const { aFavor, aTenerEnCuenta } = frasesDelPorque(r);
  const inicio = aFavor.length
    ? `Te puede interesar ${r.nombre} porque ${listar(aFavor)}.`
    : `${r.nombre} aparece entre tus opciones, aunque coincide poco con lo que me contaste.`;
  const cuenta = aTenerEnCuenta.length ? ` Ten en cuenta: ${listar(aTenerEnCuenta)}.` : "";
  return `${inicio}${cuenta} Suma ${r.puntaje} de 100 puntos con tu perfil.`;
}
