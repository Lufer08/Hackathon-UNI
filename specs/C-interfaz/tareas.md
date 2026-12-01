# Tareas · Frente C · Ricardo Sulca

Estados: `[ ]` pendiente · `[~]` en curso · `[x]` hecha (hash) · `[!]` bloqueada (motivo). PR revisado por **A**.

- [x] T-C-00 · HU-07 (base) · Tokens, fuentes y componentes base del Figma + vitrina `/sistema` (hecho en la Fase 0)
      dueño: Fase 0 · hecho: 6d67f65
- [x] T-C-01 · HU-09 · Conectar Vercel, variables de entorno y link público · https://hackathon-uni.vercel.app (conectado a mano por el equipo; Gemini responde en producción)
      dueño: C (o A si C no llega) · depende de: merge de la Fase 0 · hecho cuando: `main` se despliega solo y abre en celular
- [x] T-C-02 · HU-07 · Revisar `components/ui` contra el Figma y crear `TarjetaCamino` (variantes 1, 2, 3) · e4e74a0
      dueño: C · depende de: — · hecho cuando: `/sistema` muestra la tarjeta igual al Figma con datos de `mocks/recomendaciones-P01.json`
- [x] T-C-03 · Pantalla 01 Inicio (navbar, hero con foto, sellos, cómo funciona, por qué confiar, llamado, pie con Beca 18) · fa13285
      dueño: C · depende de: T-C-02 · hecho cuando: se ve como el Figma en 1440 y 390
- [x] T-C-04 · HU-08 · Menú "Probar con un perfil de ejemplo" (P01 a P10) que salta a `/caminos` · 37fb45f
      dueño: C · depende de: T-C-03, T-B-05 (mock hasta entonces) · hecho cuando: P01 llega a sus 3 caminos en un clic
- [x] T-C-05 · HU-17 · Pantalla 04 Tus 3 caminos (Así te entendí, 3 tarjetas, nota de pesos) · 37fb45f
      dueño: C · depende de: T-C-02 · hecho cuando: P01 y P04 se ven bien en celular sin scroll horizontal
- [x] T-C-06 · HU-18 · Pantalla 05 Detalle (ficha, sueldo ref., cuándo postular, porqué contraído, pros y contras, lateral) · eeddab7
      dueño: C · depende de: T-C-05, T-A-06 (mock hasta entonces) · hecho cuando: `/caminos/C27` se ve como el Figma y un id inválido muestra el aviso
- [x] T-C-07 · Responsive fino de 01, 04 y 05 según "📱 Web · Móvil" (falta probar en un celular real: paso humano) · 1a52664
      dueño: C · depende de: T-C-03, T-C-05, T-C-06 · hecho cuando: revisado en un celular real
- [ ] T-C-08 · HU-10 · Consolidar 2 o 3 frases reales de entrevistas en `docs/pitch/frases.md`
      dueño: C (todos entrevistan) · depende de: — · hecho cuando: frases textuales con contexto y sin datos personales
- [~] T-C-09 · HU-25 · Slides en PDF (máx. 7 páginas) (borrador en docs/pitch/slides.pdf; faltan frases reales y revisión de los 3)
      dueño: C · depende de: T-A-10, T-B-12, T-C-08 · hecho cuando: revisadas por los 3
- [~] T-C-10 · HU-26 · Video de máximo 1 minuto con P01 de principio a fin (guion en docs/pitch/guion-video.md; el link ya funciona: falta grabarlo)
      dueño: C · depende de: HU-19 · hecho cuando: subido y enlazado en el README
- [ ] T-C-11 · HU-27 · Voz con Web Speech API en el `CampoMensaje` (Could)
      dueño: C · depende de: todas las Must a las 14:00 del martes · hecho cuando: dicta en Chrome y se oculta sin soporte
