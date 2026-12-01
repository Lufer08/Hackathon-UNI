import Link from "next/link";

// Marca del Figma: tres rutas que salen de un punto (los 3 caminos) + nombre
export function MarcaRumbo({ tamano = 34 }: { tamano?: number }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <rect width="34" height="34" rx="11" fill="#3B3FE4" />
      <path d="M17 25.5v-7.5l-7.5-8.5" stroke="#FF7A3D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 18V7.5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <path d="M17 18l7.5-8.5" stroke="#3FE0B0" strokeWidth="3" strokeLinecap="round" />
      <circle cx="17" cy="25.5" r="3" fill="#FFC93C" />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label="Rumbo, ir al inicio">
      <MarcaRumbo />
      <span className="font-titulo text-[23px] font-bold tracking-[-0.03em] text-texto">Rumbo</span>
    </Link>
  );
}
