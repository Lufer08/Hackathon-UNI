"use client";

import type { Evento } from "@/lib/metricas";
import { registrarEvento } from "@/lib/evento";
import { useEffect } from "react";

/** HU-38: cuenta una vista anónima de la pantalla (una vez por pestaña). No dibuja nada. */
export function RegistrarVista({ evento }: { evento: Evento }) {
  useEffect(() => registrarEvento(evento, true), [evento]);
  return null;
}
