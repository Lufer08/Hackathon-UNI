// API pública del motor (dueño A). Solo servidor: no importar desde componentes 'use client'.
export { cargarCarreras, obtenerEtiquetas } from "./csv";
export {
  esPerfil,
  MAPEO_INTERESES,
  normalizarIntereses,
  normalizarPreferencia,
  normalizarPreocupacion,
  perfilEjemplo,
  perfilesEjemplo,
  PREOCUPACIONES,
  validarPerfil,
} from "./normalizar";
export { PESOS_POR_DEFECTO, type Pesos } from "./pesos";
export { puntuar, puntuarTodas, recomendar } from "./puntaje";
export { simular, type CaminoSimulado, type Simulacion } from "./simular";
export { hojaDeRuta, type HojaDeRuta, type PasoRuta } from "./ruta";
export { prosContras, type ProsContras } from "./pros-contras";
export {
  infoBecas,
  opcionesCerca,
  resumenPapas,
  verCarrera,
  type InfoBecas,
  type OpcionesCerca,
  type ResumenPapas,
} from "./herramientas";
export { ciudadMuestra, estudiantesGuia, infoExtra, opcionesComparadas, type CiudadMuestra } from "./muestra";
export { fechaLarga } from "./fechas";
