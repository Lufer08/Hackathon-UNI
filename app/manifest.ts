import type { MetadataRoute } from "next";

// HU-41 · Rumbo se puede instalar en el celular (pantalla de inicio). Sin service worker: no guarda nada offline.
// Íconos hechos desde el logo oficial public/logo-icono.png (D-028); el "maskable" lleva fondo lleno para Android.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rumbo · orientador vocacional",
    short_name: "Rumbo",
    description: "Elige qué estudiar conversando: 3 caminos reales con el porqué de cada uno. Gratis y sin guardar tus datos.",
    lang: "es-PE",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F6FA",
    theme_color: "#3B3FE4",
    icons: [
      { src: "/icono-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icono-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icono-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icono.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
