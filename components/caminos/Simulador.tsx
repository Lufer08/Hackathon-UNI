"use client";

import { Boton, Chip, Icono } from "@/components/ui";
import type { Perfil, Recomendacion } from "@/lib/contratos";
import { hayCambios, type CambiosEscenario } from "@/lib/escenario";
import type { Simulacion } from "@/lib/motor/simular";
import { ciudadesMuestra } from "@/lib/motor/muestra";
import { registrarEvento } from "@/lib/evento";
import { useRef, useState, type ReactNode } from "react";
import { COLOR_CAMINO, type NumeroCamino } from "./formato";

// HU-32 · "¿Y si…?" (D-020: diseñado en código con los tokens y componentes del sistema).
// Recalcula con el motor (/api/simular). Tu perfil no cambia hasta que tocas "Quedarme con estos caminos".

const PREOCUPACIONES: { valor: NonNullable<CambiosEscenario["preocupacion"]>; texto: string }[] = [
  { valor: "ninguna", texto: "Nada en especial" },
  { valor: "costo", texto: "El costo" },
  { valor: "duracion", texto: "Que dure mucho" },
  { valor: "familia", texto: "Mi familia" },
  { valor: "mudanza", texto: "Mudarme" },
  { valor: "elegir_mal", texto: "Elegir mal" },
  { valor: "notas", texto: "Mis notas" },
  { valor: "no_existe_en_ciudad", texto: "Que no exista en mi ciudad" },
  { valor: "indecision", texto: "No sé qué me gusta" },
];
const DURACIONES = [
  { valor: "corta", texto: "Corta" },
  { valor: "larga", texto: "Larga" },
  { valor: "indiferente", texto: "Me da igual" },
] as const;
const TIPOS = [
  { valor: "tecnico", texto: "Técnico" },
  { valor: "universidad", texto: "Universidad" },
  { valor: "indiferente", texto: "Me da igual" },
] as const;

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-2 texto-etiqueta text-texto-3">{titulo}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Movimiento({ antes, ahora }: { antes: number | null; ahora: number }) {
  const [clases, texto] =
    antes === null
      ? ["bg-sol-suave text-texto-sol", "Nuevo"]
      : antes > ahora
        ? ["bg-camino-3-suave text-camino-3-texto", `Sube del ${antes}.° al ${ahora}.°`]
        : antes < ahora
          ? ["bg-camino-2-suave text-camino-2-texto", `Baja del ${antes}.° al ${ahora}.°`]
          : ["bg-fondo-superficie text-texto-2", "Se mantiene"];
  return <span className={`inline-flex h-[26px] items-center rounded-full px-2.5 texto-etiqueta ${clases}`}>{texto}</span>;
}

export function Simulador({
  perfil,
  onAdoptar,
}: {
  perfil: Perfil;
  onAdoptar: (perfil: Perfil, recomendaciones: Recomendacion[]) => void;
}) {
  const [cambios, setCambios] = useState<CambiosEscenario>({});
  const [sim, setSim] = useState<Simulacion | null>(null);
  const [estado, setEstado] = useState<"listo" | "cargando" | "error">("listo");
  const pedido = useRef(0);
  const ciudades = ciudadesMuestra().includes(perfil.ciudad) ? ciudadesMuestra() : [perfil.ciudad, ...ciudadesMuestra()];

  const actual = {
    preocupacion: cambios.preocupacion ?? perfil.preocupaciones[0] ?? "ninguna",
    duracion: cambios.duracion ?? perfil.preferencias.duracion,
    tipo: cambios.tipo ?? perfil.preferencias.tipo,
    ciudad: cambios.ciudad ?? perfil.ciudad,
  };
  const original = {
    preocupacion: perfil.preocupaciones[0] ?? "ninguna",
    duracion: perfil.preferencias.duracion,
    tipo: perfil.preferencias.tipo,
    ciudad: perfil.ciudad,
  };

  async function cambiar<K extends keyof CambiosEscenario>(clave: K, valor: CambiosEscenario[K]) {
    // Volver a elegir lo de tu perfil quita ese cambio.
    const nuevo = { ...cambios, [clave]: valor === original[clave] ? undefined : valor };
    setCambios(nuevo);
    if (!hayCambios(nuevo)) {
      setSim(null);
      setEstado("listo");
      return;
    }
    registrarEvento("simulador_usado", true);
    const id = ++pedido.current;
    setEstado("cargando");
    try {
      const r = await fetch("/api/simular", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ perfil, cambios: nuevo }),
      });
      if (!r.ok) throw new Error();
      const datos = (await r.json()) as Simulacion;
      if (id === pedido.current) {
        setSim(datos);
        setEstado("listo");
      }
    } catch {
      if (id === pedido.current) setEstado("error");
    }
  }

  function reiniciar() {
    pedido.current++;
    setCambios({});
    setSim(null);
    setEstado("listo");
  }

  return (
    <section aria-labelledby="y-si" className="flex flex-col gap-6 rounded-xl border border-borde-sutil bg-fondo-base p-5 md:p-6">
      <div className="flex flex-col gap-1">
        <h2 id="y-si" className="flex items-center gap-2 texto-h4">
          <Icono nombre="brujula" tamano={20} className="text-primario" />
          ¿Y si…?
        </h2>
        <p className="texto-s text-texto-2">
          Cambia una cosa y mira cómo se mueven tus caminos. Tu perfil no cambia hasta que tú lo decidas.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[2fr_1fr_1fr]">
        <Grupo titulo="Si lo que más me preocupara fuera…">
          {PREOCUPACIONES.map((p) => (
            <Chip key={p.valor} seleccionado={actual.preocupacion === p.valor} onClick={() => cambiar("preocupacion", p.valor)}>
              {p.texto}
            </Chip>
          ))}
        </Grupo>
        <div className="flex flex-col gap-5">
          <Grupo titulo="Duración">
            {DURACIONES.map((d) => (
              <Chip key={d.valor} seleccionado={actual.duracion === d.valor} onClick={() => cambiar("duracion", d.valor)}>
                {d.texto}
              </Chip>
            ))}
          </Grupo>
          <Grupo titulo="Tipo">
            {TIPOS.map((t) => (
              <Chip key={t.valor} seleccionado={actual.tipo === t.valor} onClick={() => cambiar("tipo", t.valor)}>
                {t.texto}
              </Chip>
            ))}
          </Grupo>
        </div>
        <Grupo titulo="Ciudad">
          <label className="sr-only" htmlFor="ciudad-simulador">
            Ciudad
          </label>
          <select
            id="ciudad-simulador"
            value={actual.ciudad}
            onChange={(e) => cambiar("ciudad", e.target.value)}
            className="h-11 w-full rounded-lg border-[1.5px] border-borde-fuerte bg-fondo-base px-3 texto-s text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-borde-foco"
          >
            {ciudades.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <p className="texto-pie text-texto-3">La ciudad cuenta si te preocupa mudarte o que no exista en tu ciudad.</p>
        </Grupo>
      </div>

      <div aria-live="polite" className="flex flex-col gap-4 border-t border-borde-sutil pt-5">
        {estado === "error" ? (
          <p className="texto-s text-texto-2">No pude recalcular ahora. Prueba de nuevo en un momento.</p>
        ) : !sim ? (
          <p className="texto-s text-texto-3">
            {estado === "cargando" ? "Recalculando con el motor…" : "Toca una opción para ver cómo cambian tus caminos."}
          </p>
        ) : (
          <>
            <ol className={`grid gap-3 lg:grid-cols-3 ${estado === "cargando" ? "opacity-60" : ""}`}>
              {sim.caminos.map((c, i) => {
                const n = (i + 1) as NumeroCamino;
                const color = COLOR_CAMINO[n];
                const diferencia = c.recomendacion.puntaje - c.puntajeAntes;
                return (
                  <li key={c.recomendacion.carreraId} className={`flex flex-col gap-2 rounded-lg p-4 ${color.suave}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`flex size-7 items-center justify-center rounded-full texto-s font-semibold ${color.fuerte} ${color.sobreFuerte}`}>
                        {n}
                      </span>
                      <Movimiento antes={c.puestoAntes} ahora={n} />
                    </div>
                    <p className="texto-m font-semibold text-texto">{c.recomendacion.nombre}</p>
                    <p className="texto-s text-texto-2">
                      <span className="font-semibold text-texto">{c.recomendacion.puntaje}/100</span>
                      {diferencia !== 0 && ` (antes ${c.puntajeAntes})`}
                    </p>
                    {c.cambios.length > 0 && (
                      <ul className="flex flex-col gap-1">
                        {c.cambios.map((f) => (
                          <li key={f} className="texto-pie text-texto-2">
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ol>
            {sim.salen.length > 0 && (
              <p className="texto-s text-texto-2">
                Sale de tus caminos: {sim.salen.map((s) => s.nombre).join(", ")}.
              </p>
            )}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Boton tamano="M" onClick={() => onAdoptar(sim.perfil, sim.caminos.map((c) => c.recomendacion))}>
                Quedarme con estos caminos
              </Boton>
              <Boton tamano="M" tipo="fantasma" onClick={reiniciar}>
                Volver a mi perfil
              </Boton>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
