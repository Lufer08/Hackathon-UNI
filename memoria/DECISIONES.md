# Decisiones

Solo se agregan, nunca se borran. Si una decisión cambia otra, se escribe una nueva que diga "reemplaza a D-xxx".

## D-001 · 2026-11-30 · Stack
- Contexto: el plan proponía Next.js + TypeScript en Vercel.
- Decisión: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4, desplegado en Vercel. Fuentes Lexend, Figtree y DM Mono incluidas en `app/fonts` (licencia OFL) para no depender de internet. Pruebas con Vitest.
- Quién: Luis Fernando (A) con OK del equipo · Afecta a: todos

## D-002 · 2026-11-30 · Modelos gratuitos con respaldo
- Contexto: el reto pide herramientas gratuitas; una sola API es un punto de falla en la demo.
- Decisión: AI SDK (`ai`) con Gemini (Google AI Studio, capa gratuita) como principal y Groq (capa gratuita) de respaldo ante error o límite. Claves `GOOGLE_GENERATIVE_AI_API_KEY` y `GROQ_API_KEY` solo en `.env.local` y Vercel.
- Quién: Luis Fernando (A) · Afecta a: B

## D-003 · 2026-11-30 · Dependencias de la Fase 0
- Decisión: `ai`, `@ai-sdk/google`, `@ai-sdk/groq`, `zod`, `papaparse` (+ tipos) y `vitest`. Cualquier otra dependencia requiere una decisión nueva.
- Quién: Luis Fernando (A) · Afecta a: todos

## D-004 · 2026-11-30 · Estado solo en el navegador
- Contexto: "No guardamos tus datos" (principio 4 de la propuesta).
- Decisión: perfil, recomendaciones, conversación, camino elegido y cita simulada viven en `sessionStorage` (`lib/sesion.ts`). El servidor no guarda nada ni usa base de datos.
- Quién: Luis Fernando (A) · Afecta a: todos

## D-005 · 2026-11-30 · Comparar y Habla con un estudiante: funcionales con datos ficticios
- Contexto: el Figma incluye ambas pantallas; no hay datos reales ni tiempo para conseguirlos, y es una demo.
- Decisión: las dos pantallas son funcionales (filtrar, quitar o agregar opciones, agendar) pero con datos ficticios en `data/muestra/*.json`, cada registro con `esFicticio: true` y etiqueta "Datos ficticios" en pantalla. Nombres genéricos ("Universidad Pública A"), sin ranking. La agenda es simulada: no envía correos ni guarda nada en servidor. El sueldo referencial y las fechas de admisión de la demo también son ficticios.
- Quién: Luis Fernando (A, PO interino) · Afecta a: A, C

## D-006 · 2026-11-30 · Resumen para papás dentro del chat
- Contexto: el Figma quitó el botón y el envío por WhatsApp.
- Decisión: HU-14 se cumple como respuesta del chat de dudas cuando el estudiante lo pide. Sin botón proactivo y sin WhatsApp.
- Quién: PO · Afecta a: B, C

## D-007 · 2026-11-30 · `/api/resumen-papas` se absorbe en `/api/dudas`
- Decisión: no existe una ruta aparte; `POST /api/dudas` detecta el pedido y usa `resumenPapas` del motor.
- Quién: Luis Fernando (A) · Afecta a: B

## D-008 · 2026-11-30 · Reparto equitativo de pantallas y PO interino
- Contexto: el plan original cargaba todas las pantallas en C; Ricardo no está disponible esta noche.
- Decisión: A construye 06 Comparar y 08 Estudiantes; B construye 03 Te conozco y 07 Dudas; C construye 01 Inicio (+02), 04 Caminos y 05 Detalle, más deploy y pitch. Carpetas por dueño en `specs/01-producto/plan.md`. Luis Fernando actúa como PO interino hasta que Ricardo retome, y resolvió las diferencias propuesta/Figma como dice `specs/01-producto/alcance-demo.md`.
- Quién: Luis Fernando (A) · Afecta a: todos

## D-009 · 2026-11-30 · El diseño se replica del Figma
- Decisión: no se inventan pantallas, colores ni componentes. Todo sale del Figma (E314wzK5jSbGiPDoIcJpqU) y de los tokens ya montados. Los textos de ejemplo del Figma no son datos: en la web, carreras y puntajes salen del CSV y del motor (p. ej., el Figma dice "Redes y Seguridad Informática", pero en el CSV la carrera es C28 "Redes y Computación en la Nube").
- Quién: Luis Fernando (A) · Afecta a: todos

## D-010 · 2026-11-30 · Contratos ajustados al CSV
- Decisión: `lib/contratos.ts` usa las columnas reales del CSV: `Carrera` con listas (`requisitos`, `cursosRelacionados`, `interesesAfines`, `salidasLaborales`) y pensiones mínima y máxima; `Perfil` agrega `edad`, `grado`, `fortalezas`, `presupuestoMensual`, `preferenciaTexto` y `preocupacionTexto`; `Recomendacion.datos` lleva listas. Tipos de datos ficticios con `esFicticio: true` (en lugar de `esMuestra`). Se agregan `ChatRequest/Response`, `DudasRequest/Response` y `Cita`.
- Quién: Luis Fernando (A) · Afecta a: todos

## D-011 · 2026-11-30 · Intereses fuera de la lista cerrada
- Contexto: algunos perfiles del CSV traen intereses que no están en `intereses_afines` (videojuegos, música, videos, varias cosas, etc.).
- Decisión: A mantiene una tabla de mapeo explícita en `lib/motor/normalizar.ts` (p. ej., videojuegos → tecnología, programar); lo que no se pueda mapear se descarta. Nunca se agrega una etiqueta nueva. B usa la misma tabla al extraer el perfil.
- Quién: Luis Fernando (A) · Afecta a: A, B

## D-012 · 2026-11-30 · Modo autónomo: un prompt corto por persona y guía de cierre
- Contexto: pedir ok en cada commit y pasar prompts de un lado a otro confundía al equipo y frenaba el avance.
- Decisión: cada persona pega siempre el mismo prompt corto (CLAUDE.md 14.1). El agente trabaja un bloque completo (14.2) sin pedir ok: implementa, verifica, commitea, hace push y abre un PR por bloque. Solo se detiene en los casos de la sección 11.3. Al terminar da una guía de cierre: el humano mergea el PR con "Create a merge commit" (nunca squash) y vuelve a pegar su prompt. La revisión de la otra persona se hace si está disponible y no bloquea el merge por el plazo. El hook sigue bloqueando las firmas de IA. El riesgo de Vercel anotado en memoria/A.md, cuando se proponga, tomará el siguiente número libre.
- Quién: Luis Fernando (A, PO interino) · Afecta a: todos

## D-013 · 2026-12-01 · Modo relevo: una cola para todo el equipo y un turno a la vez (reemplaza la parte de bloques y PR de D-012)
- Contexto: los tokens de cada persona se acaban en momentos distintos. Con el reparto por frentes, uno se quedaba esperando mientras quedaba trabajo de otro sin hacer.
- Decisión:
  - Hay una sola cola ordenada (CLAUDE.md 14.2) y trabaja una persona a la vez, con candado en `memoria/TURNO.md`.
  - Quien tiene tokens pega el prompt único (14.1). Su Claude toma el turno, sigue desde donde quedó el anterior (`memoria/BITACORA.md`) y puede hacer tareas de cualquier frente.
  - Hace commits directos a `main`, uno por tarea, solo con `npm test`, typecheck, lint y build en verde. Sin ramas ni PR.
  - Al terminar suelta el turno y da una guía con el aviso para el grupo.
  - Si alguien se queda sin tokens a la mitad, lo hecho hasta la última tarea ya está en `main` y el siguiente usa el prompt de relevo.
  - Se mantienen: sin firmas de IA, no inventar datos, réplica del Figma y datos ficticios con etiqueta.
- Quién: Luis Fernando (A, PO interino) · Afecta a: todos

## D-014 · 2026-12-01 · Los CSV de data/ se incluyen en el trazado del despliegue
- Contexto: `lib/motor/csv.ts` lee `data/*.csv` con `fs` en tiempo de ejecución; en Vercel las funciones solo llevan los archivos que Next.js detecta, y una ruta armada con `process.cwd()` puede quedar fuera.
- Decisión: `next.config.ts` agrega `outputFileTracingIncludes: { "/*": ["./data/**/*"] }`. Sin dependencias nuevas ni cambios en el motor.
- Quién: Ricardo Sulca (C, turno de relevo) · Afecta a: A, B, C (deploy)

## D-015 · 2026-12-01 · Modelos por defecto: Gemini 3.5 Flash Lite y Groq gpt-oss-120b
- Contexto: al probar las claves, `gemini-2.5-flash` ya no está disponible para cuentas nuevas (404), `gemini-3.5-flash` devolvía 503 por alta demanda y `llama-3.3-70b-versatile` ya no existe en Groq.
- Decisión: `lib/agente/modelo.ts` usa `gemini-3.5-flash-lite` (≈1,5 s, salida estructurada OK) y, de respaldo, `openai/gpt-oss-120b` en Groq (≈1 s). Se pueden cambiar con `MODELO_GEMINI` y `MODELO_GROQ` sin tocar código. Cada proveedor tiene 15 s como máximo (`MODELO_ESPERA_MS`); si ninguno responde, se usa el plan B sin IA. Sin dependencias nuevas.
- Quién: Ricardo Sulca (turno de relevo) · Afecta a: B

## D-016 · 2026-12-01 · Plan B sin IA: entrevista guiada en lugar de respuestas guardadas (cambia HU-23)
- Contexto: las respuestas guardadas en `mocks/respuestas/` solo cubrían P01, P08 y P10 con textos fijos. Si el estudiante escribía otra cosa, la charla se rompía en la demo.
- Decisión: con `DEMO_OFFLINE=1`, un 429 o la caída de Gemini y Groq, `/api/chat` hace una entrevista guiada sin IA (`lib/agente/offline.ts`). Son 5 preguntas fijas con chips, en el mismo orden que el prompt. Las respuestas se leen con las reglas del motor: lista cerrada + mapeo D-011, notas por curso, `normalizarPreferencia` y `normalizarPreocupacion`. Intereses y ciudad se repreguntan hasta tenerlos; el resto se repregunta una sola vez y, si no se entiende, queda vacío. Nunca se inventa nada. `/api/dudas` ya respondía sin IA por palabras clave (T-B-08). El cuidado del menor se garantiza igual (`conCuidado`). No hace falta la carpeta `mocks/respuestas/`.
- Quién: Ricardo Sulca (turno de relevo) · Afecta a: B

## D-017 · 2026-12-01 · El hero de Inicio ya no lleva la etiqueta "Para 4.° y 5.° de secundaria"
- Contexto: corrección del Figma aprobada por el equipo (pedida por Luis Fernando al tomar el turno).
- Decisión: se quita la pastilla amarilla sobre el título del hero en `app/page.tsx`. El público objetivo (4.° y 5.°) no cambia en la spec; solo deja de mostrarse en el hero.
- Quién: Luis Fernando (A, PO interino) · Afecta a: C

## D-018 · 2026-12-01 · El agente adapta el registro a cómo escribe el estudiante
- Contexto: pedido del PO. Con un estudiante que escribe serio, el tono siempre cercano ("¡qué chévere!") sonaba fuera de lugar.
- Decisión: `prompts/registro.ts` define `REGLA_REGISTRO`, que se agrega a `prompts/conversacion.ts` y `prompts/dudas.ts`. Si el estudiante escribe serio o formal, Rumbo responde sobrio, sin exclamaciones, frases coloquiales ni emojis; si escribe relajado, sigue cercano. Siempre claro, sin jerga, con los mismos datos. Las reglas de cuidado del menor no cambian y el respaldo `conCuidado` sigue igual. Los textos fijos (saludo y plan B sin IA) no cambian. Criterio agregado a HU-04 y HU-13 en `specs/B-agente-ia/spec.md`. Sin dependencias nuevas.
- Quién: PO (pedido a Luis Fernando, turno 6) · Afecta a: B

## D-019 · 2026-12-02 · La fase final se trabaja en la rama `final`; `main` queda congelada
- Contexto: la ronda 1 cerró el miércoles 2 a las 04:00. Con D-013 todo commit a `main` se publica solo en el link que el jurado puede estar revisando.
- Decisión: la etiqueta `entrega-r1` marca lo entregado (`934253c`). Desde ahora el modo relevo sigue igual, pero los commits van a la rama `final` (`git checkout final`) y `main` no se toca. Vercel publica `final` como deploy de prueba (preview). `final` se mezcla en `main` solo cuando las bases lo permitan y el equipo lo acuerde. `memoria/TURNO.md` de la rama `final` es el candado.
- Quién: PO (C) · Afecta a: todos

## D-020 · 2026-12-02 · Las pantallas nuevas de la final se diseñan en código
- Contexto: las bases no piden Figma y el equipo no tiene tiempo de diseñar antes. D-009 pedía replicar el Figma.
- Decisión: para las pantallas nuevas (HU-31 a HU-42) no hace falta Figma previo. Se diseñan con los tokens de `app/globals.css` y los componentes de `components/ui`, sin colores, fuentes ni estilos nuevos. Si se quieren llevar al Figma, se importa la URL del preview con el plugin html.to.design. Las pantallas que ya existen siguen replicando el Figma (D-009).
- Quién: PO (C) · Afecta a: todos

## D-021 · 2026-12-02 · Dudas pasa a ser un agente con herramientas
- Contexto: el modelo solo armaba JSON; no usaba herramientas y para el jurado parecía un formulario.
- Decisión: en `/api/dudas` el modelo puede usar herramientas deterministas del motor (`compararCarrera`, `buscarCarreras`, `dondeEstudiar`, `simularEscenario`, `becas`) con `tool()` y `stopWhen` del AI SDK. El motor sigue calculando todo; el modelo solo elige qué consultar y lo explica. Se agrega `consultas?: string[]` a `DudasResponse` en `lib/contratos.ts` para mostrar "Rumbo consultó: …". El resumen para papás, el porqué y el plan B no cambian.
- Quién: PO (C) · Afecta a: B, C

## D-022 · 2026-12-02 · La conversación muestra caminos provisionales
- Decisión: `ChatResponse` suma `caminosProvisionales?: { carreraId; nombre; puntaje }[]`, el top 3 del motor con lo entendido hasta ese turno (solo si ya hay intereses). Lo calcula el motor, no el modelo.
- Quién: PO (C) · Afecta a: B, C

## D-023 · 2026-12-02 · Compartir sin servidor (ajusta D-006)
- Contexto: D-006 quitó WhatsApp del resumen. Para el canal de colegios hace falta que el resultado salga del celular del estudiante sin guardar datos.
- Decisión: (1) el resumen para la familia tiene un link `/resumen?carrera=&ciudad=` que no lleva datos personales, con el botón "Compartir" nativo del celular (Web Share) o "Copiar link". Sigue sin bot ni botón de WhatsApp. (2) El estudiante puede copiar un código anónimo (sin nombre, ciudad ni notas) y su tutor lo pega en `/tutor`, que suma los códigos en su propio navegador. `lib/sesion.ts` suma la hoja de ruta marcada.
- Quién: PO (C) · Afecta a: todos

## D-024 · 2026-12-02 · Medición anónima de impacto
- Decisión: `POST /api/evento` suma 1 a un contador por día y por evento de una lista cerrada, en Upstash Redis por su API REST con `fetch` (sin dependencia nueva). No se guarda IP, ids, texto ni perfil. Sin `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` no mide nada. El límite de uso por IP de las rutas de IA vive solo en memoria y no se guarda.
- Quién: PO (C) · Afecta a: todos

## D-025 · 2026-12-02 · `npm run eval` evalúa el agente real
- Decisión: se agrega el script `eval` a `package.json` (sin dependencias nuevas, usa Vitest). Corre casos guionados con las claves reales y escribe `docs/pitch/evals.md`. No forma parte de `npm test`.
- Quién: PO (C) · Afecta a: B

## D-026 · 2026-12-02 · Se descarta el streaming de respuestas
- Contexto: estaba en el plan de mejoras.
- Decisión: no se hace. Las respuestas son estructuradas y usan herramientas, Gemini responde en unos 1,5 s y el streaming complicaría el plan B. Se prioriza lo que suma al puntaje de la final.
- Quién: PO (C) · Afecta a: B

## D-027 · 2026-12-02 · Te conozco como charla: opciones múltiples y "Asoma un camino"
- Contexto: el PO siente que la conversación parece un test (preguntas de formulario, nota con letras, reacciones genéricas).
- Decisión: HU-43. Se reescriben el prompt, el saludo y el plan B para preguntar con situaciones y dilemas, y se deduce la nota de "me sale fácil" o "me cuesta". `ChatResponse` suma `multiple?: boolean` (contrato compartido): cuando es true, las opciones se marcan varias y se envían juntas. "Asoma un camino" se arma en el navegador con `caminosProvisionales` (sin contrato nuevo). El eval mide el estilo.
- Quién: PO (C) · Afecta a: B, C

## D-028 · 2026-12-02 · Logo oficial de Rumbo en la web
- Contexto: el equipo definió el logo oficial (una "R" con un camino azul y una estrella), y ya se usa en las láminas del pitch. La web seguía con la marca provisional de la Fase 0.
- Decisión: la web usa el logo oficial. `public/logo-rumbo.png` (ícono y nombre) va en la barra de navegación y en el pie; `public/logo-icono.png` es el avatar de Rumbo en el chat; `app/favicon.ico` y `app/icon.png` van en la pestaña. Se mantiene la misma API de `Logo` y `MarcaRumbo` en `components/ui/Logo.tsx`.
- Nota: en `main` se registró como D-019; en `final` ese número ya era la rama `final`, así que aquí es D-028. Los íconos de la app instalable (HU-41) también salen de `public/logo-icono.png`.
- Quién: Luis Fernando (PO interino) · Afecta a: todos

## D-029 · 2026-12-02 · El equipo se llama SECTARIOS DE CLAUDE
- Contexto: el equipo cambió de nombre; antes era @ALTOKE.
- Decisión: todo lo visible usa "SECTARIOS DE CLAUDE": pie de Inicio, README, LICENSE, CLAUDE.md, slides (HTML y PDF) y el encabezado de `docs/fuentes/` (por pedido del PO, aunque esa carpeta no se edita; solo cambia el nombre del equipo, no el contenido). Las entradas antiguas de la memoria quedan como historia.

## D-030 · 2026-12-02 · Conversación flexible, RAG local y búsqueda web oficial
- Contexto: el equipo aprobó corregir el comportamiento rígido del chat. El agente ignoraba preguntas espontáneas para continuar un cuestionario fijo y no podía fundamentar dudas actuales.
- Decisión:
  - Rumbo responde primero el mensaje actual y luego retoma, con naturalidad, como máximo una pregunta pendiente del perfil.
  - Antes de llamar al LLM recupera fragmentos relevantes del catálogo CSV y de las fuentes aprobadas; esta primera versión usa recuperación léxica local, sin base de datos ni datos personales.
  - Las consultas que pueden cambiar (universidades, becas, admisión, costos, licenciamiento y mercado laboral) pueden usar Google Search mediante Gemini si `BUSQUEDA_WEB=1` y el proyecto tiene cuota compatible. En el nivel gratuito se muestran enlaces oficiales de SUNEDU, PRONABEC y Mi Carrera; si no alcanza para confirmar el dato, dice que no lo sabe con certeza.
  - El historial y las fuentes siguen viviendo solo en `sessionStorage`; no se crea una cuenta ni una base de datos del estudiante.
  - Se amplía el tope a 14 mensajes del estudiante para que una duda espontánea no fuerce el cierre de la entrevista.
- Quién: equipo, comunicado por Stiv Celio · Afecta a: B y contratos compartidos
- Nota: en `main` se registró como D-020; se renumeró al juntar `main` en `final` porque D-020 ya existía en `final`. El logo (D-019 en `main`) es el mismo D-028 de `final`.
- Quién: PO (C) · Afecta a: todos
