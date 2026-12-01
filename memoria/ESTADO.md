# Estado · actualizado 2026-11-30 23:35 por A

## Qué funciona
- Base Next.js 16 + Tailwind 4 que compila (`npm run build`), con tokens y componentes del Figma en `/sistema`.
- `lib/contratos.ts`, `lib/sesion.ts`, mocks de P01 (`mocks/`) y `npm test` (3 pruebas de datos).
- Specs SDD completas en `specs/` y reparto en `specs/01-producto/tareas.md`.
- Motor real en `lib/motor` (bloque 1 de A, al mergear su PR): `cargarCarreras`, `obtenerEtiquetas`, `perfilesEjemplo`/`perfilEjemplo`, `recomendar`/`puntuarTodas` (4 factores, 8 preocupaciones) y `prosContras` (puro, usable en cliente). Los 10 perfiles reaccionan como la tabla de la propuesta (`npm test`, 42 pruebas). B y C ya pueden dejar los mocks.
- Datos ficticios y herramientas del agente (bloque 2 de A, al mergear su PR): `data/muestra/` (40 carreras con sueldo y admisión, 160 opciones, 42 estudiantes, 9 ciudades) y en `lib/motor`: `verCarrera`, `opcionesCerca`, `infoBecas`, `infoExtra`, `resumenPapas`, `opcionesComparadas`, `estudiantesGuia`, `fechaLarga`. `lib/motor/muestra.ts` y `fechas.ts` sirven en componentes cliente (sin fs).
- Desde D-012 se trabaja en modo autónomo: un prompt corto por persona (CLAUDE.md 14.1) y un PR por bloque (14.2).

## Qué falta (camino crítico)
- `/api/recomendar` y `/api/perfiles` (B: T-B-05) y menú de perfiles (C: T-C-04).
- Pantallas: 01, 04, 05 (C) · 03, 07 (B) · 06, 08 (A).
- Deploy en Vercel (T-C-01) · plan B sin API (T-B-11).

## Link desplegado
- Aún no hay. Pendiente T-C-01.

## Bloqueos
- Ricardo (C) no disponible esta noche: Luis Fernando es PO interino (D-008). Si a la mañana no hay Vercel, lo conecta A.
- Claves de Gemini y Groq: cada uno crea la suya y la pone en `.env.local` (ver `.env.example`).
- Foto del hero: exportarla del Figma a `public/` (C).

## Plan B activo
- Ninguno aún (se activa con T-B-11).
