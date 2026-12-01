// API pública del motor (dueño A). Solo servidor: no importar desde componentes 'use client'.
export { cargarCarreras, obtenerEtiquetas } from "./csv";
export {
  MAPEO_INTERESES,
  normalizarIntereses,
  normalizarPreferencia,
  normalizarPreocupacion,
  perfilEjemplo,
  perfilesEjemplo,
  validarPerfil,
} from "./normalizar";
export { PESOS_POR_DEFECTO, type Pesos } from "./pesos";
export { puntuar, puntuarTodas, recomendar } from "./puntaje";
export { prosContras, type ProsContras } from "./pros-contras";
export { ciudadMuestra, estudiantesGuia, infoExtra, opcionesComparadas, type CiudadMuestra } from "./muestra";
