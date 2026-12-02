import Image from "next/image";
import Link from "next/link";

// Logo oficial de Rumbo (D-019): la "R" con el camino y la estrella.
// Archivos en public/: logo-icono.png (ícono cuadrado) y logo-rumbo.png (ícono + nombre).
const PROPORCION_LOGO = 985 / 220;

export function MarcaRumbo({ tamano = 34 }: { tamano?: number }) {
  return <Image src="/logo-icono.png" width={tamano} height={tamano} alt="" aria-hidden="true" />;
}

export function Logo({ href = "/", alto = 32 }: { href?: string; alto?: number }) {
  return (
    <Link href={href} className="flex items-center" aria-label="Rumbo, ir al inicio">
      <Image src="/logo-rumbo.png" width={Math.round(alto * PROPORCION_LOGO)} height={alto} alt="Rumbo" priority />
    </Link>
  );
}
