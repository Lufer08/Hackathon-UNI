# Tareas · Índice global

El detalle (dependencias y "hecho cuando") vive en el `tareas.md` de cada frente. Aquí solo el mapa y el estado. Lo actualiza quien hace merge a `main`.

Estados: `[ ]` pendiente · `[~]` en curso · `[x]` hecha (hash) · `[!]` bloqueada.

## Fase 0 · SDD (hecha por A el lunes 30 por la noche)

- [x] T-0-01 · HU-00 · Repo, MIT, CLAUDE.md, fuentes, hook sin firmas de IA · 2c4a7f2
- [x] T-0-02 · HU-00 · CSV del sponsor en `data/` · 574e874
- [x] T-0-03 · HU-00 · Base Next.js 16 + TypeScript + Tailwind 4 + dependencias · 08c682c
- [x] T-0-04 · HU-07 (base) · Tokens, fuentes y componentes base del Figma · 6d67f65
- [x] T-0-05 · HU-00 · `lib/contratos.ts`, `lib/sesion.ts`, mocks de P01 y prueba de datos · 903b34f
- [x] T-0-06 · HU-00 · Specs SDD, memoria y CLAUDE.md actualizado (este PR)

## Avance de la cola (modo relevo, CLAUDE.md 14.2)

Lo actualiza quien termina un paso. El detalle de cada tarea (con su hash) está en el `tareas.md` de su frente.

| Paso | Estado | Tareas |
| --- | --- | --- |
| Q1 · Inicio y perfil de ejemplo | ✔ hecho | T-B-05, T-C-02, T-C-03, T-C-04 |
| Q2 · Caminos y detalle | ✔ hecho | T-C-05, T-C-06 |
| Q3 · Dudas con IA | ✔ hecho | T-B-01, T-B-08, T-B-09 |
| Q4 · Conversación | ✔ hecho | T-B-02, T-B-03, T-B-04, T-B-06, T-B-07, T-B-10 |
| Q5 · Plan B e integración | ✔ hecho: T-B-11 ✔; HU-19 ✔ en local y en https://hackathon-uni.vercel.app (10/10) | T-B-11, HU-19 |
| Q6 · Comparar y Estudiantes | ✔ hecho | T-A-08, T-A-09 |
| Q7 · Celular fino | ✔ hecho (falta probar en un celular real) | T-C-07 |
| Q8 · Cierre técnico | ✔ hecho | T-A-10, T-A-11, T-B-12 |
| Q9 · Pitch | en curso: borrador de slides (PDF), guion del video y guion del pitch listos; faltan frases reales, revisión de los 3 y grabar el video en el link | T-C-08, T-C-09, T-C-10 |
| Q10 · Voz (Could) | fuera: no estaba todo listo a las 14:00 | T-C-11 |
| Mejora aprobada · Conversación flexible | ✔ hecho | T-B-13 · HU-31 · eddea41 |

## Reparto (equitativo: 11 a 12 tareas y 2 o 3 pantallas por persona)

| Frente | Persona | Tareas | Pantallas del Figma |
| --- | --- | --- | --- |
| A · Datos, Motor y apoyo | Luis Fernando Reyes | T-A-01 a T-A-11 | 06 Comparar · 08 Habla con un estudiante |
| B · Agente IA y chats | Stiv Celio | T-B-01 a T-B-12 | 03 Te conozco · 07 Dudas |
| C · Interfaz, deploy y pitch | Ricardo Sulca | T-C-01 a T-C-11 | 01 Inicio (+02 menú) · 04 Tus 3 caminos · 05 Detalle |

## Camino crítico para la demo (P01 de punta a punta)

1. T-A-01 → T-A-02 → T-A-03 (motor real) — mientras tanto B y C usan `mocks/`.
2. T-B-05 (`/api/recomendar`, `/api/perfiles`) + T-C-04 (menú de perfiles) → P01 llega a `/caminos`.
3. T-C-05 (caminos) → T-C-06 (detalle) → T-B-09 (dudas) con T-B-08.
4. T-B-11 (plan B) y T-C-01 (deploy) antes de la integración.

## Hitos

| Hora (Lima) | Hito |
| --- | --- |
| Martes 1 · 13:00 | Primer merge del día: motor real (A), `/api/*` (B), Inicio y Caminos (C) |
| Martes 1 · 17:00 | HU-19 integración: sin mocks, los 10 perfiles en el link |
| Martes 1 · 20:00 | Congelamiento: solo correcciones; README, slides y video |
| Martes 1 · 21:00 | Último merge con cambios de producto |
| Martes 1 · 23:59 | Entrega |

## Tareas de todos

- [ ] HU-10 · Entrevistas (1 o 2 por persona; frases a C)
- [x] HU-19 · Integración real (17:00) · 10/10 perfiles en https://hackathon-uni.vercel.app (2026-12-01 17:20)
- [ ] HU-28 · Ensayos del pitch (20:00 y 22:00)
- [ ] Repo público o compartido con el jurado antes de entregar
