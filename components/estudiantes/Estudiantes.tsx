"use client";

import { useMontado } from "@/components/caminos/useMontado";
import { SelectorCarrera, type CarreraBreve } from "@/components/comparar/SelectorCarrera";
import { Boton, Chip, Icono } from "@/components/ui";
import type { Cita, EstudianteGuia } from "@/lib/contratos";
import { fechaLarga } from "@/lib/motor/fechas";
import { estudiantesGuia } from "@/lib/motor/muestra";
import { sesion } from "@/lib/sesion";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

// Figma 08 · Habla con un estudiante (HU-30, D-005). Estudiantes ficticios; la cita es simulada y vive solo
// en sessionStorage: no se envía ningún correo ni se llama a ningún servidor.

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function TarjetaEstudiante({ e, elegido, onElegir }: { e: EstudianteGuia; elegido: boolean; onElegir: () => void }) {
  return (
    <article
      className={`flex flex-col gap-3 rounded-xl border bg-fondo-base p-5 ${elegido ? "border-borde-foco ring-2 ring-primario-suave" : "border-borde-sutil"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-primario-suave font-titulo text-lg font-semibold text-primario">
            {e.alias[0]}
          </span>
          <div className="flex flex-col">
            <span className="texto-h4">{e.alias}</span>
            <span className="texto-s text-texto-2">
              {e.ciclo}.° ciclo · {e.universidad}
            </span>
          </div>
        </div>
        {e.verificado && (
          <span className="flex items-center gap-1 rounded-full bg-camino-3-suave px-2.5 py-1 texto-pie text-camino-3-texto">
            <Icono nombre="escudo" tamano={14} /> Verificado
          </span>
        )}
      </div>
      <p className="texto-m text-texto">“{e.frase}”</p>
      <ul className="flex flex-wrap gap-1.5">
        {e.temas.map((t) => (
          <li key={t} className="rounded-full bg-fondo-superficie px-3 py-1 texto-s text-texto-2">
            {t}
          </li>
        ))}
      </ul>
      {elegido ? (
        <span className="flex h-11 items-center gap-2 texto-s font-semibold text-primario">
          <Icono nombre="check" tamano={18} /> Elegido: completa la agenda
        </span>
      ) : (
        <Boton tipo="secundario" tamano="M" onClick={onElegir} className="w-full sm:w-fit">
          Agendar videollamada
        </Boton>
      )}
    </article>
  );
}

function Agenda({ e, onListo }: { e: EstudianteGuia; onListo: (c: Cita) => void }) {
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [pregunta, setPregunta] = useState("");
  const [correo, setCorreo] = useState("");
  const [permiso, setPermiso] = useState(false);
  const horas = e.horarios.find((h) => h.fecha === fecha)?.horas ?? [];
  const completo = Boolean(fecha && hora && pregunta.trim() && CORREO.test(correo.trim()) && permiso);

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(ev) => {
        ev.preventDefault();
        if (!completo) return;
        // El correo solo habilita la confirmación: no se guarda ni se envía (D-004, D-005).
        const cita: Cita = { esFicticio: true, estudianteId: e.id, fecha, hora, pregunta: pregunta.trim(), consentimiento: true };
        sesion.guardarCita(cita);
        onListo(cita);
      }}
    >
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 texto-etiqueta text-texto-3">1 · Día</legend>
        <div className="flex flex-wrap gap-2">
          {e.horarios.map((h) => (
            <Chip
              key={h.fecha}
              seleccionado={fecha === h.fecha}
              onClick={() => {
                setFecha(h.fecha);
                setHora("");
              }}
            >
              {fechaLarga(h.fecha, true)}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 texto-etiqueta text-texto-3">2 · Hora (20 minutos)</legend>
        {fecha ? (
          <div className="flex flex-wrap gap-2">
            {horas.map((h) => (
              <Chip key={h} seleccionado={hora === h} onClick={() => setHora(h)}>
                {h}
              </Chip>
            ))}
          </div>
        ) : (
          <p className="texto-s text-texto-3">Primero elige un día.</p>
        )}
      </fieldset>
      <label className="flex flex-col gap-2">
        <span className="texto-etiqueta text-texto-3">3 · ¿Qué le quieres preguntar?</span>
        <textarea
          value={pregunta}
          onChange={(ev) => setPregunta(ev.target.value)}
          rows={3}
          maxLength={300}
          placeholder="Por ejemplo: ¿cómo es un día de clases?"
          className="rounded-lg border-[1.5px] border-borde-fuerte bg-fondo-base p-3 texto-m text-texto outline-none placeholder:text-texto-3 focus:border-borde-foco"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="texto-etiqueta text-texto-3">4 · Correo de tu papá, mamá o tutor</span>
        <input
          type="email"
          value={correo}
          onChange={(ev) => setCorreo(ev.target.value)}
          placeholder="adulto@correo.com"
          autoComplete="off"
          className="h-11 rounded-lg border-[1.5px] border-borde-fuerte bg-fondo-base px-3 texto-m text-texto outline-none placeholder:text-texto-3 focus:border-borde-foco"
        />
        <span className="texto-pie text-texto-3">En la demo no se guarda ni se envía.</span>
      </label>
      <label className="flex min-h-11 items-start gap-3 texto-s text-texto">
        <input type="checkbox" checked={permiso} onChange={(ev) => setPermiso(ev.target.checked)} className="mt-0.5 size-5 accent-[#3b3fe4]" />
        Tengo el permiso de mi papá, mamá o tutor para esta videollamada.
      </label>
      <Boton type="submit" disabled={!completo} anchoCompleto icono="flecha">
        Confirmar cita
      </Boton>
    </form>
  );
}

export function Estudiantes({ carreras }: { carreras: CarreraBreve[] }) {
  const router = useRouter();
  const parametros = useSearchParams();
  const montado = useMontado();
  const recomendaciones = useMemo(() => (montado ? sesion.leerRecomendaciones() : null), [montado]);
  const elegidoCamino = useMemo(() => (montado ? sesion.leerCaminoElegido() : null), [montado]);
  const pedida = parametros.get("carrera") ?? "";
  const actual = carreras.some((c) => c.id === pedida)
    ? pedida
    : (elegidoCamino ?? recomendaciones?.[0]?.carreraId ?? carreras[0].id);
  const lista = estudiantesGuia(actual);
  const [elegidoId, setElegidoId] = useState<string | null>(null);
  const [cita, setCita] = useState<Cita | null>(null);
  const elegido = lista.find((e) => e.id === elegidoId) ?? null;

  return (
    <div className="flex flex-col gap-5">
      <SelectorCarrera
        carreras={carreras}
        recomendaciones={recomendaciones}
        actual={actual}
        onCambiar={(id) => {
          setElegidoId(null);
          setCita(null);
          router.replace(`/estudiantes?carrera=${id}`, { scroll: false });
        }}
      />
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-4">
          {lista.map((e) => (
            <TarjetaEstudiante
              key={e.id}
              e={e}
              elegido={e.id === elegidoId}
              onElegir={() => {
                setElegidoId(e.id);
                setCita(null);
              }}
            />
          ))}
        </div>
        <aside className="flex flex-col gap-4 rounded-xl border border-borde-sutil bg-fondo-base p-5 lg:sticky lg:top-6">
          <h2 className="flex items-center gap-2 texto-h4">
            <Icono nombre="calendario" tamano={20} className="text-primario" /> Agenda una videollamada
          </h2>
          {cita && elegido ? (
            <div className="flex flex-col gap-3 rounded-lg bg-camino-3-suave p-4" role="status">
              <span className="flex items-center gap-2 texto-s font-semibold text-camino-3-texto">
                <Icono nombre="check" tamano={18} /> Cita simulada para la demo
              </span>
              <p className="texto-s text-texto">
                {elegido.alias} · {fechaLarga(cita.fecha)} · {cita.hora} (20 minutos).
              </p>
              <p className="texto-pie text-texto-2">No se envió ningún correo ni se guardó nada fuera de esta pestaña.</p>
            </div>
          ) : elegido ? (
            <Agenda key={elegido.id} e={elegido} onListo={setCita} />
          ) : (
            <p className="texto-s text-texto-2">Elige a un estudiante para ver sus horarios.</p>
          )}
          <div className="flex gap-2 rounded-lg bg-apoyo-suave p-4">
            <Icono nombre="escudo" tamano={18} className="mt-0.5 shrink-0 text-texto-apoyo" />
            <p className="texto-pie text-texto-2">
              Por tu seguridad: videollamadas de 20 minutos, solo con permiso de un adulto responsable. Nunca compartas tu
              dirección, teléfono ni contraseñas.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
