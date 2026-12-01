"use client";

import { useState } from "react";
import { Icono } from "./Icono";

// Campo de mensaje del Figma: texto + botón de voz (opcional, HU-27) + enviar
type Props = {
  placeholder?: string;
  deshabilitado?: boolean;
  onEnviar: (texto: string) => void;
  onVoz?: () => void;
};

export function CampoMensaje({ placeholder = "Escribe con tus palabras…", deshabilitado, onEnviar, onVoz }: Props) {
  const [texto, setTexto] = useState("");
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
        placeholder={placeholder}
        disabled={deshabilitado}
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent texto-m text-texto outline-none placeholder:text-texto-3"
      />
      {onVoz ? (
        <button
          type="button"
          onClick={onVoz}
          aria-label="Responder con tu voz"
          className="flex size-12 items-center justify-center rounded-lg bg-fondo-superficie text-texto"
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
