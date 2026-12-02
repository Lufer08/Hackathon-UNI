// HU-32 · Simulador "¿Y si…?": recalcula los 3 caminos con un perfil cambiado y explica cada movimiento
// con el desglose del motor (qué factor subió o bajó y cuántos puntos). Sin modelo.
import type { Desglose, Perfil, Recomendacion } from "../contratos";
import { perfilConCambios, type CambiosEscenario } from "../escenario";
import { verCarrera } from "./herramientas";
import { puntuar, recomendar } from "./puntaje";

const FACTORES: { clave: keyof Desglose; texto: string }[] = [
  { clave: "intereses", texto: "Intereses" },
  { clave: "notas", texto: "Notas" },
  { clave: "preferencias", texto: "Preferencias" },
  { clave: "preocupacion", texto: "Preocupación" },
];

export interface CaminoSimulado {
  recomendacion: Recomendacion;
  /** Puesto en tus caminos actuales (1 a 3), o null si es nuevo. */
  puestoAntes: number | null;
  puntajeAntes: number;
  /** Frases cortas que salen del desglose: "Preocupación +10 · pensión mínima S/ 0, te preocupa el costo". */
  cambios: string[];
}

export interface Simulacion {
  perfil: Perfil;
  caminos: CaminoSimulado[];
  /** Caminos actuales que salen del top 3 con el cambio. */
  salen: { carreraId: string; nombre: string }[];
}

const signo = (n: number) => (n > 0 ? `+${n}` : String(n));

export function simular(perfil: Perfil, cambios: CambiosEscenario): Simulacion {
  const otro = perfilConCambios(perfil, cambios);
  const antes = recomendar(perfil);
  const despues = recomendar(otro);
  const caminos = despues.map((r) => {
    const original = puntuar(verCarrera(r.carreraId)!, perfil);
    const puesto = antes.findIndex((a) => a.carreraId === r.carreraId);
    const nuevos = r.motivos.filter((m) => !original.motivos.includes(m));
    const frases = FACTORES.flatMap(({ clave, texto }) => {
      const d = r.desglose[clave] - original.desglose[clave];
      return d ? [`${texto} ${signo(d)}`] : [];
    });
    if (frases.length && nuevos.length) frases[frases.length - 1] += ` · ${nuevos[0]}`;
    return { recomendacion: r, puestoAntes: puesto >= 0 ? puesto + 1 : null, puntajeAntes: original.puntaje, cambios: frases };
  });
  const salen = antes
    .filter((a) => !despues.some((d) => d.carreraId === a.carreraId))
    .map((a) => ({ carreraId: a.carreraId, nombre: a.nombre }));
  return { perfil: otro, caminos, salen };
}
