// Primer turno del Momento 1 (puro: lo usan /api/chat y la pantalla sin esperar al servidor).
import type { ChatResponse } from "../contratos";

export const SALUDO: ChatResponse = {
  respuesta:
    "¡Hola! Soy Rumbo. Vamos a conversar un rato para conocerte y mostrarte 3 caminos que podrían ir contigo. No hay respuestas correctas y no guardo tus datos. Para empezar: ¿qué haces en tu tiempo libre que se te pasan las horas?",
  opciones: ["Videojuegos o tecnología", "Dibujar o diseñar", "Ayudar a otras personas", "Hacer deporte", "No sé todavía"],
  avance: { intereses: false, fortalezas: false, preferencias: false, preocupacion: false },
};
