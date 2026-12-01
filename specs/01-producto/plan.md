# Plan · Producto

## Decisiones técnicas

| Tema | Decisión | Registro |
| --- | --- | --- |
| Web y API | Next.js 16 (App Router) + TypeScript, desplegado en Vercel | D-001 |
| Estilos | Tailwind 4 con los tokens del Figma (`app/globals.css`) y componentes base en `components/ui` | D-001 |
| Fuentes | Lexend, Figtree y DM Mono incluidas en `app/fonts` (no dependen de internet en la demo) | D-001 |
| IA | AI SDK (`ai`) con Gemini (Google AI Studio, gratis) como principal y Groq (gratis) de respaldo ante error o límite | D-002 |
| Librerías | `zod` (salida estructurada), `papaparse` (CSV), `vitest` (pruebas) | D-003 |
| Estado entre pantallas | `lib/sesion.ts` sobre `sessionStorage` del navegador; nada en servidor | D-004 |
| Datos ficticios | `data/muestra/*.json` con `esFicticio: true` | D-005 |

> Next.js 16 trae cambios respecto de versiones anteriores: antes de usar una API, revisar `node_modules/next/dist/docs/` (ver `AGENTS.md`).

## Arquitectura

```
Navegador (React)                          Servidor Next.js (Vercel)
───────────────────                        ─────────────────────────────────────────
/conversacion  ── POST /api/chat ───────▶  lib/agente (B) ── modelo Gemini / Groq
               ◀─ respuesta, opciones,                     └─ herramientas → lib/motor (A)
                  entendido, perfil
               ── POST /api/recomendar ─▶  lib/motor.recomendar(perfil)  (A)
/caminos       ◀─ Recomendacion[]
/caminos/[id]      (server components leen lib/motor: verCarrera, infoExtra)
/caminos/[id]/dudas ── POST /api/dudas ─▶  lib/agente.responderDuda (B) + herramientas
/comparar, /estudiantes  (server components leen data/muestra vía lib/motor)
sessionStorage: perfil, recomendaciones, conversación, camino elegido, cita simulada
```

## API (tipos en `lib/contratos.ts`)

| Endpoint | Recibe | Devuelve | Dueño |
| --- | --- | --- | --- |
| `POST /api/chat` | `ChatRequest` | `ChatResponse` | B |
| `POST /api/recomendar` | `RecomendarRequest` | `Recomendacion[]` (top 3 primero) | A (motor), B (ruta) |
| `POST /api/dudas` | `DudasRequest` | `DudasResponse` (incluye el resumen para papás a pedido) | B |
| `GET /api/perfiles?id=P01` | id opcional | `Perfil` o `Perfil[]` normalizados del CSV | A (función), B (ruta) |

## Funciones del motor (`lib/motor/index.ts`, dueño A, solo servidor)

`cargarCarreras()`, `obtenerEtiquetas()`, `perfilesEjemplo()`, `perfilEjemplo(id)`, `recomendar(perfil, n = 3)`, `verCarrera(id)`, `opcionesCerca(ciudad, carreraId)`, `infoBecas()`, `infoExtra(carreraId)`, `opcionesComparadas(carreraId)`, `estudiantesGuia(carreraId?)`.

## Herramientas del agente (las implementa A, las usa B)

`obtener_etiquetas`, `recomendar`, `ver_carrera`, `opciones_cerca`, `info_becas`, y `resumen_papas` (arma el resumen a partir de `ver_carrera` + `infoExtra` + `info_becas`).

## Carpetas y dueños

> Desde D-013 (modo relevo) esta tabla indica quién diseñó cada parte; cualquiera con el turno puede continuarla.

| Carpeta o archivo | Dueño |
| --- | --- |
| `data/`, `data/muestra/`, `lib/motor/`, `tests/`, `scripts/`, `README.md`, `app/comparar/`, `app/estudiantes/`, `components/comparar/`, `components/estudiantes/`, `docs/pitch/resultados.md` | A · Luis Fernando Reyes |
| `lib/agente/`, `prompts/`, `app/api/`, `app/conversacion/`, `app/caminos/[id]/dudas/`, `components/chat/`, `mocks/respuestas/`, `docs/pitch/diagrama-agente.*` | B · Stiv Celio |
| `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/fonts/`, `app/sistema/`, `app/caminos/page.tsx`, `app/caminos/[id]/page.tsx`, `components/ui/`, `components/inicio/`, `components/caminos/`, `public/`, `docs/pitch/` (resto) | C · Ricardo Sulca |
| `lib/contratos.ts`, `lib/sesion.ts`, `package.json`, `package-lock.json`, `next.config.ts`, `.claude/`, `.githooks/`, `CLAUDE.md`, `specs/01-producto/`, `memoria/ESTADO.md`, `memoria/DECISIONES.md`, `mocks/*.json` | Compartido (acuerdo de los 3) |

## Pruebas

- `npm test` (Vitest): motor con P01 a P10 y guardas de datos (A); extracción de perfil y validación de etiquetas (B).
- `npm run typecheck`, `npm run lint` y `npm run build` deben pasar antes de cada PR.
- Prueba manual de cada PR en la vista previa de Vercel, en escritorio y celular, con P01 y otro perfil.

## Riesgos y plan B

| Riesgo | Plan |
| --- | --- |
| Cae la API o se acaba la capa gratuita | Respaldo Groq; si también falla, respuestas guardadas (`DEMO_OFFLINE=1` o error 429) |
| El agente inventa carreras o datos | Solo recibe datos del motor; cada `carreraId` se valida contra el CSV antes de mostrarse |
| Integración tardía | Mocks en `mocks/`; merges antes de las 13:00 y 21:00; integración a las 17:00 del martes |
| Wifi lento en la demo | Fuentes locales, perfil de ejemplo con respuesta guardada y video descargado |
