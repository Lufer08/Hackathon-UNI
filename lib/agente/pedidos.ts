// Detección de pedidos en el texto del estudiante. Puro (sin fs ni modelo): sirve en servidor y en cliente.
export const sinTildes = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** "¿Cómo se lo explico a mis papás?" y variantes: mención de la familia + verbo de contar/explicar (D-006). */
export function esPedidoPapas(pregunta: string): boolean {
  const t = sinTildes(pregunta);
  return /\b(papas?|mamas?|padres?|familia|apoderad[oa]s?|en casa)\b/.test(t) && /(explic|cont|dig|deci|resum|convenc|entiend|muestr|ensen)/.test(t);
}

/** Señales de angustia o presión (HU-15): se responde con cuidado y se sugiere tutor o psicólogo. */
export function hayAngustia(pregunta: string): boolean {
  return /(presion|me obligan|obligad|ansie|angusti|miedo|triste|llor|no puedo mas|decepcion|estres|me da panico|no se que hacer|quiero morir|suicid|no quiero (seguir )?vivir|hacerme dano|lastimarme|cortarme)/.test(
    sinTildes(pregunta),
  );
}

/** "¿Por qué me lo sugieres?" y variantes (HU-06). */
export function esPedidoPorque(pregunta: string): boolean {
  return /por ?que (me )?(lo |la |esta |este )?(sugier|recomiend|salio|aparec)/.test(sinTildes(pregunta));
}
