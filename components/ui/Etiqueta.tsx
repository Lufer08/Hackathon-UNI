// Etiqueta de dato del Figma. Úsala siempre que un dato no venga del CSV.
export type TipoEtiqueta = "referencial" | "muestra" | "ficticio" | "no-lo-se" | "publica";

const ESTILOS: Record<TipoEtiqueta, { clases: string; texto: string }> = {
  referencial: { clases: "bg-sol-suave text-texto-sol", texto: "Referencial" },
  muestra: { clases: "bg-fondo-superficie text-texto-2", texto: "Datos de muestra" },
  ficticio: { clases: "bg-fondo-superficie text-texto-2", texto: "Datos ficticios" },
  "no-lo-se": { clases: "bg-apoyo-suave text-texto-apoyo", texto: "No lo sé" },
  publica: { clases: "bg-camino-3-suave text-camino-3-texto", texto: "Opción pública" },
};

export function Etiqueta({ tipo, texto }: { tipo: TipoEtiqueta; texto?: string }) {
  const e = ESTILOS[tipo];
  return (
    <span className={`inline-flex h-[26px] items-center rounded-full px-2.5 texto-etiqueta ${e.clases}`}>
      {texto ?? e.texto}
    </span>
  );
}
