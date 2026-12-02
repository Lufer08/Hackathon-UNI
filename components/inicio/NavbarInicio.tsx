import { BotonEnlace, Icono, Logo } from "@/components/ui";
import Link from "next/link";

// Navbar de la landing (Figma 01): logo, enlaces a las secciones, aviso de privacidad y acción principal.
export function NavbarInicio() {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-borde-sutil bg-fondo-base/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-4 md:px-12">
        <Logo />
        <nav aria-label="Secciones del inicio" className="hidden items-center gap-1 lg:flex">
          <Link href="/#como-funciona" className="rounded-full px-3.5 py-2 texto-s font-semibold text-texto-2 hover:bg-fondo-superficie">
            Cómo funciona
          </Link>
          <Link href="/#por-que-confiar" className="rounded-full px-3.5 py-2 texto-s font-semibold text-texto-2 hover:bg-fondo-superficie">
            Por qué confiar
          </Link>
          <Link href="/colegios" className="rounded-full px-3.5 py-2 texto-s font-semibold text-texto-2 hover:bg-fondo-superficie">
            Para colegios
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full bg-fondo-superficie px-3 py-[7px] texto-s text-texto-2 md:flex">
            <Icono nombre="candado" tamano={16} />
            No guardamos tus datos
          </span>
          <BotonEnlace href="/conversacion" tamano="M">
            Empezar
          </BotonEnlace>
        </div>
      </div>
    </header>
  );
}
