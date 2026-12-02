# Rumbo · orientador vocacional con IA

Rumbo ayuda a estudiantes de 4.° y 5.° de secundaria a elegir qué estudiar. **Conversa** con el estudiante para conocerlo, le muestra **3 caminos reales** con requisitos, duración, costo, salidas laborales y **el porqué de cada uno**, y lo **acompaña con sus dudas** después de elegir. Si el estudiante lo pide, también le arma un resumen para conversarlo con sus papás.

Proyecto del equipo **SECTARIOS DE CLAUDE** para el hackathon, track Manantial (IA y Educación).

- **Demo:** https://hackathon-uni.vercel.app
- **Diseño:** [Figma](https://www.figma.com/design/E314wzK5jSbGiPDoIcJpqU)
- **Resultados de los 10 perfiles:** [docs/pitch/resultados.md](docs/pitch/resultados.md) · **Costo por conversación:** [docs/pitch/costo.md](docs/pitch/costo.md)

## Cómo funciona

| Momento | Ruta | Qué pasa |
| --- | --- | --- |
| 1 · Te conozco | `/conversacion` | El agente responde dudas espontáneas, consulta su biblioteca vocacional y arma el perfil: intereses, cursos fuertes, preferencias, ciudad y preocupación. |
| 2 · Tus caminos | `/caminos` | Un motor transparente, sin IA, puntúa las 40 carreras del CSV y muestra las 3 mejores. |
| 3 · Detalle | `/caminos/[id]` | Ficha, cuándo postular, por qué te lo sugerimos (desglose de los 4 factores), pros y contras, beneficios y dónde estudiarlo. |
| 4 · Dudas | `/caminos/[id]/dudas` | Chat sobre el camino elegido. Responde solo con datos de esa carrera y dice "No lo sé" cuando no tiene el dato. |

Desde el inicio también se puede **probar con un perfil de ejemplo** (P01 a P10, los perfiles ficticios del reto) sin conversar. Hay dos pantallas de apoyo: **Comparar universidades** (`/comparar`) y **Habla con un estudiante** (`/estudiantes`).

![Diagrama del agente](docs/pitch/diagrama-agente.png)

**Puntaje (sobre 100):** intereses 50 · notas 25 (AD=4, A=3, B=2, C=1) · preferencias 15 · preocupación 10. El agente no elige carreras: las calcula el motor (`lib/motor`) y el agente solo conversa y explica.

## Principios

- **No guardamos tus datos.** Todo vive en el navegador (`sessionStorage`) y se borra al cerrar la pestaña. No hay base de datos.
- **Neutral.** Ninguna universidad paga por aparecer y no hay rankings.
- **No inventa.** Solo recomienda carreras del CSV del reto. Lo que no viene de ahí se marca como "Referencial", "Datos ficticios" o "No lo sé".
- **Fundamenta.** Recupera información del catálogo antes de responder y, para datos actuales, puede buscar en Google priorizando fuentes oficiales y mostrando sus enlaces.
- **Cuida al menor.** No decide por el estudiante. Si detecta presión o angustia, responde con cuidado y sugiere hablar con el tutor o el psicólogo del colegio.

## Correrlo en tu computadora

Requisitos: **Node.js 20 o más** (lo probamos con Node 24) y npm.

```bash
git clone https://github.com/Lufer08/Hackathon-UNI.git
cd Hackathon-UNI
npm install
cp .env.example .env.local    # en Windows: copy .env.example .env.local
npm run dev                   # abre http://localhost:3000
```

En `.env.local` van las claves gratuitas:

| Variable | Dónde se consigue | ¿Obligatoria? |
| --- | --- | --- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) | No, pero sin ella se usa Groq o el plan B |
| `GROQ_API_KEY` | [console.groq.com](https://console.groq.com/keys) | No: es el respaldo |
| `DEMO_OFFLINE` | — | `1` fuerza el plan B sin IA |
| `BUSQUEDA_WEB` | — | Opcional: `1` activa Google Search si el proyecto de Gemini tiene cuota compatible. Sin ella, Rumbo muestra enlaces oficiales de SUNEDU, PRONABEC y Mi Carrera. |

**Sin ninguna clave la app funciona igual** gracias al plan B: la conversación pasa a una entrevista guiada con preguntas y opciones, y las dudas se responden con los datos del CSV. Así que se puede probar sin crear cuentas.

### Comandos

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Pruebas (Vitest): motor, 10 perfiles, rutas, extracción, plan B, resultados |
| `npm run typecheck` · `npm run lint` | Tipos y estilo |
| `npm run build` · `npm start` | Build de producción |

### Desplegar en Vercel

Importa el repo en Vercel (Next.js se detecta solo) y carga las mismas variables en *Settings → Environment Variables*. No hace falta base de datos.

## Arquitectura

- **Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4. AI SDK con **Gemini 3.5 Flash Lite** como modelo principal y **Groq gpt-oss-120b** de respaldo, ambos con capa gratuita (D-002, D-015). `zod` para la salida estructurada, `papaparse` para los CSV y Vitest para las pruebas.
- **Respaldo en 3 niveles:** Gemini → Groq → plan B sin IA (`lib/agente/modelo.ts`, `lib/agente/offline.ts`). Cada proveedor tiene 15 s como máximo.
- **RAG y actualidad:** `lib/agente/conocimiento.ts` recupera fragmentos del catálogo y fuentes oficiales; `lib/agente/web.ts` puede usar Google Search con Gemini para datos cambiantes cuando `BUSQUEDA_WEB=1` y el proyecto tiene cuota compatible.

```
app/                 pantallas y rutas /api (chat, recomendar, perfiles, dudas)
components/          ui (sistema de diseño), inicio, caminos, chat, comparar, estudiantes
lib/contratos.ts     tipos compartidos (Perfil, Recomendacion, ChatResponse…)
lib/motor/           motor de puntaje y herramientas (funciones puras sobre el CSV)
lib/agente/          cliente del modelo, conversación, extracción, explicación, dudas, plan B
prompts/             prompts del agente
data/                CSV del reto · data/muestra/ datos ficticios (esFicticio: true)
specs/               Spec-Driven Development: constitución, producto y un spec por frente
memoria/             decisiones (D-001…) y bitácora del equipo
docs/pitch/          resultados, costo y diagrama
tests/               pruebas
```

## Datos

- **Reales del reto:** `data/manantial-carreras.csv` (40 carreras) y `data/manantial-perfiles.csv` (10 perfiles **ficticios**). Nunca usamos datos reales de menores.
- **Ficticios para la demo** (`data/muestra/`, D-005): sueldos referenciales, fechas de admisión, universidades genéricas ("Universidad Pública A"), estudiantes guía y la agenda. Todo registro lleva `esFicticio: true` y la pantalla muestra la etiqueta "Datos ficticios". La cita con un estudiante es simulada: no se envía ni se guarda nada en servidor.

## Cómo trabajamos

Usamos **Spec-Driven Development**: primero la spec (`specs/`), luego el plan, las tareas y recién el código. Construimos con Claude Code en **modo relevo**: una sola cola de tareas para el equipo y una persona a la vez (`CLAUDE.md`, `memoria/TURNO.md`). Cada decisión queda registrada en `memoria/DECISIONES.md`.

## Equipo

| Persona | Frente |
| --- | --- |
| Luis Fernando Reyes ([@Lufer08](https://github.com/Lufer08)) | Datos, motor, Comparar y Estudiantes · Scrum Master |
| Stiv Celio ([@Body124235](https://github.com/Body124235)) | Agente IA, Conversación y Dudas |
| Ricardo Sulca ([@RicardoPee](https://github.com/RicardoPee)) | Interfaz, deploy y pitch · Product Owner |

## Licencia

[MIT](LICENSE)
