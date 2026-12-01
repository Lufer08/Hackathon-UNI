import { Icono } from "@/components/ui";
import type { ChatResponse } from "@/lib/contratos";

// Panel "Lo que voy entendiendo de ti" (Figma 03) y tarjeta de cuidado (HU-15).

const PARTES: { clave: keyof NonNullable<ChatResponse["avance"]>; texto: string }[] = [
  { clave: "intereses", texto: "Lo que te gusta" },
  { clave: "fortalezas", texto: "En qué te va bien" },
  { clave: "preferencias", texto: "Lo que prefieres" },
  { clave: "preocupacion", texto: "Lo que te preocupa" },
];

export function PanelEntendido({ avance, entendido }: { avance: NonNullable<ChatResponse["avance"]>; entendido: string[] }) {
  return (
    <section aria-labelledby="panel-entendido" className="flex flex-col gap-4 rounded-xl border border-borde-sutil bg-fondo-base p-5">
      <h2 id="panel-entendido" className="texto-h4">
        Lo que voy entendiendo de ti
      </h2>
      <ul className="flex flex-col gap-2.5">
        {PARTES.map((p) => (
          <li key={p.clave} className="flex items-center gap-2.5 texto-s">
            <span
              className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                avance[p.clave] ? "bg-camino-3-suave text-camino-3-texto" : "border-[1.5px] border-borde-fuerte text-transparent"
              }`}
            >
              <Icono nombre="check" tamano={14} />
            </span>
            <span className={avance[p.clave] ? "text-texto" : "text-texto-3"}>{p.texto}</span>
          </li>
        ))}
      </ul>
      {entendido.length > 0 && (
        <div className="flex flex-col gap-2 border-t border-borde-sutil pt-4">
          <span className="texto-etiqueta text-texto-3">Entendí</span>
          <ul className="flex flex-wrap gap-1.5">
            {entendido.map((e) => (
              <li key={e} className="rounded-full bg-primario-suave px-3 py-1 texto-s font-semibold text-primario">
                {e}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function TarjetaCuidado() {
  return (
    <aside aria-label="Un mensaje para ti" className="flex flex-col gap-2 rounded-xl bg-apoyo-suave p-5">
      <span className="flex items-center gap-2 texto-s font-semibold text-texto-apoyo">
        <Icono nombre="corazon" tamano={18} /> No estás solo en esto
      </span>
      <p className="texto-s text-texto-2">
        Es normal sentir presión o dudas. La decisión es tuya y puedes tomarte tu tiempo. Si te sirve, conversa con tu tutor o
        tutora, o con el psicólogo del colegio.
      </p>
    </aside>
  );
}
