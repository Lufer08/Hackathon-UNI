import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

// Tipografías del Figma, incluidas en el proyecto (app/fonts) para no depender de internet en la demo:
// Lexend (títulos), Figtree (texto), DM Mono (etiquetas y datos). Licencia OFL: app/fonts/LICENCIAS.txt
const lexend = localFont({ src: "./fonts/lexend.woff2", variable: "--font-lexend", weight: "100 900", display: "swap" });
const figtree = localFont({ src: "./fonts/figtree.woff2", variable: "--font-figtree", weight: "300 900", display: "swap" });
const dmMono = localFont({ src: "./fonts/dm-mono-500.woff2", variable: "--font-dm-mono", weight: "500", display: "swap" });

export const metadata: Metadata = {
  title: "Rumbo · Orientador vocacional con IA",
  description:
    "Conversa, descubre 3 caminos reales con el porqué de cada uno y resuelve tus dudas. No guardamos tus datos.",
  icons: { icon: "/icono.svg" },
};

// HU-41: color de la barra del celular cuando Rumbo está instalado.
export const viewport: Viewport = { themeColor: "#3B3FE4" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={`${lexend.variable} ${figtree.variable} ${dmMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* HU-41: saltar la navegación con el teclado */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-fondo-base focus:px-4 focus:py-3 focus:texto-s focus:font-semibold focus:text-primario focus:shadow-flotante"
        >
          Saltar al contenido
        </a>
        <div id="contenido" className="contents">
          {children}
        </div>
      </body>
    </html>
  );
}
