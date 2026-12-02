// Primer turno del Momento 1 (puro: lo usan /api/chat y la pantalla sin esperar al servidor).
// HU-43: abre como charla (no como test) y deja marcar varios gustos a la vez.
import type { ChatResponse } from "../contratos";

export const SALUDO: ChatResponse = {
  respuesta:
    "¡Hola! Soy Rumbo. Esto no es un test: vamos a conversar un rato y, con lo que me cuentes, te muestro 3 caminos que podrían ir contigo. No guardo tus datos.\n\nImagina un sábado sin tareas ni obligaciones: ¿en qué se te van las horas sin darte cuenta? Marca las que quieras o cuéntamelo con tus palabras.",
  // Cada opción contiene una etiqueta o un sinónimo de la tabla D-011, para que el plan B también la entienda.
  opciones: ["Videojuegos o la compu", "Dibujo y diseño", "Ayudar o escuchar a alguien", "Hacer deporte", "Ni idea, la verdad"],
  multiple: true,
  avance: { intereses: false, fortalezas: false, preferencias: false, preocupacion: false },
};
