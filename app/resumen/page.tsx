import { Compartir } from "@/components/resumen/Compartir";
import { BotonEnlace, Etiqueta, Icono, Logo } from "@/components/ui";
import type { Perfil } from "@/lib/contratos";
import { resumenPapas } from "@/lib/motor";
import { Suspense } from "react";

// HU-35 · Resumen para la familia, compartible por link (D-023). El link solo trae la carrera y la ciudad:
// el resumen sale de resumenPapas (CSV, muestra ficticia y Beca 18) y no necesita la sesión del estudiante.

export const metadata = { title: "Resumen para la familia · Rumbo" };

export default function Resumen({ searchParams }: { searchParams: Promise<{ carrera?: string; ciudad?: string }> }) {
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie print:bg-fondo-base">
      <header className="flex h-[72px] items-center border-b border-borde-sutil bg-fondo-base px-4 md:px-12">
        <Logo />
      </header>
      <Suspense fallback={<p className="px-4 py-10 texto-m text-texto-3 md:px-12">Cargando…</p>}>
        <ContenidoResumen searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ContenidoResumen({ searchParams }: { searchParams: Promise<{ carrera?: string; ciudad?: string }> }) {
  const { carrera = "", ciudad = "" } = await searchParams;
  const perfilMinimo: Perfil = {
    ciudad: ciudad.slice(0, 40),
    intereses: [],
    fortalezas: [],
    notas: {},
    preferencias: { duracion: "indiferente", tipo: "indiferente" },
    preocupaciones: [],
  };
  const r = resumenPapas(carrera, perfilMinimo);

  return (
    <main className="mx-auto flex w-full max-w-[760px] flex-1 flex-col gap-6 px-4 py-8 md:px-12">
      {!r ? (
        <div className="flex flex-col items-start gap-4 rounded-xl border border-borde-sutil bg-fondo-base p-6">
          <h1 className="texto-h3">No encontramos ese resumen</h1>
          <p className="texto-m text-texto-2">El link no trae una carrera de la lista del reto.</p>
          <BotonEnlace href="/" icono="flecha">
            Conocer Rumbo
          </BotonEnlace>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2 texto-etiqueta text-primario">
              <Icono nombre="familia" tamano={16} /> Resumen para la familia
            </span>
            <h1 className="texto-h2">{r.nombre}</h1>
            <p className="texto-m text-texto-2">
              Su hijo o hija está explorando este camino con Rumbo, un orientador vocacional gratuito. Aquí está lo esencial para
              conversarlo juntos. La decisión es de ustedes.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {r.datosClave.map((d) => (
              <li key={d} className="rounded-full bg-fondo-base px-3.5 py-1.5 texto-s font-semibold text-texto">
                {d}
              </li>
            ))}
          </ul>
          <section className="flex flex-col gap-3 rounded-xl border border-borde-sutil bg-fondo-base p-5 md:p-6">
            <ul className="flex flex-col gap-3">
              {r.puntos.map((p) => (
                <li key={p} className="flex gap-3 texto-m text-texto">
                  <Icono nombre="check" tamano={18} className="mt-1 shrink-0 text-camino-3-texto" />
                  <span className="min-w-0 break-words">{p}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2 border-t border-borde-sutil pt-3">
              <Etiqueta tipo="referencial" />
              <span className="texto-pie text-texto-3">Costos referenciales; sueldo y lugares de estudio son datos ficticios de la demo.</span>
            </div>
          </section>
          <Compartir titulo={`Resumen de ${r.nombre} · Rumbo`} texto={`Te comparto el resumen de ${r.nombre} que armé con Rumbo:`} />
          <p className="flex items-center gap-1.5 texto-pie text-texto-3">
            <Icono nombre="candado" tamano={14} /> Rumbo no guarda datos: este resumen no tiene el nombre ni las notas de nadie.
          </p>
        </>
      )}
    </main>
  );
}
