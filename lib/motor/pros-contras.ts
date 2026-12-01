// Pros y contras de un camino a partir de los datos del CSV y del desglose (HU-11, P05).
// Función pura sin fs: se puede importar desde componentes cliente.
import type { Recomendacion } from "../contratos";
import { ANIOS_CORTA, PESOS_POR_DEFECTO, type Pesos } from "./pesos";

export interface ProsContras {
  aFavor: string[];
  aTenerEnCuenta: string[];
}

const listar = (partes: string[]) =>
  partes.length > 1 ? `${partes.slice(0, -1).join(", ")} y ${partes.at(-1)}` : partes[0];

export function prosContras(r: Recomendacion, pesos: Pesos = PESOS_POR_DEFECTO): ProsContras {
  const { datos, desglose } = r;
  const aFavor: string[] = [];
  const aTenerEnCuenta: string[] = [];

  if (pesos.intereses && desglose.intereses >= pesos.intereses / 2) aFavor.push("Coincide con la mitad o más de tus intereses");
  else aTenerEnCuenta.push("Coincide con menos de la mitad de tus intereses");

  if (pesos.notas && desglose.notas >= pesos.notas * 0.75) aFavor.push("Tu promedio de notas para esta carrera es A o más");
  else if (pesos.notas && desglose.notas < pesos.notas / 2) aTenerEnCuenta.push("Tu promedio de notas para esta carrera está por debajo de B");

  if (datos.duracionAnios <= ANIOS_CORTA) aFavor.push(`Dura ${datos.duracionAnios} años: empiezas a trabajar antes`);
  else aTenerEnCuenta.push(`Dura ${datos.duracionAnios} años`);

  if (datos.pensionMin === 0) aFavor.push("Hay opción con pensión desde S/ 0");
  else aTenerEnCuenta.push(`Pensión desde S/ ${datos.pensionMin} al mes (referencial)`);
  if (datos.pensionMax > 0) aTenerEnCuenta.push(`La pensión puede llegar a S/ ${datos.pensionMax} al mes (referencial)`);

  if (datos.salidas.length) aFavor.push(`Salidas laborales: ${listar(datos.salidas)}`);

  const requisitos = datos.requisitos.filter((q) => q.toLowerCase() !== "secundaria completa");
  if (requisitos.length) aTenerEnCuenta.push(`Además de secundaria completa: ${listar(requisitos)}`);
  else aFavor.push("Solo pide secundaria completa");

  return { aFavor, aTenerEnCuenta };
}
