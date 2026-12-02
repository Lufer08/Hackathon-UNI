import { RegistrarVista } from "@/components/impacto/RegistrarVista";
import { HojaDeRuta } from "@/components/ruta/HojaDeRuta";
import { BotonEnlace, EncabezadoApp, Icono } from "@/components/ui";
import { cargarCarreras, verCarrera } from "@/lib/motor";
import { Suspense } from "react";

// HU-34 · Mi hoja de ruta (`/caminos/[id]/ruta`). El carreraId se valida contra el CSV.

export function generateStaticParams() {
  return cargarCarreras().map((c) => ({ id: c.id }));
}

export default function Ruta({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie print:bg-fondo-base">
      <div className="print:hidden">
        <EncabezadoApp seccion="caminos" paso={4} />
      </div>
      <Suspense fallback={<p className="px-4 py-10 texto-m text-texto-3 md:px-12">Cargando…</p>}>
        <ContenidoRuta params={params} />
      </Suspense>
    </div>
  );
}

async function ContenidoRuta({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const carrera = verCarrera(id);
  return (
    <main className="mx-auto flex w-full max-w-[880px] flex-1 flex-col gap-6 px-4 py-6 md:px-12 md:py-8">
      {!carrera ? (
        <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-xl border border-borde-sutil bg-fondo-base p-8 text-center">
          <h1 className="texto-h3">No encontramos ese camino</h1>
          <p className="texto-m text-texto-2">Solo mostramos carreras de la lista del reto.</p>
          <BotonEnlace href="/caminos" icono="flecha">
            Ver mis caminos
          </BotonEnlace>
        </div>
      ) : (
        <>
          <BotonEnlace href={`/caminos/${carrera.id}`} tipo="fantasma" tamano="M" className="-ml-3 w-fit print:hidden">
            <Icono nombre="atras" tamano={18} /> Ver el detalle
          </BotonEnlace>
          <div className="flex flex-col gap-2">
            <span className="texto-etiqueta text-primario">Mi hoja de ruta</span>
            <h1 className="texto-h2">{carrera.nombre}: tus próximos pasos</h1>
            <p className="texto-m text-texto-2">
              Una lista para avanzar a tu ritmo. Márcalos cuando los hagas; no hay apuro ni un orden obligatorio.
            </p>
          </div>
          <HojaDeRuta carreraId={carrera.id} />
          <RegistrarVista evento="ruta_vista" />
        </>
      )}
    </main>
  );
}
