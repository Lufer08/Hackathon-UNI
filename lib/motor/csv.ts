// Lectura de los CSV del sponsor (solo servidor). Se leen una vez y quedan en memoria del módulo.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Papa from "papaparse";
import type { Carrera, TipoCarrera } from "../contratos";

const TIPOS: TipoCarrera[] = ["Carrera universitaria", "Programa técnico"];

/** Lee un CSV de data/ (quita el BOM) y devuelve sus filas como objetos. */
export function leerCsv(archivo: string): Record<string, string>[] {
  const texto = readFileSync(join(process.cwd(), "data", archivo), "utf8").replace(/^﻿/, "");
  const { data, errors } = Papa.parse<Record<string, string>>(texto, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim(),
    transform: (v) => v.trim(),
  });
  if (errors.length) throw new Error(`Error al leer ${archivo}: ${errors[0].message}`);
  return data;
}

/** Celda con valores separados por ";" → arreglo sin espacios ni vacíos. */
export const lista = (celda: string | undefined): string[] =>
  (celda ?? "")
    .split(";")
    .map((v) => v.trim())
    .filter(Boolean);

function numero(celda: string, campo: string, id: string): number {
  const n = Number(celda);
  if (celda === "" || Number.isNaN(n)) throw new Error(`${id}: ${campo} no es un número ("${celda}")`);
  return n;
}

function aCarrera(fila: Record<string, string>): Carrera {
  const tipo = fila.tipo as TipoCarrera;
  if (!TIPOS.includes(tipo)) throw new Error(`${fila.id}: tipo desconocido "${fila.tipo}"`);
  return {
    id: fila.id,
    nombre: fila.nombre,
    tipo,
    area: fila.area,
    duracionAnios: numero(fila.duracion_anios, "duracion_anios", fila.id),
    pensionMin: numero(fila.pension_mensual_min_soles_ref, "pension_mensual_min_soles_ref", fila.id),
    pensionMax: numero(fila.pension_mensual_max_soles_ref, "pension_mensual_max_soles_ref", fila.id),
    requisitos: lista(fila.requisitos),
    cursosRelacionados: lista(fila.cursos_relacionados),
    interesesAfines: lista(fila.intereses_afines),
    salidasLaborales: lista(fila.salidas_laborales),
  };
}

let carreras: Carrera[] | undefined;
let etiquetas: string[] | undefined;

/** Las 40 carreras de data/manantial-carreras.csv, tipadas. */
export function cargarCarreras(): Carrera[] {
  carreras ??= leerCsv("manantial-carreras.csv").map(aCarrera);
  return carreras;
}

/** Lista cerrada de etiquetas de intereses: únicas, en el orden en que aparecen en el CSV. */
export function obtenerEtiquetas(): string[] {
  etiquetas ??= [...new Set(cargarCarreras().flatMap((c) => c.interesesAfines))];
  return etiquetas;
}
