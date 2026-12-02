"use client";

import { Boton, Etiqueta, Icono } from "@/components/ui";
import { aulaACsv, resumirAula, type Conteo, type ResumenAula } from "@/lib/aula";
import { leerCodigo, separarCodigos } from "@/lib/codigo";
import { useMemo, useState } from "react";

// HU-36 · Panel del tutor (D-020, D-023). Los códigos se leen y se suman en este navegador: nada se envía ni se guarda.

type Carrera = { id: string; nombre: string; area: string };

function Barras({ titulo, datos, total, max = 6 }: { titulo: string; datos: Conteo[]; total: number; max?: number }) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-borde-sutil bg-fondo-base p-5">
      <h3 className="texto-etiqueta text-texto-3">{titulo}</h3>
      {datos.length === 0 ? (
        <p className="texto-s text-texto-3">Sin datos.</p>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {datos.slice(0, max).map((d) => (
            <li key={d.clave} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-3 texto-s">
                <span className="min-w-0 text-texto">{d.texto}</span>
                <span className="shrink-0 font-semibold text-texto">
                  {d.n} <span className="font-normal text-texto-3">({Math.round((d.n / total) * 100)} %)</span>
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-fondo-superficie">
                <div className="h-full rounded-full bg-camino-3" style={{ width: `${Math.min(100, (d.n / total) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Resultado({ r }: { r: ResumenAula }) {
  function descargar() {
    const url = URL.createObjectURL(new Blob([`﻿${aulaACsv(r)}`], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "rumbo-resumen-del-aula.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-xl bg-fondo-base p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <p className="texto-m text-texto-2">
          <span className="texto-h3 text-texto">{r.alumnos}</span> {r.alumnos === 1 ? "alumno" : "alumnos"} en el resumen
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Boton tipo="secundario" tamano="M" onClick={descargar}>
            Descargar CSV
          </Boton>
          <Boton tipo="secundario" tamano="M" onClick={() => window.print()}>
            Imprimir
          </Boton>
        </div>
      </div>

      {r.sugerencias.length > 0 && (
        <section className="flex flex-col gap-3 rounded-xl bg-apoyo-suave p-5 md:p-6">
          <h3 className="flex items-center gap-2 texto-m font-semibold text-texto-apoyo">
            <Icono nombre="corazon" tamano={18} /> Ideas para tu próxima tutoría
          </h3>
          <ul className="flex flex-col gap-2.5">
            {r.sugerencias.slice(0, 4).map((s) => (
              <li key={s.preocupacion} className="texto-s text-texto-2">
                <span className="font-semibold text-texto">
                  {s.preocupacion} ({s.n} de {r.alumnos}):
                </span>{" "}
                {s.texto}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Barras titulo="Lo que más les preocupa" datos={r.preocupaciones} total={r.alumnos} />
        <Barras titulo="Lo que les gusta" datos={r.intereses} total={r.alumnos} />
        <Barras titulo="Área de su camino 1" datos={r.areas} total={r.alumnos} />
        <Barras titulo="Carreras que aparecen entre sus 3 caminos" datos={r.caminos} total={r.alumnos} />
        <Barras titulo="Tipo que prefieren" datos={r.tipo} total={r.alumnos} max={3} />
        <Barras titulo="Duración que prefieren" datos={r.duracion} total={r.alumnos} max={3} />
      </div>
      <p className="texto-pie text-texto-3">
        Los porcentajes son sobre el total de alumnos; un alumno puede tener varias preocupaciones o intereses. No hay rankings: las
        carreras se cuentan para conversar, no para decidir por nadie.
      </p>
    </div>
  );
}

export function PanelTutor({
  carreras,
  etiquetas,
  ejemplo,
  conEjemplo = false,
}: {
  carreras: Carrera[];
  etiquetas: string[];
  ejemplo: string;
  /** /tutor?ejemplo=1 abre el panel con el aula de ejemplo (para la demo). */
  conEjemplo?: boolean;
}) {
  const [texto, setTexto] = useState(conEjemplo ? ejemplo : "");
  const [leido, setLeido] = useState<string | null>(conEjemplo ? ejemplo : null);
  const mapa = useMemo(() => new Map(carreras.map((c) => [c.id, { nombre: c.nombre, area: c.area }])), [carreras]);

  const resultado = useMemo(() => {
    if (leido === null) return null;
    const codigos = separarCodigos(leido);
    const ids = new Set(carreras.map((c) => c.id));
    const tags = new Set(etiquetas);
    const validos = codigos.map((c) => leerCodigo(c, ids, tags)).filter((x) => x !== null);
    const intentos = leido.split(/[\s,;]+/).filter(Boolean).length;
    return { resumen: validos.length ? resumirAula(validos, mapa) : null, invalidos: intentos - validos.length };
  }, [leido, carreras, etiquetas, mapa]);

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-4 rounded-xl border border-borde-sutil bg-fondo-base p-5 md:p-6 print:hidden">
        <label htmlFor="codigos" className="texto-m font-semibold text-texto">
          Pega los códigos de tus alumnos
        </label>
        <p className="texto-s text-texto-2">
          Cada alumno copia su código en la pantalla “Tus 3 caminos” o en su hoja de ruta. Pégalos aquí, uno por línea.
        </p>
        <textarea
          id="codigos"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          rows={6}
          placeholder="RUMBO1-…"
          className="w-full rounded-lg border-[1.5px] border-borde-fuerte bg-fondo-base p-3 font-mono texto-pie text-texto placeholder:text-texto-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-borde-foco"
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Boton tamano="M" onClick={() => setLeido(texto)} disabled={!texto.trim()}>
            Ver el resumen del aula
          </Boton>
          <Boton
            tamano="M"
            tipo="secundario"
            onClick={() => {
              setTexto(ejemplo);
              setLeido(ejemplo);
            }}
          >
            Probar con un aula de ejemplo
          </Boton>
        </div>
        <p className="flex items-center gap-1.5 texto-pie text-texto-3">
          <Icono nombre="candado" tamano={14} /> Los códigos se leen en este navegador: no se envían ni se guardan. No tienen nombres, ciudades ni notas.
        </p>
      </section>

      <div aria-live="polite" className="flex flex-col gap-4">
        {resultado && resultado.invalidos > 0 && (
          <p className="texto-s text-texto-2">
            {resultado.invalidos} {resultado.invalidos === 1 ? "texto no es un código válido y se ignoró" : "textos no son códigos válidos y se ignoraron"}.
          </p>
        )}
        {leido === ejemplo && (
          <p className="flex flex-wrap items-center gap-2 texto-s text-texto-2">
            <Etiqueta tipo="ficticio" /> Aula de ejemplo con los 10 perfiles ficticios del reto.
          </p>
        )}
        {resultado?.resumen ? (
          <Resultado r={resultado.resumen} />
        ) : resultado ? (
          <p className="texto-s text-texto-2">No encontramos códigos válidos. Revisa que empiecen con RUMBO1-.</p>
        ) : null}
      </div>
    </div>
  );
}
