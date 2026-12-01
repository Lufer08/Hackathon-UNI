# Spec · Frente A · Datos, Motor y pantallas de apoyo

Dueño: **Luis Fernando Reyes (@Lufer08)** · también Scrum Master · revisa los PR de C.

## Contexto

El motor es el corazón confiable de Rumbo: funciones puras en TypeScript que leen los CSV del sponsor y devuelven caminos con un puntaje explicable. Ningún dato sale de la IA: el agente (B) y las pantallas (C) solo muestran lo que el motor entrega. Además, A construye las dos pantallas de apoyo del Figma (06 Comparar y 08 Habla con un estudiante) con datos ficticios.

## Dentro del alcance

- Carga de `data/manantial-carreras.csv` y `data/manantial-perfiles.csv` (con BOM y separador `; ` dentro de las celdas).
- Lista cerrada de etiquetas de intereses y normalización de los perfiles de ejemplo.
- Motor de puntaje con 4 factores y pesos configurables, desglose y motivos.
- Factor preocupación para los 8 tipos.
- Funciones que usa el agente como herramientas.
- Datos ficticios en `data/muestra/` y pantallas 06 y 08 funcionales.
- Tabla de resultados de los 10 perfiles, costo por conversación, README.

## Fuera del alcance

Prompts y llamadas al modelo (B), pantallas 01, 04, 05 (C) y 03, 07 (B), cualquier dato real de universidades o estudiantes.

## Historias

### HU-01 · Cargar los CSV y la lista cerrada de etiquetas (Must)
- Como equipo, quiero leer los 2 CSV una sola vez para que todos usemos los mismos datos.
- Criterios:
  - Dado el CSV de carreras, cuando llamo `cargarCarreras()`, entonces obtengo 40 `Carrera` con listas separadas (requisitos, cursos, intereses, salidas) y números en duración y pensiones.
  - Dado el CSV, cuando llamo `obtenerEtiquetas()`, entonces obtengo las etiquetas únicas de `intereses_afines`, sin duplicados ni espacios.
- Contratos: `Carrera`. Pruebas: conteo 40, C27 es "Programa técnico" de 3 años.

### HU-01b · Normalizar los perfiles de ejemplo (Must)
- Como equipo, quiero que P01 a P10 lleguen al motor como `Perfil` válido.
- Criterios:
  - Dado un interés del perfil que no está en la lista cerrada (videojuegos, música, videos, varias cosas, etc.), entonces se mapea a etiquetas existentes con una tabla explícita en `lib/motor/normalizar.ts` o se descarta; nunca se inventa una etiqueta.
  - Dado el texto de preferencia y preocupación del CSV, entonces se convierte a `preferencias` y `preocupaciones` del contrato y se conserva el texto original en `preferenciaTexto` y `preocupacionTexto`.
  - `perfilEjemplo('P01')` coincide con `mocks/perfil-P01.json`.

### HU-02 · Motor de puntaje con desglose (Must)
- Como estudiante, quiero que cada camino tenga un porqué medible para confiar en la recomendación.
- Criterios:
  - Pesos por defecto: intereses 50, notas 25 (AD=4, A=3, B=2, C=1, sobre los cursos relacionados de la carrera), preferencias 15, preocupación 10. Configurables por parámetro.
  - `recomendar(perfil)` devuelve `Recomendacion[]` ordenadas, `puntaje` entero de 0 a 100 igual a la suma del desglose.
  - `motivos` son hechos verificables ("interés 'programar' coincide", "AD en Matemática", "dura 3 años, como prefieres", "pensión desde S/ 0"), nunca adjetivos.
  - P01 tiene Desarrollo de Software (C27) en su top 3.
- Pruebas: P01 y P02.

### HU-03 · Pruebas del motor (Must)
- `npm test` pasa con P01 y P02 desde el primer PR, y con los 10 perfiles cuando esté HU-11.

### HU-11 · Factor preocupación para los 8 tipos (Must)
- Criterios (tabla de la propuesta):
  - P01 costo → incluye C27. P02 duración → compara C12 Enfermería con C34 Enfermería Técnica en su top 3.
  - P03 familia → sube carreras creativas con salidas laborales claras. P04 mudanza → prioriza opciones de su ciudad.
  - P05 elegir_mal → el motor marca pros y contras. P06 notas → destaca AD en Educación para el Trabajo y técnicos sin examen.
  - P07 no_existe_en_ciudad → `opcionesCerca` dice dónde se estudia. P08 familia → no sube Medicina por la presión.
  - P09 costo → prioriza pensión desde 0 y Beca 18. P10 indecisión → resultado variado, sin forzar.
- Reglas (`lib/motor/preocupacion.ts`, solo columnas del CSV):
  - La preocupación solo suma en carreras con al menos un interés en común: ordena lo que le gusta, no lo reemplaza (por eso P08 no sube Medicina).
  - costo: pensión desde S/ 0 · duracion: 3 años o menos · familia: muestra las salidas laborales "para contar en casa" · mudanza y elegir_mal: mitad por 3 años o menos y mitad por pensión desde S/ 0 · notas: sin examen de admisión = completo, evaluación de ingreso o prueba de aptitud = la mitad.
  - no_existe_en_ciudad y la parte "en su ciudad" de mudanza: el CSV no tiene ciudades; las responde `opcionesCerca` (HU-12, datos ficticios). Sin puntos en el motor.
  - indecision: sin puntos; `recomendar` elige el top 3 de áreas distintas.
  - Pros y contras: `prosContras(recomendacion)` (función pura, usable en cliente) los arma con los datos del CSV y el desglose; la usa la pantalla 05 y responde a P05.
- Prueba por perfil en `tests/motor.test.ts`.

### HU-12 · Opciones por ciudad (Should)
- `opcionesCerca(ciudad, carreraId)` responde para las 10 ciudades de los perfiles con datos de `data/muestra/opciones-ciudad.json`, etiquetados `esFicticio: true`.

### Herramientas del agente (Must, las usa B)
- `verCarrera(id)`, `infoBecas()` (Beca 18 con texto referencial y enlace a PRONABEC), `infoExtra(carreraId)` (sueldo referencial, fechas de admisión, beneficios; ficticios) y `resumenPapas(carreraId, perfil)` que arma duración, costo, en qué se trabaja y Beca 18 solo con datos del CSV y `infoExtra`.
- Un `carreraId` que no existe devuelve `null`, nunca un error sin controlar.

### HU-29 · Comparar universidades (Should, Figma 06, datos ficticios)
- Como estudiante, quiero comparar hasta 3 opciones donde se estudia mi carrera para decidir con información.
- Criterios:
  - Dado `/comparar?carrera=C27`, entonces veo chips con mis carreras (las del top 3 en `sessionStorage`, o todas si no hay) y una tabla de hasta 3 opciones genéricas ("Instituto Público A") con pensión, duración, próximo examen, fecha ideal, otras formas de ingreso, becas, descuentos, otros beneficios y enlace a la malla.
  - Puedo quitar una opción y agregar otra de la lista de esa carrera (máximo 3).
  - Siempre se ven la etiqueta "Datos ficticios", "Ninguna paga por aparecer" y ningún orden de ranking.
  - Sin sueldo en la tabla.
- Contratos: `OpcionComparada`. Pruebas: P01 (C27) y P02 (C12).

### HU-30 · Habla con un estudiante (Should, Figma 08, datos ficticios)
- Como estudiante, quiero hablar con alguien que ya estudia la carrera para entender el día a día.
- Criterios:
  - Dado `/estudiantes`, entonces veo estudiantes ficticios de 5.° ciclo o más, filtrados por la carrera elegida si existe, con alias, ciclo, institución genérica, frase y temas.
  - El panel de agenda pide día, hora, pregunta, correo del papá, mamá o tutor y casilla de permiso; el botón se habilita solo con todo completo.
  - Al confirmar, la cita se guarda solo en `sessionStorage` (`guardarCita`) y se muestra la confirmación "simulada para la demo"; no se envía ningún correo ni se llama a ningún servidor.
  - Nota de seguridad visible (videollamada de 20 minutos, con permiso del adulto responsable).
- Contratos: `EstudianteGuia`, `Cita`.

### HU-20 · Tabla de resultados (Must)
- `docs/pitch/resultados.md` con el top 3 y la reacción a la preocupación de los 10 perfiles, generada desde el motor (un script en `scripts/` o una prueba de Vitest que escriba el archivo; sin dependencias nuevas sin decisión).

### HU-21 · Costo por conversación (Must)
- Cifra en soles por conversación con sus supuestos (tokens por turno, precio de la capa gratuita y de pago, tipo de cambio de la fecha).

### HU-22 · README final (Must)
- Alguien de fuera lo clona y lo corre siguiendo los pasos; explica arquitectura, datos ficticios, plan B y licencia.

## Preguntas abiertas

| Pregunta | Dueño |
| --- | --- |
| ¿Cómo puntúa "notas" una carrera sin cursos relacionados en el CSV? (propuesta: promedio general) | A |
| Tabla de mapeo de intereses fuera de la lista (videojuegos → programar/tecnología, etc.): validar con B | A + B |
