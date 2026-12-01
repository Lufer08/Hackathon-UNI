import { BotonEnlace, Etiqueta, Icono, type NombreIcono } from "@/components/ui";
import type { Recomendacion } from "@/lib/contratos";
import type { ReactNode } from "react";
import { COLOR_CAMINO, capital, duracion, esPublica, rangoPension, rangoSueldo, type NumeroCamino } from "./formato";

// Tarjeta de camino del Figma (Camino 1 · 2 · 3): número, puntaje /100, nombre, tipo, duración, "Opción pública",
// "Por qué: …", datos (requisitos, duración, costo, sueldo referencial, salidas) y botones Ver detalle y Tengo dudas.
// Todo sale del motor (CSV); el sueldo viene de infoExtra (ficticio en la demo) y lleva su etiqueta.

type Props = {
  numero: NumeroCamino;
  recomendacion: Recomendacion;
  sueldoRef?: { min: number; max: number };
};

function Dato({ icono, titulo, children }: { icono: NombreIcono; titulo: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-fondo-superficie text-texto-2">
        <Icono nombre={icono} tamano={18} />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="texto-etiqueta text-texto-3">{titulo}</span>
        <div className="texto-s text-texto">{children}</div>
      </div>
    </div>
  );
}

export function TarjetaCamino({ numero, recomendacion: r, sueldoRef }: Props) {
  const color = COLOR_CAMINO[numero];
  return (
    <article
      aria-label={`Camino ${numero}: ${r.nombre}`}
      className="flex flex-col overflow-hidden rounded-2xl border border-borde-sutil bg-fondo-base shadow-flotante"
    >
      <header className={`flex flex-col gap-4 p-5 md:p-6 ${color.suave}`}>
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5">
            <span
              className={`flex size-9 items-center justify-center rounded-md font-titulo text-lg font-bold ${color.fuerte} ${color.sobreFuerte}`}
            >
              {numero}
            </span>
            <span className={`texto-etiqueta ${color.texto}`}>Camino {numero}</span>
          </span>
          <span className="flex items-baseline gap-1" aria-label={`Puntaje ${r.puntaje} de 100`}>
            <span className={`texto-dato ${color.texto}`}>{r.puntaje}</span>
            <span className="texto-s font-semibold text-texto-2">/100</span>
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="texto-h3 text-texto">{r.nombre}</h3>
          <div className="flex flex-wrap items-center gap-2 texto-s text-texto-2">
            <span>{r.datos.tipo}</span>
            <span aria-hidden="true">·</span>
            <span>{duracion(r.datos.duracionAnios)}</span>
            {esPublica(r) && <Etiqueta tipo="publica" />}
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
        {r.motivos[0] && (
          <p className="texto-m text-texto-2">
            <span className="font-semibold text-texto">Por qué: </span>
            {capital(r.motivos[0])}.
          </p>
        )}
        <div className="flex flex-col gap-4 border-t border-borde-sutil pt-5">
          <Dato icono="requisitos" titulo="Requisitos">
            {capital(r.datos.requisitos.join(", "))}
          </Dato>
          <Dato icono="reloj" titulo="Duración">
            {duracion(r.datos.duracionAnios)}
          </Dato>
          <Dato icono="billetera" titulo="Costo">
            {rangoPension(r.datos.pensionMin, r.datos.pensionMax)}
          </Dato>
          <Dato icono="sueldo" titulo="Sueldo al empezar">
            {sueldoRef ? (
              <span className="flex flex-wrap items-center gap-2">
                {rangoSueldo(sueldoRef)} al mes <Etiqueta tipo="referencial" />
              </span>
            ) : (
              <Etiqueta tipo="no-lo-se" />
            )}
          </Dato>
          <Dato icono="maletin" titulo="Salidas laborales">
            {r.datos.salidas.join(" · ")}
          </Dato>
        </div>
        <div className="mt-auto flex flex-col gap-2.5 pt-1 sm:flex-row">
          <BotonEnlace href={`/caminos/${r.carreraId}`} tamano="M" icono="flecha" className="w-full sm:flex-1">
            Ver detalle
          </BotonEnlace>
          <BotonEnlace href={`/caminos/${r.carreraId}/dudas`} tipo="secundario" tamano="M" className="w-full sm:flex-1">
            Tengo dudas
          </BotonEnlace>
        </div>
      </div>
    </article>
  );
}
