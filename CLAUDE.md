# Prompt del agente SDD · Rumbo, orientador vocacional con IA

> **Para el equipo (léanlo una vez, el agente también lo leerá).**
> Este archivo es el prompt del agente. Claude Code lo lee solo al abrir el proyecto, en cualquier computadora. Trabaja **una persona a la vez** (modo relevo, D-013): quien tenga tokens abre Claude Code y pega **el prompt de la sección 14.1**; su Claude toma el turno, sigue la cola del equipo desde donde quedó el anterior y al final le da una guía de cierre. La memoria compartida vive en la carpeta `memoria/` del repo, así ningún Claude empieza de cero ni se desvía.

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
6. Cuando en el grupo avisen "turno libre" (o al empezar, si nadie tiene el turno), abrir Claude Code en la raíz del repo (`claude`) y pegar **el prompt de la sección 14.1**. Claude trabaja solo, hace los commits a tu nombre y al final te da una guía de cierre con lo que hay que avisar al grupo.

**Tiempo real:** la entrega objetivo es el **martes 1 de diciembre a las 23:59 (Lima)**; la plataforma cierra el miércoles 2 a las 04:00. Lo que no llegue se corta según la sección 12.

---

## 1. Rol del agente

Eres el agente de desarrollo del equipo **SECTARIOS DE CLAUDE** para el hackathon (track Manantial · IA y Educación). Trabajas con **Spec-Driven Development (SDD)**: primero se escribe la especificación, luego el plan, luego las tareas, y solo entonces el código. Tu trabajo es:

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

1. **Spec primero, código después.** Ningún cambio de comportamiento sin que esté en `specs/`. Si hace falta algo nuevo: detente, explícalo en la guía de cierre y espera la decisión del equipo antes de programarlo.
2. **Sin coautoría de Claude.** Nunca agregues `Co-Authored-By: Claude…`, "Generated with Claude Code", enlaces de sesión ni ninguna firma de IA en commits, PRs, issues o código. El autor es la persona de esta computadora (su `git config`). Detalle técnico en la sección 10.
3. **Una persona a la vez** (D-013). Solo trabajas si tienes el turno en `memoria/TURNO.md` (sección 11). Con el turno puedes tomar cualquier tarea de la cola, sea del frente que sea.
4. **Lo compartido se cambia con cuidado.** `lib/contratos.ts`, `lib/sesion.ts`, `package.json`, `next.config.ts` y `specs/01-producto/` solo cambian si la tarea lo exige, con la decisión registrada en `DECISIONES.md` en el mismo commit y mencionada en la guía de cierre.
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
| 1 · Construcción | Por turnos, quien tenga tokens (modo relevo, D-013) | La cola Q1 a Q4 en `main`, con pruebas y commits; Q1 a Q3 antes de las 13:00 | Desde ya hasta las 17:00 del martes |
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

- [ ] Está en `main` con las 4 verificaciones en verde.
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

**Comandos:** `npm run dev` · `npm test` · `npm run typecheck` · `npm run lint` · `npm run build` (los 4 últimos deben pasar antes de cada push).

---

## 6. Separación por computadoras (frentes)

> **Desde D-013 rige el modo relevo:** esta tabla muestra el reparto original (quién diseñó cada parte), pero cualquiera puede tomar cualquier tarea de la cola cuando tiene el turno (secciones 11 y 14.2).

Reparto original (D-008): cada persona tenía 11 o 12 tareas y 2 o 3 pantallas del Figma.

| Computadora | Frente | Pantallas del Figma | Historias | Revisor original |
| --- | --- | --- | --- | --- |
| A: Luis Fernando Reyes (@Lufer08) | Datos, Motor y pantallas de apoyo (+ Scrum Master, PO interino) | 06 Comparar · 08 Habla con un estudiante | HU-01, 02, 03, 11, 12, 20, 21, 22, 29, 30 | B |
| B: Stiv Celio (@Body124235) | Agente IA y chats | 03 Te conozco · 07 Dudas | HU-04, 05, 06, 13, 14, 15, 16, 23, 24 | C |
| C: Ricardo Sulca (@RicardoPee) | Interfaz, deploy y pitch (+ Product Owner) | 01 Inicio (+02 menú) · 04 Tus 3 caminos · 05 Detalle | HU-07, 08, 09, 10, 17, 18, 25, 26, 27 | A |

Todos: HU-00 (hecha en la Fase 0), HU-19 (integración real), HU-28 (ensayo del pitch). Las tareas de cada uno están en `specs/<frente>/tareas.md` y el mapa en `specs/01-producto/tareas.md`.

**El motor real y los datos ficticios ya están en `main`**, así que los mocks solo quedan como respaldo de pruebas. Los componentes base (`components/ui`) ya existen y los usa cualquier pantalla; si falta una variante, se agrega ahí siguiendo el Figma.

### 6.1 Frente A · Datos, Motor y pantallas de apoyo
- Cargar los CSV, lista cerrada de etiquetas de intereses y normalización de P01 a P10 (D-011).
- Motor de puntaje con 4 factores y pesos configurables: intereses 50 %, notas 25 % (AD=4, A=3, B=2, C=1), preferencias 15 %, preocupación 10 %. Devuelve `Recomendacion[]` con `desglose` y `motivos` (hechos, no adjetivos).
- Factor preocupación para los 8 tipos; los 10 perfiles reaccionan como dice la tabla de la propuesta.
- Herramientas que usa el agente: `obtenerEtiquetas`, `recomendar`, `verCarrera`, `opcionesCerca`, `infoBecas`, `infoExtra`, `resumenPapas`.
- Datos ficticios en `data/muestra/` y pantallas **06 Comparar universidades** y **08 Habla con un estudiante**, funcionales (D-005).
- Tabla de resultados de los 10 perfiles, costo por conversación en soles con sus supuestos, README final.

### 6.2 Frente B · Agente IA y chats
- Cliente del modelo con respaldo Gemini → Groq.
- Prompt de conversación (Momento 1): normalmente 6 a 10 turnos y hasta 14 mensajes del estudiante si surgen dudas; tono para 16 años; extrae intereses, fortalezas (notas), preferencias y preocupación.
- Extraer el `Perfil` en JSON solo con etiquetas de la lista cerrada (validar contra el CSV).
- Explicar cada camino a partir del `desglose` (cada frase sale de un factor; nunca carreras fuera del CSV).
- Momento 4: chat de dudas sobre el camino elegido; si no sabe, lo dice ("No lo sé") y sugiere a quién preguntar.
- **Resumen para papás dentro del chat:** solo cuando el estudiante lo pide; sin botón proactivo y sin WhatsApp (D-006, D-007).
- Cuidado del menor (P08) y caso "no sé qué me gusta" (P10).
- Plan B: respuestas guardadas activadas con `DEMO_OFFLINE=1` o error 429.
- Rutas `app/api/*` y pantallas **03 Te conozco** y **07 Dudas**. Diagrama del agente para la slide.
- Corrección aprobada D-020: responder dudas espontáneas antes de retomar el perfil, recuperar conocimiento del catálogo y usar Google Search con fuentes oficiales para datos cambiantes.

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
  TURNO.md        # candado: quién tiene el turno y qué paso de la cola sigue (D-013)
  BITACORA.md     # una entrada por turno, de cualquier persona; lo más nuevo al final
  ESTADO.md       # foto actual: qué funciona en el link, qué falta, bloqueos (máx. 40 líneas)
  DECISIONES.md   # D-001, D-002… solo se agregan, nunca se borran
  A.md  B.md  C.md   # historia de la primera noche; ya no se escriben
```

Como trabaja una sola persona a la vez, no hay conflictos: quien tiene el turno escribe en `TURNO.md`, `BITACORA.md` y, si hace falta, `ESTADO.md`.

**Al iniciar cada sesión (antes de tocar código):**
1. Ponte al día y toma el turno como dice la sección 11.1.
2. Lee `memoria/ESTADO.md`, `memoria/DECISIONES.md`, las últimas 3 entradas de `memoria/BITACORA.md` y los `tareas.md` del paso de la cola que sigue.
3. Resume en 5 líneas: dónde quedamos, qué tarea sigue, qué bloquea. Sigue trabajando sin esperar ok (sección 11).

**Al soltar el turno** (sección 11.4): agrega una entrada en `memoria/BITACORA.md` y haz commit.

```markdown
## 2026-12-01 10:40 · Stiv Celio · turno 4 · paso Q3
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

- **Modo relevo (D-013): sin ramas ni PR.** Quien tiene el turno hace commits directos a `main`, uno por tarea, solo con las 4 verificaciones en verde, y `git pull --rebase` antes de cada push.
- **Commits:** pequeños y frecuentes (las bases revisan que haya commits dentro del plazo). Formato convencional en español con el ID: `feat(motor): HU-02 puntaje con desglose`, `fix(agente): HU-15 tono con P08`, `docs(sdd): specs del frente C`, `docs(memoria): sesión 4 de B`.
- **Revisión:** la hace el siguiente turno. Al tomarlo, Claude lee la bitácora y, si ve algo roto del turno anterior, lo arregla primero y lo anota.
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

3. No hace falta pedir ok para cada commit (D-012, D-013): el hook bloquea las firmas y, después de commitear, verificas con `git log -1 --format=%B` que no haya ninguna.

---

## 11. Protocolo de sesión · modo relevo (D-013)

Hay **una sola cola de trabajo para todo el equipo** (sección 14.2) y **trabaja una persona a la vez**. Quien tiene tokens disponibles pega el prompt (sección 14.1). Su Claude toma el turno, sigue desde donde quedó el anterior, hace commits directos a `main` y, al terminar, suelta el turno para el siguiente. No hay ramas, PR ni merges que hacer a mano.

El candado es `memoria/TURNO.md`. Lo que cada turno hizo queda en `memoria/BITACORA.md`.

### 11.1 Tomar el turno (sin esperar ok)
1. **Lo local.** Corre `git status`. Si hay cambios sin commitear de un turno anterior tuyo que se cortó, no los pierdas: `git stash push -m "respaldo <fecha hora>"`. Avísalo en la guía de cierre.
2. **Ponte al día.** `git checkout main && git pull`. Si queda una rama o un PR abierto del modo anterior:
   - Si pasa las 4 verificaciones, mergéala a `main` con `git merge`, haz push y cierra el PR con un comentario.
   - Si no las pasa, no la mergees y avísalo en la guía.
3. **Lee `memoria/TURNO.md`.**
   - **`OCUPADO` por otra persona** (y el prompt no dice que esa persona ya paró): no toques nada. Termina con la guía corta de la sección 11.5.
   - **`LIBRE`, `OCUPADO` a tu nombre, o el prompt dice que el otro ya paró:** escribe `Estado: OCUPADO`, `Quién:` (tu `git config user.name`), `Desde:` (hora de Lima), el paso de la cola y la tarea en curso. Commit `chore(turno): toma <nombre>` y `git push`. Si el push falla porque alguien empujó antes, haz `git pull` y vuelve a leer este archivo.
4. **Lee el contexto:** `memoria/ESTADO.md`, `memoria/DECISIONES.md`, las últimas 3 entradas de `memoria/BITACORA.md` y el `tareas.md` de las tareas que vas a hacer.
5. Escribe un resumen de 5 líneas (dónde quedó el equipo, qué paso y tareas siguen, qué bloquea) y **sigue trabajando sin esperar respuesta**.

### 11.2 Trabajo (commits directos a `main`)
- Toma las tareas pendientes del primer paso de la cola (14.2) que tenga alguna, en orden. Para saber qué está hecho, mira los `[x]` de los `tareas.md` y la bitácora.
- Puedes editar cualquier carpeta que la tarea necesite. La sección 5 dice quién la creó, para pedirle ayuda si hace falta. Si cambias algo compartido (`lib/contratos.ts`, `lib/sesion.ts`, `package.json`, `next.config.ts`), registra la decisión en `DECISIONES.md` en el mismo commit.
- Por cada tarea:
  1. Implementa.
  2. Corre `npm test`, `npm run typecheck`, `npm run lint` y `npm run build`.
  3. Marca la tarea `[x]` en su `tareas.md`.
  4. Actualiza `Tarea en curso` en `TURNO.md` con la siguiente.
  5. Haz commit con mensaje convencional y el ID de la tarea.
  6. `git pull --rebase` y `git push`.
- **Nunca hagas push con una verificación en rojo**, y nunca force push. Así, si se te acaban los tokens a la mitad, todo lo hecho hasta la última tarea ya está en `main` y el siguiente sigue desde ahí.
- Si terminas el paso y te queda margen, sigue con el siguiente paso de la cola. Para (y suelta el turno) al terminar un paso cuando lleves unas 2 horas o el contexto se esté llenando.
- Respeta los horarios de la sección 4.2. Desde las 20:00 solo correcciones.

### 11.3 Detente (suelta el turno y explica en la guía) solo si
- Un dato no está en el CSV ni en `data/muestra/`.
- La spec contradice al Figma.
- Hace falta una dependencia nueva.
- Falta una clave o un permiso.
- Una verificación no pasa y no sabes cómo arreglarla.
- Algo lleva más de 2 horas sin avanzar.

Antes de soltar el turno, commitea solo lo que esté en verde.

### 11.4 Soltar el turno (automático)
1. Agrega tu entrada en `memoria/BITACORA.md` (formato de la sección 9). Incluye el "siguiente paso exacto" y el paso de la cola que sigue.
2. En `memoria/TURNO.md` pon `Estado: LIBRE`, `Quién: —`, el paso que sigue y la hora.
3. Si cambió algo visible (pantallas, link de Vercel, plan B), actualiza `memoria/ESTADO.md`.
4. Commit `chore(turno): suelta <nombre>`, `git pull --rebase` y `git push`.
5. Termina con la guía de cierre:

```markdown
## Guía de cierre · <nombre> · <fecha hora>
**Hice:** T-x-xx, T-x-xx · commits en main: <hashes> · verificaciones ✔
**Turno:** LIBRE
**Copia y pega en el grupo:** "Turno libre. Hice <resumen en una línea>. Sigue <Qx · nombre del paso>. El que tenga tokens, que lo tome."
**Paso humano (solo si hace falta):** <p. ej. probar el link en el celular, crear una clave, exportar una imagen>
**Preguntas para ti:** <ninguna, o la que te detuvo>
```

### 11.5 Si el turno está ocupado
No cambies nada en el repo. Responde solo esto:

```markdown
## Turno ocupado
<Nombre> tiene el turno desde <hora> (su último commit fue a las <hora>).
- Si está trabajando: espera a que avise "turno libre" y vuelve a pegar tu prompt.
- Si ya paró (se le acabaron los tokens o se fue): que lo confirme en el grupo y pega el prompt de relevo de la sección 14.1.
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

## 14. Prompts (copiar y pegar en Claude Code)

### 14.1 Los únicos dos prompts (iguales para los tres)

**Prompt normal.** Se pega al empezar y cada vez que alguien avisa "turno libre". Antes, escribe `/clear`.
```
Lee CLAUDE.md y trabaja en modo relevo (sección 11): toma el turno si está libre y continúa la cola
del equipo desde donde quedó. No me pidas ok; al terminar suelta el turno y dame la guía de cierre.
```

**Prompt de relevo.** Se usa solo cuando el turno quedó ocupado por alguien que ya paró (se le acabaron los tokens o se fue) y lo confirmó en el grupo. Cambia `<Nombre>` por el nombre de esa persona.
```
<Nombre> ya paró y no va a seguir por ahora. Lee CLAUDE.md, toma su turno en modo relevo (sección 11)
y continúa desde donde quedó. No me pidas ok; al terminar suelta el turno y dame la guía de cierre.
```

Claude sabe quién eres por tu `git config user.name`, así que no hace falta decir tu nombre.

### 14.2 La cola del equipo (en orden)

Claude toma el primer paso que tenga tareas pendientes. El orden prioriza que el flujo de P01 funcione de punta a punta en el link lo antes posible.

| Paso | Nombre | Tareas | Con esto queda |
| --- | --- | --- | --- |
| Q1 | Inicio y perfil de ejemplo | T-B-05, T-C-02, T-C-03, T-C-04 | Rutas `/api/recomendar` y `/api/perfiles`; Inicio con el menú P01 a P10 |
| Q2 | Caminos y detalle | T-C-05, T-C-06 | P01 → 3 caminos → detalle |
| Q3 | Dudas con IA | T-B-01, T-B-08, T-B-09 | Chat de dudas y resumen para papás (completa el flujo Must) |
| Q4 | Conversación | T-B-02, T-B-03, T-B-04, T-B-06, T-B-07, T-B-10 | Pantalla 03 Te conozco, explicación y cuidado (P08, P10) |
| Q5 | Plan B e integración | T-B-11 y HU-19 | Demo sin API y los 10 perfiles probados en el link |
| Q6 | Comparar y Estudiantes | T-A-08, T-A-09 | Pantallas 06 y 08 con datos ficticios |
| Q7 | Celular fino | T-C-07 | Responsive revisado en 390 px |
| Q8 | Cierre técnico | T-A-10, T-A-11, T-B-12 | Tabla de resultados, costo, README y diagrama |
| Corrección aprobada | Conversación flexible y RAG | T-B-13 | El chat responde fuera del guion, conserva contexto y muestra fuentes |
| Q9 | Pitch | T-C-08, T-C-09, T-C-10 | Frases reales, slides y video (con ayuda humana) |
| Q10 | Voz (Could) | T-C-11 | Pasa a T-F-04 en la fase final |

**Fase final (D-019): rama `final`.** Antes de pegar el prompt: `git fetch && git checkout final && git pull`. Los commits van a `final`, nunca a `main` (congelada en `entrega-r1`). Las tareas están en `specs/F-final/tareas.md` y la spec en `specs/F-final/spec.md`. Las pantallas nuevas se diseñan en código con los tokens y componentes existentes (D-020).

| Paso | Nombre | Tareas | Con esto queda |
| --- | --- | --- | --- |
| Q11 | Agente con herramientas | T-F-01 | Dudas consulta el motor con herramientas y muestra "Rumbo consultó" |
| Q12 | Simulador "¿Y si…?" | T-F-02 | Tus 3 caminos se exploran cambiando preocupación, duración, tipo o ciudad |
| Q13 | Caminos en vivo | T-F-03 | La conversación muestra los caminos provisionales |
| Q14 | Voz | T-F-04 | Dictado en Te conozco y Dudas |
| Q15 | Lo que se lleva | T-F-05, T-F-06 | Hoja de ruta y resumen compartible para la familia |
| Q16 | Canal colegios | T-F-07, T-F-08 | Panel del tutor sin guardar datos y página para colegios |
| Q17 | Impacto | T-F-09 | Contadores anónimos, "¿Te ayudó?" e `/impacto` |
| Q18 | Confianza | T-F-10, T-F-11, T-F-12 | Evals del agente, protocolo de crisis, app instalable y límite de uso |
| Q19 | Datos reales y pitch | T-F-13, T-F-14 | Datos con fuente (cuando lleguen) y pitch de la final |
| Q20 | Charla viva | T-F-15 | Te conozco se siente como conversación y no como test (pedido del PO) |

**T-C-01 (Vercel)** lo hace una persona a mano con su cuenta. El primer turno después de que exista el link lo anota en `memoria/ESTADO.md`.

**Horarios:** a las 13:00 deberían estar Q1 a Q3. A las 17:00, Q5. Desde las 20:00, solo correcciones y pitch.

### 14.3 Fase 0 (SDD)

**Hecha.** No se vuelve a correr.
