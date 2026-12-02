# Plan · Frente B

## Decisiones técnicas

- D-002: AI SDK (`ai`) con `@ai-sdk/google` (Gemini) como principal y `@ai-sdk/groq` de respaldo. Claves en `GOOGLE_GENERATIVE_AI_API_KEY` y `GROQ_API_KEY` (`.env.local` y Vercel).
- D-003: `zod` para la salida estructurada (`generateObject` / `Output.object`) y para validar el `Perfil`.
- D-004: el historial de la conversación vive en el navegador (`sesion.guardarConversacion`); el servidor no guarda nada.
- D-007: el resumen para papás se resuelve en `POST /api/dudas`.
- D-020: recuperación léxica local antes del LLM; fuentes oficiales visibles sin cuota y Google Search opcional (`BUSQUEDA_WEB=1`) solo para información cambiante.
- AI SDK v7 y Next.js 16 traen cambios: revisar `node_modules/ai/` y `node_modules/next/dist/docs/` antes de usar una API.

## Archivos

```
lib/agente/
  modelo.ts         # elegir proveedor, respaldo Gemini → Groq, detección de 429
  conversacion.ts   # turno del Momento 1 → ChatResponse
  extraer.ts        # historial → Perfil validado con zod y etiquetas cerradas
  explicar.ts       # Recomendacion → frases desde el desglose
  dudas.ts          # pregunta → DudasResponse (incluye resumen para papás)
  cuidado.ts        # señales de angustia y respuesta cuidadosa
  offline.ts        # lectura de mocks/respuestas
  conocimiento.ts   # recuperación local desde CSV y fuentes aprobadas
  web.ts            # Google Search con Gemini y fuentes oficiales
prompts/
  conversacion.md · extraccion.md · explicacion.md · dudas.md · cuidado.md
app/api/
  chat/route.ts · recomendar/route.ts · dudas/route.ts · perfiles/route.ts
app/conversacion/page.tsx
app/caminos/[id]/dudas/page.tsx
components/chat/      # Conversacion, PanelEntendido, TarjetaCuidado, ChatDudas, Sugerencias
mocks/respuestas/     # P01, P08, P10 (conversación y dudas)
docs/pitch/diagrama-agente.(png|mmd)
```

## Contratos

- Consume: `obtenerEtiquetas`, `recomendar`, `perfilEjemplo(s)`, `verCarrera`, `opcionesCerca`, `infoBecas`, `infoExtra`, `resumenPapas` de `lib/motor` (mientras no estén, los mocks de `mocks/`).
- Produce: `ChatResponse`, `RecomendarResponse`, `DudasResponse` de `lib/contratos.ts`.
- Usa los componentes de `components/ui` (Burbuja, CampoMensaje, Chip, Etiqueta, EncabezadoApp); si falta algo, lo pide a C.

## Cómo se prueba

```bash
npm test                       # extracción y validación de etiquetas (tests/agente.test.ts)
DEMO_OFFLINE=1 npm run dev     # plan B: recorrer P01 sin API (en Windows: set DEMO_OFFLINE=1 && npm run dev, o .env.local)
npm run dev                    # /conversacion y /caminos/C27/dudas en 1440 y 390 px
```

Perfiles: P01 (flujo completo), P08 (cuidado), P10 (indeciso).

## Riesgos y plan B

| Riesgo | Plan |
| --- | --- |
| Límite de la capa gratuita | Respaldo a Groq; luego respuestas guardadas |
| El modelo inventa carreras o datos | El agente recibe solo datos del motor; validación de `carreraId` y etiquetas antes de responder |
| Conversación demasiado larga | Tope de 14 mensajes del estudiante: admite dudas espontáneas y luego extrae con lo que tiene |
| Tono inadecuado con P08 | Prompt de cuidado aparte y prueba manual con P08 en cada cambio de prompt |
| Búsqueda web lenta o sin cuota | Tope de 9 s; continúa con RAG local, Groq o plan B sin inventar datos actuales |
