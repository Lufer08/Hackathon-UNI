# Propuesta: Orientador vocacional con IA

Nov 28, 2026 · Equipo SECTARIOS DE CLAUDE

## Resumen

Un orientador vocacional con IA que conoce al estudiante conversando, le muestra 3 caminos reales con el porqué de cada uno y lo acompaña con sus dudas después de elegir.

**El reto (track Manantial · IA & Educación):** crear un orientador de IA que ayude a estudiantes de 4.° y 5.° de secundaria a elegir qué estudiar, con al menos 3 caminos que incluyan requisitos, duración y salidas laborales. El sponsor evalúa la claridad y utilidad de las recomendaciones para un joven de 16 años y su familia, y que quede claro por qué se recomienda cada camino.

**Alcance para el hackathon:** un prototipo web gratuito que cualquier estudiante puede usar, con demo en vivo. Lo que no esté construido se presenta solo como próximo paso, nunca como parte del producto.

**Lo que nos diferencia:**

1. **Responde a lo que le preocupa al estudiante**, no solo a lo que le gusta.
2. **Explica el porqué** de cada recomendación con sus propias palabras y sus datos.
3. **No lo deja solo después de recomendar:** lo acompaña con sus dudas sobre el camino que eligió.

**Nombre:** por definir (ideas: Rumbo, Brújula, Mi Camino).

## El problema

Los estudiantes de último año eligen carrera con poca información y con preocupaciones que nadie les responde; por eso muchos cambian de carrera o abandonan en el primer año.

- **Poca información** sobre sus propios intereses, el mercado laboral y los costos.
- **Tests vocacionales genéricos** que dan resultados que no explican nada.
- **Preocupaciones sin respuesta:** la plata, mudarse de ciudad, la presión familiar, no aguantar una carrera larga, no saber qué les gusta.
- **Nadie los acompaña después:** reciben un resultado y se quedan solos con sus dudas.

Los 10 perfiles del sponsor lo confirman: cada uno trae una preocupación concreta, y vienen de 9 ciudades distintas del Perú, no solo de Lima.

**Pendiente:** validar el problema con 3 a 5 personas reales (papás, o universitarios que se cambiaron de carrera) y citar 2 o 3 frases suyas en las slides.

## Usuarios

La herramienta la usa el estudiante, y la decisión la toma junto con su familia.

| Usuario | Quién es | Qué necesita |
| --- | --- | --- |
| Estudiante | 4.° y 5.° de secundaria, 15 a 17 años, sin conocimientos técnicos | Conocerse, ver caminos claros y resolver sus dudas sin presión |
| Familia | Papás o apoderados que deciden y pagan junto con él | Entender el camino en lenguaje simple: costo, duración y en qué se trabaja |

La familia entra de forma ligera, sin una vista aparte: un botón de dudas "¿Cómo se lo explico a mis papás?" genera un resumen simple para compartir.

Los colegios no son usuarios del prototipo: solo aparecen en el pitch como el canal para llegar a muchos estudiantes a la vez.

## Cómo funciona

El estudiante pasa por 4 momentos: lo conocemos, le recomendamos 3 caminos, se los mostramos en detalle y resolvemos sus dudas después de elegir.

&#91;embedded content: recorrido del estudiante · 4 momentos\]

El momento 2 es el núcleo que exige el reto; el momento 4 es nuestro diferencial más visible en la demo, porque muestra por qué hace falta un agente: un formulario recomienda y se termina, un agente sigue conversando.

## Motor de recomendación

Un sistema híbrido: el agente conversa y explica, pero quien decide el ranking es un motor de puntaje transparente sobre el CSV de 40 carreras.

**Las 3 capas:**

1. **El agente arma el perfil.** Conversa con el estudiante y convierte la charla en un perfil ordenado con el mismo formato del CSV de perfiles. Con el botón de perfil de ejemplo, las notas se cargan del CSV de perfiles; si no, las pregunta en la charla.
2. **El motor calcula el puntaje.** Cada carrera recibe un puntaje sumando factores que se pueden explicar.
3. **El agente explica.** Recibe el puntaje con su desglose y lo traduce a lenguaje simple. No inventa carreras ni costos.

| Factor | Qué compara | Peso inicial |
| --- | --- | --- |
| Intereses | Lo que dijo el estudiante vs. `intereses_afines` | 50% |
| Notas | Sus notas (AD=4, A=3, B=2, C=1) en los `cursos_relacionados` | 25% |
| Preferencias | Corta o larga, técnico o universidad vs. `duracion_anios` y `tipo` | 15% |
| Preocupación | Ej.: si le preocupa el costo, suma la pensión mínima 0 (opción pública) | 10% |

Los pesos son ajustables. Las notas no deben pesar demasiado: muestran rendimiento, no vocación.

**Cómo entiende sus palabras, sin ML:** los intereses del CSV son una lista cerrada de etiquetas ("programar", "ayudar a personas", "armar cosas"…). El agente recibe esa lista y elige las que encajan con lo que dijo el estudiante: si dice "me paso horas en videojuegos", marca "tecnología". Después el motor compara etiquetas con etiquetas, sin entrenar nada ni sumar otra pieza que pueda fallar en la demo.

**Si el jurado pregunta por qué no usamos ML:** para entrenar un modelo hacen falta miles de ejemplos con respuesta correcta (qué eligió cada alumno y si le fue bien). Hay 10 perfiles ficticios sin respuesta, está prohibido usar datos reales de menores y entrenar con datos inventados solo repetiría nuestras propias reglas. Además, un modelo entrenado no explica el porqué, que es lo que evalúa el sponsor.

**Ejemplo con P01 (Lima, le gusta programar, AD en Matemática, quiere carrera corta, le preocupa el costo):** *"Te sugiero Desarrollo de Software porque dijiste que te gusta programar, te va muy bien en Matemática (AD) y dura 3 años, como querías. Además se puede estudiar desde 0 soles."* Cada parte de la frase sale de un factor del puntaje.

## Los 10 perfiles como casos de prueba

Cada perfil ficticio del sponsor trae una preocupación distinta; la herramienta debe reaccionar a cada una, y esa tabla de resultados va a las slides.

| Perfil | Ciudad | Preocupación | Qué debería hacer la herramienta |
| --- | --- | --- | --- |
| P01 | Lima | Que la universidad sea muy cara | Incluir el técnico de Desarrollo de Software (3 años, desde 0 soles) |
| P02 | Arequipa | No aguantar una carrera larga | Comparar Enfermería (5 años) con Enfermería Técnica (3 años) |
| P03 | Trujillo | Que en casa crean que el arte no da trabajo | Mostrar las salidas laborales del diseño y un resumen para sus papás |
| P04 | Cusco | El costo de mudarse | Priorizar opciones en su ciudad |
| P05 | Piura | Elegir mal y perder dinero | Pros y contras de cada camino y un plan B escalonado |
| P06 | Huancayo | Que sus notas en letras no alcancen | Destacar sus fortalezas (AD en Educación para el Trabajo) y técnicos sin examen |
| P07 | Iquitos | Que su carrera no exista en su ciudad | Mostrar dónde se estudia, cerca o con opción de mudarse |
| P08 | Chiclayo | Presión familiar por estudiar Medicina | Orientar sin decidir y ayudarle a explicar su interés en casa |
| P09 | Puno | No poder pagar la pensión | Priorizar opciones con pensión desde 0 y mencionar Beca 18 |
| P10 | Lima | Sentir que todos decidieron menos él o ella | Repreguntar con ejemplos y tranquilizar, sin forzar un resultado |

## Principios

Cuatro reglas que la herramienta no rompe nunca:

1. **No decide por el estudiante.** Orienta, muestra opciones y le da pasos para explorar. Así lo exige el reto.
2. **Es neutral.** Las universidades no pagan por aparecer ni se muestran sus promociones; si pagaran, dejaría de ser orientación y pasaría a ser publicidad.
3. **No inventa.** Solo recomienda carreras del CSV. Lo que no viene en los datos (malla, día a día) se marca como referencial, y cuando no sabe algo lo dice y sugiere a quién preguntar.
4. **Cuida al menor.** No guarda datos personales y lo dice en pantalla. Si nota angustia (presión familiar, ansiedad por decidir), responde con cuidado y sugiere hablar con su tutor o con el psicólogo del colegio.

Restricciones del reto que cumplimos: solo herramientas gratuitas o con crédito educativo, interfaz en español y solo perfiles ficticios.

## Negocio, impacto y crecimiento

Hoy es una web gratuita para cualquier estudiante; los colegios son el canal para llegar a muchos a la vez, y mantenerla cuesta muy poco.

**Modelo de negocio**

- **Hoy (prototipo):** web gratuita que cualquier estudiante abre desde su celular, sin crear cuenta y sin guardar datos.
- **Costo:** usa capas gratuitas del modelo de IA y del hosting; cada conversación cuesta casi nada.
- **Cómo llega a los chicos:** colegios y academias la comparten con sus alumnos de 4.° y 5.°.
- **Quién la sostendría a escala:** colegios privados y academias que la adopten, o financiamiento público (MINEDU, gobiernos regionales) u ONG para colegios públicos.
- **Universidades:** no pagan, para mantener la neutralidad.

**Cómo medimos el impacto**

- **Corto plazo:** cuántos terminan la conversación y si les pareció útil.
- **Mediano plazo:** cuántos exploran los pasos sugeridos y usan las dudas después de elegir.
- **Largo plazo:** si bajan los cambios de carrera y los abandonos en primer año.

**Cómo crece**

1. **Hoy:** el prototipo con el CSV del sponsor y datos de muestra por ciudad.
2. **Próximo paso:** opciones licenciadas en todo el Perú con datos públicos de SUNEDU y MINEDU, y carga de notas desde el colegio.
3. **Más adelante:** un panel para tutores y, con permiso de las familias, ajustar los pesos del motor según qué recomendaciones funcionaron.

## Ideas ajustadas o descartadas

Tres ideas se cambiaron por versiones con datos verificables, tres se descartaron y una quedó como paso futuro.

| Idea original | Qué hacemos | Por qué |
| --- | --- | --- |
| Descuentos de las universidades | "Cómo financiarlo": becas públicas como Beca 18, con enlace a pronabec.gob.pe | No hay datos de descuentos, cambian cada ciclo y mostrarlos sería publicidad |
| Qué universidad es mejor para mi carrera | "Opciones licenciadas cerca de ti": licencia SUNEDU, ciudad, pública o privada, rango de pensión | No hay ranking oficial por carrera; la IA lo inventaría |
| Lo positivo y negativo de cada universidad | Pros y contras del camino: carrera o técnico, pública o privada, quedarse o mudarse | Opinar sobre universidades no tiene fuente; los pros y contras del camino salen del CSV |
| Vista aparte para la familia | Descartada; la familia entra con el botón "¿Cómo se lo explico a mis papás?" | El equipo prefirió enfocarse en el estudiante |
| Filtro por presupuesto | Descartado; el costo se muestra como información y pesa solo si al estudiante le preocupa | Un chico de 15 o 16 años no decide por plata ni sabe cuánto pueden pagar en casa |
| Usar ML (modelo propio o embeddings) | Descartado; el agente traduce sus palabras a las etiquetas del CSV y el motor usa reglas claras | No hay datos para entrenar, no explicaría el porqué y suma una pieza más que puede fallar |
| Panel para el tutor del colegio | Solo como paso futuro en el pitch | No está en el prototipo; prometerlo invita a que el jurado lo pida |

Las opciones por ciudad requieren una tabla hecha a mano desde la lista oficial de SUNEDU; para la demo, solo las ciudades de los perfiles que se muestren, marcada como datos de muestra.

## Checklist: reto, entregables y rúbrica

La entrega cierra el miércoles 2 de diciembre a las 4:00 a. m. (hora de Lima) en la página "Mi equipo".

**Lo que pide el reto**

- [ ] Conversación que identifique fortalezas e intereses
- [ ] Al menos 3 caminos, cada uno con requisitos, duración y salidas laborales
- [ ] Cruce de las respuestas con la base de carreras
- [ ] Explicación de cada recomendación en lenguaje simple
- [ ] Demo en vivo que funcione
- [ ] Solo herramientas gratuitas, todo en español, solo perfiles ficticios

**Lo que piden las bases**

- [ ] Repositorio con commits dentro del plazo (desde el sábado 28 a las 00:00)
- [ ] Licencia MIT en el repositorio
- [ ] Video demo de máximo 1 minuto
- [ ] Slides en PDF de máximo 7 páginas

**Rúbrica de la primera ronda (100 puntos)**

| Criterio | Puntos | Qué tenemos que mostrar |
| --- | --- | --- |
| Prototipo funcional | 25 | Que funcione de principio a fin y esté desplegado con un link |
| Problema y reto | 20 | Slide del problema y a quién afecta, con frases de personas reales |
| Uso de agentes de IA | 20 | Diagrama del agente, sus herramientas y por qué hace falta un agente y no un formulario |
| Viabilidad técnica y de negocio | 20 | Costo por conversación, quién paga y siguiente paso |
| Presentación de la entrega | 15 | README claro, video limpio y slides ordenadas |

En la Gran Final pesan: impacto de negocio sobre el reto 50%, viabilidad técnica y prototipo 20%, creatividad 20%, uso de agentes 5% y calidad del pitch 5%. El pitch dura hasta 4 minutos más 2 de preguntas.

**Para que la demo no falle**

- [ ] Botón "probar con perfil de ejemplo" con los 10 perfiles
- [ ] Plan B si se cae la API o se llega al límite gratuito (resultado guardado o video)
- [ ] Prueba con los 10 perfiles y tabla de resultados para las slides
- [ ] Funciona bien en celular y la voz se prueba en Chrome

Fuentes: [página del track](https://hackcis.lat/tracks/cloud#unete) · [bases del evento](https://hackcis.lat/bases) · [Beca 18](https://www.pronabec.gob.pe/beca-18/)
