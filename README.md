# Hackathon-UNI · Rumbo

Orientador vocacional con IA para estudiantes de secundaria: conversa con el estudiante, le muestra 3 caminos reales con el porqué de cada uno y lo acompaña con sus dudas después de elegir. Proyecto del equipo **@ALTOKE** para el track Manantial (IA y Educación).

> Estado: Fase 0 lista (specs, memoria, base visual, contratos y mocks). En construcción. El README final llega con HU-22.

## Equipo

| Frente | Persona | Rol Scrum |
| --- | --- | --- |
| A · Datos, Motor, Comparar y Estudiantes | Luis Fernando Reyes ([@Lufer08](https://github.com/Lufer08)) | Scrum Master |
| B · Agente IA, Conversación y Dudas | Stiv Celio ([@Body124235](https://github.com/Body124235)) | — |
| C · Inicio, Caminos, Detalle, deploy y pitch | Ricardo Sulca ([@RicardoPee](https://github.com/RicardoPee)) | Product Owner |

## Cómo trabajamos

- `CLAUDE.md`: prompt del agente, reglas, separación por frentes y protocolo de memoria. Claude Code lo lee al abrir el repo.
- `docs/fuentes/`: propuesta y plan Scrum (fuentes de verdad, no se editan).
- `data/`: los 2 CSV del sponsor (y luego `data/muestra/` con datos ficticios).
- `specs/`: el SDD (constitución, producto y un spec, plan y tareas por frente).
- `memoria/`: estado, decisiones y bitácora de cada frente, para que cada sesión de Claude continúe sin perder contexto.
- Diseño en Figma: https://www.figma.com/design/E314wzK5jSbGiPDoIcJpqU

## Primeros pasos en cada computadora

```bash
git clone https://github.com/Lufer08/Hackathon-UNI.git
cd Hackathon-UNI
git config user.name "Tu nombre"
git config user.email "el-correo-de-tu-github"
git config core.hooksPath .githooks
npm install
cp .env.example .env.local   # y poner las claves gratuitas de Gemini y Groq
npm run dev                  # http://localhost:3000/sistema
claude
```

Luego pega el prompt de arranque de tu frente (sección 14 de `CLAUDE.md`).

## Comandos

`npm run dev` · `npm test` · `npm run typecheck` · `npm run lint` · `npm run build`

## Licencia

[MIT](LICENSE)
