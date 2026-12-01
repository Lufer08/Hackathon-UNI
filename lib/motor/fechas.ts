// Fechas de los datos ficticios (ISO 'AAAA-MM-DD') en texto para la pantalla. Puro: se puede usar en componentes cliente.
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre", "diciembre"];

/** '2027-03-09' → '9 de marzo de 2027' (sin año si se pide corta: '9 de marzo'). */
export function fechaLarga(iso: string, corta = false): string {
  const [anio, mes, dia] = iso.split("-").map(Number);
  if (!anio || !mes || !dia) return iso;
  return `${dia} de ${MESES[mes - 1]}${corta ? "" : ` de ${anio}`}`;
}
