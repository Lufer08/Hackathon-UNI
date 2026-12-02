"use client";

import { useMontado } from "@/components/caminos/useMontado";
import { BotonEnlace, Burbuja, CampoMensaje, Chip, Etiqueta, Icono } from "@/components/ui";
import type { DudasResponse, MensajeChat, Perfil } from "@/lib/contratos";
import { esPedidoPapas } from "@/lib/agente/pedidos";
import { TeAyudo } from "@/components/impacto/TeAyudo";
import { enlaceResumen } from "@/lib/enlaces";
import { registrarEvento } from "@/lib/evento";
import { sesion } from "@/lib/sesion";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

// Figma 07 · Dudas (HU-13, HU-14). El historial vive solo en esta pestaña; nada se guarda en servidor (D-004).
// El resumen para papás aparece solo si el estudiante lo pide (D-006): no hay sugerencia ni botón para eso.

type Turno =
  | { rol: "estudiante"; texto: string }
  | {
      rol: "rumbo";
      texto: string;
      etiqueta?: DudasResponse["etiqueta"];
      datosClave?: string[];
      consultas?: string[];
      copiable?: boolean;
      compartir?: string;
    };

const SUGERENCIAS = ["¿Cuánto cuesta estudiarla?", "¿De qué voy a trabajar?", "¿Cuándo debería postular?", "¿Dónde la puedo estudiar?"];

function Copiar({ texto }: { texto: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setCopiado(true);
          setTimeout(() => setCopiado(false), 2000);
        } catch {
          // sin portapapeles: el texto sigue visible para copiarlo a mano
        }
      }}
      className="flex min-h-11 items-center gap-1.5 rounded-md px-2 texto-s font-semibold text-primario hover:bg-primario-suave"
    >
      <Icono nombre={copiado ? "check" : "copiar"} tamano={16} />
      {copiado ? "Copiado" : "Copiar el resumen"}
    </button>
  );
}

function RespuestaRumbo({ turno }: { turno: Extract<Turno, { rol: "rumbo" }> }) {
  return (
    <Burbuja autor="rumbo">
      <div className="flex flex-col gap-3">
        {turno.consultas?.length ? (
          <p className="flex flex-wrap items-center gap-1.5 texto-pie text-texto-3">
            <Icono nombre="brujula" tamano={14} />
            <span className="font-semibold">Rumbo consultó:</span>
            {turno.consultas.join(" · ")}
          </p>
        ) : null}
        <p className="whitespace-pre-line">{turno.texto}</p>
        {turno.datosClave?.length ? (
          <ul className="flex flex-wrap gap-1.5">
            {turno.datosClave.map((d) => (
              <li key={d} className="rounded-full bg-fondo-superficie px-3 py-1 texto-s font-semibold text-texto">
                {d}
              </li>
            ))}
          </ul>
        ) : null}
        {(turno.etiqueta || turno.copiable || turno.compartir) && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            {turno.etiqueta ? <Etiqueta tipo={turno.etiqueta} /> : <span />}
            <div className="flex flex-wrap items-center gap-1">
            {turno.copiable && <Copiar texto={turno.texto} />}
            {turno.compartir && (
              <Link href={turno.compartir} className="flex min-h-11 items-center gap-1.5 rounded-md px-2 texto-s font-semibold text-primario hover:bg-primario-suave">
                <Icono nombre="externo" tamano={16} /> Compartir o imprimir
              </Link>
            )}
            </div>
          </div>
        )}
      </div>
    </Burbuja>
  );
}

export function ChatDudas({ carreraId, nombre }: { carreraId: string; nombre: string }) {
  const montado = useMontado();
  const perfil = useMemo<Perfil | null>(() => (montado ? sesion.leerPerfil() : null), [montado]);
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [esperando, setEsperando] = useState(false);
  const fin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (montado) sesion.guardarCaminoElegido(carreraId);
  }, [montado, carreraId]);

  useEffect(() => {
    fin.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [turnos, esperando]);

  async function preguntar(pregunta: string) {
    if (!perfil || esperando) return;
    const historial: MensajeChat[] = turnos.map((t) => ({ rol: t.rol, texto: t.texto }));
    setTurnos((ts) => [...ts, { rol: "estudiante", texto: pregunta }]);
    registrarEvento(esPedidoPapas(pregunta) ? "resumen_familia" : "duda_enviada");
    setEsperando(true);
    try {
      const r = await fetch("/api/dudas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ carreraId, pregunta, perfil, historial }),
      });
      if (!r.ok) throw new Error();
      const d = (await r.json()) as DudasResponse;
      setTurnos((ts) => [...ts, {
          rol: "rumbo",
          texto: d.respuesta,
          etiqueta: d.etiqueta,
          datosClave: d.datosClave,
          consultas: d.consultas,
          copiable: esPedidoPapas(pregunta),
          compartir: esPedidoPapas(pregunta) ? enlaceResumen(carreraId, perfil.ciudad) : undefined,
        }]);
    } catch {
      setTurnos((ts) => [
        ...ts,
        { rol: "rumbo", texto: "Tuve un problema para responder. ¿Me lo preguntas de nuevo en un momento?", etiqueta: "no-lo-se" },
      ]);
    } finally {
      setEsperando(false);
    }
  }

  if (!montado) {
    return <p className="p-6 texto-m text-texto-3">Cargando…</p>;
  }
  if (!perfil) {
    return (
      <div className="flex flex-col items-start gap-4 p-6">
        <p className="texto-m text-texto-2">
          Para responder tus dudas con tu contexto, primero conversa con Rumbo o prueba un perfil de ejemplo.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <BotonEnlace href="/conversacion" icono="flecha">
            Empezar a conversar
          </BotonEnlace>
          <BotonEnlace href="/" tipo="secundario">
            Probar un perfil de ejemplo
          </BotonEnlace>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[520px] flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6" aria-live="polite">
        <Burbuja autor="rumbo">
          ¡Buena elección! Pregúntame lo que quieras sobre {nombre}: costos, en qué se trabaja, cuándo postular… Si algo no lo
          sé, te lo digo y te cuento a quién preguntar.
        </Burbuja>
        {turnos.map((t, i) =>
          t.rol === "estudiante" ? (
            <Burbuja key={i} autor="estudiante">
              {t.texto}
            </Burbuja>
          ) : (
            <RespuestaRumbo key={i} turno={t} />
          ),
        )}
        {esperando && (
          <Burbuja autor="rumbo">
            <span className="text-texto-3">Rumbo está escribiendo…</span>
          </Burbuja>
        )}
        {turnos.length >= 2 && !esperando && <TeAyudo />}
        <div ref={fin} />
      </div>
      <div className="flex flex-col gap-3 border-t border-borde-sutil p-4 md:p-6">
        {turnos.length === 0 && (
          <div className="flex flex-wrap gap-2" aria-label="Sugerencias">
            {SUGERENCIAS.map((s) => (
              <Chip key={s} onClick={() => preguntar(s)} disabled={esperando}>
                {s}
              </Chip>
            ))}
          </div>
        )}
        <CampoMensaje placeholder="Escribe tu duda…" deshabilitado={esperando} onEnviar={preguntar} />
        <p className="flex items-center gap-1.5 texto-pie text-texto-3">
          <Icono nombre="candado" tamano={14} /> Esta conversación no se guarda: se borra al cerrar la pestaña.
        </p>
      </div>
    </div>
  );
}
