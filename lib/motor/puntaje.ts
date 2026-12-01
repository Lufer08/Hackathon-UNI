// Motor de puntaje: 4 factores con pesos configurables. Cada motivo es un hecho verificable, no un adjetivo.
import type { Carrera, Desglose, Nota, Perfil, Recomendacion } from "../contratos";
import { cargarCarreras } from "./csv";
import { ANIOS_CORTA, PESOS_POR_DEFECTO, VALOR_NOTA, type Pesos } from "./pesos";
import { factorPreocupacion, type Factor } from "./preocupacion";

/** Intereses en común sobre el máximo posible (el menor entre los del perfil y los de la carrera). */
function factorIntereses(c: Carrera, p: Perfil): Factor {
  const comunes = p.intereses.filter((t) => c.interesesAfines.includes(t));
  const maximo = Math.min(p.intereses.length, c.interesesAfines.length);
  return {
    fraccion: maximo ? comunes.length / maximo : 0,
    motivos: comunes.map((t) => `interés '${t}' coincide`),
  };
}

const listar = (partes: string[]) =>
  partes.length > 1 ? `${partes.slice(0, -1).join(", ")} y ${partes.at(-1)}` : partes[0];

/** Promedio de sus notas en los cursos relacionados; si no tiene ninguna de ellas, su promedio general. */
function factorNotas(c: Carrera, p: Perfil): Factor {
  const promedio = (notas: Nota[]) => notas.reduce((s, n) => s + VALOR_NOTA[n], 0) / notas.length / 4;
  const cursos = c.cursosRelacionados.filter((curso) => p.notas[curso]);
  if (cursos.length) {
    const altas = cursos.filter((curso) => p.notas[curso] === "AD" || p.notas[curso] === "A");
    return {
      fraccion: promedio(cursos.map((curso) => p.notas[curso])),
      motivos: altas.length
        ? [`${listar(altas.map((curso) => `${p.notas[curso]} en ${curso}`))}, ${altas.length > 1 ? "cursos relacionados" : "curso relacionado"}`]
        : [],
    };
  }
  const todas = Object.values(p.notas);
  return { fraccion: todas.length ? promedio(todas) : 0.5, motivos: [] };
}

/** Mitad duración, mitad tipo. "Indiferente" no resta. */
function factorPreferencias(c: Carrera, p: Perfil): Factor {
  const motivos: string[] = [];
  let fraccion = 0;
  const { duracion, tipo } = p.preferencias;
  const esCorta = c.duracionAnios <= ANIOS_CORTA;
  if (duracion === "indiferente") fraccion += 0.5;
  else {
    if ((duracion === "corta") === esCorta) fraccion += 0.5;
    motivos.push(`dura ${c.duracionAnios} años: preferías una carrera ${duracion}`);
  }
  const esTecnico = c.tipo === "Programa técnico";
  if (tipo === "indiferente") fraccion += 0.5;
  else if ((tipo === "tecnico") === esTecnico) {
    fraccion += 0.5;
    motivos.push(`es ${c.tipo.toLowerCase()}, como preferías`);
  } else {
    motivos.push(`es ${c.tipo.toLowerCase()}: preferías ${tipo === "tecnico" ? "un programa técnico" : "universidad"}`);
  }
  return { fraccion, motivos };
}

/** Puntaje de una carrera para un perfil. El puntaje es siempre la suma del desglose. */
export function puntuar(carrera: Carrera, perfil: Perfil, pesos: Pesos = PESOS_POR_DEFECTO): Recomendacion {
  const factores = {
    intereses: factorIntereses(carrera, perfil),
    notas: factorNotas(carrera, perfil),
    preferencias: factorPreferencias(carrera, perfil),
    preocupacion: factorPreocupacion(carrera, perfil),
  };
  const desglose: Desglose = {
    intereses: Math.round(factores.intereses.fraccion * pesos.intereses),
    notas: Math.round(factores.notas.fraccion * pesos.notas),
    preferencias: Math.round(factores.preferencias.fraccion * pesos.preferencias),
    preocupacion: Math.round(factores.preocupacion.fraccion * pesos.preocupacion),
  };
  return {
    carreraId: carrera.id,
    nombre: carrera.nombre,
    puntaje: desglose.intereses + desglose.notas + desglose.preferencias + desglose.preocupacion,
    desglose,
    motivos: Object.values(factores).flatMap((f) => f.motivos),
    datos: {
      tipo: carrera.tipo,
      duracionAnios: carrera.duracionAnios,
      requisitos: carrera.requisitos,
      salidas: carrera.salidasLaborales,
      pensionMin: carrera.pensionMin,
      pensionMax: carrera.pensionMax,
    },
  };
}

/** Las 40 carreras ordenadas por puntaje (empate: más intereses, luego mejores notas, luego id). */
export function puntuarTodas(perfil: Perfil, pesos: Pesos = PESOS_POR_DEFECTO): Recomendacion[] {
  return cargarCarreras()
    .map((c) => puntuar(c, perfil, pesos))
    .sort(
      (a, b) =>
        b.puntaje - a.puntaje ||
        b.desglose.intereses - a.desglose.intereses ||
        b.desglose.notas - a.desglose.notas ||
        a.carreraId.localeCompare(b.carreraId),
    );
}

/** Top n caminos para el perfil (3 por defecto). Con indecisión, cada camino es de un área distinta. */
export function recomendar(perfil: Perfil, n = 3, pesos: Pesos = PESOS_POR_DEFECTO): Recomendacion[] {
  const todas = puntuarTodas(perfil, pesos);
  if (!perfil.preocupaciones.includes("indecision")) return todas.slice(0, n);
  const area = new Map(cargarCarreras().map((c) => [c.id, c.area]));
  const elegidas: Recomendacion[] = [];
  const areas = new Set<string>();
  for (const r of todas) {
    if (elegidas.length === n) break;
    if (areas.has(area.get(r.carreraId)!)) continue;
    areas.add(area.get(r.carreraId)!);
    elegidas.push(r);
  }
  // Si hay menos áreas que caminos pedidos, completa con los siguientes por puntaje.
  for (const r of todas) if (elegidas.length < n && !elegidas.includes(r)) elegidas.push(r);
  return elegidas;
}
