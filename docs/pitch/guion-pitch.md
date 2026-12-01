# Guion del pitch (HU-28) · 4 minutos + preguntas

Una slide por bloque (`docs/pitch/slides.pdf`). Los tiempos son para ensayar con cronómetro (ensayos a las 20:00 y a las 22:00).

| Tiempo | Slide | Idea central |
| --- | --- | --- |
| 0:00 – 0:20 | 1 · Portada | Rumbo: elegir qué estudiar conversando, no llenando un test. |
| 0:20 – 0:55 | 2 · Problema | Poca información, tests que no explican, preocupaciones sin respuesta y nadie que acompañe después. Leer **una frase real** de las entrevistas. |
| 0:55 – 1:25 | 3 · Solución | Los 4 momentos y los 3 diferenciales: responde a lo que le preocupa, explica el porqué y acompaña después. |
| 1:25 – 2:25 | 4 · Demo | En vivo con P01 en el link (o el video si falla la conexión). |
| 2:25 – 3:05 | 5 · Agente | La IA conversa y explica; el motor decide con 4 factores visibles. No inventa, siempre responde (Gemini → Groq → plan B) y cuida al menor. |
| 3:05 – 3:35 | 6 · Resultados | Los 10 perfiles: cada preocupación cambia la recomendación (P01 costo, P02 duración, P08 presión familiar). |
| 3:35 – 4:00 | 7 · Viabilidad | S/ 0 con capas gratuitas, ≈ S/ 0,02 si pagáramos; llega por colegios; las universidades no pagan. |

## Preguntas probables (respuestas de la propuesta)

**¿Por qué no usaron machine learning?**
Para entrenar un modelo hacen falta miles de ejemplos con respuesta correcta: qué eligió cada alumno y si le fue bien. Tenemos 10 perfiles ficticios sin respuesta y no se pueden usar datos reales de menores. Entrenar con datos inventados solo repetiría nuestras propias reglas. Además, un modelo entrenado no explica el porqué, que es justo lo que evalúa el sponsor. Por eso: la IA conversa y explica, y un motor transparente puntúa.

**¿Quién paga?**
Para el estudiante es gratis y no necesita cuenta. Cuesta casi nada mantenerla (S/ 0 en capa gratuita, unos 2 céntimos por conversación si pagáramos el modelo). A escala la sostendrían colegios privados y academias que la adopten, o financiamiento público (MINEDU, gobiernos regionales) u ONG para colegios públicos. Las universidades no pagan, para mantener la neutralidad.

**¿Qué pasa si la IA inventa algo?**
La IA no elige carreras: solo puede usar etiquetas de una lista cerrada, el motor valida cada carrera contra el CSV y en Dudas responde solo con los datos de esa carrera. Si no sabe algo, dice "No lo sé" y sugiere a quién preguntar. Lo que no viene del CSV lleva la etiqueta "Referencial" o "Datos ficticios".

**¿Y si se cae la API en plena demo?**
Hay respaldo en 3 niveles: Gemini, luego Groq, luego un plan B sin IA (entrevista guiada y respuestas con los datos del CSV). Se puede forzar con `DEMO_OFFLINE=1`.

**¿Guardan datos de los estudiantes?**
No. Todo vive en el navegador y se borra al cerrar la pestaña; no hay base de datos. La agenda con un estudiante es simulada y no envía nada.

**¿Cómo saben si funciona?**
Corto plazo: cuántos terminan la conversación y si les pareció útil. Mediano: cuántos usan las dudas después de elegir. Largo: si bajan los cambios de carrera y los abandonos en primer año.
