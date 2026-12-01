# Plan · Frente C

## Decisiones técnicas

- D-001: Next.js 16 + Tailwind 4. Tokens en `app/globals.css` (`@theme`), estilos de texto como utilidades (`texto-h1`, `texto-m`, `texto-etiqueta`…), fuentes locales en `app/fonts`.
- D-004: las pantallas leen el perfil y las recomendaciones de `sessionStorage` con `lib/sesion.ts` (componentes cliente); los datos de carrera e `infoExtra` se leen en el servidor con `lib/motor`.
- Next.js 16 usa `cacheComponents`: revisar `node_modules/next/dist/docs/` para `params` asíncronos, `Suspense` y caché antes de escribir páginas.
- Figma por MCP solo si falta un detalle (máximo una captura por pantalla) y se anota en `memoria/C.md`.

## Archivos

```
app/page.tsx                    # 01 Inicio
app/layout.tsx · app/globals.css · app/fonts/ · app/sistema/
app/caminos/page.tsx            # 04 Tus 3 caminos
app/caminos/[id]/page.tsx       # 05 Detalle (no la carpeta dudas/, que es de B)
components/ui/                  # sistema de diseño (+ TarjetaCamino, Desplegable, PieDePagina)
components/inicio/              # Hero, MenuPerfiles, ComoFunciona, PorQueConfiar, LlamadoFinal
components/caminos/             # AsiTeEntendi, TarjetaCamino, NotaPesos, FichaCamino, CuandoPostular, PorQue, ProsContras, Lateral
public/                         # foto del hero, favicon, imagen para redes
docs/pitch/                     # frases.md, slides (PDF), guion del video
```

## Contratos

- Consume: `Perfil`, `Recomendacion`, `InfoExtraCarrera` (contratos), `sesion` (navegador), `verCarrera` e `infoExtra` (motor de A), `GET /api/perfiles` y `POST /api/recomendar` (B).
- Produce: componentes de `components/ui` que usan A y B. Un cambio de API de un componente se avisa en `memoria/C.md` y en el PR.

## Cómo se prueba

```bash
npm run typecheck && npm run lint && npm run build
npm run dev   # /, /caminos, /caminos/C27 y /sistema en 1440 y 390 px con P01 y P04
```

Cada PR se revisa en la vista previa de Vercel desde un celular.

## Riesgos y plan B

| Riesgo | Plan |
| --- | --- |
| Vercel sin conectar a tiempo | A conecta el proyecto con su cuenta el lunes por la noche; C se agrega cuando llegue |
| El detalle crece demasiado | Prioridad: ficha y porqué → cuándo postular → lateral → pros y contras |
| Diferencias con Figma en celular | Responsive básico primero; ajustes finos al final (orden de recorte) |
