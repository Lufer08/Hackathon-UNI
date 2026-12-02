"use client";

import { Boton, BotonEnlace, Burbuja, CampoMensaje, Chip, Icono } from "@/components/ui";
import type { ChatResponse, MensajeChat, Perfil, Recomendacion } from "@/lib/contratos";
import { explicar } from "@/lib/agente/explicar";
import { hayAngustia } from "@/lib/agente/pedidos";
import { SALUDO } from "@/lib/agente/saludo";
import { registrarEvento } from "@/lib/evento";
import { sesion } from "@/lib/sesion";
import { useEffect, useRef, useState } from "react";
import { PanelEntendido, TarjetaCuidado } from "./PanelEntendido";

// Figma 03 · Te conozco (HU-04). Se monta solo en el navegador: lee y guarda la charla en sessionStorage (D-004).

const AVANCE_VACIO = SALUDO.avance!;
type Caminos = NonNullable<ChatResponse["caminosProvisionales"]>;
// Cada camino conserva su color y su número (reglas visuales del Figma).
const COLOR_CAMINO = ["bg-camino-1 text-texto-sobre-oscuro", "bg-camino-2 text-texto", "bg-camino-3 text-texto"];
const RESUMEN = [
  ["intereses", "Gustos"],
  ["fortalezas", "Cursos"],
  ["preferencias", "Preferencias"],
  ["preocupacion", "Preocupación"],
] as const;

export function Conversacion() {
  const [mensajes, setMensajes] = useState<MensajeChat[]>(() => {
    const guardada = sesion.leerConversacion();
    return guardada.length ? guardada : [{ rol: "rumbo", texto: SALUDO.respuesta }];
  });
  const [opciones, setOpciones] = useState<string[]>(() => (sesion.leerConversacion().length > 1 ? [] : SALUDO.opciones!));
  // HU-43 (D-027): cuando la pregunta admite varias respuestas, los chips se marcan y se envían juntos.
  const [multiple, setMultiple] = useState(() => sesion.leerConversacion().length <= 1 && Boolean(SALUDO.multiple));
  const [marcadas, setMarcadas] = useState<string[]>([]);
  // HU-43: caminos que entran al top 3 con cada respuesta ("Asoma un camino →").
  const [asomaPor, setAsomaPor] = useState<Record<number, { nombre: string; puesto: number }[]>>({});
  const [entendidoPor, setEntendidoPor] = useState<Record<number, string[]>>({});
  const [avance, setAvance] = useState(AVANCE_VACIO);
  const [caminos, setCaminos] = useState<Caminos>([]);
  const [esperando, setEsperando] = useState(false);
  const [final, setFinal] = useState<{ recomendaciones: Recomendacion[] } | null>(null);
  const [error, setError] = useState(false);
  const fin = useRef<HTMLDivElement>(null);

  const cuidado = mensajes.some((m) => m.rol === "estudiante" && hayAngustia(m.texto));
  const todoEntendido = [...new Set(Object.values(entendidoPor).flat())];

  useEffect(() => {
    fin.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [mensajes, esperando, final]);

  async function cerrar(perfil: Perfil) {
    const r = await fetch("/api/recomendar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ perfil }),
    });
    if (!r.ok) throw new Error();
    const recomendaciones = (await r.json()) as Recomendacion[];
    sesion.guardarPerfil(perfil);
    sesion.guardarRecomendaciones(recomendaciones);
    setFinal({ recomendaciones });
  }

  async function enviar(texto: string) {
    if (esperando || final) return;
    const nuevos: MensajeChat[] = [...mensajes, { rol: "estudiante", texto }];
    const indice = nuevos.length - 1;
    registrarEvento("conversacion_inicio", true);
    setMensajes(nuevos);
    setOpciones([]);
    setMarcadas([]);
    setEsperando(true);
    setError(false);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensajes: nuevos }),
      });
      if (!r.ok) throw new Error();
      const d = (await r.json()) as ChatResponse;
      const conRespuesta: MensajeChat[] = [...nuevos, { rol: "rumbo", texto: d.respuesta, fuentes: d.fuentes }];
      setMensajes(conRespuesta);
      sesion.guardarConversacion(conRespuesta);
      if (d.entendido?.length) setEntendidoPor((e) => ({ ...e, [indice]: d.entendido! }));
      if (d.avance) setAvance(d.avance);
      if (d.caminosProvisionales) {
        const antes = new Set(caminos.map((c) => c.carreraId));
        const nuevos = d.caminosProvisionales
          .map((c, puesto) => ({ nombre: c.nombre, puesto, nuevo: !antes.has(c.carreraId) }))
          .filter((c) => c.nuevo);
        if (nuevos.length) setAsomaPor((a) => ({ ...a, [indice]: nuevos }));
        setCaminos(d.caminosProvisionales);
      }
      setOpciones(d.opciones ?? []);
      setMultiple(Boolean(d.multiple));
      if (d.perfil) {
        registrarEvento("perfil_listo", true);
        await cerrar(d.perfil);
      }
    } catch {
      setError(true);
    } finally {
      setEsperando(false);
    }
  }

  function empezarDeNuevo() {
    sesion.borrarTodo();
    setMensajes([{ rol: "rumbo", texto: SALUDO.respuesta }]);
    setOpciones(SALUDO.opciones!);
    setMultiple(Boolean(SALUDO.multiple));
    setMarcadas([]);
    setAsomaPor({});
    setEntendidoPor({});
    setAvance(AVANCE_VACIO);
    setCaminos([]);
    setFinal(null);
    setError(false);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <section aria-label="Conversación" className="flex min-h-[560px] flex-col overflow-hidden rounded-xl border border-borde-sutil bg-fondo-base">
        {/* Celular: resumen compacto de "Lo que voy entendiendo de ti" (T-C-07) */}
        <ul aria-label="Lo que voy entendiendo de ti" className="flex flex-wrap gap-x-4 gap-y-1.5 border-b border-borde-sutil px-4 py-3 texto-pie lg:hidden">
          {RESUMEN.map(([clave, texto]) => {
            const listo = final ? true : avance[clave];
            return (
              <li key={clave} className={`flex items-center gap-1 ${listo ? "text-camino-3-texto" : "text-texto-3"}`}>
                <Icono nombre={listo ? "check" : "menos"} tamano={14} /> {texto}
              </li>
            );
          })}
        </ul>
        <div className="flex flex-1 flex-col gap-4 p-4 md:p-6" aria-live="polite">
          {mensajes.map((m, i) =>
            m.rol === "rumbo" ? (
              <div key={i} className="flex flex-col items-start gap-2">
                <Burbuja autor="rumbo">
                  <span className="whitespace-pre-line">{m.texto}</span>
                </Burbuja>
                {m.fuentes?.length ? (
                  <div className="flex max-w-[88%] flex-wrap gap-2 pl-1 texto-pie" aria-label="Fuentes consultadas">
                    {m.fuentes.map((fuente) => (
                      <a
                        key={fuente.url}
                        href={fuente.url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-borde-sutil bg-fondo-superficie px-2.5 py-1 font-semibold text-primario hover:border-borde-foco"
                      >
                        {fuente.titulo}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <div key={i} className="flex flex-col items-end gap-1.5">
                <Burbuja autor="estudiante">{m.texto}</Burbuja>
                {entendidoPor[i]?.length ? (
                  <p className="flex flex-wrap items-center justify-end gap-1.5 texto-pie text-texto-3">
                    Entendí <Icono nombre="flecha" tamano={14} />
                    {entendidoPor[i].map((e) => (
                      <span key={e} className="rounded-full bg-primario-suave px-2.5 py-0.5 font-semibold text-primario">
                        {e}
                      </span>
                    ))}
                  </p>
                ) : null}
                {asomaPor[i]?.length ? (
                  <p className="flex flex-wrap items-center justify-end gap-1.5 texto-pie text-texto-3">
                    {asomaPor[i].length > 1 ? "Asoman caminos" : "Asoma un camino"} <Icono nombre="flecha" tamano={14} />
                    {asomaPor[i].map((c) => (
                      <span key={c.nombre} className="flex items-center gap-1.5 rounded-full border border-borde-sutil bg-fondo-base py-0.5 pr-2.5 pl-0.5 font-semibold text-texto">
                        <span className={`flex size-5 items-center justify-center rounded-full ${COLOR_CAMINO[c.puesto]}`}>{c.puesto + 1}</span>
                        {c.nombre}
                      </span>
                    ))}
                  </p>
                ) : null}
              </div>
            ),
          )}
          {esperando && (
            <Burbuja autor="rumbo">
              <span className="flex items-center gap-1.5 py-1.5" role="status" aria-label="Rumbo está escribiendo">
                {[0, 150, 300].map((ms) => (
                  <span key={ms} className="size-2 animate-bounce rounded-full bg-texto-3" style={{ animationDelay: `${ms}ms` }} />
                ))}
              </span>
            </Burbuja>
          )}
          {cuidado && (
            <div className="lg:hidden">
              <TarjetaCuidado />
            </div>
          )}
          {final && (
            <Burbuja autor="rumbo">
              <div className="flex flex-col gap-3">
                <p>Tus 3 caminos para explorar:</p>
                <ol className="flex flex-col gap-1.5">
                  {final.recomendaciones.slice(0, 3).map((r, i) => (
                    <li key={r.carreraId} className="texto-s">
                      <span className="font-semibold">
                        {i + 1}. {r.nombre}
                      </span>{" "}
                      · {r.puntaje}/100
                    </li>
                  ))}
                </ol>
                <p className="texto-s text-texto-2">{explicar(final.recomendaciones[0])}</p>
                <BotonEnlace href="/caminos" icono="flecha" className="w-full sm:w-fit">
                  Ver mis 3 caminos
                </BotonEnlace>
              </div>
            </Burbuja>
          )}
          {error && (
            <p role="alert" className="texto-s text-camino-2-texto">
              No pude responder. Revisa tu conexión y vuelve a enviar tu mensaje.
            </p>
          )}
          <div ref={fin} />
        </div>
        <div className="flex flex-col gap-3 border-t border-borde-sutil p-4 md:p-6">
          {opciones.length > 0 && !final && (
            <div className="flex flex-col gap-2">
              {multiple && <p className="texto-pie text-texto-3">Puedes marcar varias.</p>}
              <div className="flex flex-wrap gap-2" aria-label="Respuestas rápidas">
                {opciones.map((o) =>
                  multiple ? (
                    <Chip
                      key={o}
                      seleccionado={marcadas.includes(o)}
                      onClick={() => setMarcadas((m) => (m.includes(o) ? m.filter((x) => x !== o) : [...m, o]))}
                      disabled={esperando}
                    >
                      {o}
                    </Chip>
                  ) : (
                    <Chip key={o} onClick={() => enviar(o)} disabled={esperando}>
                      {o}
                    </Chip>
                  ),
                )}
                {multiple && marcadas.length > 0 && (
                  <Boton tipo="primario" tamano="M" icono="flecha" onClick={() => enviar(marcadas.join(", "))} disabled={esperando}>
                    Enviar {marcadas.length > 1 ? `(${marcadas.length})` : ""}
                  </Boton>
                )}
              </div>
            </div>
          )}
          <CampoMensaje deshabilitado={esperando || Boolean(final)} onEnviar={enviar} />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 texto-pie text-texto-3">
              <Icono nombre="candado" tamano={14} /> No guardamos tus datos: todo se borra al cerrar la pestaña.
            </p>
            {mensajes.length > 1 && (
              <button type="button" onClick={empezarDeNuevo} className="min-h-11 rounded-md px-2 texto-s font-semibold text-primario hover:bg-primario-suave">
                Empezar de nuevo
              </button>
            )}
          </div>
        </div>
      </section>
      <div className="hidden flex-col gap-4 lg:sticky lg:top-6 lg:flex">
        <PanelEntendido avance={final ? { intereses: true, fortalezas: true, preferencias: true, preocupacion: true } : avance} entendido={todoEntendido} caminos={final ? [] : caminos} />
        {cuidado && <TarjetaCuidado />}
      </div>
    </div>
  );
}
