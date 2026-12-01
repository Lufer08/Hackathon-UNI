# Estado · actualizado 2026-11-30 23:05 por A

## Qué funciona
- Base Next.js 16 + Tailwind 4 que compila (`npm run build`), con tokens y componentes del Figma en `/sistema`.
- `lib/contratos.ts`, `lib/sesion.ts`, mocks de P01 (`mocks/`) y `npm test` (3 pruebas de datos).
- Specs SDD completas en `specs/` y reparto en `specs/01-producto/tareas.md`.
- HU-01 en `main` (PR #2): `cargarCarreras()` y `obtenerEtiquetas()` en `lib/motor`.
- Desde D-012 se trabaja en modo autónomo: un prompt corto por persona (CLAUDE.md 14.1) y un PR por bloque (14.2).

## Qué falta (camino crítico)
- Motor real (A: T-A-02 a T-A-05, bloque 1).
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
