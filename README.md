# Hackathon-UNI · Rumbo

Orientador vocacional con IA para estudiantes de secundaria: conversa con el estudiante, le muestra 3 caminos reales con el porqué de cada uno y lo acompaña con sus dudas después de elegir. Proyecto del equipo **@ALTOKE** para el track Manantial (IA y Educación).

> Estado: preparación. El SDD (Spec-Driven Development) se arma en la Fase 0; ver `CLAUDE.md`.

## Equipo

| Frente | Persona | Rol Scrum |
| --- | --- | --- |
| A · Datos y Motor | Luis Fernando Reyes ([@Lufer08](https://github.com/Lufer08)) | Scrum Master |
| B · Agente IA | Stiv Celio ([@Body124235](https://github.com/Body124235)) | — |
| C · Interfaz y Pitch | Ricardo Sulca ([@RicardoPee](https://github.com/RicardoPee)) | Product Owner |

## Cómo trabajamos

- `CLAUDE.md`: prompt del agente, reglas, separación por frentes y protocolo de memoria. Claude Code lo lee al abrir el repo.
- `docs/fuentes/`: propuesta y plan Scrum (fuentes de verdad, no se editan).
- `data/`: los 2 CSV del sponsor.
- `specs/` y `memoria/`: se crean en la Fase 0.
- Diseño en Figma: https://www.figma.com/design/E314wzK5jSbGiPDoIcJpqU

## Primeros pasos en cada computadora

```bash
git clone https://github.com/Lufer08/Hackathon-UNI.git
cd Hackathon-UNI
git config user.name "Tu nombre"
git config user.email "el-correo-de-tu-github"
git config core.hooksPath .githooks
claude
```

Luego pega el prompt de arranque de tu frente (sección 14 de `CLAUDE.md`).

## Licencia

[MIT](LICENSE)
