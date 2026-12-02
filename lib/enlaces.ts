// Enlaces que se pueden compartir sin datos personales (D-023). Puro: sirve en servidor y en cliente.

/** Link al resumen para la familia (HU-35). Solo lleva la carrera y la ciudad. */
export const enlaceResumen = (carreraId: string, ciudad?: string) =>
  `/resumen?carrera=${encodeURIComponent(carreraId)}${ciudad ? `&ciudad=${encodeURIComponent(ciudad)}` : ""}`;
