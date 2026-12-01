# Constitución · Rumbo

Principios que ninguna spec, tarea o línea de código puede romper. Vienen de la propuesta (`docs/fuentes/propuesta.md`) y de las reglas de `CLAUDE.md`.

## Del producto

1. **No decide por el estudiante.** Orienta, muestra opciones y da pasos para explorar. Nunca da órdenes ("debes estudiar…").
2. **Es neutral.** Ninguna universidad ni instituto paga por aparecer. No hay ranking de "la mejor universidad". Las pantallas con universidades usan nombres genéricos y datos ficticios.
3. **No inventa.** Solo recomienda carreras de `data/manantial-carreras.csv`. Todo dato que no venga del CSV se muestra con su etiqueta: Referencial, Datos de muestra, Datos ficticios o No lo sé. Si el agente no sabe algo, lo dice y sugiere a quién preguntar.
4. **Explica el porqué.** Cada recomendación sale de un desglose con 4 factores (intereses 50, notas 25, preferencias 15, preocupación 10) y cada frase de la explicación sale de un factor.
5. **Cuida al menor.** No guarda datos personales en servidor (solo `sessionStorage` del navegador). Si detecta angustia o presión familiar, responde con cuidado y sugiere al tutor o al psicólogo del colegio. Solo perfiles ficticios.
6. **Responde a lo que le preocupa**, no solo a lo que le gusta: la preocupación del perfil cambia el resultado.

## Del diseño

7. **Se replica el Figma**, no se inventa: https://www.figma.com/design/E314wzK5jSbGiPDoIcJpqU. Colores, tipografías, componentes y pantallas salen de ahí (resumen en `CLAUDE.md`, sección 8). Los textos de ejemplo del Figma (nombres de carreras, puntajes) son ilustrativos: en la web los datos vienen del CSV y del motor.
8. **Todo en español**, responsive (escritorio 1440 y celular 390), áreas táctiles de 44 px o más y contraste AA.

## Del equipo

9. **Spec primero, código después.** Un cambio de comportamiento que no está en `specs/` se propone, se aprueba y recién se programa.
10. **Cada carpeta tiene un dueño.** Nadie edita la carpeta de otro frente. Lo compartido (`lib/contratos.ts`, `lib/sesion.ts`, `package.json`, `next.config.ts`) cambia solo con acuerdo de los 3, registrado en `memoria/DECISIONES.md`.
11. **Sin coautoría de IA** en commits ni PRs. Cada commit sale a nombre de quien lo hace.
12. **`main` siempre funciona.** Se integra temprano y seguido; nunca force push a `main`.
