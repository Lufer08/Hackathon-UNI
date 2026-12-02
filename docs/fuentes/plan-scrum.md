# Plan Scrum · Orientador vocacional con IA (Hackathon)

Nov 28, 2026 · Equipo SECTARIOS DE CLAUDE

## 1. La idea general

Trabajamos en 3 frentes paralelos (Datos y Motor, Agente IA, Interfaz y Pitch), con un dueño cada uno y conectados solo por contratos JSON que se fijan esta noche. Cada día cierra con una versión desplegada que funciona de principio a fin, un poco más completa que la del día anterior.

**Por qué Scrum adaptado:** 3,5 días no alcanzan para sprints de 2 semanas. Usamos sprints de 1 día con las mismas piezas (backlog, planificación, daily, review y retro) en versión corta.

**Reglas de juego:**

- **La demo manda:** lo que no se ve en la demo de 4 minutos no se construye. Si algo no está en el backlog, va a "Próximos pasos" del pitch.
- **Un dueño por frente, una carpeta por dueño:** nadie edita la carpeta de otro sin avisar. Así el trabajo no se mezcla.
- **Contratos antes que código:** el formato del perfil y del resultado del motor se fija en el Sprint 0. Mientras tanto, cada uno trabaja con datos de prueba (mocks).
- **Integrar temprano y seguido:** merge a `main` al menos 2 veces al día; el domingo en la noche ya existe un link desplegado.
- **Entregar con 4 horas de margen:** el objetivo es el martes 1 a las 23:59; la plataforma cierra el miércoles 2 a las 04:00.

**Propuesta técnica** (se decide en el Sprint 0):

| Pieza | Propuesta | Por qué |
| --- | --- | --- |
| Web y API | Next.js + TypeScript, desplegado en Vercel (gratis) | Front y API en un solo repo, link desde el día 1, funciona en celular |
| Modelo de IA | Gemini (Google AI Studio) o Groq, con salida estructurada y llamadas a herramientas | Tienen capa gratuita; revisar hoy sus límites vigentes |
| Motor | Funciones puras en TypeScript que leen los CSV | Sin base de datos, fácil de testear, explica cada punto |
| Voz | Web Speech API de Chrome | Gratis y sin servidor; es opcional |
| Tablero | GitHub Projects | Gratis y junto al código |

Si el equipo domina más Python, el equivalente es FastAPI + un front simple en Render. Lo importante es tomar una sola decisión hoy y no cambiarla.

## 2. Roles: un dueño por frente

Los 3 son desarrolladores. Además, uno hace de Product Owner y otro de Scrum Master, sin dejar su frente. Escriban el nombre de cada uno en la primera columna.

| Persona | Frente (dueño de) | Rol Scrum extra | Carpetas que solo toca esta persona | Revisa los PR de |
| --- | --- | --- | --- | --- |
| A: \_\_\_ | **Datos y Motor**: CSV, etiquetas, motor de puntaje, opciones por ciudad, pruebas de los 10 perfiles, costo por conversación, README | Scrum Master: cuida horarios, tablero y que nadie se bloquee | `data/`, `lib/motor/`, `tests/`, `README.md` | C |
| B: \_\_\_ | **Agente IA**: prompts, conversación, extracción del perfil, explicaciones, dudas después de elegir, resumen para papás, cuidado del menor, plan B de la API | — | `lib/agente/`, `prompts/`, `app/api/` | A |
| C: \_\_\_ | **Interfaz y Pitch**: pantallas de los 4 momentos, perfiles de ejemplo, deploy, voz, slides, video, entrevistas | Product Owner: prioriza el backlog, cuida la rúbrica y decide qué entra y qué no | `app/` (menos `app/api/`), `components/`, `docs/pitch/` | B |

**Cómo se evita que se mezcle:**

- Cada historia del backlog tiene un solo dueño. Si necesita algo de otro frente, se pide en el daily, no se edita la carpeta ajena.
- Lo único compartido es `lib/contratos.ts` (los tipos de la sección 4). Se cambia solo con los 3 de acuerdo.
- Cada uno revisa los PR de otro, así los 3 entienden todo el sistema y cualquiera puede cubrir si alguien se cae.
- El PO tiene la última palabra sobre el alcance; el SM, sobre los horarios.

## 3. Calendario: 4 sprints y 4 hitos

Quedan unas 78 horas, del sábado 28 a las 22:00 al miércoles 2 a las 04:00. Se trabaja en 4 sprints de 1 día y la entrega se hace el martes a las 23:59, con 4 horas de margen.

&#91;embedded content: calendario · 4 sprints, 4 hitos, 3 frentes\]

Cada columna es un frente y nunca se cruza con otra; solo los hitos y las franjas de "Todos" juntan a los 3. Si un hito no se cumple a su hora, el sprint siguiente empieza cerrando lo que falta.

## 4. Contratos entre frentes

Estos tipos se escriben esta noche en `lib/contratos.ts` y son el único punto de contacto entre los frentes. Los nombres de campos se ajustan a las columnas reales del CSV antes de cerrar el Sprint 0.

```typescript
// lib/contratos.ts — lo único compartido por los 3 frentes
export type Nota = 'AD' | 'A' | 'B' | 'C';
export type Preocupacion =
  | 'costo' | 'duracion' | 'familia' | 'mudanza' | {][_-'elegir_mal'
  | 'notas' | 'no_existe_en_ciudad' | 'indecision';

export interface Perfil {
  id?: string;                    // 'P01' si viene del CSV de ejemplo
  ciudad: string;
  intereses: string[];            // SOLO etiquetas de la lista cerrada del CSV
  notas: Record<string, Nota>;    // { 'Matemática': 'AD', ... }
  preferencias: {
    duracion: 'corta' | 'larga' | 'indiferente';
    tipo: 'tecnico' | 'universidad' | 'indiferente';
  };
  preocupaciones: Preocupacion[];
}

export interface Recomendacion {
  carreraId: string;
  nombre: string;
  puntaje: number;                // 0 a 100
  desglose: { intereses: number; notas: number; preferencias: number; preocupacion: number };
  motivos: string[];              // hechos: "interés 'programar' coincide", "AD en Matemática"
  datos: { tipo: string; duracionAnios: number; requisitos: string; salidas: string; pensionMin: number };
}
```

**Endpoints:**

| Endpoint | Recibe | Devuelve | Dueño |
| --- | --- | --- | --- |
| `POST /api/chat` | Historial de mensajes | Respuesta del agente y, al final, el `Perfil` | B |
| `POST /api/recomendar` | `Perfil` | `Recomendacion[]` ordenadas (top 3 primero) | A (motor), B (ruta) |
| `POST /api/dudas` | `carreraId`, pregunta, `Perfil` | Respuesta sobre ese camino | B |
| `POST /api/resumen-papas` | `carreraId`, `Perfil` | Texto simple para compartir | B |

**Herramientas del agente** (son las que van en el diagrama del pitch; las implementa A, las usa B):

- `obtener_etiquetas()`: lista cerrada de intereses del CSV.
- `recomendar(perfil)`: llama al motor y devuelve puntajes con desglose.
- `ver_carrera(id)`: requisitos, duración, salidas y costo de una carrera.
- `opciones_cerca(ciudad, carreraId)`: dónde se estudia (datos de muestra).
- `info_becas()`: Beca 18 y enlace a pronabec.gob.pe.

**Mocks:** en el Sprint 0, A deja `mocks/perfil-P01.json` y `mocks/recomendaciones-P01.json`. Con eso, B y C avanzan el domingo sin esperar al motor real.

## 5. Product Backlog

29 historias en 4 sprints: 25 imprescindibles (Must), 3 importantes (Should) y 1 opcional (Could). Las Must se terminan antes de tocar una Should; la Could solo entra si sobra tiempo. Cada historia se copia como tarjeta en GitHub Projects con su ID.

| ID | Sprint | Dueño | Prioridad | Historia | Hecho cuando |
| --- | --- | --- | --- | --- | --- |
| HU-00 | S0 | Todos | Must | Repo con licencia MIT, carpetas, tablero, `contratos.ts` y mocks | Primer commit en `main`; los 3 clonan y corren el proyecto |
| HU-01 | S1 | A | Must | Cargar los 2 CSV y sacar la lista cerrada de etiquetas de intereses | `obtener_etiquetas()` devuelve la lista sin errores |
| HU-02 | S1 | A | Must | Motor de puntaje con 4 factores, pesos configurables y desglose | P01 tiene Desarrollo de Software en su top 3 |
| HU-03 | S1 | A | Must | Tests del motor con P01 y P02 | `npm test` pasa |
| HU-04 | S1 | B | Must | Prompt de conversación (momento 1): intereses, fortalezas, preferencias y preocupación, con tono para 16 años | La charla de 6 a 10 turnos en español cierra sola |
| HU-05 | S1 | B | Must | Extraer el perfil en JSON con etiquetas de la lista cerrada | El JSON cumple el tipo `Perfil`; ninguna etiqueta inventada |
| HU-06 | S1 | B | Must | Explicar cada camino a partir del desglose del puntaje | Cada frase sale de un factor; nunca nombra carreras fuera del CSV |
| HU-07 | S1 | C | Must | Pantallas de los 4 momentos y aviso "no guardamos tus datos" | Se navega del momento 1 al 4 en celular, con mocks |
| HU-08 | S1 | C | Must | Botón "probar con perfil de ejemplo" con los 10 perfiles | Al elegir P01 salta directo a los 3 caminos |
| HU-09 | S1 | C | Must | Deploy en Vercel con link público | El link abre en celular; las claves están solo en variables de entorno |
| HU-10 | S1 | Todos (C consolida) | Must | Entrevistar a 3 a 5 personas reales, 1 o 2 cada uno | 2 o 3 frases textuales en `docs/pitch/frases.md` |
| HU-11 | S2 | A | Must | Factor preocupación para los 8 tipos de preocupación | Los 10 perfiles reaccionan como dice la tabla de la propuesta |
| HU-12 | S2 | A | Should | Tabla de opciones por ciudad (solo ciudades de la demo), marcada "datos de muestra" | `opciones_cerca()` responde para esas ciudades |
| HU-13 | S2 | B | Must | Momento 4: chat de dudas sobre el camino elegido | Responde con datos de esa carrera; si no sabe, lo dice y sugiere a quién preguntar |
| HU-14 | S2 | B | Must | Botón "¿Cómo se lo explico a mis papás?" | Resumen corto, sin jerga, con costo, duración y en qué se trabaja |
| HU-15 | S2 | B | Must | Cuidado del menor: no decide por él y, si nota angustia, sugiere tutor o psicólogo | P08 recibe una respuesta cuidadosa y nadie recibe una orden |
| HU-16 | S2 | B | Should | Caso "no sé qué me gusta" (P10): repreguntar con ejemplos | P10 llega a 3 caminos después de repreguntas, sin presión |
| HU-17 | S2 | C | Must | Tarjetas de los 3 caminos: requisitos, duración, salidas, costo y porqué | Se leen bien en celular, sin scroll horizontal |
| HU-18 | S2 | C | Should | Detalle del camino: pros y contras, "Cómo financiarlo" (Beca 18) y opciones cerca | Lo que no viene en el CSV dice "referencial" |
| HU-19 | S2 | Todos | Must | Integración real, sin mocks, en el link desplegado | Los 10 perfiles corren de punta a punta en producción |
| HU-20 | S3 | A | Must | Correr los 10 perfiles y armar la tabla de resultados | Tabla en `docs/pitch/resultados.md`, lista para la slide |
| HU-21 | S3 | A | Must | Calcular el costo por conversación | Cifra en soles por conversación, con sus supuestos |
| HU-22 | S3 | A | Must | README final | Explica cómo correrlo, la arquitectura, los datos ficticios y la licencia |
| HU-23 | S3 | B | Must | Plan B: respuestas guardadas de los perfiles de la demo por si cae la API | Con la API apagada, P01 igual muestra sus 3 caminos |
| HU-24 | S3 | B | Must | Diagrama del agente y sus herramientas | Imagen lista para la slide del agente |
| HU-25 | S3 | C | Must | Slides en PDF, máximo 7 páginas | PDF exportado y revisado por los 3 |
| HU-26 | S3 | C | Must | Video demo de máximo 1 minuto | Subido, con P01 de principio a fin |
| HU-27 | S3 | C | Could | Voz en Chrome | Solo si todas las Must están hechas a las 14:00 del martes |
| HU-28 | S3 | Todos | Must | Ensayo del pitch: 4 minutos + preguntas | 2 ensayos cronometrados; respuestas listas a "¿por qué no ML?" y "¿quién paga?" |

## 6. Detalle de cada sprint

Cada sprint tiene una meta que se puede mostrar en el link desplegado. Si a la hora del review la meta no se cumple, lo que falta pasa primero al sprint siguiente, antes que cualquier historia nueva.

| Sprint | Cuándo | Meta (lo que se muestra en el review) | A · Datos y Motor | B · Agente IA | C · Interfaz y Pitch |
| --- | --- | --- | --- | --- | --- |
| **S0** Arrancar alineados | Sáb 28, 22:00–00:30 | Repo con commits, contratos y mocks; mañana nadie espera a nadie | HU-00: repo, MIT, carpetas, mocks | Cuenta del proveedor de IA y prueba de que la clave responde | Tablero con las 29 historias y proyecto conectado a Vercel |
| **S1** Esqueleto que camina | Dom 29 | Con P01 se recorre todo en el link: perfil, motor y 3 caminos explicados | HU-01, 02, 03. A las 14:00 el motor real reemplaza al mock | HU-04, 05, 06. Primero con el mock; desde las 14:00, con el motor real | HU-07, 08, 09. Deploy antes de las 18:00, aunque se vea feo |
| **S2** Producto completo | Lun 30 | Los 4 momentos funcionan y los 10 perfiles corren sin mocks en producción | HU-11, 12 | HU-13, 14, 15, 16 | HU-17, 18; arranca las slides con las frases de las entrevistas |
| **S3** Pulido y entregables | Mar 1 | Todo entregado a las 23:59 con el producto estable | HU-20, 21, 22 | HU-23, 24; ayuda a C a grabar el video | HU-25, 26 y, si sobra tiempo, 27 |

Tareas de todos: HU-10 (entrevistas) se agenda el domingo y se hace entre domingo y lunes; HU-19 (integración) empieza el lunes a las 17:00; HU-28 (ensayos) el martes a las 20:00 y a las 22:00.

### Agenda del Sprint 0 (esta noche)

1. **22:00–22:20:** leer juntos la propuesta y los 2 CSV; anotar las columnas reales.
2. **22:20–22:40:** decidir stack y proveedor de IA. Nombre del producto: máximo 10 minutos y votación.
3. **22:40–23:10:** escribir `lib/contratos.ts` entre los 3.
4. **23:10–00:15:** cada uno su tarea del S0 (tabla de arriba), en paralelo.
5. **00:15–00:30:** cierre. Cada uno dice con qué historia arranca mañana, y a dormir.

### Definition of Done (vale para toda historia)

- [ ] Está en `main` por un PR que revisó otra persona.
- [ ] Funciona en el link desplegado y en celular.
- [ ] Se probó con P01 y con al menos otro perfil.
- [ ] Todo en español, sin claves en el código y sin datos reales de menores.
- [ ] La tarjeta está en "Hecho" en el tablero.

Las horas son referenciales: si alguien tiene clases o trabajo el lunes o el martes, se mueve su bloque, no la meta del sprint. Cada uno duerme al menos 6 horas; con sueño se rompe más de lo que se arregla.

## 7. Ceremonias, tablero y Git

Cinco reuniones cortas al día, poco más de 1 hora en total, bastan para que nadie trabaje a ciegas. Si alguien se bloquea, avisa al grupo en el momento, sin esperar al daily.

| Ceremonia | Hora (dom a mar) | Duración | Qué se hace | La lleva |
| --- | --- | --- | --- | --- |
| Planning | 09:30 | 15 min | Se confirma la meta del sprint y cada uno toma sus historias | PO (C) |
| Daily | 13:00 y 18:00 | 10 min | Tres preguntas: qué terminé, qué sigue, qué me bloquea | SM (A) |
| Review | 21:00 | 20 min | Demo en el link desplegado y en celular; ¿se cumplió la meta? | PO (C) |
| Retro | 21:20 | 10 min | Una cosa que funcionó y una que cambiamos mañana | SM (A) |

**Tablero (GitHub Projects):**

- Columnas: Backlog → Por hacer (sprint) → En curso → En revisión → Hecho.
- Máximo 2 tarjetas "En curso" por persona: se termina antes de empezar otra.
- Etiquetas por frente: `motor`, `agente`, `interfaz`, `pitch`, y `bloqueado` cuando haga falta.

**Reglas de Git:**

- `main` siempre funciona y se despliega solo en Vercel; cada PR genera su vista previa.
- Una rama por historia, con su ID: `hu-02-motor`, `hu-13-dudas`.
- PR pequeños, con el ID en el título ("HU-02 motor de puntaje"). Los revisa la persona asignada en la sección 2, en menos de 1 hora.
- Merge a `main` como mínimo antes del daily de las 13:00 y antes del review de las 21:00.
- Commits frecuentes y con mensaje claro: las bases revisan que haya commits dentro del plazo.
- `.env` va en `.gitignore`; las claves viven solo en Vercel. Nadie hace force push a `main`.

## 8. Entregables y rúbrica

Los 4 entregables de las bases y el link desplegado tienen un dueño y quedan listos el martes antes de las 23:00. Los otros dos frentes aportan piezas, pero no editan el entregable.

| Entregable | Dueño | Aportan | Listo cuando |
| --- | --- | --- | --- |
| Repo con commits en plazo y licencia MIT | A | Todos | MIT desde el S0; historial con commits de los 3 |
| README | A | B (agente), C (capturas) | Alguien de fuera lo clona y lo corre siguiendo los pasos |
| Link desplegado | C | Todos | Los 10 perfiles corren en celular |
| Slides en PDF (máx. 7 páginas) | C | A (tabla de 10 perfiles, costo), B (diagrama del agente) | PDF de 7 páginas o menos, revisado por los 3 |
| Video demo (máx. 1 minuto) | C | B (graba la pantalla) | Dura 60 segundos o menos y se ve el flujo completo |

**Las 7 slides y el criterio que cubre cada una:**

1. **El problema y a quién afecta**, con 2 o 3 frases de las entrevistas → Problema y reto (20 pts).
2. **La solución en 4 momentos** y los 3 diferenciales → Problema y reto.
3. **Demo con P01:** sus 3 caminos y el porqué de cada uno → Prototipo funcional (25 pts).
4. **El agente:** diagrama, sus 5 herramientas y por qué un formulario no alcanza → Uso de agentes de IA (20 pts).
5. **Motor transparente** y tabla de resultados de los 10 perfiles → Prototipo y viabilidad técnica.
6. **Negocio:** costo por conversación, quién paga, neutralidad e impacto → Viabilidad técnica y de negocio (20 pts).
7. **Próximos pasos**, equipo y link → cierre.

Presentación de la entrega (15 pts) se gana con el README claro, el video limpio y estas slides ordenadas.

**Guion del video (60 segundos):**

- **0–10 s:** el problema en una frase.
- **10–40 s:** P01 de principio a fin: charla breve, 3 caminos, una duda y el resumen para papás.
- **40–55 s:** el porqué de una recomendación y que no inventa datos.
- **55–60 s:** nombre del producto y link.

## 9. Riesgos y plan B

El riesgo más grave es que la API falle durante la demo en vivo, así que el plan B (HU-23) es una historia Must, no un extra. El resto se controla con señales tempranas.

| Riesgo | Señal temprana | Qué hacemos | Responsable |
| --- | --- | --- | --- |
| Se cae la API o se acaba la capa gratuita | Errores de límite (429) o respuestas lentas | Respuestas guardadas para los perfiles de la demo; una segunda clave o proveedor ya configurado; el video como último recurso | B |
| El agente inventa carreras o costos | Aparece un nombre o un precio que no está en el CSV | El agente solo recibe datos del motor; antes de mostrar, se valida cada `carreraId` contra el CSV | B y A |
| Integración tardía | El domingo a las 21:00 no hay flujo completo en el link | El lunes a las 09:30, los 3 integran antes de tomar historias nuevas | SM (A) |
| Se agranda el alcance | "¿Y si agregamos…?" | Decide el PO; lo nuevo va a "Próximos pasos" del pitch | PO (C) |
| Alguien se enferma o se bloquea | Una tarjeta lleva más de 2 horas sin moverse | Su revisor de PR toma la historia | SM (A) |
| Falla la demo en el escenario | Wifi lento o mucha latencia | Perfil de ejemplo con respuesta guardada y el video descargado en la laptop | C |
| No se consiguen entrevistas | El lunes a las 18:00 no hay frases | Hablar con universitarios conocidos que se cambiaron de carrera; nunca inventar frases | C |
| Entrega a última hora | La plataforma está lenta cerca de las 04:00 | Subir el martes a las 23:59; quedan 4 horas de margen | PO (C) |
