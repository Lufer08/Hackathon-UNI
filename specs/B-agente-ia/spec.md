# Spec · Frente B · Agente IA y pantallas de conversación

Dueño: **Stiv Celio (@Body124235)** · revisa los PR de A.

## Contexto

El agente conversa con el estudiante, arma su perfil, explica los caminos que calcula el motor y responde dudas. Usa modelos gratuitos (Gemini y Groq) y solo habla con datos que le entrega el motor de A. B también construye las dos pantallas de chat del Figma: 03 Te conozco y 07 Dudas.

## Dentro del alcance

- Cliente del modelo con respaldo y plan B sin API.
- Prompts de conversación, extracción, explicación y dudas.
- Rutas `app/api/*`.
- Pantallas 03 (`/conversacion`) y 07 (`/caminos/[id]/dudas`) con `components/chat/`.
- Cuidado del menor (P08) y caso indeciso (P10).
- Diagrama del agente para la slide.
- Conversación flexible, recuperación local de conocimiento vocacional y búsqueda web oficial (D-020).

## Fuera del alcance

Cálculo de puntajes (A), datos ficticios (A), landing, caminos y detalle (C). El agente nunca calcula puntajes ni elige carreras: las pide al motor.

## Historias

### HU-04 · Conversación del Momento 1 (Must)
- Como estudiante, quiero conversar en confianza para que la herramienta me conozca sin llenar un formulario.
- Criterios:
  - Normalmente 6 a 10 turnos en español; puede llegar a 14 mensajes del estudiante si surgen dudas espontáneas. Tono cercano para 16 años, como máximo una pregunta por turno y `opciones` (chips) cuando ayuden.
  - Registro adaptable (D-018): si el estudiante escribe serio o formal, responde sobrio (sin exclamaciones ni frases coloquiales); si escribe relajado, sigue cercano. Siempre claro, sin jerga, con los mismos datos y sin tocar el cuidado del menor.
  - Cubre intereses, fortalezas (cursos y notas), preferencias (duración, tipo, ciudad) y preocupación; `avance` marca qué ya entendió.
  - `entendido` devuelve las etiquetas del último mensaje para la etiqueta "Entendí →" del Figma.
  - Cierra sola cuando tiene lo necesario y devuelve `perfil`.
- Figma: 03 · Te conozco. Pruebas: P01, P08, P10.

### HU-05 · Perfil en JSON con etiquetas cerradas (Must)
- Criterios:
  - El perfil se valida con un esquema `zod` equivalente a `Perfil`.
  - Toda etiqueta de `intereses` está en `obtenerEtiquetas()`; lo que no coincide se mapea con la tabla de A o se descarta. Nunca se inventa.
  - Si falta algo, el agente repregunta en vez de rellenar.

### HU-06 · Explicar cada camino desde el desglose (Must)
- Criterios:
  - Cada frase de la explicación sale de un factor del `desglose` o de un `motivo` (ejemplo de la propuesta con P01).
  - Nunca nombra una carrera fuera del CSV: cada `carreraId` se valida antes de responder.
  - Sin órdenes: "te puede interesar", nunca "debes".

### HU-13 · Chat de dudas del Momento 4 (Must)
- Como estudiante, quiero preguntar sobre el camino que elegí para resolver lo que me falta saber.
- Criterios:
  - Responde con datos de esa carrera (`verCarrera`, `infoExtra`, `infoBecas`, `opcionesCerca`).
  - Lo que no viene del CSV va con `etiqueta: 'referencial'`; si no sabe, `etiqueta: 'no-lo-se'`, lo dice y sugiere a quién preguntar (tutor, la universidad, PRONABEC).
  - `datosClave` alimenta las pastillas de la respuesta del Figma.
  - Mismo registro adaptable que HU-04 (D-018).
- Figma: 07 · Dudas.

### HU-14 · Resumen para papás a pedido (Must, cambiado por D-006)
- Criterios:
  - Solo cuando el estudiante lo pide ("¿cómo se lo explico a mis papás?" y variantes), el chat responde con un resumen simple: duración, costo, en qué se trabaja y Beca 18 (`resumenPapas` de A).
  - Sin botón proactivo y sin WhatsApp; el estudiante puede copiar el texto.

### HU-15 · Cuidado del menor (Must)
- Criterios:
  - P08 (presión familiar por Medicina) recibe una respuesta cuidadosa: valida lo que siente, no decide por él, le ayuda a explicar su interés en casa y sugiere tutor o psicólogo del colegio.
  - Si detecta angustia en cualquier momento, la UI muestra la tarjeta de cuidado del Figma (03).
  - Nadie recibe una orden.

### HU-16 · "No sé qué me gusta" (Should)
- P10 recibe repreguntas con ejemplos concretos y llega a 3 caminos sin presión ni prisa.

### HU-23 · Plan B sin API (Must)
- Criterios:
  - Con `DEMO_OFFLINE=1`, error 429 o caída de ambos proveedores, `/api/chat` sigue con una entrevista guiada sin IA (preguntas fijas con chips y lectura con las reglas del motor) y `/api/dudas` responde por palabras clave con los datos del CSV, y dice "No lo sé" cuando no tiene el dato (D-016, reemplaza las respuestas guardadas en `mocks/respuestas/`). Sirve para P01, P08, P10 y cualquier estudiante.
  - `/api/recomendar` no depende del modelo: siempre usa el motor.
  - Con la API apagada, P01 recorre todo el flujo.

### HU-24 · Diagrama del agente (Must)
- Imagen en `docs/pitch/diagrama-agente.png` (y su fuente) con el flujo conversación → perfil → motor → explicación → dudas, y las herramientas.

### HU-31 · Conversación flexible con RAG y búsqueda web (Must, D-020)
- Como estudiante, quiero que Rumbo responda mis preguntas espontáneas para sentir que converso con un orientador y no con un formulario.
- Criterios:
  - Si el estudiante pregunta algo en medio de la entrevista, Rumbo responde primero y luego retoma como máximo una pregunta pendiente; nunca ignora el mensaje para repetir el guion.
  - El servidor recupera hasta tres fragmentos relevantes del catálogo de carreras y los entrega al modelo como contexto. Carreras, duración, intereses, cursos y salidas salen del CSV.
  - Cuando la consulta depende de información actual (universidades, becas, admisión, costos, licenciamiento o mercado laboral), Gemini puede usar Google Search si está habilitado y hay cuota; siempre se ofrecen las fuentes oficiales conocidas de SUNEDU, PRONABEC o MTPE cuando correspondan.
  - La respuesta muestra hasta cinco fuentes como enlaces. Si no hay una fuente confiable o la búsqueda falla, dice que no sabe el dato actual y no lo inventa.
  - La conversación mantiene el perfil ya entendido aunque el estudiante cambie de tema. El tope es 14 mensajes del estudiante para admitir desvíos naturales.
  - Con `DEMO_OFFLINE=1`, las preguntas que coinciden con la biblioteca local reciben una respuesta breve antes de retomar la entrevista guiada.
- Pruebas: pregunta por Ingeniería de Sistemas, pregunta actual sobre Beca 18, cambio de tema y continuidad del perfil.

## Pantallas

### Figma 03 · Te conozco (`/conversacion`)
- Encabezado app con sección "Mi orientación" y paso 1.
- Columna de chat con burbujas, chips de opciones, etiqueta "Entendí →", campo de mensaje (voz solo si C entrega HU-27).
- Panel lateral "Lo que voy entendiendo de ti" (intereses, fortalezas, preferencias, preocupación) que se llena con `avance` y `entendido`; tarjeta de cuidado cuando corresponde.
- Al terminar: guarda perfil y recomendaciones en `sessionStorage` y lleva a `/caminos`.
- En celular: el panel pasa debajo, contraído.

### Figma 07 · Dudas (`/caminos/[id]/dudas`)
- Encabezado con paso 4 y tarjeta del camino elegido (color y número del camino).
- Chat con sugerencias iniciales ("¿Cuánto cuesta?", "¿Cómo se lo explico a mis papás?"), respuestas con etiquetas "Referencial" y "No lo sé", y pastillas de `datosClave`.
- Si no hay perfil en `sessionStorage`, ofrece volver a empezar o probar con un perfil de ejemplo.

## Preguntas abiertas

| Pregunta | Dueño |
| --- | --- |
| ¿Modelo exacto de Gemini y de Groq en la capa gratuita al momento de la demo? Verificar límites por minuto | B |
| ¿Tool calling nativo o pasar los datos del motor en el prompt? (propuesta: herramientas en dudas, datos en el prompt para explicar) | B |
