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

## 2026-12-01 14:41 · Ricardo Sulca · turno 1 · pasos Q1, Q2 y Q3
- Objetivo: Q1 (Inicio y perfil de ejemplo), Q2 (Caminos y detalle) y Q3 (Dudas con IA).
- Hecho (todo en `main`, cada commit con las 4 verificaciones en verde):
  - T-B-05 `/api/recomendar` y `/api/perfiles` con el motor real y pruebas (d179c53).
  - T-C-02 `TarjetaCamino` en `components/caminos/` y en `/sistema` (e4e74a0).
  - T-C-03 Inicio con la foto del hero (`public/hero-estudiante.jpg`), sellos, cómo funciona, por qué confiar, llamado y pie con Beca 18 (fa13285).
  - T-C-04 menú P01–P10 (`OpcionPerfil` en `components/ui`) y T-C-05 `/caminos` con "Así te entendí", 3 tarjetas, nota de pesos y estado vacío (37fb45f).
  - T-C-06 `/caminos/[id]`: ficha, sueldo ref., cuándo postular, porqué contraído con desglose, pros y contras y lateral; id inválido → aviso (eeddab7).
  - T-B-01 `lib/agente/modelo.ts`: respaldo Gemini → Groq → plan B, 429 y 15 s por proveedor (c5ad454).
  - T-B-08 `/api/dudas` con etiquetas, `datosClave`, resumen para papás desde `resumenPapas` (sin IA) y respuesta sin IA por palabras clave si no hay modelo (fcd9d4f).
  - T-B-09 `/caminos/[id]/dudas` con chat, sugerencias, pastillas y "Copiar el resumen" (436ab94).
- Decisiones: D-014 (los CSV de `data/` van en el trazado de Vercel, `next.config.ts`) y D-015 (modelos: `gemini-3.5-flash-lite` y Groq `openai/gpt-oss-120b`; `gemini-2.5-*` da 404, `gemini-3.5-flash` daba 503 y `llama-3.3-70b-versatile` ya no existe en Groq).
- Notas para el siguiente:
  - El contenido de Inicio (textos del hero, sellos) se escribió desde la spec y la propuesta: no hubo acceso al MCP de Figma en esta computadora. Conviene compararlo con el Figma en T-C-07.
  - En el Detalle móvil, "Elegir este camino" queda al final (después de pros y contras). Revisarlo en T-C-07.
  - D-006 se respetó: en Dudas no hay sugerencia ni botón para el resumen de papás; solo sale si el estudiante lo escribe.
  - `/conversacion`, `/comparar` y `/estudiantes` todavía dan 404 (Q4 y Q6).
  - Para capturar pantallas con sesión usé un HTML temporal en `public/` que llama a las rutas y llena `sessionStorage`. No se subió.
- Siguiente paso exacto: Q4 · T-B-02 (prompt de conversación del Momento 1); luego T-B-03, T-B-04, T-B-06, T-B-07 y T-B-10.
- Bloqueos: Vercel sigue sin link (T-C-01, a mano).
- Pruebas: `npm test` ✔ (72) · typecheck ✔ · lint ✔ · build ✔ · P01 ✔ (flujo completo con Gemini) · P04 ✔ (caminos y detalle en 390 px) · P08 ✔ (dudas con cuidado) · C99 → aviso ✔
- Llamadas a Figma usadas: 0
