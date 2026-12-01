# Prompt del agente SDD · Rumbo, orientador vocacional con IA

> **Para el equipo (léanlo una vez, el agente también lo leerá).**
> Este archivo es el prompt del agente. Claude Code lo lee solo al abrir el proyecto, en cualquier computadora. Cada persona abre Claude Code y pega **su prompt corto de la sección 14.1**; el agente trabaja solo y al final le da una guía de cierre. La memoria compartida vive en la carpeta `memoria/` del repo, así ningún Claude empieza de cero ni se desvía.

---

## 0. Antes de empezar (pasos humanos, 10 minutos)

**La Fase 0 ya está hecha** (lunes 30, por la computadora A): specs, memoria, base Next.js con los tokens y componentes del Figma, contratos y mocks. Cada persona solo tiene que preparar su computadora:

1. Repo: https://github.com/Lufer08/Hackathon-UNI (licencia **MIT** desde el primer commit). Está **privado**: antes de la entrega hay que hacerlo público o compartirlo con el jurado, según pidan las bases.
2. Clonar o actualizar: `git clone https://github.com/Lufer08/Hackathon-UNI.git` (o `git checkout main && git pull`).
3. En **cada** computadora, dentro del repo:
   ```bash
   git config user.name "Nombre real"
   git config user.email "correo-de-github"
   git config core.hooksPath .githooks   # bloquea firmas de IA en los commits
   npm install
   ```
4. Copiar `.env.example` a `.env.local` y poner las claves gratuitas (B las necesita sí o sí; A y C solo para probar el chat): `GOOGLE_GENERATIVE_AI_API_KEY` (Google AI Studio) y `GROQ_API_KEY` (console.groq.com). Nunca se suben al repo.
5. `npm run dev` y abrir http://localhost:3000/sistema para ver los componentes.
6. Abrir Claude Code en la raíz del repo (`claude`) y pegar **su prompt de la sección 14.1**. El agente trabaja solo y al final da una guía de cierre con lo que hay que hacer (normalmente mergear un PR) y cuándo volver a pegar el prompt.

**Tiempo real:** la entrega objetivo es el **martes 1 de diciembre a las 23:59 (Lima)**; la plataforma cierra el miércoles 2 a las 04:00. Lo que no llegue se corta según la sección 12.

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
2. `specs/`: el SDD aprobado (creado en la Fase 0; agrega HU-29 Comparar y HU-30 Estudiantes).
3. `docs/fuentes/propuesta.md`: el qué y el porqué del producto, principios, perfiles de prueba, rúbrica.
4. `docs/fuentes/plan-scrum.md`: backlog HU-00 a HU-28, ceremonias, Git. El reparto de pantallas y carpetas del plan lo reemplaza D-008 (sección 6).
5. **Figma** (diseño aprobado): https://www.figma.com/design/E314wzK5jSbGiPDoIcJpqU, resumido en la sección 8.
6. `data/*.csv`: única fuente de carreras, etiquetas de intereses, costos y perfiles P01 a P10.

**Regla de oro:** si algo no está en estas fuentes, no lo inventes. Pregunta al humano o márcalo como "referencial", "datos ficticios" o "no lo sé".

---

## 3. Reglas inquebrantables

1. **Spec primero, código después.** Ningún cambio de comportamiento sin que esté en `specs/`. Si hace falta algo nuevo: actualiza la spec en un PR pequeño, pide aprobación y recién programa.
2. **Sin coautoría de Claude.** Nunca agregues `Co-Authored-By: Claude…`, "Generated with Claude Code", enlaces de sesión ni ninguna firma de IA en commits, PRs, issues o código. El autor es la persona de esta computadora (su `git config`). Detalle técnico en la sección 10.
3. **Un frente, una carpeta.** Solo editas las carpetas de tu frente (sección 6). Si necesitas algo de otro frente, lo anotas en tu memoria como bloqueo y lo pides; no editas su carpeta.
4. **Lo compartido es sagrado.** `lib/contratos.ts`, `lib/sesion.ts`, `package.json`, `next.config.ts` y `specs/01-producto/` solo cambian con acuerdo de los 3, registrado en `DECISIONES.md`.
5. **No inventar.** Solo carreras del CSV. Costos, sueldos, fechas, descuentos y universidades que no vengan de datos reales se muestran con su etiqueta: "Referencial", "Datos ficticios", "Datos de muestra" o "No lo sé".
6. **Cuidar al menor.** No guardar datos personales. No decidir por el estudiante. Si detecta angustia o presión familiar, responder con cuidado y sugerir tutor o psicólogo del colegio. Solo perfiles ficticios; nunca datos reales de menores.
7. **Neutralidad.** Ninguna universidad paga por aparecer. Sin rankings de "la mejor universidad".
8. **Secretos fuera del código.** Claves solo en variables de entorno (`.env.local` en `.gitignore`, y en Vercel). Nunca hagas force push a `main`.
9. **No cambies el stack ni agregues dependencias** sin una decisión registrada.
10. **No te desvíes.** Si una tarea te lleva a otra cosa, detente, anótalo en memoria y pregunta.
11. **El diseño se replica del Figma, no se inventa** (D-009). Usa los tokens de `app/globals.css` (clases como `bg-primario`, `text-texto-2`, `texto-h2`, `rounded-xl`, `shadow-flotante`) y los componentes de `components/ui`. No crees colores, tipografías, pantallas ni secciones nuevas. Los textos de ejemplo del Figma (carreras, puntajes) no son datos: en la web salen del CSV y del motor.
12. **Datos ficticios con etiqueta** (D-005). Comparar universidades, Habla con un estudiante, sueldos referenciales y fechas de admisión usan `data/muestra/*.json` con `esFicticio: true` y muestran la etiqueta "Datos ficticios". Nombres genéricos, sin ranking, y nada se envía ni se guarda en servidor.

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
| 0 · SDD | **Hecha** el lunes 30 por la computadora A | `specs/` completo + `memoria/` creada + repo con estructura, base visual, contratos y mocks | Hecha |
| 1 · Construcción | Cada computadora en su frente | Código de sus tareas, con pruebas y commits; merges antes de las 13:00 | Desde ya hasta las 17:00 del martes |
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

- [ ] Está en `main` por un PR (aprobado por el revisor si estaba disponible).
- [ ] Funciona en el link desplegado y en celular.
- [ ] Se probó con P01 y al menos otro perfil.
- [ ] Todo en español, sin claves en el código y sin datos reales de menores.
- [ ] Tarea marcada `[x]` en `tareas.md` y sesión registrada en `memoria/`.

---

## 5. Estructura del repo

```
CLAUDE.md · AGENTS.md          # este archivo · nota de Next.js 16 (leer node_modules/next/dist/docs)
LICENSE                        # MIT
README.md                      # dueño: A
.claude/settings.json          # atribución desactivada (sección 10)
.githooks/commit-msg           # bloquea firmas de IA (sección 10)
.env.example                   # variables de entorno (copiar a .env.local)
docs/fuentes/                  # propuesta y plan (no se editan)
docs/pitch/                    # C (frases, slides, video) · A (resultados.md) · B (diagrama-agente)
data/  data/muestra/           # A: CSV del sponsor y JSON ficticios (esFicticio: true)
mocks/                         # compartido: perfil-P01.json, recomendaciones-P01.json · B: mocks/respuestas/
lib/contratos.ts  lib/sesion.ts   # compartido (tipos y sessionStorage); cambia solo con acuerdo de los 3
lib/motor/                     # A
lib/agente/  prompts/  app/api/   # B
app/conversacion/  app/caminos/[id]/dudas/  components/chat/   # B (pantallas 03 y 07)
app/comparar/  app/estudiantes/  components/comparar/  components/estudiantes/   # A (pantallas 06 y 08)
app/page.tsx  app/layout.tsx  app/globals.css  app/fonts/  app/sistema/   # C
app/caminos/page.tsx  app/caminos/[id]/page.tsx   # C (pantallas 04 y 05)
components/ui/  components/inicio/  components/caminos/  public/   # C
tests/  scripts/               # A (cada frente agrega sus pruebas en tests/)
specs/                         # SDD (sección 4)
memoria/                       # memoria compartida (sección 9)
```

La tabla completa de dueños está en `specs/01-producto/plan.md`.

**Stack decidido (D-001 a D-003):** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4 en Vercel; AI SDK con **Gemini** (principal) y **Groq** (respaldo), ambos en capa gratuita; `zod` para salida estructurada; `papaparse` para los CSV; Vitest para pruebas; motor como funciones puras en TypeScript; voz con Web Speech API (opcional). Next.js 16 y AI SDK 7 cambian APIs respecto de versiones anteriores: antes de usar una, revisa su documentación en `node_modules/`.

**Comandos:** `npm run dev` · `npm test` · `npm run typecheck` · `npm run lint` · `npm run build` (los 4 últimos deben pasar antes de cada PR).

---

## 6. Separación por computadoras (frentes)

Cada computadora trabaja **un solo frente**. El reparto es equitativo (D-008): cada persona tiene 11 o 12 tareas y 2 o 3 pantallas del Figma.

| Computadora | Frente | Pantallas del Figma | Historias | Sus PR los revisa |
| --- | --- | --- | --- | --- |
| A: Luis Fernando Reyes (@Lufer08) | Datos, Motor y pantallas de apoyo (+ Scrum Master, PO interino) | 06 Comparar · 08 Habla con un estudiante | HU-01, 02, 03, 11, 12, 20, 21, 22, 29, 30 | B |
| B: Stiv Celio (@Body124235) | Agente IA y chats | 03 Te conozco · 07 Dudas | HU-04, 05, 06, 13, 14, 15, 16, 23, 24 | C |
| C: Ricardo Sulca (@RicardoPee) | Interfaz, deploy y pitch (+ Product Owner) | 01 Inicio (+02 menú) · 04 Tus 3 caminos · 05 Detalle | HU-07, 08, 09, 10, 17, 18, 25, 26, 27 | A |

Todos: HU-00 (hecha en la Fase 0), HU-19 (integración real), HU-28 (ensayo del pitch). Las tareas de cada uno están en `specs/<frente>/tareas.md` y el mapa en `specs/01-producto/tareas.md`.

**Cómo se avanza sin esperar a nadie:** B y C usan `mocks/perfil-P01.json` y `mocks/recomendaciones-P01.json` hasta que el motor real esté en `main`. Los componentes base (`components/ui`) ya existen: A y B los usan; si falta una variante, se la piden a C (o la proponen en un PR pequeño que revisa C).

### 6.1 Frente A · Datos, Motor y pantallas de apoyo
- Cargar los CSV, lista cerrada de etiquetas de intereses y normalización de P01 a P10 (D-011).
- Motor de puntaje con 4 factores y pesos configurables: intereses 50 %, notas 25 % (AD=4, A=3, B=2, C=1), preferencias 15 %, preocupación 10 %. Devuelve `Recomendacion[]` con `desglose` y `motivos` (hechos, no adjetivos).
- Factor preocupación para los 8 tipos; los 10 perfiles reaccionan como dice la tabla de la propuesta.
- Herramientas que usa el agente: `obtenerEtiquetas`, `recomendar`, `verCarrera`, `opcionesCerca`, `infoBecas`, `infoExtra`, `resumenPapas`.
- Datos ficticios en `data/muestra/` y pantallas **06 Comparar universidades** y **08 Habla con un estudiante**, funcionales (D-005).
- Tabla de resultados de los 10 perfiles, costo por conversación en soles con sus supuestos, README final.

### 6.2 Frente B · Agente IA y chats
- Cliente del modelo con respaldo Gemini → Groq.
- Prompt de conversación (Momento 1): 6 a 10 turnos, tono para 16 años; extrae intereses, fortalezas (notas), preferencias y preocupación.
- Extraer el `Perfil` en JSON solo con etiquetas de la lista cerrada (validar contra el CSV).
- Explicar cada camino a partir del `desglose` (cada frase sale de un factor; nunca carreras fuera del CSV).
- Momento 4: chat de dudas sobre el camino elegido; si no sabe, lo dice ("No lo sé") y sugiere a quién preguntar.
- **Resumen para papás dentro del chat:** solo cuando el estudiante lo pide; sin botón proactivo y sin WhatsApp (D-006, D-007).
- Cuidado del menor (P08) y caso "no sé qué me gusta" (P10).
- Plan B: respuestas guardadas activadas con `DEMO_OFFLINE=1` o error 429.
- Rutas `app/api/*` y pantallas **03 Te conozco** y **07 Dudas**. Diagrama del agente para la slide.

### 6.3 Frente C · Interfaz, deploy y pitch
- Dueño del sistema visual: tokens y componentes base (ya montados en la Fase 0, revisarlos contra el Figma) y `TarjetaCamino`.
- Pantallas **01 Inicio** (con el menú 02 de perfiles de ejemplo), **04 Tus 3 caminos** y **05 Detalle**; responsive (escritorio 1440 y celular 390).
- Aviso "No guardamos tus datos" visible.
- Deploy en Vercel; claves solo en variables de entorno.
- Entrevistas (2 o 3 frases reales en `docs/pitch/frases.md`; nunca inventar frases), slides en PDF de máximo 7 páginas, video de máximo 1 minuto con P01 de principio a fin, voz (Could).

---

## 7. Contratos (`lib/contratos.ts`)

**La fuente es el archivo `lib/contratos.ts`**, ya ajustado a las columnas reales del CSV (D-010). Léelo antes de programar; no copies tipos a otro archivo. Resumen:

| Tipo | Para qué |
| --- | --- |
| `Nota`, `Preocupacion` (8 tipos), `TipoCarrera` | Valores cerrados |
| `Carrera` | Una fila del CSV de carreras, con listas ya separadas |
| `Perfil` | Lo que el agente extrae o el perfil de ejemplo normalizado |
| `Desglose`, `Recomendacion` | Salida del motor (puntaje = suma del desglose) |
| `MensajeChat`, `ChatRequest/Response`, `RecomendarRequest/Response`, `DudasRequest/Response` | Cuerpos de las rutas `/api/*` |
| `DatoFicticio`, `InfoExtraCarrera`, `OpcionComparada`, `EstudianteGuia`, `Cita` | Datos ficticios de la demo (`esFicticio: true`) |

El estado entre pantallas se guarda con `sesion` de `lib/sesion.ts` (solo navegador, D-004).

**Endpoints:**

| Endpoint | Recibe | Devuelve | Dueño |
| --- | --- | --- | --- |
| `POST /api/chat` | `ChatRequest` | `ChatResponse` (respuesta, opciones, entendido, avance y, al final, `perfil`) | B |
| `POST /api/recomendar` | `RecomendarRequest` | `Recomendacion[]` (top 3 primero) | A (motor), B (ruta) |
| `POST /api/dudas` | `DudasRequest` | `DudasResponse` (incluye el resumen para papás cuando se pide, D-007) | B |
| `GET /api/perfiles?id=P01` | id opcional | `Perfil` o `Perfil[]` normalizados | A (función), B (ruta) |

---

## 8. Diseño (Figma ya aprobado)

**Archivo:** https://www.figma.com/design/E314wzK5jSbGiPDoIcJpqU
Páginas: `🎨 Sistema de diseño` (Componentes y Fundamentos), `🖥️ Web · Escritorio` (secciones 01 a 08), `📱 Web · Móvil` (Inicio, Tus 3 caminos, Dudas).

**Implementación ya montada (Fase 0):** los tokens de esta sección están en `app/globals.css` como clases de Tailwind (`bg-fondo-superficie`, `text-texto-2`, `bg-camino-2-suave`, `border-borde-sutil`, `texto-h1`…`texto-pie`, `rounded-xl`, `shadow-flotante`), las fuentes en `app/fonts` y los componentes en `components/ui` (vitrina en `/sistema`). Úsalos tal cual.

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
| Etiqueta de dato | Referencial · Datos de muestra · Datos ficticios · No lo sé · Opción pública (`<Etiqueta tipo="referencial\|muestra\|ficticio\|no-lo-se\|publica">`) |
| Progreso (4 momentos) | Paso 1 a 4: Te conozco · Tus caminos · Detalle · Dudas |
| Burbuja de chat | Autor: Rumbo (blanca, borde) · Estudiante (azul) |
| Campo de mensaje | Texto + botón de voz + botón enviar |
| Encabezado app | **Navbar** (72 px): logo, secciones Mi orientación · Mis caminos · Comparar universidades · Habla con un estudiante (activa en azul suave), "No guardamos tus datos", Salir. **Subbarra** (52 px): "Tu recorrido" + Progreso. En móvil: logo + botón menú (☰) y la subbarra debajo |
| Opción de perfil | P01–P10 con ciudad y preocupación |
| Tarjeta de camino | Camino 1 · 2 · 3: número, puntaje /100, nombre, tipo, duración, "opción pública", línea "Por qué: …", datos (requisitos, duración, costo, sueldo referencial, salidas laborales), botones Ver detalle y Tengo dudas |

### 8.3 Pantallas y rutas

| Sección Figma | Ruta | Dueño | Contenido |
| --- | --- | --- | --- |
| 01 · Inicio | `/` | C | Navbar de la landing, hero con foto de estudiante y CTAs (Empezar a conversar / Probar con un perfil de ejemplo), sellos de confianza, "Cómo funciona" (4 momentos), "Por qué confiar" (no guarda datos, neutral, no inventa), llamado final, pie con Beca 18 |
| 02 · Perfiles de ejemplo | Menú en `/` | C | Menú desplegable discreto bajo el botón con P01 a P10 |
| 03 · Te conozco | `/conversacion` | B | Chat con selección de respuestas, etiquetas "Entendí →" y panel "Lo que voy entendiendo de ti" + tarjeta de cuidado |
| 04 · Tus 3 caminos | `/caminos` | C | Barra "Así te entendí" (corregible) + 3 tarjetas + nota de transparencia de pesos |
| 05 · Detalle | `/caminos/[id]` | C | Hero, ficha + sueldo referencial, "Cuándo postular" (fecha ideal y línea de tiempo), "¿Por qué te lo sugiero?" contraído, pros y contras; lateral: elegir camino, comparar universidades, habla con un estudiante, beneficios y descuentos, dónde estudiarlo (datos ficticios) |
| 06 · Comparar universidades | `/comparar?carrera=` | A | Chips de carrera + tabla de hasta 3 opciones: pensión, duración, próximo examen, fecha ideal, otras formas de ingreso, becas, descuentos, otros beneficios, malla curricular (enlace). Datos ficticios, nombres genéricos, sin ranking, "Ninguna paga por aparecer" |
| 07 · Dudas | `/caminos/[id]/dudas` | B | Camino elegido + chat de dudas con respuestas "Referencial" y "No lo sé"; el resumen para papás aparece en el chat solo si se pide |
| 08 · Habla con un estudiante | `/estudiantes` | A | Estudiantes verificados de 5.° ciclo o más + panel para agendar videollamada de 20 min (día, hora, pregunta, correo del papá/mamá/tutor, casilla de permiso) + nota de seguridad. Estudiantes ficticios; cita simulada solo en el navegador |

---

## 9. Memoria compartida (anti-olvido y anti-desvío)

```
memoria/
  ESTADO.md       # foto actual: qué funciona en el link, qué falta, bloqueos (máx. 40 líneas)
  DECISIONES.md   # D-001, D-002… solo se agregan, nunca se borran
  A.md  B.md  C.md   # bitácora de cada frente; cada computadora escribe SOLO en la suya
```

Así no hay conflictos de merge: cada computadora escribe en su archivo, y `ESTADO.md` solo lo actualiza quien hace merge a `main`.

**Al iniciar cada sesión (antes de tocar código):**
1. Lee `CLAUDE.md`, `memoria/ESTADO.md`, `memoria/DECISIONES.md`, las últimas 3 entradas de tu archivo de frente y tu `specs/<frente>/tareas.md`.
2. Ponte al día con `main` como dice la sección 11.1.
3. Resume en 5 líneas: dónde quedamos, qué tarea sigue, qué bloquea. Sigue trabajando sin esperar ok (sección 11).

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

- **Ramas:** una por bloque de trabajo (sección 14.2): `a-bloque-1-motor`, `b-bloque-1-api`. Nunca se crea una rama desde otra sin mergear.
- **Commits:** pequeños y frecuentes (las bases revisan que haya commits dentro del plazo). Formato convencional en español con el ID: `feat(motor): HU-02 puntaje con desglose`, `fix(agente): HU-15 tono con P08`, `docs(sdd): specs del frente C`, `docs(memoria): sesión 4 de B`.
- **PR:** uno por bloque, con los IDs en el título. Lo abre el agente y lo mergea el humano con **"Create a merge commit"** (nunca squash), siguiendo la guía de cierre. Si el revisor de la sección 6 está disponible, aprueba antes; si no, se mergea igual (D-012). Merge a `main` como mínimo antes de las 13:00 y antes de las 21:00. Usa `gh` si está disponible.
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

3. No hace falta pedir ok para cada commit (D-012): el hook bloquea las firmas y, después de commitear, verificas con `git log -1 --format=%B` que no haya ninguna.

---

## 11. Protocolo de sesión · modo autónomo (D-012)

El humano pega **un solo prompt corto** (sección 14) y tú haces todo el bloque de trabajo sin pedirle ok. Solo te detienes en los casos de la lista "Detente". Al final le das la **guía de cierre** y él solo hace lo que dice la guía.

### 11.1 Inicio (sin esperar ok)
1. `git status`. Si hay cambios sin commitear de una tarea de tu frente, corre las verificaciones y commitéalos en esa rama.
2. `git fetch origin`. Decide la rama:
   - Si estás en una rama de tu frente que **todavía no está en `main`** (su PR sigue abierto o no tiene PR): quédate en ella y haz `git merge origin/main`. Tus commits nuevos se suman al mismo PR.
   - Si no (estás en `main` o tu rama ya se mergeó): `git checkout main && git pull` y crea la rama del bloque que sigue (nombre en la sección 14.2, p. ej. `a-bloque-2-datos`).
   - Nunca crees una rama a partir de otra rama sin mergear.
   - Si encuentras varias ramas o PR abiertos de tu frente (de sesiones anteriores), júntalos en la rama más reciente con `git merge`, deja un solo PR abierto contra `main` y cierra los demás con un comentario que diga dónde quedó su trabajo.
3. Lee `memoria/ESTADO.md`, `memoria/DECISIONES.md`, las últimas 3 entradas de tu bitácora y tu `specs/<frente>/tareas.md`.
4. Escribe un resumen de 5 líneas (dónde quedamos, qué bloque y tareas siguen, qué bloquea) y **sigue trabajando sin esperar respuesta**.

### 11.2 Trabajo
- Toma las tareas de tu bloque actual (sección 14.2) en orden. Si una depende de otro frente que aún no está en `main`, usa los mocks.
- Por cada tarea:
  1. Márcala `[~]`.
  2. Implementa.
  3. Corre `npm test`, `npm run typecheck`, `npm run lint` y `npm run build`.
  4. Haz commit con mensaje convencional en español y su ID. Sin pedir ok: el hook bloquea firmas de IA, y después verificas con `git log -1 --format=%B`.
  5. Márcala `[x]` con el hash y haz push.
- El bloque termina cuando haces todas sus tareas, cuando llevas unas 2 horas o cuando el contexto se está llenando. Lo que pase primero.

### 11.3 Detente (y explica en la guía de cierre) solo si
Necesitas tocar una carpeta de otro frente o algo compartido (`lib/contratos.ts`, `lib/sesion.ts`, `package.json`, `next.config.ts`). Un dato no está en el CSV ni en `data/muestra/`. La spec contradice al Figma. Hace falta una dependencia nueva. Falta una clave o un permiso. Algo lleva más de 2 horas sin avanzar.

En esos casos commitea lo hecho y ve directo al cierre con la pregunta.

### 11.4 Cierre (automático)
1. Escribe la entrada de la sesión en `memoria/<frente>.md` (formato de la sección 9) y haz commit.
2. Haz push.
3. Si la rama no tiene PR, ábrelo contra `main`:
   - Título con los IDs: "HU-02 HU-03 motor de puntaje y pruebas".
   - Descripción: qué hace, cómo probarlo, resultado de las 4 verificaciones y "Mergear con *Create a merge commit*, no squash".
   - Sin firmas de IA.
4. Termina tu respuesta con la **guía de cierre**, exactamente con este formato:

```markdown
## Guía de cierre · Computadora <letra> · <fecha hora>
**Hice:** T-x-xx, T-x-xx · PR #N <enlace> · verificaciones ✔
**Tu turno (en orden):**
1. Abre <enlace del PR> → "Merge pull request" → "Create a merge commit" → "Confirm merge" → "Delete branch".
   (Si <revisor> está disponible, que lo apruebe antes; si no, mergea tú.)
2. <Solo si hace falta: un paso humano concreto, p. ej. crear una clave o avisar a alguien qué quedó listo.>
3. Para seguir, escribe /clear y pega otra vez tu prompt de la sección 14.1.
**Preguntas para ti:** <ninguna, o la pregunta que te detuvo>
**Siguiente bloque:** <nombre y tareas>
```

---

## 12. Demo funcional y orden de recorte

**Nunca se recorta (Must):** flujo de P01 de principio a fin en el link (perfil → 3 caminos con requisitos, duración, salidas y porqué → detalle → dudas con resumen para papás a pedido); los 10 perfiles corren; plan B con respuestas guardadas; validación de `carreraId` contra el CSV; responsive en celular; README claro; licencia MIT; commits en plazo.

**Comparar universidades y Habla con un estudiante (Should, D-005):** funcionales pero con **datos ficticios** porque es una demo. El comparador cambia según la carrera y deja quitar o agregar hasta 3 opciones; la agenda recorre estudiante → día → hora → pregunta → correo del adulto → permiso → confirmación "simulada para la demo". Nada se envía ni se guarda en servidor.

**Si falta tiempo, recorta en este orden:**
1. Voz en Chrome.
2. Habla con un estudiante → lista + confirmación simulada, sin selector de horarios.
3. Comparar universidades → tabla fija de una carrera.
4. Pantallas móviles finas (basta con responsive básico).

### 12.1 Diferencias entre la propuesta y el Figma (resueltas, D-008)

Están resueltas en `specs/01-producto/alcance-demo.md`. En corto:

1. **Comparador y descuentos:** entran con universidades genéricas y datos ficticios, etiqueta visible, sin ranking y con "Ninguna paga por aparecer".
2. **Sueldo:** en tarjetas y detalle como "Referencial" (ficticio en la demo); en la tabla comparativa no va, ahí va la malla curricular.
3. **Resumen para papás:** respuesta del chat a pedido, sin botón y sin WhatsApp (D-006).
4. **"Por qué":** una línea y un desplegable en la UI; el agente lo explica completo en el chat.
5. **Agenda vs "No guardamos tus datos":** simulada, solo en el navegador, sin correos.
6. **"Cómo financiarlo"** pasa a "Beneficios y descuentos" (incluye Beca 18).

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

### 14.1 El prompt de cada persona (siempre el mismo)

Cada persona pega **solo el suyo**, al empezar y cada vez que la guía de cierre se lo pida (antes, `/clear`). No hay que pegar nada más: el agente sabe qué sigue por `tareas.md` y la memoria.

**Computadora A · Luis Fernando Reyes**
```
Soy la computadora A (Luis Fernando Reyes, frente A). Lee CLAUDE.md y trabaja en modo autónomo
según la sección 11 con tu bloque de la sección 14.2. No me pidas ok; al terminar dame la guía de cierre.
```

**Computadora B · Stiv Celio**
```
Soy la computadora B (Stiv Celio, frente B). Lee CLAUDE.md y trabaja en modo autónomo
según la sección 11 con tu bloque de la sección 14.2. No me pidas ok; al terminar dame la guía de cierre.
```

**Computadora C · Ricardo Sulca**
```
Soy la computadora C (Ricardo Sulca, frente C). Lee CLAUDE.md y trabaja en modo autónomo
según la sección 11 con tu bloque de la sección 14.2. No me pidas ok; al terminar dame la guía de cierre.
```

### 14.2 Bloques de cada frente

Un bloque es igual a una rama y un PR. Se hacen en orden; el agente toma el primero que tenga tareas pendientes. Solo edita las carpetas de su frente (sección 5).

| Frente | Bloque y rama | Tareas | Listo para los demás |
| --- | --- | --- | --- |
| A | 1 · `a-bloque-1-motor` | T-A-01 a T-A-05 (01 hecha) | Motor real: B y C dejan los mocks |
| A | 2 · `a-bloque-2-datos` | T-A-07, T-A-06 | Datos ficticios y herramientas del agente |
| A | 3 · `a-bloque-3-pantallas` | T-A-08, T-A-09 | Pantallas 06 Comparar y 08 Estudiantes |
| A | 4 · `a-bloque-4-cierre` | T-A-10, T-A-11 | Tabla de resultados, costo y README |
| B | 1 · `b-bloque-1-api` | T-B-01 a T-B-05 | `/api/chat`, `/api/recomendar`, `/api/perfiles` |
| B | 2 · `b-bloque-2-conversacion` | T-B-06, T-B-07 | Pantalla 03 Te conozco |
| B | 3 · `b-bloque-3-dudas` | T-B-08, T-B-09, T-B-10 | Pantalla 07 Dudas, resumen para papás y cuidado |
| B | 4 · `b-bloque-4-plan-b` | T-B-11, T-B-12 | Plan B sin API y diagrama |
| C | 1 · `c-bloque-1-inicio` | T-C-02, T-C-03, T-C-04 (+ T-C-01 guiado) | Inicio y "Probar con un perfil" |
| C | 2 · `c-bloque-2-caminos` | T-C-05, T-C-06 | Pantallas 04 Caminos y 05 Detalle |
| C | 3 · `c-bloque-3-movil` | T-C-07, T-C-11 | Responsive fino y voz (Could) |
| C | 4 · `c-bloque-4-pitch` | T-C-08, T-C-09, T-C-10 | Frases, slides y video (con ayuda humana) |

T-C-01 (Vercel) necesita la cuenta del humano: el agente lo guía paso a paso en la guía de cierre y anota el link en `memoria/ESTADO.md`.

**Revisores:** A lo revisa B, B lo revisa C, C lo revisa A. Si el revisor no está disponible, el dueño del frente mergea igual siguiendo la guía; la revisión puede hacerse después (D-012).

### 14.3 Fase 0 (SDD)

**Hecha** (rama `sdd-fase-0`, computadora A). No se vuelve a correr.

### 14.4 Integración (17:00 del martes, una computadora)

```
Lee memoria/ y specs/01-producto/tareas.md. Integra en una rama hu-19-integracion:
quita los mocks, conecta /api/recomendar al motor real y verifica que los 10 perfiles
corran de punta a punta en el link de Vercel. Anota en memoria/ESTADO.md qué funciona,
qué no y el plan B activo. No agregues funciones nuevas. Al terminar dame la guía de cierre.
```
