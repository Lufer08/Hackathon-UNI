# Spec · Frente C · Interfaz, deploy y pitch

Dueño: **Ricardo Sulca (@RicardoPee)** · también Product Owner · revisa los PR de B.
Mientras Ricardo no esté disponible, Luis Fernando actúa como PO interino (D-008).

## Contexto

C es dueño del sistema visual (tokens y componentes del Figma, ya montados en la Fase 0), del deploy y de las pantallas centrales del recorrido: Inicio, Tus 3 caminos y Detalle. También arma el pitch: entrevistas, slides y video.

## Dentro del alcance

- `components/ui` (base ya creada: Botón, Chip, Etiqueta, Progreso, Burbuja, CampoMensaje, EncabezadoApp, Logo, Icono) y su vitrina en `/sistema`.
- Pantallas 01 Inicio (con menú 02 de perfiles), 04 Tus 3 caminos y 05 Detalle, en escritorio y celular.
- Deploy en Vercel y variables de entorno.
- Entrevistas, slides, video y voz (Could).

## Fuera del alcance

Conversación y dudas (B), Comparar y Estudiantes (A), lógica del motor y del agente.

## Historias

### HU-07 · Base visual y aviso de privacidad (Must)
- Criterios:
  - Los componentes de `components/ui` replican el Figma (tokens de `app/globals.css`); C revisa y completa variantes que falten (p. ej. `TarjetaCamino`).
  - "No guardamos tus datos" visible en el encabezado de todas las pantallas del recorrido y en el inicio.
  - Se navega del momento 1 al 4 en celular.

### HU-08 · Probar con un perfil de ejemplo (Must, Figma 02)
- Criterios:
  - Bajo el botón "Probar con un perfil de ejemplo", un menú desplegable discreto con P01 a P10 (ciudad y preocupación).
  - Al elegir P01, se piden el perfil (`GET /api/perfiles?id=P01`) y los caminos (`POST /api/recomendar`), se guardan en `sessionStorage` y se salta a `/caminos`.
  - Mientras B no tenga las rutas, usa `mocks/`.

### HU-09 · Deploy en Vercel (Must)
- Criterios:
  - Proyecto conectado al repo; `main` se despliega solo y cada PR tiene vista previa.
  - Claves solo en variables de entorno de Vercel (`GOOGLE_GENERATIVE_AI_API_KEY`, `GROQ_API_KEY`, `DEMO_OFFLINE`).
  - El link abre en celular.

### Figma 01 · Inicio (`/`, Must)
- Navbar de la landing, hero con foto de estudiante (exportada del Figma a `public/`) y CTAs "Empezar a conversar" (→ `/conversacion`) y "Probar con un perfil de ejemplo" (menú 02).
- Sellos de confianza, "Cómo funciona" (4 momentos), "Por qué confiar" (no guarda datos, neutral, no inventa), llamado final, pie con Beca 18.

### HU-17 · Tus 3 caminos (Must, Figma 04, `/caminos`)
- Criterios:
  - Barra "Así te entendí" con el perfil (intereses, notas destacadas, preferencia, preocupación) y botón para corregir (vuelve a `/conversacion`).
  - 3 tarjetas de camino (número y color 1, 2, 3): puntaje /100, nombre, tipo, duración, "Opción pública" si `pensionMin` es 0, línea "Por qué: …" (del primer `motivo`), requisitos, duración, costo, sueldo referencial (de `infoExtra`, con etiqueta), salidas laborales y botones "Ver detalle" y "Tengo dudas".
  - Nota de transparencia con los pesos (50/25/15/10).
  - Se lee en celular sin scroll horizontal.
  - Si no hay perfil en `sessionStorage`, invita a conversar o a probar un perfil.

### HU-18 · Detalle del camino (Should, Figma 05, `/caminos/[id]`)
- Criterios:
  - Hero del camino, ficha (requisitos, duración, costo, salidas) y sueldo referencial con etiqueta.
  - "Cuándo postular": fecha ideal y línea de tiempo (de `infoExtra.admision`, datos ficticios).
  - "¿Por qué te lo sugiero?" contraído, con el desglose de los 4 factores al abrirse.
  - Pros y contras (de los datos del CSV y del desglose; nada inventado).
  - Lateral: "Elegir este camino" (guarda `caminoElegido` y va a dudas), "Comparar universidades" (→ `/comparar?carrera=id`), "Habla con un estudiante" (→ `/estudiantes`), "Beneficios y descuentos" (incluye Beca 18) y "Dónde estudiarlo" con etiqueta de datos ficticios.
  - Un `id` que no está en el CSV muestra "No encontramos ese camino" con enlace a `/caminos`.

### Responsive (Must)
- Todas las pantallas de C en 1440 y 390 px como en la página "📱 Web · Móvil" del Figma; áreas táctiles de 44 px; contraste AA.

### HU-10 · Entrevistas (Must, consolida C)
- 2 o 3 frases textuales reales en `docs/pitch/frases.md`, con contexto (edad, rol) y sin datos personales. Nunca inventar frases.

### HU-25 · Slides (Must)
- PDF de máximo 7 páginas: problema, solución, demo, agente (diagrama de B), resultados (tabla de A), negocio, equipo. Revisado por los 3.

### HU-26 · Video (Must)
- Máximo 1 minuto, P01 de principio a fin en el link desplegado.

### HU-27 · Voz (Could)
- Botón de voz del `CampoMensaje` con Web Speech API en Chrome; si no hay soporte, el botón no aparece. Solo si las Must están a las 14:00 del martes.

## Preguntas abiertas

| Pregunta | Dueño |
| --- | --- |
| ¿Quién conecta Vercel si Ricardo no llega a tiempo? (propuesta: Luis Fernando con su cuenta, luego se agrega a Ricardo) | C / A |
| Exportar la foto del hero desde Figma (una llamada al MCP o descarga manual) | C |
