# Bitácora · Frente A · Datos, Motor y pantallas de apoyo · Luis Fernando Reyes

Solo escribe aquí la computadora A. Entradas nuevas al final, con el formato de `CLAUDE.md` (sección 9).

## 2026-11-30 22:30 · Computadora A · sesión 1 (Fase 0 del SDD)
- Objetivo: Fase 0 completa (Ricardo no disponible, la hizo A).
- Hecho: estructura del repo, CSV en `data/`, base Next.js 16 + Tailwind 4, tokens y componentes del Figma, `lib/contratos.ts` ajustado al CSV, `lib/sesion.ts`, mocks de P01, prueba de datos, specs SDD y memoria · commits 2c4a7f2, 574e874, 08c682c, 6d67f65, 903b34f y los de este PR (rama `sdd-fase-0`).
- Decisiones: D-001 a D-011.
- Siguiente paso exacto: después del merge, rama `hu-01-csv` y T-A-01 (leer CSV con BOM, `cargarCarreras()`, `obtenerEtiquetas()`).
- Bloqueos / necesito de otro frente: nada para empezar. B debe validar la tabla de mapeo de intereses (D-011).
- Pruebas: `npm test` ✔ (3) · `npm run typecheck` ✔ · `npm run lint` ✔ · `npm run build` ✔
- Llamadas a Figma usadas: 0 en esta sesión (el diseño ya estaba resumido en CLAUDE.md).
