// HU-34 · Mi hoja de ruta: próximos pasos concretos para el camino elegido, según el perfil.
// Solo datos del CSV, de la muestra (ficticios, con etiqueta) y Beca 18 (referencial). Sin modelo.
import type { Perfil } from "../contratos";
import { enlaceResumen } from "../enlaces";
import { fechaLarga } from "./fechas";
import { infoBecas, opcionesCerca, verCarrera } from "./herramientas";
import { infoExtra } from "./muestra";

export interface PasoRuta {
  id: string;
  titulo: string;
  detalle: string;
  icono: "familia" | "requisitos" | "calendario" | "regalo" | "ubicacion" | "comparar" | "chat" | "corazon";
  enlace?: { href: string; texto: string; externo?: boolean };
  etiqueta?: "ficticio" | "referencial";
}

export interface HojaDeRuta {
  carreraId: string;
  nombre: string;
  pasos: PasoRuta[];
}

const listar = (partes: string[]) =>
  partes.length > 1 ? `${partes.slice(0, -1).join(", ")} y ${partes.at(-1)}` : (partes[0] ?? "");

/** null si el carreraId no está en el CSV. */
export function hojaDeRuta(carreraId: string, perfil: Perfil): HojaDeRuta | null {
  const c = verCarrera(carreraId);
  if (!c) return null;
  const p = new Set(perfil.preocupaciones);
  const extra = infoExtra(carreraId);
  const cerca = perfil.ciudad ? opcionesCerca(perfil.ciudad, carreraId) : null;
  const pasos: PasoRuta[] = [];

  pasos.push({
    id: "familia",
    titulo: "Cuéntalo en casa",
    detalle: p.has("familia")
      ? "Llévales el resumen: duración, costo y en qué se trabaja. Si sientes presión, tu tutor o el psicólogo del colegio pueden acompañarte en esa conversación."
      : "Llévales el resumen con la duración, el costo y en qué se trabaja, para decidirlo juntos.",
    icono: "familia",
    enlace: { href: enlaceResumen(c.id, perfil.ciudad), texto: "Abrir el resumen para tu familia" },
  });

  pasos.push({
    id: "requisitos",
    titulo: "Junta lo que te piden",
    detalle: `Para postular te piden: ${listar(c.requisitos)}.`,
    icono: "requisitos",
  });

  if (extra?.admision) {
    pasos.push({
      id: "postular",
      titulo: "Marca la fecha para postular",
      detalle: `Fecha ideal: ${fechaLarga(extra.admision.fechaIdeal)}. Próximo proceso: ${fechaLarga(extra.admision.proximoExamen)}. Confírmalas con la oficina de admisión.`,
      icono: "calendario",
      etiqueta: "ficticio",
    });
  }

  if (p.has("costo") || p.has("elegir_mal") || (perfil.presupuestoMensual !== undefined && c.pensionMin > perfil.presupuestoMensual)) {
    const b = infoBecas();
    pasos.push({
      id: "beca",
      titulo: "Revisa si puedes postular a Beca 18",
      detalle: `${c.pensionMin === 0 ? "Hay opción pública sin pensión. " : ""}Beca 18 puede cubrir los estudios si cumples los requisitos; las fechas y condiciones están en la web de PRONABEC.`,
      icono: "regalo",
      enlace: { href: b.enlace, texto: "Ver Beca 18", externo: true },
      etiqueta: "referencial",
    });
  }

  if (cerca && (!cerca.enTuCiudad || p.has("mudanza") || p.has("no_existe_en_ciudad"))) {
    pasos.push({
      id: "donde",
      titulo: cerca.enTuCiudad ? `Mira las opciones en ${cerca.ciudad}` : "Mira dónde se estudia cerca",
      detalle: cerca.resumen,
      icono: "ubicacion",
      enlace: { href: `/comparar?carrera=${c.id}`, texto: "Comparar opciones" },
      etiqueta: "ficticio",
    });
  } else {
    pasos.push({
      id: "comparar",
      titulo: "Compara dónde estudiarla",
      detalle: "Mira pensión, fechas, becas y formas de ingreso de cada opción. Ninguna paga por aparecer.",
      icono: "comparar",
      enlace: { href: `/comparar?carrera=${c.id}`, texto: "Comparar opciones" },
      etiqueta: "ficticio",
    });
  }

  pasos.push({
    id: "estudiante",
    titulo: "Pregúntale a alguien que ya la estudia",
    detalle: "Una videollamada de 20 minutos con un estudiante de 5.° ciclo o más, con permiso de tu familia.",
    icono: "chat",
    enlace: { href: "/estudiantes", texto: "Habla con un estudiante" },
    etiqueta: "ficticio",
  });

  if (p.has("familia") || p.has("indecision") || p.has("elegir_mal") || p.has("notas")) {
    pasos.push({
      id: "tutor",
      titulo: "Conversa con tu tutor o tutora",
      detalle: "No tienes que decidirlo solo. Lleva esta hoja de ruta y tu código anónimo: así sabe por dónde empezar.",
      icono: "corazon",
    });
  }

  pasos.push({
    id: "dudas",
    titulo: "Resuelve tus dudas",
    detalle: "Pregúntale a Rumbo lo que quieras: costos, cursos, otras carreras parecidas o qué pasaría si cambias de idea.",
    icono: "chat",
    enlace: { href: `/caminos/${c.id}/dudas`, texto: "Ir a Dudas" },
  });

  return { carreraId: c.id, nombre: c.nombre, pasos };
}
