// HU-40 · Protocolo de crisis. Si el estudiante habla de hacerse daño o de no querer vivir, Rumbo responde con un
// mensaje fijo (sin modelo), le pide hablar YA con un adulto de confianza y muestra la línea de ayuda solo si está
// verificada en data/fuentes/ayuda.json. Puro salvo la lectura del JSON (se importa, viaja con el build).
import ayuda from "../../data/fuentes/ayuda.json";
import { sinTildes } from "./pedidos";

export interface LineaAyuda {
  nombre: string;
  contacto: string; // número o forma de contacto, tal cual la fuente oficial
  detalle?: string; // horario, costo, opción del menú
  fuente: string; // URL oficial
  verificadoEl: string; // AAAA-MM-DD
}

const DATOS = ayuda as { verificado: boolean; lineas: LineaAyuda[] };

/** Líneas que se pueden mostrar: solo si el archivo está marcado como verificado y cada línea trae fuente y fecha. */
export const lineasVerificadas = (): LineaAyuda[] =>
  DATOS.verificado ? DATOS.lineas.filter((l) => l.nombre && l.contacto && l.fuente?.startsWith("http") && l.verificadoEl) : [];

/** Señales de riesgo (no de simple preocupación): se prefiere un falso positivo a dejar pasar una crisis. */
export function hayRiesgo(texto: string): boolean {
  return /(suicid|matarme|me quiero morir|quiero morir|quisiera morir|quitarme la vida|no quiero (seguir )?vivir|no vale la pena vivir|hacerme dano|hacerme algo|lastimarme|cortarme|autolesi|desaparecer para siempre|mejor (estaria )?muert[oa]|ya no quiero estar aqui)/.test(
    sinTildes(texto),
  );
}

export function respuestaCrisis(): string {
  const lineas = lineasVerificadas();
  const partes = [
    "Gracias por contármelo. Lo que sientes es muy importante y me preocupa cómo estás. No estás solo ni sola.",
    "Por favor, habla ahora mismo con un adulto de confianza: tu mamá, tu papá, un familiar, tu tutor o tutora, o el psicólogo del colegio. Si sientes que estás en peligro, pide ayuda de inmediato a quien esté cerca de ti.",
  ];
  if (lineas.length) {
    partes.push(
      `También puedes comunicarte con: ${lineas.map((l) => `${l.nombre}, ${l.contacto}${l.detalle ? ` (${l.detalle})` : ""}`).join("; ")}.`,
    );
  }
  partes.push("Elegir qué estudiar puede esperar. Lo primero eres tú.");
  return partes.join("\n\n");
}
