# Estado · actualizado 2026-12-02 14:24 por Stiv Celio

## Qué funciona (en el link y en local; 101 pruebas, typecheck, lint y build en verde)
- **Logo oficial** en la barra, el pie, el chat y el favicon (D-019).
- **Las 8 pantallas del Figma:** 01 Inicio (+02 menú P01–P10), 03 Te conozco (`/conversacion`), 04 Tus 3 caminos, 05 Detalle (`/caminos/[id]`), 06 Comparar (`/comparar`), 07 Dudas (`/caminos/[id]/dudas`) y 08 Habla con un estudiante (`/estudiantes`). Probadas en 1440 y 390 px.
- **Rutas:** `/api/chat`, `/api/perfiles`, `/api/recomendar` y `/api/dudas`. El servidor no guarda nada (D-004).
- **IA:** Gemini 3.5 Flash Lite → Groq gpt-oss-120b → plan B sin IA (D-015, D-016). Cuidado del menor garantizado sin depender del modelo (P08). P10 recibe repreguntas sin presión.
- **Motor** (`lib/motor`): 4 factores, 8 preocupaciones, herramientas y datos ficticios en `data/muestra/` (D-005).
- **HU-19 en el link (17:20):** los 10 perfiles pasan perfil → 3 caminos (iguales a `resultados.md`, ids del CSV) → detalle → dudas → "No lo sé" → resumen para papás con Beca 18. Las 8 pantallas responden 200. En producción responde Gemini (≈1,5 s por turno); P01 cierra la charla en 4 turnos y P08 recibe la respuesta de cuidado.
- **Registro adaptable (D-018):** si el estudiante escribe formal, Rumbo responde sobrio; si escribe relajado, sigue cercano. Mismos datos y mismo cuidado.
- **Conversación flexible (D-020):** responde primero las dudas espontáneas, conserva el perfil y luego retoma una sola pregunta pendiente. Recupera hasta tres carreras del CSV y muestra fuentes oficiales de SUNEDU, PRONABEC o Mi Carrera; Google Search es opcional si el proyecto tiene cuota compatible. Si no puede confirmar un dato actual, lo dice sin inventar.
- **Dudas:** si el modelo da una fecha o un sueldo sin decir que es ficticio, el servidor agrega el aviso (regla 12).
- **Entregables en `docs/pitch/`:** `resultados.md` (generado desde el motor; la prueba avisa si queda desactualizado), `costo.md` (tokens medidos; ≈ S/ 0,02 con Gemini de pago, precios por confirmar), `diagrama-agente.png`, borrador `slides.pdf` (7 páginas), `guion-video.md`, `guion-pitch.md` y la plantilla `frases.md`.
- **README final** probado con un clon limpio sin claves.
- Se trabaja en **modo relevo** (D-013): una cola, un turno a la vez, commits directos a `main`.

## Qué falta (todo depende de personas)
- **Frases reales (T-C-08):** en `docs/pitch/frases.md` y en la slide 2. Después regenerar el PDF (comando en `docs/pitch/slides/slides.html`).
- **Slides (T-C-09):** revisión de los 3.
- **Video (T-C-10):** grabarlo en el link con `docs/pitch/guion-video.md` y enlazarlo en el README.
- **Celular real (T-C-07):** abrir https://hackathon-uni.vercel.app en un teléfono y recorrer P01.
- **Ensayos (HU-28)** a las 20:00 y 22:00, con `docs/pitch/guion-pitch.md`.
- **Repo:** hacerlo público o compartirlo con el jurado antes de entregar.
- **Voz (Q10, Could):** fuera, porque no estaba todo listo a las 14:00.

## Link desplegado
- https://hackathon-uni.vercel.app (T-C-01 ✔). `main` se despliega solo.

## Plan B activo
- Con `DEMO_OFFLINE=1`, o si fallan Gemini y Groq, `/api/chat` hace una entrevista guiada sin IA y `/api/dudas` responde con los datos del CSV. `/api/recomendar` nunca usa IA.
