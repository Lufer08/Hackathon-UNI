"use client";

import { useSyncExternalStore } from "react";

const nada = () => () => {};

/** true solo en el navegador, después de hidratar: así se lee sessionStorage sin desajustes con el HTML del servidor. */
export function useMontado() {
  return useSyncExternalStore(
    nada,
    () => true,
    () => false,
  );
}
