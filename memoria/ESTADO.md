# Estado · actualizado 2026-12-01 14:41 por Ricardo Sulca

## Qué funciona
- Base Next.js 16 + Tailwind 4 que compila (`npm run build`), con tokens y componentes del Figma en `/sistema`.
- `lib/contratos.ts`, `lib/sesion.ts`, mocks de P01 (`mocks/`) y `npm test` (3 pruebas de datos).
- Specs SDD completas en `specs/` y reparto en `specs/01-producto/tareas.md`.
- Motor real en `lib/motor` (bloque 1 de A, al mergear su PR): `cargarCarreras`, `obtenerEtiquetas`, `perfilesEjemplo`/`perfilEjemplo`, `recomendar`/`puntuarTodas` (4 factores, 8 preocupaciones) y `prosContras` (puro, usable en cliente). Los 10 perfiles reaccionan como la tabla de la propuesta (`npm test`, 42 pruebas). B y C ya pueden dejar los mocks.
- Datos ficticios y herramientas del agente (bloque 2 de A, al mergear su PR): `data/muestra/` (40 carreras con sueldo y admisión, 160 opciones, 42 estudiantes, 9 ciudades) y en `lib/motor`: `verCarrera`, `opcionesCerca`, `infoBecas`, `infoExtra`, `resumenPapas`, `opcionesComparadas`, `estudiantesGuia`, `fechaLarga`. `lib/motor/muestra.ts` y `fechas.ts` sirven en componentes cliente (sin fs).
- **Flujo Must de P01 en local (Q1 a Q3):** Inicio con menú P01–P10 → `/caminos` (3 tarjetas) → `/caminos/[id]` (detalle) → `/caminos/[id]/dudas` (chat con IA y resumen para papás a pedido). Rutas `/api/perfiles`, `/api/recomendar` y `/api/dudas`. IA: Gemini 3.5 Flash Lite → Groq gpt-oss-120b → respuesta sin IA (D-015).
- Desde D-013 se trabaja en **modo relevo**: una cola para todo el equipo (CLAUDE.md 14.2), un turno a la vez (`memoria/TURNO.md`) y commits directos a `main`.

## Qué falta
- Q4 a Q10 (CLAUDE.md 14.2). Lo siguiente es Q4: pantalla 03 Te conozco (`/conversacion`, hoy 404) con `/api/chat`.
- `/comparar` y `/estudiantes` dan 404 hasta Q6.
- Deploy en Vercel (T-C-01, a mano).

## Link desplegado
- Aún no hay. Pendiente T-C-01.

## Bloqueos
- Vercel: lo conecta Luis Fernando con su cuenta (dueño del repo).
- Claves de Gemini y Groq: cada uno crea la suya y la pone en `.env.local` (ver `.env.example`).

## Plan B activo
- Parcial: `/api/recomendar` no usa IA; `/api/dudas` responde sin IA (palabras clave + datos del CSV) con `DEMO_OFFLINE=1` o si fallan ambos proveedores. Falta `/api/chat` (T-B-11).
