"use client";

import { useState } from "react";
import { Icono } from "./Icono";
import { useDictado } from "./useDictado";

// Campo de mensaje del Figma: texto + botón de voz (HU-27, solo si el navegador puede dictar) + enviar
type Props = {
  placeholder?: string;
  deshabilitado?: boolean;
  onEnviar: (texto: string) => void;
  /** false para ocultar el dictado. */
  voz?: boolean;
};

export function CampoMensaje({ placeholder = "Escribe con tus palabras…", deshabilitado, onEnviar, voz = true }: Props) {
  const [texto, setTexto] = useState("");
  const dictado = useDictado(setTexto);
  const enviar = () => {
    const limpio = texto.trim();
    if (!limpio || deshabilitado) return;
    onEnviar(limpio);
    setTexto("");
  };
  return (
    <form
      className="flex items-center gap-2 rounded-xl border-[1.5px] border-borde-fuerte bg-fondo-base py-2 pl-5 pr-2"
      onSubmit={(e) => {
        e.preventDefault();
        enviar();
      }}
    >
      <label htmlFor="campo-mensaje" className="sr-only">
        Tu mensaje
      </label>
      <input
        id="campo-mensaje"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder={dictado.escuchando ? "Te escucho…" : placeholder}
        disabled={deshabilitado}
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent texto-m text-texto outline-none placeholder:text-texto-3"
      />
      {voz && dictado.soportado ? (
        <button
          type="button"
          onClick={dictado.alternar}
          disabled={deshabilitado}
          aria-pressed={dictado.escuchando}
          aria-label={dictado.escuchando ? "Dejar de dictar" : "Dictar con tu voz"}
          title="Dictar con tu voz: usa el reconocimiento de voz de tu navegador. Revisa el texto antes de enviarlo."
          className={`flex size-12 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-borde-foco disabled:opacity-50 ${
            dictado.escuchando ? "animate-pulse bg-primario-suave text-primario" : "bg-fondo-superficie text-texto"
          }`}
        >
          <Icono nombre="mic" />
        </button>
      ) : null}
      <button
        type="submit"
        aria-label="Enviar"
        disabled={deshabilitado || !texto.trim()}
        className="flex size-12 items-center justify-center rounded-lg bg-primario text-texto-sobre-oscuro disabled:opacity-50"
      >
        <Icono nombre="enviar" />
      </button>
    </form>
  );
}
