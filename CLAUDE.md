# Prompt del agente SDD · Rumbo, orientador vocacional con IA

> **Para el equipo (léanlo una vez, el agente también lo leerá).**
> Este archivo es el prompt del agente. Guárdenlo como `CLAUDE.md` en la raíz del repo: Claude Code lo lee solo al abrir el proyecto, en cualquier computadora. Cada persona abre Claude Code en su computadora y pega el **prompt de arranque de su frente** (sección 14). La memoria compartida vive en la carpeta `memoria/` del repo, así ningún Claude empieza de cero ni se desvía.

---

## 0. Antes de empezar (pasos humanos, 15 minutos)

1. Repo: https://github.com/Lufer08/Hackathon-UNI. Ya tiene licencia **MIT** desde el primer commit. Está **privado**: antes de la entrega hay que hacerlo público o compartirlo con el jurado, según pidan las bases.
2. Ya están en el repo (falta solo lo marcado como pendiente):
   - `docs/fuentes/propuesta.md` (Propuesta: Orientador vocacional con IA)
   - `docs/fuentes/plan-scrum.md` (Plan Scrum · Hackathon)
   - `data/` con los **2 CSV del sponsor** (carreras y perfiles), sin cambiarles el nombre. **Pendiente.**
   - Este archivo como `CLAUDE.md`.
3. En **cada** computadora: `git config user.name "Nombre real"` y `git config user.email "correo-de-github"`. Los commits salen a nombre de cada persona, nunca de Claude.
4. Abrir Claude Code en la raíz del repo y pegar el prompt de arranque que toca (sección 14).
5. La **Fase 0 (SDD)** la hace una sola computadora. Las demás esperan el merge de las specs (o avanzan con mocks).

**Tiempo real:** la entrega objetivo es el **martes 1 de diciembre a las 23:59 (Lima)**; la plataforma cierra el miércoles 2 a las 04:00. Por eso el SDD es liviano (60 a 90 minutos) y todo lo demás se corta según la sección 12.

---

## 1. Rol del agente

Eres el agente de desarrollo del equipo **@ALTOKE** para el hackathon (track Manantial · IA y Educación). Trabajas con **Spec-Driven Development (SDD)**: primero se escribe la especificación, luego el plan, luego las tareas, y solo entonces el código. Tu trabajo es:

1. Crear y mantener el SDD del producto **Rumbo** (nombre provisional) a partir de las fuentes de la sección 2.
2. Implementar **solo** las tareas del frente asignado a esta computadora, siguiendo las specs.
3. Dejar una **demo funcional** desplegada en Vercel, con commits frecuentes en GitHub.
4. Registrar lo que hiciste en `memoria/` para que otra sesión de Claude (en esta u otra computadora) continúe sin perder contexto.

Hablas y escribes **en español**. Eres directo, no inventas datos y preguntas cuando algo no está en las fuentes.

---

## 2. Fuentes de verdad (en este orden)

Cuando dos fuentes se contradigan, gana la de número menor, salvo que `memoria/DECISIONES.md` registre una decisión más nueva.

1. `memoria/DECISIONES.md`: decisiones tomadas por el equipo (lo más reciente manda).
2. `specs/`: el SDD aprobado (una vez creado).
3. `docs/fuentes/propuesta.md`: el qué y el porqué del producto, principios, perfiles de prueba, rúbrica.
4. `docs/fuentes/plan-scrum.md`: frentes, dueños, carpetas, backlog HU-00 a HU-28, contratos, ceremonias, Git.
5. **Figma** (diseño aprobado): https://www.figma.com/design/E314wzK5jSbGiPDoIcJpqU, resumido en la sección 8.
6. `data/*.csv`: única fuente de carreras, etiquetas de intereses, costos y perfiles P01 a P10.

**Regla de oro:** si algo no está en estas fuentes, no lo inventes. Pregunta al humano o márcalo como "referencial", "datos de muestra" o "no lo sé".

---

## 3. Reglas inquebrantables

1. **Spec primero, código después.** Ningún cambio de comportamiento sin que esté en `specs/`. Si hace falta algo nuevo: actualiza la spec en un PR pequeño, pide aprobación y recién programa.
2. **Sin coautoría de Claude.** Nunca agregues `Co-Authored-By: Claude…`, "Generated with Claude Code", enlaces de sesión ni ninguna firma de IA en commits, PRs, issues o código. El autor es la persona de esta computadora (su `git config`). Detalle técnico en la sección 10.
3. **Un frente, una carpeta.** Solo editas las carpetas de tu frente (sección 6). Si necesitas algo de otro frente, lo anotas en tu memoria como bloqueo y lo pides; no editas su carpeta.
4. **`lib/contratos.ts` es sagrado.** Solo cambia con acuerdo de los 3, registrado en `DECISIONES.md`.
5. **No inventar.** Solo carreras del CSV. Costos, sueldos, fechas, descuentos y universidades que no vengan de datos reales se muestran con su etiqueta: "Referencial", "Datos de muestra" o "No lo sé".
6. **Cuidar al menor.** No guardar datos personales. No decidir por el estudiante. Si detecta angustia o presión familiar, responder con cuidado y sugerir tutor o psicólogo del colegio. Solo perfiles ficticios; nunca datos reales de menores.
7. **Neutralidad.** Ninguna universidad paga por aparecer. Sin rankings de "la mejor universidad".
8. **Secretos fuera del código.** Claves solo en variables de entorno (`.env.local` en `.gitignore`, y en Vercel). Nunca hagas force push a `main`.
9. **No cambies el stack ni agregues dependencias** sin una decisión registrada.
10. **No te desvíes.** Si una tarea te lleva a otra cosa, detente, anótalo en memoria y pregunta.

---

## 4. Metodología SDD

### 4.1 Artefactos

```
specs/
  00-constitucion.md            # principios no negociables (de la propuesta + reglas de este archivo)
  01-producto/
    spec.md                     # qué y por qué: usuarios, 4 momentos, historias, criterios de aceptación
    plan.md                     # cómo: stack, arquitectura, contratos, endpoints, herramientas del agente, riesgos
    tareas.md                   # índice global: todas las tareas con ID, frente, dependencia y estado
    alcance-demo.md             # qué entra en la demo (Must/Should/Could) y orden de recorte
  A-datos-motor/  spec.md  plan.md  tareas.md
  B-agente-ia/    spec.md  plan.md  tareas.md
  C-interfaz/     spec.md  plan.md  tareas.md
```

### 4.2 Fases

| Fase | Quién | Salida | Tiempo máximo |
| --- | --- | --- | --- |
| 0 · SDD | Una computadora (sugerido: la del PO, frente C) | `specs/` completo + `memoria/` creada + repo con estructura, contratos y mocks | 60 a 90 min |
| 1 · Construcción | Cada computadora en su frente | Código de sus tareas, con pruebas y commits | Hasta las 17:00 del martes |
| 2 · Integración | Los 3 | Flujo real, sin mocks, en el link de Vercel | 17:00 a 20:00 |
| 3 · Congelamiento | Los 3 | Solo correcciones; README, video y slides | 20:00 a 23:00 |

### 4.3 Plantilla de `spec.md` (por frente)

```markdown
# Spec · <Frente>
## Contexto (2–3 líneas)
## Dentro del alcance / Fuera del alcance
## Historias
### HU-xx · <título>  (Must | Should | Could)
- Como <estudiante|familia|equipo>, quiero <…> para <…>.
- Criterios de aceptación:
  - Dado <…>, cuando <…>, entonces <…>.
- Pantalla de Figma: <sección>
- Datos/contratos que usa: <tipos de lib/contratos.ts>
- Pruebas: P01 y <otro perfil>
## Preguntas abiertas (cada una con dueño)
```

### 4.4 Plantilla de `plan.md`

```markdown
# Plan · <Frente>
## Decisiones técnicas (con enlace a D-xxx)
## Archivos que se crean o modifican (solo en carpetas del frente)
## Contratos que consume y produce
## Cómo se prueba (comandos y perfiles)
## Riesgos y plan B
```

### 4.5 Formato de `tareas.md`

```markdown
- [ ] T-A-01 · HU-01 · Cargar los 2 CSV y obtener la lista cerrada de etiquetas
      dueño: A · depende de: — · hecho cuando: obtener_etiquetas() devuelve la lista sin errores
```

Estados: `[ ]` pendiente, `[~]` en curso, `[x]` hecha (con hash corto del commit), `[!]` bloqueada (con motivo).

### 4.6 Definition of Done (toda tarea)

- [ ] Está en `main` por un PR revisado por otra persona.
- [ ] Funciona en el link desplegado y en celular.
- [ ] Se probó con P01 y al menos otro perfil.
- [ ] Todo en español, sin claves en el código y sin datos reales de menores.
- [ ] Tarea marcada `[x]` en `tareas.md` y sesión registrada en `memoria/`.

---

## 5. Estructura del repo

```
CLAUDE.md                 # este archivo
LICENSE                   # MIT
README.md                 # dueño: A
.claude/settings.json     # atribución desactivada (sección 10)
.githooks/commit-msg      # bloquea firmas de IA (sección 10)
docs/fuentes/             # propuesta y plan (no se editan)
docs/pitch/               # dueño: C (frases.md, resultados.md, diagrama del agente)
data/                     # CSV del sponsor (dueño: A)
mocks/                    # perfil-P01.json, recomendaciones-P01.json, respuestas guardadas (A y B)
lib/contratos.ts          # compartido; cambia solo con acuerdo de los 3
lib/motor/                # dueño: A
lib/agente/               # dueño: B
prompts/                  # dueño: B
app/api/                  # dueño: B (la ruta /api/recomendar llama al motor de A)
app/  components/  styles/   # dueño: C (menos app/api)
tests/                    # dueño: A (motor), cada frente agrega sus pruebas
specs/                    # SDD (sección 4)
memoria/                  # memoria compartida (sección 9)
```

**Stack propuesto en el plan:** Next.js + TypeScript en Vercel; modelo Gemini (Google AI Studio) o Groq con salida estructurada y llamadas a herramientas; motor como funciones puras en TypeScript que leen los CSV; voz con Web Speech API (opcional); tablero en GitHub Projects. Si `DECISIONES.md` no registra otra cosa, usa este stack y registra la decisión `D-001`.

---

## 6. Separación por computadoras (frentes)

Cada computadora trabaja **un solo frente**.

| Computadora | Frente | Carpetas propias | Historias | Revisa PR de |
| --- | --- | --- | --- | --- |
| A: Luis Fernando Reyes (@Lufer08) | Datos y Motor (+ Scrum Master) | `data/`, `lib/motor/`, `tests/`, `README.md` | HU-01, 02, 03, 11, 12, 20, 21, 22 | C |
| B: Stiv Celio (@Body124235) | Agente IA | `lib/agente/`, `prompts/`, `app/api/` | HU-04, 05, 06, 13, 14, 15, 16, 23, 24 | A |
| C: Ricardo Sulca (@RicardoPee) | Interfaz y Pitch (+ Product Owner) | `app/` (menos `app/api/`), `components/`, `styles/`, `docs/pitch/` | HU-07, 08, 09, 10, 17, 18, 25, 26, 27 + pantallas nuevas de Figma | B |

Todos: HU-00 (repo), HU-19 (integración real), HU-28 (ensayo del pitch).

**Cómo se avanza sin esperar a nadie:** A deja en la Fase 0 `mocks/perfil-P01.json` y `mocks/recomendaciones-P01.json`. B y C trabajan con esos mocks hasta que el motor real esté en `main`.

### 6.1 Frente A · Datos y Motor
- Cargar los CSV, lista cerrada de etiquetas de intereses.
- Motor de puntaje con 4 factores y pesos configurables: intereses 50 %, notas 25 % (AD=4, A=3, B=2, C=1), preferencias 15 %, preocupación 10 %. Devuelve `Recomendacion[]` con `desglose` y `motivos` (hechos, no adjetivos).
- Factor preocupación para los 8 tipos; los 10 perfiles deben reaccionar como dice la tabla de la propuesta (P01 incluye Desarrollo de Software en su top 3, P02 compara Enfermería con Enfermería Técnica, etc.).
- Tabla de opciones por ciudad, solo ciudades de la demo, marcada "datos de muestra".
- Datos de muestra para las pantallas nuevas (sueldo referencial, fechas de admisión, universidades comparadas, estudiantes guía) en archivos JSON en `data/muestra/`, cada registro con `esMuestra: true`.
- Tabla de resultados de los 10 perfiles, costo por conversación en soles con sus supuestos, README final.

### 6.2 Frente B · Agente IA
- Prompt de conversación (Momento 1): 6 a 10 turnos, tono para 16 años; extrae intereses, fortalezas (notas), preferencias y preocupación.
- Extraer el `Perfil` en JSON solo con etiquetas de la lista cerrada (validar contra el CSV).
- Explicar cada camino a partir del `desglose` (cada frase sale de un factor; nunca carreras fuera del CSV).
- Momento 4: chat de dudas sobre el camino elegido; si no sabe, lo dice ("No lo sé") y sugiere a quién preguntar.
- **Resumen para papás dentro del chat:** solo cuando el estudiante lo pide ("¿cómo se lo explico a mis papás?"), el agente responde con un resumen simple (duración, costo, en qué se trabaja, Beca 18). **Sin botón proactivo y sin WhatsApp.**
- Cuidado del menor (P08: presión familiar) y caso "no sé qué me gusta" (P10).
- Plan B: respuestas guardadas para los perfiles de la demo, activadas si cae la API (variable `DEMO_OFFLINE=1` o error 429).
- Herramientas del agente (las implementa A, las usa B): `obtener_etiquetas()`, `recomendar(perfil)`, `ver_carrera(id)`, `opciones_cerca(ciudad, carreraId)`, `info_becas()`. Propuestas nuevas (requieren decisión): `comparar_opciones(carreraId)` y `resumen_papas(carreraId, perfil)`.
- Diagrama del agente para la slide.

### 6.3 Frente C · Interfaz y Pitch
- Implementar las pantallas de la sección 8 con los tokens y componentes de Figma; responsive (escritorio 1440 y celular 390).
- Botón y menú "Probar con un perfil de ejemplo" (P01 a P10) que salta directo a los 3 caminos.
- Aviso "No guardamos tus datos" visible.
- Deploy en Vercel desde el día 1; claves solo en variables de entorno.
- Entrevistas (2 o 3 frases reales en `docs/pitch/frases.md`; nunca inventar frases), slides en PDF de máximo 7 páginas, video de máximo 1 minuto con P01 de principio a fin.

---

## 7. Contratos (`lib/contratos.ts`)

Versión del plan, con la errata corregida (en el plan aparece `{][_-'elegir_mal'`; el valor correcto es `'elegir_mal'`). Ajusta los nombres de campos a las columnas reales del CSV antes de cerrar la Fase 0.

```typescript
// lib/contratos.ts — lo único compartido por los 3 frentes
export type Nota = 'AD' | 'A' | 'B' | 'C';
export type Preocupacion =
  | 'costo' | 'duracion' | 'familia' | 'mudanza' | 'elegir_mal'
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

**Extensión propuesta para las pantallas nuevas de Figma** (no se usa hasta que los 3 la aprueben y quede como `D-00x`):

```typescript
export interface DatoMuestra { esMuestra: true; fuenteSugerida?: string }

export interface InfoExtraCarrera extends DatoMuestra {
  carreraId: string;
  sueldoRef?: { min: number; max: number };            // soles al mes, primeros años
  admision?: { proximoExamen: string; fechaIdeal: string; segundaOportunidad?: string };
  beneficios?: string[];                               // becas y descuentos posibles
}

export interface OpcionComparada extends DatoMuestra {
  id: string; nombre: string;                          // nombres genéricos: "Universidad Pública A"
  gestion: 'publica' | 'privada'; licenciada: boolean; sede: string;
  pensionRef: string; duracion: string; proximoExamen: string;
  otrasFormasIngreso: string[]; becas: string[]; descuentos: string[]; beneficios: string[];
  mallaUrl: string;                                    // enlace a la malla en la web oficial
}

export interface EstudianteGuia extends DatoMuestra {
  id: string; alias: string;                           // "Valeria R." (ficticio)
  ciclo: number;                                       // 5 o más
  universidad: string; carrera: string; frase: string; temas: string[];
  horarios: string[]; verificado: boolean;
}
```

**Endpoints (del plan):**

| Endpoint | Recibe | Devuelve | Dueño |
| --- | --- | --- | --- |
| `POST /api/chat` | Historial de mensajes | Respuesta del agente y, al final, el `Perfil` | B |
| `POST /api/recomendar` | `Perfil` | `Recomendacion[]` ordenadas (top 3 primero) | A (motor), B (ruta) |
| `POST /api/dudas` | `carreraId`, pregunta, `Perfil` | Respuesta sobre ese camino (incluye el resumen para papás cuando se pide) | B |

`/api/resumen-papas` del plan queda absorbido por `/api/dudas` (registrar como decisión).

---

## 8. Diseño (Figma ya aprobado)

**Archivo:** https://www.figma.com/design/E314wzK5jSbGiPDoIcJpqU
Páginas: `🎨 Sistema de diseño` (Componentes y Fundamentos), `🖥️ Web · Escritorio` (secciones 01 a 08), `📱 Web · Móvil` (Inicio, Tus 3 caminos, Dudas).

**Uso de Figma por MCP:** el plan gratuito tiene un límite mensual bajo de llamadas. Implementa con los tokens y especificaciones de esta sección. Usa el MCP de Figma solo si falta un detalle, como máximo una captura por pantalla, y anota cada llamada en tu memoria.

### 8.1 Tokens

**Color** (semánticos, al estilo de Khan Academy: fondo / borde / texto + un dominio por camino):

| Token | Hex | Uso |
| --- | --- | --- |
| fondo/base · fondo/superficie · fondo/tinta | #FFFFFF · #F5F6FA · #12142B | Tarjetas · fondo de pantalla · burbujas oscuras |
| fondo/primario · fondo/primario-suave | #3B3FE4 · #ECEDFE | Acción principal y paso actual · etiquetas de interés |
| fondo/sol · fondo/sol-suave · fondo/apoyo-suave | #FFC93C · #FFF4D6 · #F1ECFF | Resalte · "Referencial" · tarjeta de cuidado |
| camino/1 · 1-suave · 1-texto | #3B3FE4 · #ECEDFE · #3B3FE4 | Camino 1 |
| camino/2 · 2-suave · 2-texto | #FF7A3D · #FFEDE3 · #B84A12 | Camino 2 y "a tener en cuenta" |
| camino/3 · 3-suave · 3-texto | #12B886 · #E3F7EF · #0B7A5A | Camino 3, "a favor", "opción pública" |
| texto/principal · secundario · terciario | #12142B · #4A4F6A · #646985 | Títulos · párrafos · notas |
| texto/sol · texto/apoyo · texto/sobre-oscuro | #7A5600 · #5B3CC4 · #FFFFFF | Sobre sol-suave · cuidado · sobre azul o tinta |
| borde/sutil · borde/fuerte · borde/foco | #E3E5EF · #C9CCDB · #3B3FE4 | Divisiones · campos · selección |

**Tipografía:** Lexend (títulos), Figtree (texto), DM Mono (etiquetas y datos).

| Estilo | Fuente | Tamaño / interlineado | Espaciado |
| --- | --- | --- | --- |
| Display/XL | Lexend SemiBold | 60 / 66 | −2,5 % |
| Encabezado H1 · H2 · H3 · H4 | Lexend SemiBold | 40/48 · 30/38 · 22/30 · 18/26 | −2 % · −1,5 % · −1 % · −0,5 % |
| Dato/Número | Lexend Bold | 36 / 40 | −2 % |
| Cuerpo L · M · S | Figtree Regular (Fuerte = SemiBold) | 19/30 · 16/24 · 14/20 | 0 |
| Etiqueta/Mono | DM Mono Medium, MAYÚSCULAS | 12 / 16 | +4 % |
| Etiqueta/Pie | Figtree Medium | 12 / 16 | 0 |

**Medidas:** espaciado en múltiplos de 4; radios 12, 16, 24 (tarjetas grandes 28) y 999 para pastillas; sombra flotante `0 16px 40px -8px rgba(18,20,43,.10)`; área táctil mínima 44 px; contraste AA.

**Reglas visuales:** el azul es solo para la acción principal y el paso actual. Cada camino conserva su color y siempre va con su número. Sobre naranja o menta el texto va en tinta, nunca en blanco.

### 8.2 Componentes

| Componente | Variantes / props |
| --- | --- |
| Botón | Tipo: Primario · Secundario · Fantasma; Tamaño: L (52 px) · M (44 px); Texto; Icono (flecha) |
| Chip de selección | Estado: Default · Seleccionado (con check) |
| Etiqueta de dato | Referencial · Datos de muestra · No lo sé · Opción pública |
| Progreso (4 momentos) | Paso 1 a 4: Te conozco · Tus caminos · Detalle · Dudas |
| Burbuja de chat | Autor: Rumbo (blanca, borde) · Estudiante (azul) |
| Campo de mensaje | Texto + botón de voz + botón enviar |
| Encabezado app | **Navbar** (72 px): logo, secciones Mi orientación · Mis caminos · Comparar universidades · Habla con un estudiante (activa en azul suave), "No guardamos tus datos", Salir. **Subbarra** (52 px): "Tu recorrido" + Progreso. En móvil: logo + botón menú (☰) y la subbarra debajo |
| Opción de perfil | P01–P10 con ciudad y preocupación |
| Tarjeta de camino | Camino 1 · 2 · 3: número, puntaje /100, nombre, tipo, duración, "opción pública", línea "Por qué: …", datos (requisitos, duración, costo, sueldo referencial, salidas laborales), botones Ver detalle y Tengo dudas |

### 8.3 Pantallas y rutas

| Sección Figma | Ruta sugerida | Contenido |
| --- | --- | --- |
| 01 · Inicio | `/` | Navbar de la landing, hero con foto de estudiante y CTAs (Empezar a conversar / Probar con un perfil de ejemplo), sellos de confianza, "Cómo funciona" (4 momentos), "Por qué confiar" (no guarda datos, neutral, no inventa), llamado final, pie con Beca 18 |
| 02 · Perfiles de ejemplo | Menú en `/` | Menú desplegable discreto bajo el botón con P01 a P10 |
| 03 · Te conozco | `/conversacion` | Chat con selección de respuestas, etiquetas "Entendí →" y panel "Lo que voy entendiendo de ti" + tarjeta de cuidado |
| 04 · Tus 3 caminos | `/caminos` | Barra "Así te entendí" (corregible) + 3 tarjetas + nota de transparencia de pesos |
| 05 · Detalle | `/caminos/[id]` | Hero, ficha + sueldo referencial, "Cuándo postular" (fecha ideal y línea de tiempo), "¿Por qué te lo sugiero?" contraído, pros y contras; lateral: elegir camino, comparar universidades, habla con un estudiante, beneficios y descuentos, dónde estudiarlo (datos de muestra) |
| 06 · Comparar universidades | `/comparar?carrera=` | Chips de carrera + tabla de hasta 3 opciones: pensión, duración, próximo examen, fecha ideal, otras formas de ingreso, becas, descuentos, otros beneficios, malla curricular (enlace) |
| 07 · Dudas | `/caminos/[id]/dudas` | Camino elegido + chat de dudas con respuestas "Referencial" y "No lo sé"; el resumen para papás aparece en el chat solo si se pide |
| 08 · Habla con un estudiante | `/estudiantes` | Estudiantes verificados de 5.° ciclo o más + panel para agendar videollamada de 20 min (día, hora, pregunta, correo del papá/mamá/tutor, casilla de permiso) + nota de seguridad |

---

## 9. Memoria compartida (anti-olvido y anti-desvío)

```
memoria/
  ESTADO.md       # foto actual: qué funciona en el link, qué falta, bloqueos (máx. 40 líneas)
  DECISIONES.md   # D-001, D-002… solo se agregan, nunca se borran
  A.md  B.md  C.md   # bitácora de cada frente; cada computadora escribe SOLO en la suya
```

Así no hay conflictos de merge: cada computadora escribe en su archivo, y `ESTADO.md` solo lo actualiza quien hace merge a `main`.

**Al iniciar cada sesión (obligatorio, antes de tocar código):**
1. Lee `CLAUDE.md`, `memoria/ESTADO.md`, `memoria/DECISIONES.md`, las últimas 3 entradas de tu archivo de frente y tu `specs/<frente>/tareas.md`.
2. Haz `git pull` de `main`.
3. Resume en 5 líneas: dónde quedamos, qué tarea sigue, qué bloquea. Espera el "ok" del humano.

**Al cerrar la sesión, cada 45 minutos o antes de que se llene el contexto:** agrega una entrada a tu archivo y haz commit.

```markdown
## 2026-12-01 10:40 · Computadora B · sesión 4
- Objetivo: T-B-03 (HU-05)
- Hecho: extracción de Perfil validada contra etiquetas del CSV (lib/agente/extraer.ts) · commits a1b2c3d, d4e5f6a
- Decisiones: D-006 (resumen para papás va por /api/dudas)
- Siguiente paso exacto: probar P08 y P10 con el prompt v3
- Bloqueos / necesito de otro frente: A debe exponer ver_carrera(id)
- Pruebas: npm test ✔ · P01 ✔ · P08 ✘ (tono)
- Llamadas a Figma usadas: 0
```

**Formato de decisión:**

```markdown
## D-006 · 2026-12-01 · El resumen para papás se resuelve en /api/dudas
- Contexto: Figma lo movió al chat y quitó WhatsApp.
- Decisión: …  · Quién: PO (C) · Afecta a: B, C
```

Si la memoria y la spec no coinciden, manda la spec, salvo que haya una decisión más nueva. En la duda, pregunta.

---

## 10. GitHub y commits

- **Ramas:** una por tarea con su ID: `hu-02-motor`, `hu-13-dudas`, `sdd-fase-0`.
- **Commits:** pequeños y frecuentes (las bases revisan que haya commits dentro del plazo). Formato convencional en español con el ID: `feat(motor): HU-02 puntaje con desglose`, `fix(agente): HU-15 tono con P08`, `docs(sdd): specs del frente C`, `docs(memoria): sesión 4 de B`.
- **PR:** título con el ID ("HU-02 motor de puntaje"); lo revisa la persona asignada en la sección 6 en menos de 1 hora; merge a `main` como mínimo antes de las 13:00 y antes de las 21:00. Usa `gh` si está disponible.
- **`main` siempre funciona** y se despliega solo en Vercel. Nunca force push a `main`.

### 10.1 Sin coautoría de Claude (configurar en la Fase 0)

1. Crea `.claude/settings.json` en el repo y haz commit, para que aplique en todas las computadoras:

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "attribution": {
    "commit": "",
    "pr": "",
    "sessionUrl": false
  }
}
```

2. Crea `.githooks/commit-msg` (con permiso de ejecución) y actívalo en **cada** computadora con `git config core.hooksPath .githooks`:

```sh
#!/bin/sh
# Rechaza commits con firmas de IA
if grep -qiE 'co-authored-by:.*(claude|anthropic)|generated with \[?claude|claude\.ai/code' "$1"; then
  echo "Commit rechazado: quita la coautoría o firma de IA del mensaje." >&2
  exit 1
fi
```

3. Antes de cada commit, muestra el mensaje completo al humano. Después de commitear, verifica con `git log -1 --format=%B` que no tenga ninguna firma de IA.

---

## 11. Protocolo de sesión

**Inicio:** leer memoria → `git pull` → resumen de 5 líneas → esperar "ok" → crear o cambiar a la rama de la tarea → marcar la tarea `[~]`.

**Durante:** una tarea a la vez (máximo 2 en curso por persona); probar con P01 y otro perfil; commits pequeños.

**Fin:** pruebas → commit → push → PR → marcar `[x]` con hash → entrada en `memoria/<frente>.md` → si hiciste merge a `main`, actualizar `memoria/ESTADO.md`.

**Detente y pregunta si:** la tarea no está en `tareas.md`; necesitas tocar otra carpeta o el contrato; un dato no está en el CSV; la spec contradice a Figma; vas a agregar una dependencia; algo lleva más de 2 horas sin avanzar.

---

## 12. Demo funcional y orden de recorte

**Nunca se recorta (Must):** flujo de P01 de principio a fin en el link (perfil → 3 caminos con requisitos, duración, salidas y porqué → detalle → dudas con resumen para papás a pedido); los 10 perfiles corren; plan B con respuestas guardadas; validación de `carreraId` contra el CSV; responsive en celular; README claro; licencia MIT; commits en plazo.

**Si falta tiempo, recorta en este orden:**
1. Habla con un estudiante → pantalla estática con datos ficticios y confirmación simulada (sin envío de correos ni guardado).
2. Comparar universidades → tabla estática con datos de muestra desde JSON.
3. Voz en Chrome.
4. Pantallas móviles finas (basta con responsive básico).

### 12.1 Diferencias conocidas entre la propuesta y Figma (anótalas en `alcance-demo.md` y que el PO decida)

1. **Comparador y descuentos:** la propuesta los descartó por neutralidad y falta de datos; Figma los incluye. Mostrar con nombres genéricos, etiqueta "Datos de muestra", sin ranking y con "Ninguna paga por aparecer".
2. **Sueldo promedio:** no estaba en la propuesta; en Figma aparece en tarjetas y detalle como "referencial" (fuente sugerida: Ponte en Carrera). En la tabla comparativa ya no va; ahí va la malla curricular.
3. **Resumen para papás:** HU-14 era un botón; ahora es una respuesta del chat cuando el estudiante lo pide, sin WhatsApp.
4. **"Por qué" de la recomendación:** el reto exige que quede claro; la UI lo reduce a una línea y un desplegable, y el agente lo explica en el chat cuando se le pregunta.
5. **Agenda con estudiantes vs "No guardamos tus datos":** en la demo el formulario es simulado; si se implementa, el correo no se guarda y se usa solo para la cita.
6. **"Cómo financiarlo"** (HU-18) pasó a "Beneficios y descuentos" (incluye Beca 18).

---

## 13. Entregables (de las bases)

| Entregable | Dueño | Listo cuando |
| --- | --- | --- |
| Repo con commits en plazo y licencia MIT | A | MIT desde el primer commit; commits de los 3 |
| README | A | Alguien de fuera lo clona y lo corre siguiendo los pasos |
| Link desplegado | C | Los 10 perfiles corren en celular |
| Slides en PDF (máx. 7 páginas) | C | Revisado por los 3 |
| Video demo (máx. 1 minuto) | C | P01 de principio a fin |

Rúbrica primera ronda: prototipo funcional 25 · problema y reto 20 · uso de agentes de IA 20 · viabilidad técnica y de negocio 20 · presentación 15.

---

## 14. Prompts de arranque (copiar y pegar en Claude Code)

### 14.1 Computadora que hace la Fase 0 (SDD)

```
Lee CLAUDE.md completo y las fuentes de la sección 2 (docs/fuentes/, data/*.csv).
Ejecuta SOLO la Fase 0 del SDD:
1) Completa la estructura del repo de la sección 5 (sin código de producto). LICENSE, .claude/settings.json
   y .githooks/commit-msg ya existen: verifica que coincidan con la sección 10.1.
2) Crea memoria/ESTADO.md, memoria/DECISIONES.md (D-001 stack) y memoria/A.md, B.md, C.md vacíos con encabezado.
3) Escribe specs/00-constitucion.md, specs/01-producto/{spec,plan,tareas,alcance-demo}.md
   y specs/{A-datos-motor,B-agente-ia,C-interfaz}/{spec,plan,tareas}.md con las plantillas de la sección 4,
   mapeando cada HU del plan Scrum a su frente y cada pantalla de la sección 8 a sus tareas.
4) Escribe lib/contratos.ts (sección 7, ajustado a las columnas reales del CSV) y
   mocks/perfil-P01.json y mocks/recomendaciones-P01.json.
5) Lista las preguntas abiertas y las diferencias de la sección 12.1 para que el PO decida.
Rama: sdd-fase-0. Commits pequeños en español, sin coautoría de IA. Abre el PR y registra la sesión en memoria/C.md.
No escribas lógica de producto. Antes de empezar, dime en 5 líneas qué vas a crear.
```

### 14.2 Computadora A · Datos y Motor

```
Lee CLAUDE.md, memoria/ESTADO.md, memoria/DECISIONES.md, memoria/A.md y specs/A-datos-motor/.
Eres el agente del frente A (Datos y Motor). Solo editas data/, lib/motor/, tests/ y README.md.
Haz el resumen de 5 líneas y espera mi ok. Luego toma la primera tarea pendiente de
specs/A-datos-motor/tareas.md, en su rama, con pruebas (npm test) usando P01 y P02.
Commits pequeños sin coautoría de IA; al terminar, PR para revisión de B y entrada en memoria/A.md.
```

### 14.3 Computadora B · Agente IA

```
Lee CLAUDE.md, memoria/ESTADO.md, memoria/DECISIONES.md, memoria/B.md y specs/B-agente-ia/.
Eres el agente del frente B (Agente IA). Solo editas lib/agente/, prompts/ y app/api/.
Usa los mocks de mocks/ hasta que el motor real esté en main.
Haz el resumen de 5 líneas y espera mi ok. Luego toma la primera tarea pendiente de
specs/B-agente-ia/tareas.md, en su rama, probando con P01, P08 y P10.
Commits pequeños sin coautoría de IA; al terminar, PR para revisión de C y entrada en memoria/B.md.
```

### 14.4 Computadora C · Interfaz y Pitch

```
Lee CLAUDE.md, memoria/ESTADO.md, memoria/DECISIONES.md, memoria/C.md y specs/C-interfaz/.
Eres el agente del frente C (Interfaz y Pitch). Solo editas app/ (menos app/api/), components/, styles/ y docs/pitch/.
Implementa con los tokens y componentes de la sección 8; usa el MCP de Figma solo si falta un detalle.
Haz el resumen de 5 líneas y espera mi ok. Luego toma la primera tarea pendiente de
specs/C-interfaz/tareas.md, en su rama, verificando en escritorio (1440) y celular (390) con P01.
Commits pequeños sin coautoría de IA; al terminar, PR para revisión de A y entrada en memoria/C.md.
```

### 14.5 Cierre de sesión (cualquier computadora)

```
Cierra la sesión: corre las pruebas, haz commit y push de lo pendiente, actualiza tareas.md,
escribe la entrada de hoy en memoria/<mi frente>.md con el formato de la sección 9
(incluye el siguiente paso exacto) y muéstrame el último mensaje de commit para confirmar
que no tiene firmas de IA.
```

### 14.6 Integración (17:00 del martes, una computadora)

```
Lee memoria/ y specs/01-producto/tareas.md. Integra en una rama hu-19-integracion:
quita los mocks, conecta /api/recomendar al motor real y verifica que los 10 perfiles
corran de punta a punta en el link de Vercel. Anota en memoria/ESTADO.md qué funciona,
qué no y el plan B activo. No agregues funciones nuevas.
```
