# Alcance de la demo

Entrega objetivo: **martes 1 de diciembre, 23:59 (Lima)**. La plataforma cierra el miércoles 2 a las 04:00.

## Must (sin esto no hay demo)

- Flujo de P01 de principio a fin en el link: perfil (conversación o perfil de ejemplo) → 3 caminos con requisitos, duración, salidas y porqué → detalle → dudas con resumen para papás a pedido.
- Los 10 perfiles corren y reaccionan a su preocupación (tabla de la propuesta).
- Explicación desde el desglose; nunca carreras fuera del CSV.
- Cuidado del menor (P08) y plan B sin API.
- Responsive en celular, aviso "No guardamos tus datos", README, MIT, commits en plazo, slides, video.

## Should

- HU-12 opciones por ciudad (datos de muestra), HU-16 caso P10, HU-18 detalle completo.
- HU-29 Comparar universidades y HU-30 Habla con un estudiante: **funcionales con datos ficticios** (D-005). El comparador cambia según la carrera y deja quitar o agregar hasta 3 opciones; la agenda recorre estudiante → día → hora → pregunta → correo → permiso → confirmación, sin enviar ni guardar nada en servidor.

## Could

- HU-27 voz en Chrome (solo si todas las Must están hechas a las 14:00 del martes).

## Orden de recorte si falta tiempo

1. Voz.
2. Habla con un estudiante → se queda en lista + confirmación simulada, sin selector de horarios.
3. Comparar universidades → tabla fija de una carrera.
4. Detalles finos de móvil (basta con responsive básico).

Nunca se recorta lo Must.

## Diferencias entre la propuesta y el Figma (resueltas por el PO interino, D-008)

| Tema | Resolución |
| --- | --- |
| Comparador y descuentos (la propuesta los había descartado) | Entran con universidades genéricas y datos ficticios, etiqueta visible, sin ranking y con "Ninguna paga por aparecer" |
| Sueldo promedio | En tarjetas y detalle como "Referencial" (datos ficticios en la demo; fuente real sugerida: Ponte en Carrera). No va en la tabla comparativa; ahí va la malla curricular |
| Resumen para papás | Respuesta del chat cuando el estudiante lo pide; sin botón proactivo y sin WhatsApp (D-006) |
| Porqué de la recomendación | En la UI, una línea y un desplegable; el agente lo explica completo en el chat cuando se le pregunta |
| Agenda vs "No guardamos tus datos" | Simulada: la cita vive solo en el navegador y no se envía correo |
| "Cómo financiarlo" | Pasa a "Beneficios y descuentos" e incluye Beca 18 |
