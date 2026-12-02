# Spec · Producto

## Contexto

Orientador vocacional con IA para estudiantes de 4.° y 5.° de secundaria (track Manantial · IA y Educación). Conoce al estudiante conversando, le muestra 3 caminos reales con requisitos, duración, salidas laborales y el porqué de cada uno, y lo acompaña con sus dudas después de elegir. El sponsor evalúa que las recomendaciones sean claras y útiles para un joven de 16 años y su familia.

## Usuarios

| Usuario | Necesita |
| --- | --- |
| Estudiante (15 a 17 años, sin conocimientos técnicos) | Conocerse, ver caminos claros y resolver dudas sin presión |
| Familia | Entender el camino en lenguaje simple: costo, duración y en qué se trabaja (lo recibe a través del estudiante, cuando él lo pide en el chat) |
| Jurado | Ver el flujo completo en vivo, el porqué de cada recomendación y que no se inventan datos |

## Recorrido: 4 momentos

1. **Te conozco** (`/conversacion`): chat normalmente de 6 a 10 turnos que arma el perfil (intereses, fortalezas, preferencias, preocupación); admite hasta 14 mensajes del estudiante si hace preguntas espontáneas (D-020). Atajo: menú "Probar con un perfil de ejemplo" (P01 a P10).
2. **Tus 3 caminos** (`/caminos`): resumen "Así te entendí" y 3 tarjetas con puntaje, porqué en una línea y datos del CSV.
3. **Detalle** (`/caminos/[id]`): ficha, sueldo referencial, cuándo postular, porqué contraído, pros y contras, beneficios y descuentos, dónde estudiar.
4. **Dudas** (`/caminos/[id]/dudas`): chat sobre el camino elegido; responde con datos, marca lo referencial, dice "No lo sé" y, si el estudiante lo pide, arma el resumen para sus papás.

Secciones de apoyo (navbar): **Comparar universidades** (`/comparar`) y **Habla con un estudiante** (`/estudiantes`), funcionales con datos ficticios (D-005).

## Pantallas (Figma) y dueños

| Figma | Ruta | Dueño |
| --- | --- | --- |
| 01 · Inicio | `/` | C |
| 02 · Perfiles de ejemplo (menú) | en `/` | C |
| 03 · Te conozco | `/conversacion` | B |
| 04 · Tus 3 caminos | `/caminos` | C |
| 05 · Detalle | `/caminos/[id]` | C |
| 06 · Comparar universidades | `/comparar?carrera=Cxx` | A |
| 07 · Dudas | `/caminos/[id]/dudas` | B |
| 08 · Habla con un estudiante | `/estudiantes` | A |
| Móvil (Inicio, Caminos, Dudas) | mismas rutas, 390 px | dueño de cada pantalla |

## Historias del producto

Las historias HU-00 a HU-28 del plan Scrum se mantienen, con estos cambios (ver `memoria/DECISIONES.md`): HU-14 pasa a ser una respuesta del chat a pedido (D-006); HU-18 "Cómo financiarlo" pasa a "Beneficios y descuentos"; se agregan HU-29 Comparar universidades y HU-30 Habla con un estudiante (D-005), y HU-31 Conversación flexible con RAG y búsqueda web (D-020). El detalle de cada una está en la spec de su frente.

| ID | Historia | Frente | Prioridad |
| --- | --- | --- | --- |
| HU-00 | Repo, licencia MIT, base y contratos | Todos (hecho en Fase 0) | Must |
| HU-01 · 02 · 03 | CSV, motor con desglose, pruebas | A | Must |
| HU-04 · 05 · 06 | Conversación, perfil en JSON, explicaciones | B | Must |
| HU-07 · 08 · 09 | Pantallas base, perfil de ejemplo, deploy | C | Must |
| HU-10 | Entrevistas (2 o 3 frases reales) | Todos, consolida C | Must |
| HU-11 | Factor preocupación para los 8 tipos | A | Must |
| HU-12 | Opciones por ciudad (datos de muestra) | A | Should |
| HU-13 · 14 | Chat de dudas · resumen para papás a pedido | B | Must |
| HU-15 · 16 | Cuidado del menor (P08) · "no sé qué me gusta" (P10) | B | Must · Should |
| HU-17 · 18 | Tarjetas de caminos · detalle | C | Must · Should |
| HU-19 | Integración real en producción | Todos | Must |
| HU-20 · 21 · 22 | Tabla de 10 perfiles · costo por conversación · README | A | Must |
| HU-23 · 24 | Plan B sin API · diagrama del agente | B | Must |
| HU-25 · 26 · 27 | Slides · video · voz | C | Must · Must · Could |
| HU-28 | Ensayo del pitch | Todos | Must |
| HU-29 | Comparar universidades (ficticio, funcional) | A | Should |
| HU-30 | Habla con un estudiante (ficticio, funcional) | A | Should |
| HU-31 | Conversación flexible, RAG local y búsqueda web oficial | B | Must |

## Criterios de aceptación del flujo completo (demo)

- Dado el inicio, cuando elijo "Probar con un perfil de ejemplo" → P01, entonces veo 3 caminos y uno es Desarrollo de Software.
- Dado un camino, cuando abro su detalle, entonces veo requisitos, duración, costo, salidas laborales y el porqué (una línea y el desplegable).
- Dado el chat de dudas, cuando pregunto algo que no está en los datos, entonces responde "No lo sé" y sugiere a quién preguntar.
- Dado el chat de dudas, cuando escribo "¿cómo se lo explico a mis papás?", entonces recibo un resumen simple con duración, costo, en qué se trabaja y Beca 18.
- Dado que se cae la API (o `DEMO_OFFLINE=1`), cuando recorro P01, entonces todo sigue funcionando con respuestas guardadas.
- En ninguna pantalla aparece una carrera que no esté en el CSV.

## Fuera del alcance

Cuentas de usuario, base de datos, envío de correos, almacenamiento de datos personales de estudiantes, rankings de universidades, panel para tutores y pagos. La búsqueda web puede consultar datos públicos actuales, pero no los guarda ni los convierte en rankings.
