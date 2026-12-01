# Bitácora del equipo · modo relevo (D-013)

Una entrada por turno, de cualquier persona. Lo más nuevo va al final. Formato en `CLAUDE.md`, sección 9.
La historia de la primera noche (Fase 0 y bloques 1 y 2 del motor) está en `memoria/A.md`; `B.md` y `C.md` quedan como punto de partida y ya no se escriben.

## 2026-12-01 09:00 · Luis Fernando Reyes · cambio a modo relevo
- Hecho hasta ahora (todo en `main`):
  - Fase 0.
  - Motor completo: `lib/motor` con `recomendar`, `perfilEjemplo`, `prosContras` y las reglas de las 8 preocupaciones.
  - Datos ficticios en `data/muestra/` y herramientas del agente (`verCarrera`, `opcionesCerca`, `infoBecas`, `infoExtra`, `resumenPapas`, `opcionesComparadas`, `estudiantesGuia`).
  - Tareas T-A-01 a T-A-07.
- Decisión: D-013. Una sola cola para todo el equipo (CLAUDE.md 14.2) y un turno a la vez. Commits directos a `main` con las 4 verificaciones en verde.
- Siguiente paso exacto: Q1 · T-B-05 (`/api/recomendar` y `/api/perfiles`, sin IA), luego T-C-02 (`TarjetaCamino`), T-C-03 (Inicio) y T-C-04 (menú de perfiles de ejemplo).
- Bloqueos:
  - Vercel sin conectar: lo hace Luis Fernando a mano (T-C-01).
  - Falta la foto del hero en `public/hero-estudiante.jpg`. Si no está, la pantalla de Inicio usa un espacio reservado con el mismo tamaño y la foto se agrega después.
- Pruebas: `npm test` ✔ · typecheck ✔ · lint ✔ · build ✔
