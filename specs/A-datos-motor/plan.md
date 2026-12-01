# Plan · Frente A

## Decisiones técnicas

- D-001 stack, D-003 `papaparse` y `vitest`, D-005 datos ficticios.
- El motor es **solo servidor** (`import 'server-only'` no hace falta: basta con no importarlo desde componentes `'use client'`). Lee los CSV con `fs` desde `process.cwd()/data` y guarda el resultado en memoria del módulo.
- Pesos en `lib/motor/pesos.ts` (`PESOS_POR_DEFECTO`), sobreescribibles por parámetro de `recomendar`.
- Pantallas 06 y 08: server component que lee los datos con el motor y un componente cliente para la interacción (quitar/agregar opción, agenda). Estilos solo con los tokens y componentes de `components/ui` (se piden cambios a C si falta algo).

## Archivos

```
lib/motor/
  index.ts            # API pública (lo que importan B y C)
  csv.ts              # lectura y parseo (BOM, '; ')
  normalizar.ts       # perfiles del CSV → Perfil; mapeo de intereses
  pesos.ts
  puntaje.ts          # 4 factores + motivos
  preocupacion.ts     # reglas de los 8 tipos
  herramientas.ts     # verCarrera, opcionesCerca, infoBecas, infoExtra, resumenPapas
  muestra.ts          # data/muestra/*.json importados (sin fs, usable en cliente): infoExtra, opcionesComparadas, estudiantesGuia
  fechas.ts           # fechaLarga(iso), pura
scripts/generar-muestra.mjs   # genera data/muestra/ desde el CSV (determinista)
data/muestra/
  info-carreras.json  # InfoExtraCarrera[] para las 40 carreras (esFicticio: true)
  universidades.json  # OpcionComparada[] (3 a 4 por carrera, nombres genéricos)
  estudiantes.json    # EstudianteGuia[] (al menos 1 por carrera del top de los 10 perfiles)
  opciones-ciudad.json
app/comparar/page.tsx · components/comparar/*
app/estudiantes/page.tsx · components/estudiantes/*
tests/motor.test.ts · tests/muestra.test.ts
scripts/resultados.ts (o tests/resultados.test.ts) → docs/pitch/resultados.md
README.md
```

## Contratos

- Consume: `Perfil`, `Nota`, `Preocupacion` de `lib/contratos.ts`.
- Produce: `Carrera`, `Recomendacion`, `InfoExtraCarrera`, `OpcionComparada`, `EstudianteGuia`; usa `guardarCita`/`leerCita` de `lib/sesion.ts`.
- Si hace falta un campo nuevo en el contrato: PR pequeño a `lib/contratos.ts` + decisión en `memoria/DECISIONES.md` con OK de B y C.

## Cómo se prueba

```bash
npm test                 # motor + datos de muestra
npm run typecheck && npm run lint && npm run build
npm run dev              # /comparar?carrera=C27 y /estudiantes en 1440 y 390 px
```

Perfiles: P01 y P02 siempre; los 10 cuando esté HU-11.

## Riesgos y plan B

| Riesgo | Plan |
| --- | --- |
| Un perfil no reacciona como la tabla de la propuesta | Ajustar reglas de `preocupacion.ts` y pesos; documentar la regla en `resultados.md` |
| Falta de tiempo en 06 y 08 | Orden de recorte de `alcance-demo.md` (06 → tabla fija, 08 → lista + confirmación) |
| Los datos ficticios parezcan reales | Etiqueta "Datos ficticios" en cada bloque y nombres genéricos; ninguna universidad real |
