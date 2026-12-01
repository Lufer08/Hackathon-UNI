import { BotonEnlace, Logo } from "@/components/ui";

// Marcador de la Fase 0. El frente C reemplaza esta página por la sección 01 · Inicio del Figma (T-C-03).
export default function Inicio() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-fondo-superficie p-8 text-center">
      <Logo />
      <h1 className="texto-h1 max-w-xl">Rumbo está en construcción</h1>
      <p className="texto-l max-w-xl text-texto-2">
        La base del proyecto ya tiene los colores, las tipografías y los componentes del Figma.
      </p>
      <BotonEnlace href="/sistema" icono="flecha">
        Ver componentes base
      </BotonEnlace>
    </main>
  );
}
