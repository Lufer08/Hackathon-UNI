// Progreso de los 4 momentos (subbarra "Tu recorrido" del Figma)
export const MOMENTOS = ["Te conozco", "Tus caminos", "Detalle", "Dudas"] as const;
export type Paso = 1 | 2 | 3 | 4;

export function Progreso({ paso, compacto = false }: { paso: Paso; compacto?: boolean }) {
  return (
    <ol className="grid w-full max-w-[560px] grid-cols-4 gap-2.5" aria-label={`Paso ${paso} de 4: ${MOMENTOS[paso - 1]}`}>
      {MOMENTOS.map((m, i) => {
        const n = i + 1;
        const actual = n === paso;
        return (
          <li key={m} className="flex flex-col gap-2" aria-current={actual ? "step" : undefined}>
            <span className={`h-1 rounded-full ${n <= paso ? "bg-primario" : "bg-borde-sutil"}`} />
            {!compacto && (
              <span className={`texto-etiqueta ${actual ? "text-primario" : n < paso ? "text-texto" : "text-texto-3"}`}>
                {n} · {m}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
