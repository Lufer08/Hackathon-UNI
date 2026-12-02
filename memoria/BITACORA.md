# Bitácora del equipo · modo relevo (D-013)

Una entrada por turno, de cualquier persona. Lo más nuevo va al final. Formato en `CLAUDE.md`, sección 9.
La historia de la primera noche (Fase 0 y bloques 1 y 2 del motor) está en `memoria/A.md`; `B.md` y `C.md` quedan como punto de partida y ya no se escriben.

## 2026-12-01 09:00 · Luis Fernando Reyes · cambio a modo relevo
- Hecho hasta ahora (todo en `main`):
  - Fase 0.
  - Motor completo: `lib/motor` con `recomendar`, `perfilEjemplo`, `prosContras` y las reglas de las 8 preocupaciones.
  - Datos ficticios en `data/muestra/` y herramientas del agente (`verCarrera`, `opcionesCerca`, `infoBecas`, `infoExtra`, `resumenPapas`, `opcionesComparadas`, `estudiantesGuia`).
  - Tareas T-A-01 a T-A-07.
- Decisión: D-013. Una sola cola para todo el equipo (CLAUDE.md 14.2) y un turno a la vez. Commits directos a `main` con las 4 verificaciones en verde.
- Siguiente paso exacto: Q1 · T-B-05 (`/api/recomendar` y `/api/perfiles`, sin IA), luego T-C-02 (`TarjetaCamino`), T-C-03 (Inicio) y T-C-04 (menú de perfiles de ejemplo).
- Bloqueos:
  - Vercel sin conectar: lo hace Luis Fernando a mano (T-C-01).
  - Falta la foto del hero en `public/hero-estudiante.jpg`. Si no está, la pantalla de Inicio usa un espacio reservado con el mismo tamaño y la foto se agrega después.
- Pruebas: `npm test` ✔ · typecheck ✔ · lint ✔ · build ✔

## 2026-12-01 14:41 · Ricardo Sulca · turno 1 · pasos Q1, Q2 y Q3
- Objetivo: Q1 (Inicio y perfil de ejemplo), Q2 (Caminos y detalle) y Q3 (Dudas con IA).
- Hecho (todo en `main`, cada commit con las 4 verificaciones en verde):
  - T-B-05 `/api/recomendar` y `/api/perfiles` con el motor real y pruebas (d179c53).
  - T-C-02 `TarjetaCamino` en `components/caminos/` y en `/sistema` (e4e74a0).
  - T-C-03 Inicio con la foto del hero (`public/hero-estudiante.jpg`), sellos, cómo funciona, por qué confiar, llamado y pie con Beca 18 (fa13285).
  - T-C-04 menú P01–P10 (`OpcionPerfil` en `components/ui`) y T-C-05 `/caminos` con "Así te entendí", 3 tarjetas, nota de pesos y estado vacío (37fb45f).
  - T-C-06 `/caminos/[id]`: ficha, sueldo ref., cuándo postular, porqué contraído con desglose, pros y contras y lateral; id inválido → aviso (eeddab7).
  - T-B-01 `lib/agente/modelo.ts`: respaldo Gemini → Groq → plan B, 429 y 15 s por proveedor (c5ad454).
  - T-B-08 `/api/dudas` con etiquetas, `datosClave`, resumen para papás desde `resumenPapas` (sin IA) y respuesta sin IA por palabras clave si no hay modelo (fcd9d4f).
  - T-B-09 `/caminos/[id]/dudas` con chat, sugerencias, pastillas y "Copiar el resumen" (436ab94).
- Decisiones: D-014 (los CSV de `data/` van en el trazado de Vercel, `next.config.ts`) y D-015 (modelos: `gemini-3.5-flash-lite` y Groq `openai/gpt-oss-120b`; `gemini-2.5-*` da 404, `gemini-3.5-flash` daba 503 y `llama-3.3-70b-versatile` ya no existe en Groq).
- Notas para el siguiente:
  - El contenido de Inicio (textos del hero, sellos) se escribió desde la spec y la propuesta: no hubo acceso al MCP de Figma en esta computadora. Conviene compararlo con el Figma en T-C-07.
  - En el Detalle móvil, "Elegir este camino" queda al final (después de pros y contras). Revisarlo en T-C-07.
  - D-006 se respetó: en Dudas no hay sugerencia ni botón para el resumen de papás; solo sale si el estudiante lo escribe.
  - `/conversacion`, `/comparar` y `/estudiantes` todavía dan 404 (Q4 y Q6).
  - Para capturar pantallas con sesión usé un HTML temporal en `public/` que llama a las rutas y llena `sessionStorage`. No se subió.
- Siguiente paso exacto: Q4 · T-B-02 (prompt de conversación del Momento 1); luego T-B-03, T-B-04, T-B-06, T-B-07 y T-B-10.
- Bloqueos: Vercel sigue sin link (T-C-01, a mano).
- Pruebas: `npm test` ✔ (72) · typecheck ✔ · lint ✔ · build ✔ · P01 ✔ (flujo completo con Gemini) · P04 ✔ (caminos y detalle en 390 px) · P08 ✔ (dudas con cuidado) · C99 → aviso ✔
- Llamadas a Figma usadas: 0

## 2026-12-01 15:58 · Ricardo Sulca · turno 2 · pasos Q4 y Q5
- Objetivo: Q4 (Conversación) y Q5 (plan B e integración).
- Hecho (todo en `main` con las 4 verificaciones en verde, 85 pruebas):
  - Avance de la cola Q1 a Q10 en `specs/01-producto/tareas.md` (72a8ec7).
  - T-B-02 prompt del Momento 1 en `prompts/conversacion.ts` (e4c988a). Los prompts van en `.ts`, no `.md`, para que viajen con el build.
  - T-B-03 `lib/agente/extraer.ts`: zod, lista cerrada + mapeo D-011 y preocupación tipificada con las reglas del motor (09bbe59).
  - T-B-06 `lib/agente/explicar.ts`: "Te puede interesar X porque…" desde los motivos, con los hechos en contra aparte ("Ten en cuenta"). En dudas, "¿por qué me lo sugieres?" responde con esto (c94971b).
  - T-B-04 `/api/chat`: saludo sin modelo, cierre controlado por el servidor, tope de 10 turnos y cuidado garantizado si hay angustia (728e3c1).
  - T-B-07 `/conversacion`: chips, "Entendí →", panel "Lo que voy entendiendo de ti", tarjeta de cuidado, "Empezar de nuevo" y cierre con los 3 caminos y su explicación (58ee20e). T-B-10 verificado con P08 y P10 (3984a92).
  - T-B-11 plan B sin IA: entrevista guiada (`lib/agente/offline.ts`, D-016) (f41da82).
  - HU-19 en local: 10/10 perfiles con `next build` + `next start`.
- Decisiones: D-016 (plan B con entrevista guiada; reemplaza las respuestas guardadas en `mocks/respuestas/`; spec de HU-23 ajustada).
- Notas para el siguiente:
  - Con IA real, P01, P08 y P10 cierran en 6 turnos. Una vez Gemini falló y respondió Groq sin problema.
  - El servidor de desarrollo se rompe si se corre `npm run build` mientras está vivo (error "Jest worker…"): reiniciarlo.
  - En celular, el panel "Lo que voy entendiendo" no se muestra; la tarjeta de cuidado sí, dentro del chat. Revisar en T-C-07.
- Siguiente paso exacto: Q6 · T-A-08 (`/comparar?carrera=`), luego T-A-09 (`/estudiantes`). Los datos ya están en `lib/motor/muestra.ts` (`opcionesComparadas`, `estudiantesGuia`).
- Bloqueos: Vercel sin link (T-C-01). HU-19 en el link depende de eso.
- Pruebas: `npm test` ✔ (85) · typecheck ✔ · lint ✔ · build ✔ · P01 ✔ P08 ✔ P10 ✔ (charla con IA y sin IA) · 10/10 en producción local
- Llamadas a Figma usadas: 0

## 2026-12-01 16:18 · Ricardo Sulca · turno 3 · pasos Q6, Q7 y Q8
- Objetivo: Q6 (Comparar y Estudiantes), Q7 (celular fino) y Q8 (cierre técnico).
- Hecho (todo en `main`, 86 pruebas, 4 verificaciones en verde):
  - T-A-08 `/comparar?carrera=`: chips con los 3 caminos + lista de las 40 carreras; tabla de hasta 3 opciones con quitar y agregar; "Datos ficticios", "Ninguna paga por aparecer", sin ranking y sin sueldo (8842d8f).
  - T-A-09 `/estudiantes`: tarjetas por carrera y agenda día → hora → pregunta → correo del adulto → permiso → "Cita simulada para la demo". La cita va solo a `sessionStorage` y sin el correo; no hay llamadas a servidor (e6d3b80).
  - T-C-07 celular: barra fija "Elegir este camino" en el Detalle y resumen de avance en la conversación (1a52664).
  - T-A-10 `docs/pitch/resultados.md` generado desde el motor con `tests/resultados.test.ts`; la prueba avisa si queda desactualizado (49fe104).
  - T-B-12 `docs/pitch/diagrama-agente.mmd` + `.png` para la slide (099816f).
  - T-A-11 `docs/pitch/costo.md` con tokens medidos (≈ 8 000 de entrada y 1 500 de salida por conversación): S/ 0 con la capa gratuita, ≈ S/ 0,02 con Gemini de pago. Precios de agregadores, hay que confirmarlos en las páginas oficiales. README final probado con un clon limpio sin claves: instala, pasa las pruebas, compila y funciona con el plan B (86a1a7f).
- Siguiente paso exacto: Q9 · T-C-08 (frases reales en `docs/pitch/frases.md`, nunca inventarlas), luego T-C-09 (slides con `docs/pitch/`) y T-C-10 (video).
- Bloqueos: Vercel sin link (T-C-01, HU-19 en el link, video). Frases de entrevistas: las tiene que traer el equipo.
- Pruebas: `npm test` ✔ (86) · typecheck ✔ · lint ✔ · build ✔ · P01 y P02 en Comparar ✔ · agenda completa en 390 px ✔ · clon limpio ✔
- Llamadas a Figma usadas: 0

## 2026-12-01 16:33 · Ricardo Sulca · turno 4 · paso Q9 (parte que no depende de humanos)
- Objetivo: adelantar el pitch sin inventar nada.
- Hecho:
  - Capturas reales de P01 (y de la conversación de P08) en `docs/pitch/capturas/`.
  - T-C-09 [~]: borrador de slides de 7 páginas en `docs/pitch/slides/slides.html` → `docs/pitch/slides.pdf`, con los tokens y las fuentes de la app. La slide 2 tiene recuadros amarillos "FRASE REAL PENDIENTE" (b0cf48d).
  - T-C-10 [~]: `docs/pitch/guion-video.md` (1 minuto con P01, por tiempos) y `docs/pitch/guion-pitch.md` (4 minutos y respuestas a "¿por qué no ML?", "¿quién paga?" y otras, de la propuesta) (053158f).
  - Plantilla `docs/pitch/frases.md` con el formato y la regla de no inventar.
- Para regenerar el PDF: `chrome --headless=new --no-pdf-header-footer --print-to-pdf=<ruta>/docs/pitch/slides.pdf file:///<ruta>/docs/pitch/slides/slides.html` (el comando completo está en el comentario del HTML). Si cambian datos, rehacer las capturas.
- Siguiente paso exacto: pegar las frases reales en `docs/pitch/frases.md` y en la slide 2, regenerar el PDF, revisarlo entre los 3 y grabar el video en el link siguiendo el guion.
- Bloqueos: Vercel sin link; frases reales (humano).
- Pruebas: sin cambios de código en este turno (86 pruebas siguen en verde).
- Llamadas a Figma usadas: 0

## 2026-12-01 17:26 · Luis Fernando Reyes · turno 5 · pasos Q5 (HU-19 en el link) y Q9
- Objetivo: anotar el link de Vercel (T-C-01), HU-19 contra el link y la corrección del Figma en el hero.
- Hecho (todo en `main`, 88 pruebas, 4 verificaciones en verde):
  - Hero de Inicio sin la etiqueta "Para 4.° y 5.° de secundaria" (D-017) (aacfdda).
  - HU-19 en https://hackathon-uni.vercel.app: 10/10 perfiles con `/api/perfiles` → `/api/recomendar` (top 3 igual a `resultados.md`, ids del CSV) → `/caminos/[id]` → `/api/dudas` (duda, "No lo sé" y resumen para papás con Beca 18). Las 8 pantallas responden 200. Charla de P01 con Gemini en 4 turnos (≈1,5 s cada uno) y P08 con la respuesta de cuidado.
  - Dudas: en P07 el modelo dio una fecha de la muestra sin decir que era ficticia. El servidor ahora agrega el aviso si falta (`conAvisoFicticio` en `lib/agente/dudas.ts`, con prueba) (8a1ca0d, 6a34fd8).
  - T-C-01 [x]: link en README, ESTADO y tareas; Q5 y HU-19 marcados como hechos.
  - Slide 4 con el link, captura `docs/pitch/capturas/inicio.png` rehecha desde el link y `slides.pdf` regenerado (7 páginas).
- Siguiente paso exacto: Q9 humano: frases reales en `docs/pitch/frases.md` y en la slide 2, regenerar el PDF, revisarlo entre los 3 y grabar el video en el link con `docs/pitch/guion-video.md`. Probar el link en un celular real.
- Bloqueos: ninguno técnico. Faltan frases reales y video (personas).
- Notas: la captura de 390 px con Chrome headless en Windows sale recortada por el ancho mínimo de la ventana; para revisar el celular, usar un teléfono o DevTools.
- Pruebas: `npm test` ✔ (88) · typecheck ✔ · lint ✔ · build ✔ · HU-19 10/10 en el link ✔
- Llamadas a Figma usadas: 0

## 2026-12-01 22:37 · Luis Fernando Reyes · turno 6 · paso Q9 (ajuste pedido por el PO)
- Objetivo: registro adaptable del agente (D-018).
- Hecho: `prompts/registro.ts` con `REGLA_REGISTRO`, incluida en `prompts/conversacion.ts` y `prompts/dudas.ts`. Si el estudiante escribe formal, Rumbo responde sobrio (sin exclamaciones, frases coloquiales ni emojis); si escribe relajado, sigue cercano. Mismos datos y mismas reglas de cuidado. Criterio en HU-04 y HU-13 (`specs/B-agente-ia/spec.md`) y prueba `tests/registro.test.ts` (e931ac2).
- Prueba en el link (Gemini): chat formal "Entendido. Ahora dime…" (0 exclamaciones) y relajado "Buenazo…"; P01 (C27) y P08 (C21) en dudas: formal sin exclamaciones, relajado cercano, mismos datos y etiqueta "referencial"; resumen para papás igual; P08 con angustia valida, dice que la decisión es suya y sugiere tutor y psicólogo.
- Siguiente paso exacto: Q9 humano (frases reales, revisar slides, video en el link, celular real) y hacer público el repo antes de entregar.
- Bloqueos: ninguno técnico.
- Pruebas: `npm test` ✔ (91) · typecheck ✔ · lint ✔ · build ✔ · P01 ✔ · P08 ✔ en el link
- Llamadas a Figma usadas: 0

## 2026-12-02 18:53 · Ricardo Sulca · turno 7 · fase final, pasos Q11 a Q18 (rama `final`)
- Objetivo: que Rumbo deje de verse básico. Abrir la fase final (D-019 a D-026) y hacer Q11 a Q18.
- Hecho (todo en `final`; `main` queda congelada en `entrega-r1`):
  - SDD de la final: `specs/F-final/` (HU-31 a HU-42), D-019 a D-026, tabla Q11–Q19 en CLAUDE.md (d3e7372).
  - Q11 HU-31: Dudas con herramientas del motor y "Rumbo consultó" (5a8f80c). Q12 HU-32: simulador "¿Y si…?" (ef18923). Q13 HU-33: caminos en vivo (82a2dbd). Q14 HU-27: dictado por voz (e86685b).
  - Q15 HU-34 y HU-35: hoja de ruta y resumen compartible para la familia (912aaf9). Q16 HU-36 y HU-37: código anónimo, `/tutor` y `/colegios` (0ab32a9). Q17 HU-38: `/api/evento`, "¿Te ayudó?" e `/impacto` (d6e3e32).
  - Q18 HU-40 y HU-41: protocolo de crisis sin modelo, app instalable, "Saltar al contenido", límite por IP (e1e0fb4). HU-39: `npm run eval` → `docs/pitch/evals.md`, 19 de 20; arregló que el agente guardara "carrera larga" cuando el estudiante temía una carrera larga (6cdf0c6).
- Decisiones: D-019 a D-026.
- Siguiente paso exacto: Q19. T-F-13 espera las fuentes (prompt en la guía de cierre del turno 7); T-F-14 es el pitch de la final con lo nuevo (capturas de `/caminos` con el simulador, `/tutor?ejemplo=1`, `/colegios`, `docs/pitch/evals.md`).
- Bloqueos: fuentes de datos reales; línea de ayuda verificada (`data/fuentes/ayuda.json`); variables de Vercel Preview y Upstash (personas).
- Notas: P10 ("no sé qué me gusta") varía entre corridas del eval (Comunicación o Marketing), es esperable. Para capturas: `/tutor?ejemplo=1` abre un aula de ejemplo.
- Pruebas: `npm test` ✔ (122) · typecheck ✔ · lint ✔ · build ✔ · eval real 19/20 · capturas a 1440 y 390 px
- Llamadas a Figma usadas: 0

## 2026-12-02 19:30 · Ricardo Sulca · turno 8 · paso Q20 (pedido del PO, rama `final`)
- Objetivo: que Te conozco no se sienta como un test aburrido (HU-43, D-027).
- Hecho:
  - Prompt nuevo: preguntas con situaciones y dilemas ("un sábado sin tareas", "¿arreglar la compu de tu tía o diseñar el afiche?"), nunca "¿qué nota tienes?" (la nota se deduce de "me sale fácil / me cuesta"), reacciones humanas en vez de repetir como loro, preguntas del estudiante a mitad de charla sin afirmar sueldos ni demanda, retrato de 2 frases al cerrar. Reglas nuevas tras probar con Gemini: "algo corto" no es "técnico"; plata o caro es "costo" aunque nombre a la familia; con "ni idea" explora gustos con un dilema antes de cambiar de tema. Ciudad con mayúscula (16852e1).
  - Pantalla: opciones que se marcan varias con "Enviar (n)" (`ChatResponse.multiple`), "Asoma un camino →" con el color y número de cada camino, puntos animados de "escribiendo" (16852e1).
  - Plan B: preguntas como charla, reacciona con lo entendido ("Anoto: …", "Matemática te sale bien y Inglés te cuesta un poco más"), deduce B de "me cuesta", "Entendí →" solo con lo de la última respuesta; en Dudas simula "¿Y si…?" sin modelo (fe9f882).
  - Eval con estilo: `docs/pitch/evals.md` 23 de 23 (10/10 charlas, 3/3 de estilo, 10/10 dudas).
- Siguiente paso exacto: Q19. T-F-14 pitch de la final (mostrar la charla nueva con P01 y el eval 23/23); T-F-13 espera fuentes.
- Bloqueos: fuentes de datos reales; variables de Vercel Preview.
- Pruebas: `npm test` ✔ (128) · typecheck ✔ · lint ✔ · build ✔ · eval real 23/23 · capturas de Te conozco a 1440 px
- Llamadas a Figma usadas: 0

## 2026-12-02 19:36 · Ricardo Sulca · turno 9 · logo oficial y nombre del equipo (rama `final`)
- Objetivo: traer a `final` el logo oficial que Luis Fernando subió a `main` (b50d65c), rehacer los íconos de la app y cambiar el nombre del equipo.
- Hecho:
  - Cherry-pick de b50d65c (494fb28, autor Luis Fernando): logo en barra, pie (`<Logo alto={28} />`, se conserva el enlace a /colegios), avatar del chat y favicon. Conflicto en DECISIONES resuelto: la decisión del logo queda como D-028 (en `main` era D-019, número ya usado en `final`).
  - Íconos de la app instalable desde `public/logo-icono.png`: icono-192, icono-512, icono.svg, `app/apple-icon.png` y nuevo `icono-maskable-512.png` con fondo lleno (sin el borde del cuadrado original); manifest apuntando al maskable; se quitó el favicon SVG viejo del layout (851ff7a).
  - Nombre del equipo: "@ALTOKE" → "SECTARIOS DE CLAUDE" en pie de Inicio, README, LICENSE, CLAUDE.md, `docs/fuentes/` (solo el encabezado) y slides HTML y PDF regenerado (7 páginas) (D-029).
- Verificado: barra, pie y avatar del chat a 1440 y 390 px; favicon, icon.png y apple-icon servidos; PDF sin "ALTOKE".
- Ojo: `main` recibió commits después de `entrega-r1` (logo, "chat flexible con RAG", D-020 propia). D-019 dice que `main` está congelada: conviene que el equipo decida si eso sigue en `main` o pasa a `final`. Las slides todavía usan la marca vieja en la portada.
- Siguiente paso exacto: Q19 · T-F-14 pitch de la final (actualizar la marca de las slides con `public/logo-rumbo.png`).
- Pruebas: `npm test` ✔ (128) · typecheck ✔ · lint ✔ · build ✔
- Llamadas a Figma usadas: 0
- Agregado 19:40: el cambio de nombre también se aplicó en `main` (5759deb, D-029) porque el link público https://hackathon-uni.vercel.app sale de `main` y seguía mostrando @ALTOKE. Verificado en el link: el pie dice "SECTARIOS DE CLAUDE". 4 verificaciones en verde en `main` (101 pruebas).

## 2026-12-02 13:27 · Luis Fernando Reyes · turno corto · logo oficial
- Objetivo: reemplazar la marca provisional de la Fase 0 por el logo oficial (pedido del PO).
- Hecho: `public/logo-rumbo.png` en la barra del inicio, la barra de la app y el pie; `public/logo-icono.png` como avatar de Rumbo en el chat; nuevos `app/favicon.ico` y `app/icon.png`. Revisado en 1440 y 390 px · commit b50d65c.
- Decisiones: D-019.
- Siguiente paso exacto: nada de código pendiente. Lo que queda es humano (video, compartir el PDF de las láminas, repo público y entrega antes de las 16:00 del 2/12).
- Pruebas: `npm test` ✔ (91) · typecheck ✔ · lint ✔ · build ✔
- Llamadas a Figma usadas: 0

## 2026-12-02 14:24 · Stiv Celio · turno 7 · mejora aprobada T-B-13 / HU-31
- Objetivo: corregir el chat rígido para que responda preguntas espontáneas como un orientador antes de retomar el perfil.
- Hecho:
  - Prompt flexible: responde el mensaje actual, acepta cambios de tema, no convierte una consulta sobre una carrera en interés y hace como máximo una pregunta pendiente por turno.
  - RAG local sin dependencias nuevas: recuperación léxica de hasta tres carreras desde `data/manantial-carreras.csv` y Beca 18 desde la fuente aprobada.
  - Fuentes oficiales visibles de SUNEDU, PRONABEC y Mi Carrera aun sin cuota. Google Search mediante Gemini queda opcional (`BUSQUEDA_WEB=1`) para proyectos compatibles, con sanitización de datos personales y degradación segura.
  - Plan B: responde dudas que estén en la biblioteca local antes de continuar la entrevista guiada. El tope sube a 14 mensajes del estudiante.
  - Contratos y UI guardan las fuentes solo en `sessionStorage`; no se agregó base de datos ni se guardan datos del estudiante en el servidor.
  - Especificaciones, README, D-020 y HU-31 actualizados (e399708).
- Siguiente paso exacto: Q9 humano (frases reales, revisión de slides, video y prueba en celular real). Después de subir `main`, probar la conversación flexible en el link desplegado.
- Bloqueos: ninguno técnico. La conversación usa Gemini con la clave gratuita; Google Search en Gemini 3.5 requiere una cuota compatible, pero sin ella se muestran fuentes oficiales y continúa el plan B.
- Pruebas: `npm test` ✔ (101) · typecheck ✔ · lint ✔ · build ✔ (terminal local, Next generó 95 páginas) · producción: Gemini respondió una duda fuera del guion ✔
- Llamadas a Figma usadas: 0

## 2026-12-02 14:47 · Luis Fernando Reyes · juntar main en final
- Objetivo: una sola versión para la entrega de las 16:00. `main` tenía la conversación flexible con RAG de Stiv (commits e399708, 2aa594b, 1df9814, bdfb77a) y `final` tenía toda la fase final de Ricardo.
- Hecho: merge de `main` en `final` (ed36bf3). Conflictos resueltos: contrato (`caminosProvisionales` y `fuentes`), `lib/agente/conversacion.ts` (crisis, caminos provisionales y RAG juntos), prompt (charla viva de Ricardo + responder primero las dudas con el contexto recuperado de Stiv), `.env.example`, memoria. D-020 de Stiv renumerado como D-030; el logo es D-028.
- Siguiente paso exacto: publicar `final` en producción (Vercel) y que nadie vuelva a subir a `main`.
- Pruebas: `npm test` ✔ (138) · typecheck ✔ · lint ✔ · build ✔ · 10 pantallas 200 · chat con pregunta en medio ✔ (plan B)
- Llamadas a Figma usadas: 0

