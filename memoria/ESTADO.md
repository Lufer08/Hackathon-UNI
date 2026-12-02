# Estado · actualizado 2026-12-02 por Ricardo Sulca (turno 7, rama `final`)

## Ramas (D-019)
- `main` congelada en el tag `entrega-r1` (934253c): es lo que se entregó en la ronda 1 y sigue en https://hackathon-uni.vercel.app.
- `final`: todo lo nuevo de la fase final. Vercel le da un link de **Preview**; para que tenga IA hay que activar las variables de entorno también para Preview (paso humano).

## Qué funciona en `final` (128 pruebas, typecheck, lint y build en verde)
- **Ronda 1 completa:** las 8 pantallas del Figma, los 10 perfiles, plan B sin IA, registro adaptable (D-018).
- **Dudas como agente con herramientas (HU-31):** compara carreras, busca alternativas, dónde estudiar, simula escenarios y Beca 18; muestra "Rumbo consultó: …". Con plan B también compara.
- **Simulador "¿Y si…?" (HU-32)** en Tus 3 caminos (`/api/simular`): preocupación, duración, tipo y ciudad, con lo que sube, baja o entra.
- **Caminos en vivo (HU-33)** en Te conozco: "Por ahora, tus caminos serían…".
- **Conversación flexible con RAG (D-030, de Stiv):** responde primero las dudas espontáneas con la biblioteca local de carreras y fuentes oficiales (SUNEDU, PRONABEC, Mi Carrera), sin inventar; luego retoma una sola pregunta pendiente.
- **Charla viva (HU-43, D-027):** Te conozco pregunta con situaciones y dilemas, deduce la nota de "me sale fácil / me cuesta", reacciona como persona (no repite como loro), deja marcar varias opciones, muestra "Asoma un camino →" y cierra con un retrato de 2 frases. El plan B también reacciona y simula "¿Y si…?" en Dudas.
- **Voz (HU-27):** dictado en Te conozco y Dudas con Web Speech API (Chrome/Edge; falta probar en celular real).
- **Hoja de ruta (HU-34)** `/caminos/[id]/ruta`: pasos según el perfil, marcables e imprimibles.
- **Resumen para la familia (HU-35)** `/resumen?carrera=&ciudad=`: compartir (Web Share o copiar) e imprimir, sin servidor.
- **Canal colegios (HU-36, HU-37):** código anónimo `RUMBO1-…` → panel del tutor `/tutor` (aula de ejemplo en `/tutor?ejemplo=1`, CSV, ideas para la tutoría) y página `/colegios`.
- **Impacto (HU-38):** `/api/evento`, "¿Te ayudó Rumbo?" y `/impacto`. Apagado hasta poner las variables de Upstash.
- **Confianza (HU-39 a HU-41):** `npm run eval` → `docs/pitch/evals.md`; protocolo de crisis sin modelo (la línea de ayuda solo se muestra si se verifica en `data/fuentes/ayuda.json`); app instalable, "Saltar al contenido" y límite de 30 pedidos por minuto por IP en memoria.

## Qué falta
- **T-F-13 datos reales:** esperando fuentes (prompt en la guía del turno 7).
- **T-F-14 pitch de la final:** slides, video y guion con lo nuevo.
- Pasos humanos en `specs/F-final/tareas.md`: Vercel Preview, Upstash, celular real (voz, compartir, instalar), fecha y bases de la final, piloto con un colegio.

## Plan B activo
- Con `DEMO_OFFLINE=1`, o si fallan Gemini y Groq, todo responde sin IA con los datos del CSV. Las crisis y el resumen para papás nunca pasan por el modelo.
