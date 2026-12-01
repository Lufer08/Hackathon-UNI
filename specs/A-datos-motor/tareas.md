# Tareas · Frente A · Luis Fernando Reyes

Estados: `[ ]` pendiente · `[~]` en curso · `[x]` hecha (hash) · `[!]` bloqueada (motivo). PR revisado por **B**.

- [x] T-A-01 · HU-01 · Leer los 2 CSV (BOM, listas con `; `) y `obtenerEtiquetas()` · 41f770a (PR #2)
      dueño: A · depende de: — · hecho cuando: `cargarCarreras()` da 40 carreras tipadas y la prueba pasa
- [x] T-A-02 · HU-01b · Normalizar P01 a P10 a `Perfil` (mapeo de intereses, preferencias y preocupaciones) y `perfilesEjemplo()` · 9827c92 (PR #3)
      dueño: A · depende de: T-A-01 · hecho cuando: los 10 perfiles validan y P01 coincide con el mock
- [x] T-A-03 · HU-02 · Motor de 4 factores con pesos configurables, desglose y motivos · f9c14b3 (PR #4)
      dueño: A · depende de: T-A-02 · hecho cuando: P01 tiene C27 en su top 3 y puntaje = suma del desglose
- [x] T-A-04 · HU-03 · Pruebas del motor con P01 y P02 (`tests/motor.test.ts`) · f9c14b3 (PR #4)
      dueño: A · depende de: T-A-03 · hecho cuando: `npm test` pasa en CI local
- [x] T-A-05 · HU-11 · Reglas de preocupación para los 8 tipos y prueba de los 10 perfiles · 51b6eb3
      dueño: A · depende de: T-A-03 · hecho cuando: cada perfil cumple su fila de la tabla de la propuesta
- [x] T-A-06 · Herramientas `verCarrera`, `infoBecas`, `infoExtra`, `resumenPapas` · HU-12 `opcionesCerca` · 9fb830b
      dueño: A · depende de: T-A-03, T-A-07 · hecho cuando: B puede importarlas desde `lib/motor` y un id inválido da `null`
- [x] T-A-07 · Datos ficticios en `data/muestra/` (info-carreras, universidades, estudiantes, opciones-ciudad) con `esFicticio: true` · 5e1e627
      dueño: A · depende de: T-A-01 · hecho cuando: `tests/muestra.test.ts` valida ids contra el CSV y la marca ficticia
- [x] T-A-08 · HU-29 · Pantalla 06 Comparar universidades funcional (chips, tabla, quitar y agregar hasta 3) · 8842d8f
      dueño: A · depende de: T-A-07 · hecho cuando: se ve como el Figma en 1440 y 390 con P01 (C27) y P02 (C12)
- [x] T-A-09 · HU-30 · Pantalla 08 Habla con un estudiante funcional (lista, agenda simulada, confirmación) · e6d3b80
      dueño: A · depende de: T-A-07 · hecho cuando: la cita queda solo en `sessionStorage` y no hay llamadas a servidor
- [x] T-A-10 · HU-20 · Generar desde el motor `docs/pitch/resultados.md` con los 10 perfiles · 49fe104
      dueño: A · depende de: T-A-05 · hecho cuando: la tabla está lista para la slide
- [x] T-A-11 · HU-21 + HU-22 · Costo por conversación y README final · 86a1a7f
      dueño: A · depende de: T-B-01 (tokens por turno) · hecho cuando: alguien de fuera lo corre siguiendo el README
