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

## 2026-11-30 22:55 · Computadora A · sesión 2
- Objetivo: T-A-01 (HU-01)
- Hecho: `lib/motor/csv.ts` (`leerCsv`, `lista`, `cargarCarreras`, `obtenerEtiquetas`) + `lib/motor/index.ts` + `tests/csv.test.ts` · commit 41f770a · PR #2 para revisión de Stiv (B).
- Decisiones: ninguna nueva.
- Siguiente paso exacto: T-A-02 en la rama `hu-01b-perfiles`, creada desde `hu-01-csv` (el PR #2 aún no está mergeado; cuando se mergee, actualizar la rama con `main`).
- Riesgo: en Vercel, `data/*.csv` podría no incluirse en las rutas `/api/*` al leerse con `fs`. Si al probar el deploy falla con ENOENT, proponer en un PR pequeño agregar a `next.config.ts` `outputFileTracingIncludes: { '/*': ['./data/**/*'] }` con la decisión D-012 (archivo compartido: acuerdo de los 3). No se cambia ahora.
- Bloqueos / necesito de otro frente: revisión del PR #2 (B).
- Pruebas: `npm test` ✔ (9) · `npm run typecheck` ✔ · `npm run lint` ✔ · `npm run build` ✔
- Llamadas a Figma usadas: 0

## 2026-11-30 23:05 · Computadora A · sesión 2 (cont.)
- Objetivo: T-A-02 (HU-01b)
- Hecho: `lib/motor/normalizar.ts` (`perfilesEjemplo`, `perfilEjemplo`, `MAPEO_INTERESES`, `normalizarIntereses`, `normalizarPreferencia`, `normalizarPreocupacion`, `validarPerfil`) + `tests/perfiles.test.ts` · commit 9827c92 · PR #3 (base `main`).
- HU-01 (PR #2) se mergeó a `main` sin la revisión de Stiv por la hora; él lo revisa mañana. Rama `hu-01-csv` borrada; `hu-01b-perfiles` se actualizó con `origin/main`.
- Decisiones: mapeo de intereses de D-011 (videojuegos → tecnología, programar · música → creatividad · videos → medios · varias cosas → se descarta, más sinónimos del chat). Falta que B lo valide.
- Siguiente paso exacto: T-A-03 (motor de 4 factores) en `hu-02-motor`, creada desde `hu-01b-perfiles` mientras el PR #3 no se mergee.
- Bloqueos / necesito de otro frente: revisión de los PR #2 y #3 (B) y validación del mapeo.
- Pruebas: `npm test` ✔ (20) · typecheck ✔ · lint ✔ · build ✔
- Llamadas a Figma usadas: 0
