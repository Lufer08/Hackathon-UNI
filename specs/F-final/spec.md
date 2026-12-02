# Spec · Fase final (Gran Final)

## Contexto
La ronda 1 se entregó con `main` en `934253c` (etiqueta `entrega-r1`). Para la Gran Final pesan: impacto de negocio 50 %, viabilidad técnica y prototipo 20 %, creatividad 20 %, uso de agentes 5 % y pitch 5 %. El prototipo funciona, pero se ve básico: el agente no usa herramientas, los resultados no se pueden explorar, el estudiante no se lleva nada y el canal de colegios no existe en el producto. Esta fase trabaja en la rama `final` (D-019).

## Dentro del alcance / Fuera del alcance
- **Dentro:** HU-31 a HU-42 y HU-27 (voz). Todo sigue las reglas de la constitución: no inventa, no guarda datos personales, sin rankings y con cuidado del menor.
- **Fuera:** machine learning, cuentas o login, guardar conversaciones, bot de WhatsApp, carreras fuera del CSV, streaming (D-026), rankings de universidades.

## Historias

### HU-31 · Dudas como agente con herramientas (Must)
- Como estudiante, quiero preguntar "¿y si mejor estudio X?", "¿y en Lima?" o "¿qué otra carrera parecida dura menos?" para explorar sin salir del chat.
- Criterios de aceptación:
  - Dado un camino elegido, cuando pregunto por otra carrera del CSV, entonces el agente usa la herramienta `compararCarrera` y responde con datos del CSV de ambas y el puntaje de cada una para mi perfil.
  - Cuando pido carreras parecidas o con una condición (más cortas, técnicas, de un área), entonces usa `buscarCarreras` y solo nombra carreras del CSV.
  - Cuando pregunto por otra ciudad, entonces usa `dondeEstudiar` con esa ciudad (datos ficticios, con su etiqueta).
  - Cuando pregunto "¿y si no me preocupara el costo?", entonces usa `simularEscenario` y explica qué cambia en mis 3 caminos.
  - La respuesta muestra "Rumbo consultó: …" con las herramientas que usó (`DudasResponse.consultas`, D-021).
  - Si el modelo falla, el plan B responde como antes. El resumen para papás y el porqué siguen sin modelo.
- Pantalla: 07 Dudas · Contratos: `DudasResponse.consultas`
- Pruebas: P01 (comparar con C01), P02 (carrera más corta), P04 (otra ciudad)

### HU-32 · Simulador "¿Y si…?" (Must)
- Como estudiante, quiero cambiar mi preocupación, la duración, el tipo o la ciudad y ver cómo cambian mis caminos, para entender por qué me sugieren cada uno.
- Criterios de aceptación:
  - En Tus 3 caminos hay un panel "¿Y si…?" con: preocupación (las 8 o ninguna), duración, tipo y ciudad.
  - Al cambiar algo, se recalcula con `/api/recomendar` y se ven los 3 caminos nuevos con flechas (sube, baja, nuevo) y una frase por cambio que sale del desglose (qué factor subió o bajó y cuántos puntos).
  - "Volver a mi perfil" deshace todo. "Quedarme con estos caminos" guarda el escenario como mi perfil (sessionStorage).
  - Funciona en 390 px.
- Pantalla: 04 Tus 3 caminos · Pruebas: P01 sin preocupación de costo, P04 en otra ciudad

### HU-33 · Caminos que se forman en la conversación (Should)
- Como estudiante, quiero ver mis posibles caminos mientras converso, para entender que mis respuestas cuentan.
- Criterios: desde que hay al menos un interés, `/api/chat` devuelve `caminosProvisionales` (top 3 del motor con lo entendido hasta ahora, D-022) y el panel "Lo que voy entendiendo de ti" los muestra como "Por ahora: …". También en el plan B.
- Pantalla: 03 Te conozco · Pruebas: P01 conversado

### HU-34 · Mi hoja de ruta (Must)
- Como estudiante, quiero una lista de próximos pasos para el camino que elegí, para saber qué hacer mañana.
- Criterios:
  - `/caminos/[id]/ruta` arma de 5 a 8 pasos según mi perfil: hablarlo en casa, requisitos (CSV), cuándo postular (muestra, "Datos ficticios"), Beca 18 si me preocupa el costo, dónde estudiar si me preocupa mudarme o no existe en mi ciudad, hablar con un estudiante, comparar opciones, tutor si hay presión familiar o indecisión.
  - Puedo marcar cada paso (sessionStorage) e imprimirla.
  - Se llega desde el Detalle y desde Dudas.
- Pruebas: P01, P08, P09

### HU-35 · Resumen para la familia compartible (Should)
- Como estudiante, quiero compartir o imprimir el resumen para mis papás.
- Criterios: `/resumen?carrera=C27&ciudad=Lima` muestra el resumen de `resumenPapas` sin datos personales; botón "Compartir" (Web Share del celular; si no hay, copia el link) e "Imprimir". El chat de dudas ofrece el link cuando da el resumen. Sin bot de WhatsApp (D-023).
- Pruebas: P01, P03

### HU-36 · Panel del tutor sin guardar datos (Must)
- Como tutor del colegio, quiero ver qué les preocupa a mis alumnos como grupo, para organizar la tutoría, sin que nadie guarde sus datos.
- Criterios:
  - Al final de Tus caminos y en la hoja de ruta, el estudiante puede copiar un **código anónimo** (sin nombre, ciudad ni notas): intereses, preocupaciones, preferencias y sus 3 caminos.
  - `/tutor` recibe códigos pegados (uno por línea), los valida y muestra: cuántos alumnos, preocupaciones, intereses, áreas y caminos más frecuentes, y sugerencias de acción por preocupación.
  - Todo se calcula en el navegador del tutor; nada se envía. Un código inválido se ignora y se avisa cuántos.
  - Puede descargar el resumen en CSV.
- Pruebas: los 10 perfiles como un aula

### HU-37 · Página para colegios (Should)
- Como director o tutor, quiero entender qué es Rumbo, cuánto cuesta y cómo usarlo en una tutoría de 45 minutos.
- Criterios: `/colegios` con propuesta de valor, guía de la sesión (antes, durante y después), privacidad, costo (de `docs/pitch/costo.md`, referencial) y enlace al panel del tutor. Enlazada desde Inicio.

### HU-38 · Medición anónima de impacto (Should)
- Como equipo, queremos saber cuántos empiezan, terminan y encuentran útil Rumbo, sin guardar datos personales.
- Criterios: `POST /api/evento` suma 1 a un contador por día y evento (lista cerrada). Sin IP, sin ids, sin texto (D-024). Sin variables de entorno no mide nada y la app sigue igual. Pregunta "¿Te ayudó Rumbo?" (Sí · Más o menos · No) en Tus caminos y en Dudas. `/impacto` muestra los totales.

### HU-39 · Evaluación del agente (Should)
- Como equipo, queremos probar el agente real contra casos difíciles y mostrar el resultado en el pitch.
- Criterios: `npm run eval` (D-025) corre conversaciones y dudas guionadas con el modelo real: los 10 perfiles, angustia, pedido de ranking, intento de saltarse las reglas, pregunta fuera de tema y dato que no existe. Cada caso se revisa con reglas (solo carreras del CSV, cuidado presente, sin ranking, "No lo sé" cuando corresponde) y genera `docs/pitch/evals.md`. No corre en `npm test`.

### HU-40 · Protocolo de crisis (Must)
- Como estudiante en riesgo, quiero que Rumbo me derive a ayuda real de inmediato.
- Criterios: si el mensaje habla de hacerse daño o no querer vivir, Rumbo responde sin modelo con un mensaje de cuidado, pide hablar ya con un adulto de confianza y muestra la línea de ayuda **verificada** de `data/fuentes/ayuda.json`. Si ese archivo no tiene una línea verificada, solo pide hablar con un adulto, el tutor o el psicólogo (no se inventa un número).

### HU-41 · App instalable, accesible y protegida (Should)
- Criterios: manifiesto e icono (se instala en el celular), páginas accesibles (etiquetas, foco visible, contraste AA) y límite de uso por IP en las rutas de IA, solo en memoria (no se guarda la IP).

### HU-42 · Datos reales con fuente (Must, bloqueada por fuentes)
- Como familia, quiero datos reales con su fuente en lugar de datos ficticios.
- Criterios: instituciones licenciadas por ciudad (SUNEDU y MINEDU), sueldos y empleabilidad (Ponte en Carrera) y becas vigentes reemplazan a `data/muestra/` donde haya fuente. Cada dato lleva fuente y fecha de consulta en pantalla. Lo que no tenga fuente sigue con "Datos ficticios". Sin rankings.
- Bloqueo: las fuentes las trae el equipo con el prompt de la guía (nunca se inventan).

### HU-27 · Voz (Should en esta fase)
- El botón de voz del `CampoMensaje` dicta con Web Speech API (es-PE) en Te conozco y Dudas. Si el navegador no lo soporta, el botón no aparece.

### HU-43 · Charla viva, no un test (Must · pedido del PO el 2 de diciembre)
- Como estudiante, quiero que Te conozco se sienta como una conversación con alguien que me escucha, no como un formulario, para contar más y con ganas.
- Criterios de aceptación:
  - Dado cualquier turno, cuando Rumbo pregunta, entonces lo hace con situaciones o dilemas de la vida diaria ("un sábado sin tareas", "¿arreglar la compu de tu tía o diseñar el afiche de la kermés?"), nunca como formulario. No pide la nota con letras de entrada: pregunta qué curso le sale fácil y cuál le cuesta, y deduce la nota (fácil → A; "el mejor", "siempre AD" → AD; "me cuesta" → B). La deducción se ve en "Entendí →" y se corrige en "Así te entendí".
  - Dada una respuesta, cuando Rumbo reacciona, entonces retoma un detalle concreto de lo que dijo (no un "¡Qué bien!" genérico) y no abre dos turnos seguidos con las mismas palabras.
  - Dado un mensaje con varias cosas (gustos, ciudad, notas), cuando Rumbo responde, entonces las anota todas y no vuelve a preguntarlas.
  - Dada una pregunta del estudiante en medio de la charla, cuando Rumbo responde, entonces contesta breve y honesto (o dice que lo verá en sus caminos o en Dudas) y luego sigue.
  - Dada una pregunta que admite varias respuestas (gustos, cursos), cuando aparecen las opciones, entonces se pueden marcar varias y enviarlas juntas (D-027).
  - Dado que con lo entendido entra un camino nuevo al top 3 del motor, cuando llega la respuesta, entonces el chat muestra "Asoma un camino → <nombre>" con el color de su número (solo carreras del CSV; no es una recomendación final).
  - Dado el cierre, cuando Rumbo tiene todo, entonces devuelve un retrato de 2 frases hecho solo con lo que el estudiante dijo, antes de mostrar los 3 caminos.
  - Plan B sin IA: las preguntas también son situaciones, reacciona con lo que entendió ("Anoto: programar, tecnología") y deduce "me cuesta" como B.
  - `npm run eval` mide el estilo en las 10 charlas: ninguna pregunta de formulario por la nota y ninguna apertura repetida en turnos seguidos.
- Pantalla: 03 Te conozco (mismos tokens y componentes, D-020). Contratos: `ChatResponse.multiple` (D-027).
- Pruebas: P01, P08 y P10 con IA; P01 y P02 con plan B.

## Preguntas abiertas
- Fecha de la Gran Final y si se puede actualizar el link de la ronda 1 (dueño: Ricardo).
- Fuentes reales para HU-40 y HU-42 (dueño: equipo, con el prompt de fuentes).
