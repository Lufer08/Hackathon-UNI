"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

// HU-27 · Voz: dictado con la Web Speech API del navegador (Chrome, Edge, Safari). Sin dependencias.
// El texto dictado solo llena el campo: el estudiante lo revisa y decide si lo envía.

interface ResultadoVoz {
  readonly isFinal: boolean;
  readonly 0: { transcript: string };
}
interface EventoVoz {
  readonly resultIndex: number;
  readonly results: { readonly length: number; readonly [i: number]: ResultadoVoz };
}
interface Reconocedor {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: EventoVoz) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type ConstructorVoz = new () => Reconocedor;

const constructorVoz = (): ConstructorVoz | null => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: ConstructorVoz; webkitSpeechRecognition?: ConstructorVoz };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};

const nada = () => () => {};

/** `soportado` es false en el servidor y en navegadores sin dictado: ahí el botón no aparece. */
export function useDictado(alTexto: (texto: string) => void) {
  const soportado = useSyncExternalStore(nada, () => constructorVoz() !== null, () => false);
  const [escuchando, setEscuchando] = useState(false);
  const rec = useRef<Reconocedor | null>(null);
  const alTextoRef = useRef(alTexto);
  useEffect(() => {
    alTextoRef.current = alTexto;
  }, [alTexto]);

  useEffect(() => () => rec.current?.stop(), []);

  const alternar = useCallback(() => {
    if (escuchando) {
      rec.current?.stop();
      return;
    }
    const Voz = constructorVoz();
    if (!Voz) return;
    const r = new Voz();
    r.lang = "es-PE";
    r.interimResults = true;
    r.continuous = false;
    r.onresult = (e) => {
      let texto = "";
      for (let i = 0; i < e.results.length; i++) texto += e.results[i][0].transcript;
      alTextoRef.current(texto.trim());
    };
    r.onend = () => setEscuchando(false);
    r.onerror = () => setEscuchando(false);
    rec.current = r;
    try {
      r.start();
      setEscuchando(true);
    } catch {
      setEscuchando(false);
    }
  }, [escuchando]);

  return { soportado, escuchando, alternar };
}
