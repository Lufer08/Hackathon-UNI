# Estado · actualizado 2026-11-30 22:30 por A (Fase 0)

## Qué funciona
- Base Next.js 16 + Tailwind 4 que compila (`npm run build`), con tokens y componentes del Figma en `/sistema`.
- `lib/contratos.ts`, `lib/sesion.ts`, mocks de P01 (`mocks/`) y `npm test` (3 pruebas de datos).
- Specs SDD completas en `specs/` y reparto en `specs/01-producto/tareas.md`.

## Qué falta (camino crítico)
- Motor real (A: T-A-01 a T-A-03).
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
