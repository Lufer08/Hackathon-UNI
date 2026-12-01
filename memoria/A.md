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

## 2026-11-30 23:15 · Computadora A · sesión 2 (cont.)
- Objetivo: T-A-03 (HU-02) y T-A-04 (HU-03)
- Hecho: `lib/motor/pesos.ts`, `lib/motor/puntaje.ts` (`puntuar`, `puntuarTodas`, `recomendar`), `lib/motor/preocupacion.ts` (costo y duración) + `tests/motor.test.ts` · commit f9c14b3 · PR #4 (base `main`, rama `hu-02-motor` creada desde `hu-01b-perfiles`).
- Resultados: P01 → C27 72, C28 72, C01 65 · P02 → C34 93, C12 87, C15 73. Los puntajes reales son más bajos que los del mock (avisado en el PR a B y C).
- Decisiones: criterios del motor en el PR #4 (intereses = coincidencias / mín(perfil, carrera); "indiferente" no resta; sin notas = neutro, respuesta a la pregunta abierta de la spec).
- Siguiente paso exacto: T-A-05 (reglas de los 6 tipos que faltan: familia, mudanza, elegir_mal, notas, no_existe_en_ciudad, indecision) y prueba de los 10 perfiles, en `hu-11-preocupacion` desde `hu-02-motor`.
- Bloqueos / necesito de otro frente: revisión de los PR #2, #3 y #4 (B). Mergear en orden #3 → #4.
- Pruebas: `npm test` ✔ (29) · typecheck ✔ · lint ✔ · build ✔
- Llamadas a Figma usadas: 0

## 2026-11-30 23:20 · Computadora A · sesión 3 (modo autónomo, bloque 1)
- Objetivo: cerrar el bloque 1 (`a-bloque-1-motor`) con T-A-05 (HU-11).
- Hecho: reglas de los 8 tipos en `lib/motor/preocupacion.ts`, diversidad de áreas para indecisión en `recomendar`, `lib/motor/pros-contras.ts` (`prosContras`, puro) y pruebas de P03 a P10 en `tests/motor.test.ts` · commit 51b6eb3. Spec de HU-11 actualizada con las reglas. Los PR #2 a #4 ya estaban en `main`; la rama `hu-11-preocupacion` se renombró a `a-bloque-1-motor` (D-012).
- Decisiones: la preocupación solo suma en carreras con algún interés en común (P08 no sube Medicina; P04 no recibe carreras ajenas). El presupuesto no da puntos (el contrato dice que es informativo y no filtra). no_existe_en_ciudad y la parte "en tu ciudad" de mudanza las responde `opcionesCerca` (bloque 2): el CSV no tiene ciudades.
- Resultados: P03 → C26, C25, C39 · P04 → C40, C20 (solo 2 carreras comparten sus intereses) · P05 → C36, C16, C35 · P06 → C32, C29, C31 · P07 → C09 · P08 → C21, C18 (sin C11) · P09 → C17, C37, C18 · P10 → C22, C19, C26 (3 áreas).
- Aviso para C: `prosContras` se importa desde `lib/motor/pros-contras` (no desde `lib/motor`, que lee archivos con fs y no va en componentes cliente).
- Siguiente paso exacto: después del merge, rama `a-bloque-2-datos` desde `main`: T-A-07 (`data/muestra/*.json` + `tests/muestra.test.ts`) y luego T-A-06 (`lib/motor/herramientas.ts` con `verCarrera`, `opcionesCerca`, `infoBecas`, `infoExtra`, `resumenPapas`).
- Bloqueos / necesito de otro frente: ninguno. B sigue pendiente de validar el mapeo de intereses (D-011).
- Pruebas: `npm test` ✔ (42) · typecheck ✔ · lint ✔ · build ✔ · los 10 perfiles ✔
- Llamadas a Figma usadas: 0

## 2026-11-30 23:35 · Computadora A · sesión 4 (modo autónomo, bloque 2)
- Objetivo: bloque 2 (`a-bloque-2-datos`): T-A-07 y T-A-06.
- Hecho: `scripts/generar-muestra.mjs` genera `data/muestra/` desde el CSV (info-carreras 40, universidades 160 = 4 por carrera, estudiantes 42, opciones-ciudad 9), `lib/motor/muestra.ts` (JSON importado, sin fs), `lib/motor/herramientas.ts`, `lib/motor/fechas.ts` y pruebas `tests/muestra.test.ts` y `tests/herramientas.test.ts` · commits 5e1e627, 9fb830b.
- Criterios de los datos ficticios: nombres "Universidad/Instituto Pública/Privada + letra", donde la letra es la ciudad (A Lima, B Arequipa, C Trujillo, D Cusco, E Piura, F Huancayo, G Iquitos, H Chiclayo, I Puno). Públicas solo si el CSV dice pensión desde S/ 0; pensiones de privadas en tramos dentro del rango del CSV. Sueldos, fechas, becas internas y descuentos inventados y marcados. Sedes fijas: C40 en Cusco (P04), C09 sin Iquitos (P07 ve Lima y la nota de mudarse), C17 y C37 en Puno (P09). Fechas ISO; en carreras sin examen `proximoExamen` es el próximo proceso de admisión. `mallaUrl` es `#malla-ficticia` (en la pantalla 06 se mostrará como malla ficticia, sin enlace real).
- Decisiones: ninguna nueva. No se tocó `lib/contratos.ts`: los tipos nuevos (`OpcionesCerca`, `ResumenPapas`, `InfoBecas`, `CiudadMuestra`) viven en `lib/motor`.
- Aviso para B: `resumenPapas(carreraId, perfil)` devuelve `puntos` y `datosClave` (listo para `DudasResponse.datosClave`); `opcionesCerca(ciudad, id).resumen` es una frase lista para el chat. Todas dan `null` con un id inválido.
- Aviso para C: `infoExtra`, `fechaLarga` y `opcionesComparadas` se pueden importar en cliente desde `lib/motor/muestra` y `lib/motor/fechas` (no desde `lib/motor`).
- Siguiente paso exacto: después del merge, rama `a-bloque-3-pantallas` desde `main`: T-A-08 (`/comparar?carrera=`, `components/comparar/`) y T-A-09 (`/estudiantes`, `components/estudiantes/`).
- Bloqueos / necesito de otro frente: ninguno. B sigue pendiente de validar el mapeo de intereses (D-011).
- Pruebas: `npm test` ✔ (60) · typecheck ✔ · lint ✔ · build ✔
- Llamadas a Figma usadas: 0
