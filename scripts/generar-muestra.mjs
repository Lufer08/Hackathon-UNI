// Genera los datos ficticios de data/muestra/ a partir del CSV de carreras (T-A-07, D-005).
// Uso: node scripts/generar-muestra.mjs
// Todo registro lleva esFicticio: true. Nombres genéricos, sin ranking: el orden de las opciones no es una calificación.
// Las pensiones salen del rango referencial del CSV; sueldos, fechas, becas internas y descuentos son inventados para la demo.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import Papa from "papaparse";

const raiz = join(import.meta.dirname, "..");
const texto = readFileSync(join(raiz, "data", "manantial-carreras.csv"), "utf8").replace(/^﻿/, "");
const lista = (celda) =>
  (celda ?? "")
    .split(";")
    .map((v) => v.trim())
    .filter(Boolean);
const carreras = Papa.parse(texto, { header: true, skipEmptyLines: true }).data.map((f) => ({
  id: f.id,
  nombre: f.nombre,
  tecnico: f.tipo === "Programa técnico",
  area: f.area,
  anios: Number(f.duracion_anios),
  min: Number(f.pension_mensual_min_soles_ref),
  max: Number(f.pension_mensual_max_soles_ref),
  requisitos: lista(f.requisitos),
  cursos: lista(f.cursos_relacionados),
  salidas: lista(f.salidas_laborales),
}));

// Las 9 ciudades de los perfiles P01 a P10. Cada ciudad tiene una letra fija: "Universidad Pública B" siempre está en Arequipa.
const CIUDADES = [
  { ciudad: "Lima", region: "Lima", cercanas: ["Huancayo", "Trujillo"] },
  { ciudad: "Arequipa", region: "Arequipa", cercanas: ["Puno", "Cusco"] },
  { ciudad: "Trujillo", region: "La Libertad", cercanas: ["Chiclayo", "Lima"] },
  { ciudad: "Cusco", region: "Cusco", cercanas: ["Puno", "Arequipa"] },
  { ciudad: "Piura", region: "Piura", cercanas: ["Chiclayo", "Trujillo"] },
  { ciudad: "Huancayo", region: "Junín", cercanas: ["Lima"] },
  {
    ciudad: "Iquitos",
    region: "Loreto",
    cercanas: ["Lima"],
    nota: "Iquitos se conecta con el resto del país por avión o por río: estudiar fuera implica mudarse.",
  },
  { ciudad: "Chiclayo", region: "Lambayeque", cercanas: ["Trujillo", "Piura"] },
  { ciudad: "Puno", region: "Puno", cercanas: ["Arequipa", "Cusco"] },
];
const LETRA = Object.fromEntries(CIUDADES.map((c, i) => [c.ciudad, "ABCDEFGHI"[i]]));

// Sedes fijas para que los perfiles de la tabla de la propuesta se puedan mostrar:
// P04 (Cusco) tiene Turismo en su ciudad, P07 (Iquitos) no tiene Ingeniería Ambiental y ve dónde se estudia,
// P09 (Puno) tiene Contabilidad pública en su ciudad.
const SEDES_FIJAS = {
  C09: ["Lima", "Arequipa", "Trujillo", "Huancayo"],
  C40: ["Lima", "Cusco", "Arequipa", "Puno"],
  C17: ["Lima", "Puno", "Arequipa", "Trujillo"],
  C37: ["Lima", "Puno", "Cusco", "Chiclayo"],
};

function sedes(c, i) {
  if (SEDES_FIJAS[c.id]) return SEDES_FIJAS[c.id];
  const otras = CIUDADES.slice(1).map((x) => x.ciudad);
  const elegidas = ["Lima"];
  for (let k = 0; elegidas.length < 4; k++) {
    const ciudad = otras[(i * 3 + k) % otras.length];
    if (!elegidas.includes(ciudad)) elegidas.push(ciudad);
  }
  return elegidas;
}

const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const redondear = (n) => Math.round(n / 50) * 50;
const fecha = (anio, mes, dia) => `${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
/** Resta días a una fecha ISO. */
function antes(iso, dias) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - dias);
  return d.toISOString().slice(0, 10);
}

/** Rangos de pensión de las privadas: tramos dentro del rango referencial del CSV. */
function rangosPrivadas(c, cuantas) {
  const desde = c.min > 0 ? c.min : redondear(c.max * 0.45);
  const paso = (c.max - desde) / cuantas;
  return Array.from({ length: cuantas }, (_, k) => {
    const a = k === 0 ? desde : redondear(desde + paso * k);
    const b = k === cuantas - 1 ? c.max : redondear(desde + paso * (k + 1));
    return `S/ ${miles(a)} – ${miles(b)} al mes`;
  });
}

const sinExamen = (c) => !c.requisitos.some((r) => /examen de admisión|evaluación de ingreso/i.test(r));

/** Sueldo referencial de los primeros años (ficticio para la demo, D-005). */
function sueldo(c) {
  if (c.id === "C11") return { min: 3500, max: 6000 };
  const universidad = {
    Tecnología: [2500, 4500],
    Ingeniería: [2500, 4200],
    Salud: [2000, 3800],
    Negocios: [1800, 3500],
    "Sociales y comunicación": [1600, 3000],
    "Arte y diseño": [1500, 3000],
  };
  const tecnico = {
    Tecnología: [1500, 2800],
    Industria: [1500, 2700],
    Salud: [1200, 2000],
    Servicios: [1200, 2200],
    Negocios: [1200, 2200],
    "Arte y diseño": [1300, 2400],
  };
  const [min, max] = (c.tecnico ? tecnico : universidad)[c.area];
  return { min, max };
}

const NOMBRES = [
  "Valeria", "Diego", "Camila", "Joaquín", "Lucía", "Mateo", "Ariana", "Sebastián", "Fernanda", "Renzo",
  "Daniela", "Piero", "Ximena", "Gabriel", "Milagros", "Andrés", "Rosa", "Bruno", "Alessandra", "Jhon",
  "Kiara", "Luis", "Nicole", "Franco", "Melany", "Rodrigo", "Abigail", "Kevin", "Antonella", "Jesús",
  "Mariana", "Christian", "Yuliana", "Marco", "Brenda", "Josué", "Andrea", "Iván", "Flor", "Álvaro",
  "Gianella", "Raúl",
];
const INICIALES = "RQMHCTVLSPAGFDZ";
const HORAS = [["16:00", "17:00"], ["18:00", "19:30"], ["10:00", "15:00", "18:30"]];

function estudiante(c, opcion, n) {
  const salida = c.salidas[n % c.salidas.length].toLowerCase();
  const curso = c.cursos[0] ?? "los primeros cursos";
  const frases = [
    `Al inicio ${curso} me costaba, pero ahora hago prácticas en ${salida} y todo tiene sentido.`,
    `Lo que más me gusta es que desde los primeros ciclos ves para qué sirve: yo ya apoyo en ${salida}.`,
    `Antes de entrar no sabía que se podía trabajar en ${salida}. Te cuento cómo es un día normal.`,
    `Me organizo para estudiar y trabajar a la vez. Si te preocupa el tiempo o el costo, pregúntame.`,
  ];
  const maxCiclo = c.anios * 2;
  return {
    esFicticio: true,
    id: `E${String(n + 1).padStart(2, "0")}`,
    alias: `${NOMBRES[n]} ${INICIALES[n % INICIALES.length]}.`,
    ciclo: Math.min(5 + (n % 5), maxCiclo),
    universidad: opcion.nombre,
    carreraId: c.id,
    frase: frases[n % frases.length],
    temas: ["Cómo es un día de clases", `Prácticas en ${salida}`, n % 2 ? "Cómo me organizo con el costo" : "Qué me hubiera gustado saber antes"],
    horarios: [0, 1, 2].map((k) => ({
      fecha: fecha(2026, 12, 2 + ((n + k * 4) % 17)),
      horas: HORAS[(n + k) % HORAS.length],
    })).sort((a, b) => a.fecha.localeCompare(b.fecha)),
    verificado: true,
  };
}

const universidades = [];
const infoCarreras = [];
const estudiantes = [];

carreras.forEach((c, i) => {
  const ciudades = sedes(c, i);
  const publicas = c.min === 0 ? 2 : 0;
  const pensionesPrivadas = rangosPrivadas(c, 4 - publicas);
  const opciones = ciudades.map((sede, k) => {
    const publica = k < publicas;
    const institucion = c.tecnico ? (publica ? "Instituto Público" : "Instituto Privado") : publica ? "Universidad Pública" : "Universidad Privada";
    const dia = 3 + ((i + k * 5) % 20);
    const proximoExamen = publica ? fecha(2027, 3, dia) : c.tecnico ? fecha(2027, 2, dia) : fecha(2027, 1, dia + 5);
    const otrasFormasIngreso = c.tecnico
      ? publica
        ? ["Exoneración por primeros puestos de secundaria", "Traslado externo"]
        : ["Ingreso directo con entrevista", "Traslado externo"]
      : publica
        ? ["Primeros puestos de secundaria", "Centro preuniversitario", "Traslado externo"]
        : ["Evaluación preferente para 5.° de secundaria", "Primeros puestos de secundaria", "Traslado externo"];
    if (sinExamen(c)) otrasFormasIngreso.unshift("Sin examen de admisión: inscripción con secundaria completa");
    return {
      esFicticio: true,
      fuenteSugerida: c.tecnico
        ? "MINEDU (licenciamiento de institutos) y la web oficial del instituto"
        : "SUNEDU (licenciamiento) y la web oficial de la universidad",
      id: `${c.id}-${LETRA[sede]}${publica ? "P" : "R"}`,
      carreraId: c.id,
      nombre: `${institucion} ${LETRA[sede]}`,
      gestion: publica ? "publica" : "privada",
      licenciada: true,
      sede,
      pensionRef: publica ? "Sin pensión (pública)" : pensionesPrivadas[k - publicas],
      duracion: `${c.anios} años (${c.anios * 2} ${c.tecnico ? "semestres" : "ciclos"})`,
      proximoExamen,
      fechaIdeal: antes(proximoExamen, 35),
      otrasFormasIngreso,
      becas: publica
        ? ["Beca 18 (PRONABEC), si cumples los requisitos", "Exoneración de matrícula por rendimiento"]
        : ["Beca 18 (PRONABEC), si cumples los requisitos", "Beca por rendimiento académico"],
      descuentos: publica ? [] : ["10 % por hermanos estudiando", k % 2 ? "Pensión según ingreso familiar" : "5 % por pago adelantado del ciclo"],
      beneficios: c.tecnico
        ? ["Prácticas en empresas desde el 3.er semestre", "Bolsa de trabajo", "Certificación por módulos"]
        : publica
          ? ["Comedor universitario", "Seguro de salud estudiantil", "Bolsa de trabajo"]
          : ["Bolsa de trabajo y prácticas", "Tutoría y apoyo psicológico", "Intercambio estudiantil"],
      mallaUrl: "#malla-ficticia",
    };
  });
  universidades.push(...opciones);

  const primero = [...opciones].sort((a, b) => a.proximoExamen.localeCompare(b.proximoExamen))[0];
  infoCarreras.push({
    esFicticio: true,
    fuenteSugerida: "Ponte en Carrera (sueldos) y las webs oficiales de admisión",
    carreraId: c.id,
    sueldoRef: sueldo(c),
    admision: {
      proximoExamen: primero.proximoExamen,
      fechaIdeal: primero.fechaIdeal,
      segundaOportunidad: fecha(2027, 8, 10 + (i % 15)),
    },
    beneficios: [
      "Beca 18 (PRONABEC), si cumples los requisitos",
      c.min === 0 ? "Hay opción pública sin pensión" : "Descuentos por hermanos o por pago adelantado en privadas",
      "Becas por rendimiento académico",
    ],
    dondeEstudiar: opciones.map((o) => ({
      ciudad: o.sede,
      tipo: `${c.tecnico ? "Instituto" : "Universidad"} ${o.gestion === "publica" ? (c.tecnico ? "público" : "pública") : c.tecnico ? "privado" : "privada"}`,
      costo: o.pensionRef,
    })),
  });

  // Uno por carrera y uno más para las carreras de P01 y P02 (C27 y C12), que son las del video.
  const cuantos = c.id === "C27" || c.id === "C12" ? 2 : 1;
  for (let k = 0; k < cuantos; k++) estudiantes.push(estudiante(c, opciones[k], estudiantes.length));
});

const opcionesCiudad = CIUDADES.map((c) => ({ esFicticio: true, ...c }));

const escribir = (archivo, datos) =>
  writeFileSync(join(raiz, "data", "muestra", archivo), `${JSON.stringify(datos, null, 2)}\n`, "utf8");
escribir("info-carreras.json", infoCarreras);
escribir("universidades.json", universidades);
escribir("estudiantes.json", estudiantes);
escribir("opciones-ciudad.json", opcionesCiudad);
console.log(
  `data/muestra: ${infoCarreras.length} carreras, ${universidades.length} opciones, ${estudiantes.length} estudiantes, ${opcionesCiudad.length} ciudades`,
);
