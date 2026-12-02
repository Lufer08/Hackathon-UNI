"use client";

// HU-38 (D-024) · Avisa un evento anónimo al servidor. Los eventos "una vez" se cuentan una sola vez por pestaña.
// Nunca falla ni bloquea la pantalla.
import type { Evento } from "./metricas";

const CLAVE = "rumbo:eventos";

export function registrarEvento(evento: Evento, unaVez = false) {
  if (typeof window === "undefined") return;
  try {
    if (unaVez) {
      const vistos = JSON.parse(window.sessionStorage.getItem(CLAVE) ?? "[]") as string[];
      if (vistos.includes(evento)) return;
      window.sessionStorage.setItem(CLAVE, JSON.stringify([...vistos, evento]));
    }
    const cuerpo = JSON.stringify({ evento });
    if (!navigator.sendBeacon?.("/api/evento", new Blob([cuerpo], { type: "application/json" }))) {
      void fetch("/api/evento", { method: "POST", body: cuerpo, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
    }
  } catch {
    // sin almacenamiento o sin red: no se mide, la app sigue igual
  }
}

/** true si en esta pestaña ya se registró alguno de estos eventos "una vez". */
export function yaRegistrado(eventos: Evento[]): boolean {
  try {
    const vistos = JSON.parse(window.sessionStorage.getItem(CLAVE) ?? "[]") as string[];
    return eventos.some((e) => vistos.includes(e));
  } catch {
    return false;
  }
}
