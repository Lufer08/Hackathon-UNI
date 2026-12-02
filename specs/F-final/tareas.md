# Tareas · Fase final (rama `final`, D-019)

Estados: `[ ]` pendiente · `[~]` en curso · `[x]` hecha (hash) · `[!]` bloqueada (motivo). Cualquiera con el turno las toma en el orden de la cola (CLAUDE.md 14.2, pasos Q11 a Q19).

- [x] T-F-01 · HU-31 · Dudas como agente con herramientas y "Rumbo consultó" (Q11) · 5a8f80c · probado con Gemini: P01, P02, P04
      hecho cuando: P01 compara con C01, P02 pide algo más corto y P04 pregunta por otra ciudad usando herramientas; plan B igual
- [x] T-F-02 · HU-32 · Simulador "¿Y si…?" en Tus 3 caminos (Q12) · ef18923 · probado P01 y P04 en 1440 y 390 px
      hecho cuando: P01 sin preocupación de costo cambia sus caminos con flechas y frases del desglose; funciona en 390 px
- [x] T-F-03 · HU-33 · Caminos provisionales en la conversación (Q13) · 82a2dbd · probado con Gemini y con plan B
      hecho cuando: el panel muestra "Por ahora" desde el primer interés, con IA y sin IA
- [x] T-F-04 · HU-27 · Voz en Te conozco y Dudas (Q14) · e86685b · falta probarlo con micrófono real (paso humano)
      hecho cuando: en Chrome se dicta un mensaje; en un navegador sin soporte el botón no aparece
- [x] T-F-05 · HU-34 · Mi hoja de ruta `/caminos/[id]/ruta` (Q15) · 912aaf9 · probado P01, P04, P08, P09
      hecho cuando: P01, P08 y P09 ven pasos distintos según su preocupación; se marcan y se imprimen
- [x] T-F-06 · HU-35 · Resumen compartible `/resumen` (Q15) · probado en 390 px; compartir en celular real: paso humano
      hecho cuando: el link abre el resumen sin sesión; compartir e imprimir funcionan
- [x] T-F-07 · HU-36 · Código anónimo y panel del tutor `/tutor` (Q16) · 0ab32a9 · `/tutor?ejemplo=1` abre el aula de los 10 perfiles
      hecho cuando: los códigos de los 10 perfiles pegados juntos dan el resumen del aula y el CSV
- [x] T-F-08 · HU-37 · Página `/colegios` (Q16)
      hecho cuando: se llega desde Inicio y explica la sesión de 45 min, privacidad y costo
- [x] T-F-09 · HU-38 · Medición anónima `/api/evento`, "¿Te ayudó?" e `/impacto` (Q17) · d6e3e32 · probada sin variables; con Upstash: paso humano
      hecho cuando: sin variables no mide y no falla; con Upstash suma contadores por día
- [x] T-F-10 · HU-39 · `npm run eval` y `docs/pitch/evals.md` (Q18) · 19 de 20 con Gemini; arregló que P02 guardara "larga" al temer una carrera larga; P10 (vago a propósito) varía entre corridas
      hecho cuando: corre con claves reales y genera la tabla de casos
- [x] T-F-11 · HU-40 · Protocolo de crisis (Q18) · e1e0fb4 · la línea de ayuda queda apagada hasta que el equipo la verifique en `data/fuentes/ayuda.json`
      hecho cuando: un mensaje de riesgo recibe la respuesta fija sin depender del modelo
- [x] T-F-12 · HU-41 · Manifiesto, icono, accesibilidad y límite de uso (Q18) · e1e0fb4 · instalar en un celular real: paso humano
      hecho cuando: se puede instalar en el celular y una ráfaga de pedidos recibe 429
- [!] T-F-13 · HU-42 · Datos reales con fuente (Q19) · bloqueada: faltan las fuentes (prompt en la guía de cierre del turno 7)
      hecho cuando: cada dato real muestra fuente y fecha; lo demás sigue como ficticio
- [ ] T-F-14 · Pitch de la final: slides, video y guion con lo nuevo (Q19, con ayuda humana)
- [x] T-F-15 · HU-43 · Charla viva, no un test: prompt, plan B, opciones múltiples, "Asoma un camino", retrato y eval de estilo (Q20) · eval: 10/10 charlas y 3/3 de estilo
      dueño: C (pedido del PO) · depende de: T-F-03 · hecho cuando: el eval de estilo pasa en las 10 charlas y P01 se siente como charla en el link

## Pasos humanos de la final
- [ ] Vercel: activar las variables de entorno también para **Preview**, para que la rama `final` tenga IA en su link de prueba.
- [ ] Confirmar en las bases la fecha de la Gran Final y si se puede actualizar el link de la ronda 1.
- [ ] (HU-38) Crear una base gratuita de Upstash Redis desde Vercel → Storage y cargar `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`.
- [ ] (HU-40, HU-42) Traer las fuentes con el prompt de fuentes.
- [ ] Piloto con consentimiento (estudiantes o un colegio) y carta de interés.
