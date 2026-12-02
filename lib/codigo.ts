// HU-36 (D-023) · Código anónimo para el tutor. Lleva SOLO intereses, preocupaciones, preferencias y los ids de los
// 3 caminos: nada de nombre, ciudad, notas ni texto libre. Puro (sin fs): lo usan el estudiante y el panel del tutor.
import type { Perfil, Preocupacion, Recomendacion } from "./contratos";
import { PREOCUPACIONES_ESCENARIO } from "./escenario";

export const PREFIJO = "RUMBO1-";

export interface ResumenAnonimo {
  intereses: string[];
  preocupaciones: Preocupacion[];
  duracion: Perfil["preferencias"]["duracion"];
  tipo: Perfil["preferencias"]["tipo"];
  caminos: string[]; // ids del CSV, en orden
}

const DUR = { corta: "c", larga: "l", indiferente: "i" } as const;
const TIP = { tecnico: "t", universidad: "u", indiferente: "i" } as const;
const invertir = <T extends Record<string, string>>(o: T) => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
const DUR_INV = invertir(DUR) as Record<string, ResumenAnonimo["duracion"]>;
const TIP_INV = invertir(TIP) as Record<string, ResumenAnonimo["tipo"]>;

const aBase64Url = (texto: string) => {
  const bytes = new TextEncoder().encode(texto);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const deBase64Url = (b64: string) => {
  const bin = atob(b64.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

export function crearCodigo(perfil: Perfil, recomendaciones: Recomendacion[]): string {
  const datos = {
    i: perfil.intereses.slice(0, 6),
    p: perfil.preocupaciones.map((p) => PREOCUPACIONES_ESCENARIO.indexOf(p)).filter((n) => n >= 0),
    d: DUR[perfil.preferencias.duracion],
    t: TIP[perfil.preferencias.tipo],
    c: recomendaciones.slice(0, 3).map((r) => r.carreraId),
  };
  return PREFIJO + aBase64Url(JSON.stringify(datos));
}

/**
 * Lee un código. Devuelve null si no es válido: prefijo, forma, carreras del CSV y etiquetas de la lista cerrada.
 * `carreras` y `etiquetas` los da el servidor (CSV), así un código inventado no mete datos raros al panel.
 */
export function leerCodigo(codigo: string, carreras: Set<string>, etiquetas: Set<string>): ResumenAnonimo | null {
  const limpio = codigo.trim();
  if (!limpio.startsWith(PREFIJO) || limpio.length > 600) return null;
  try {
    const d = JSON.parse(deBase64Url(limpio.slice(PREFIJO.length))) as Record<string, unknown>;
    if (!Array.isArray(d.i) || !Array.isArray(d.p) || !Array.isArray(d.c)) return null;
    const intereses = d.i.filter((x): x is string => typeof x === "string" && etiquetas.has(x));
    const preocupaciones = d.p
      .filter((n): n is number => Number.isInteger(n) && n >= 0 && n < PREOCUPACIONES_ESCENARIO.length)
      .map((n) => PREOCUPACIONES_ESCENARIO[n]);
    const caminos = d.c.filter((x): x is string => typeof x === "string" && carreras.has(x)).slice(0, 3);
    const duracion = DUR_INV[String(d.d)];
    const tipo = TIP_INV[String(d.t)];
    if (!caminos.length || !duracion || !tipo) return null;
    return { intereses: [...new Set(intereses)], preocupaciones: [...new Set(preocupaciones)], duracion, tipo, caminos };
  } catch {
    return null;
  }
}

/** Separa los códigos pegados (uno por línea, o separados por espacios o comas). */
export const separarCodigos = (texto: string) => texto.split(/[\s,;]+/).filter((t) => t.startsWith(PREFIJO));
