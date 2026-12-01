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
