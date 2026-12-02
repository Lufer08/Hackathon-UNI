# Tareas · Frente B · Stiv Celio

Estados: `[ ]` pendiente · `[~]` en curso · `[x]` hecha (hash) · `[!]` bloqueada (motivo). PR revisado por **C**.

- [x] T-B-01 · Cliente del modelo con respaldo Gemini → Groq y detección de 429 (`lib/agente/modelo.ts`) · c5ad454
      dueño: B · depende de: claves en `.env.local` · hecho cuando: una llamada de prueba responde con cada proveedor
- [x] T-B-02 · HU-04 · Prompt de conversación del Momento 1 (`prompts/conversacion.md`) · e4c988a
      dueño: B · depende de: T-B-01 · hecho cuando: la charla de 6 a 10 turnos cierra sola con P01
- [x] T-B-03 · HU-05 · Extracción del `Perfil` con zod y etiquetas cerradas (`lib/agente/extraer.ts`) · 09bbe59
      dueño: B · depende de: T-B-01 (mock de etiquetas hasta T-A-01) · hecho cuando: ninguna etiqueta inventada en la prueba
- [x] T-B-04 · `POST /api/chat` con `ChatResponse` completo (respuesta, opciones, entendido, avance, perfil) · 728e3c1
      dueño: B · depende de: T-B-02, T-B-03 · hecho cuando: la ruta responde en local y en la vista previa de Vercel
- [x] T-B-05 · `POST /api/recomendar` y `GET /api/perfiles` (llaman al motor) · d179c53
      dueño: B · depende de: — · hecho cuando: con P01 devuelve el mismo top 3 que el motor
- [x] T-B-06 · HU-06 · Explicación de cada camino desde el desglose (`lib/agente/explicar.ts`) · c94971b
      dueño: B · depende de: T-B-01 · hecho cuando: cada frase cita un factor y no hay carreras fuera del CSV
- [x] T-B-07 · Pantalla 03 Te conozco (`/conversacion`): chat, chips, "Entendí →", panel lateral, cierre a `/caminos` · 58ee20e
      dueño: B · depende de: T-B-04 · hecho cuando: se ve como el Figma en 1440 y 390 y P01 llega a sus caminos
- [x] T-B-08 · HU-13 + HU-14 · `POST /api/dudas` con etiquetas "referencial"/"no-lo-se" y resumen para papás a pedido · fcd9d4f
      dueño: B · depende de: T-B-01, T-A-06 (mock hasta entonces) · hecho cuando: "¿cómo se lo explico a mis papás?" da duración, costo, trabajo y Beca 18
- [x] T-B-09 · Pantalla 07 Dudas (`/caminos/[id]/dudas`): camino elegido, sugerencias, chat, pastillas de datos · 436ab94
      dueño: B · depende de: T-B-08 · hecho cuando: se ve como el Figma en 1440 y 390 con P01 (C27)
- [x] T-B-10 · HU-15 + HU-16 · Cuidado del menor (P08) y repreguntas para el indeciso (P10), con tarjeta de cuidado · 3984a92
      dueño: B · depende de: T-B-02 · hecho cuando: P08 recibe respuesta cuidadosa y P10 llega a 3 caminos sin presión
- [x] T-B-11 · HU-23 · Plan B sin IA con `DEMO_OFFLINE=1` o sin proveedores: entrevista guiada y dudas por palabras clave (D-016) · f41da82
      dueño: B · depende de: T-B-04, T-B-08 · hecho cuando: con la API apagada P01 recorre todo el flujo
- [x] T-B-12 · HU-24 · Diagrama del agente para la slide (`docs/pitch/diagrama-agente.*`) · 099816f
      dueño: B · depende de: T-B-08 · hecho cuando: C lo tiene en las slides
- [x] T-B-13 · HU-31 · Conversación flexible, RAG local, Google Search y fuentes visibles (D-019) · eddea41
      dueño: B · depende de: T-B-04 · hecho cuando: responde una duda fuera del guion, conserva el perfil y degrada sin inventar si falla la búsqueda
