import { duracion, rangoPension } from "@/components/caminos/formato";
import { ChatDudas } from "@/components/chat/ChatDudas";
import { BotonEnlace, EncabezadoApp, Etiqueta, Icono } from "@/components/ui";
import { cargarCarreras, verCarrera } from "@/lib/motor";
import { Suspense } from "react";

// Figma 07 · Dudas (`/caminos/[id]/dudas`, HU-13). El carreraId se valida contra el CSV.

export function generateStaticParams() {
  return cargarCarreras().map((c) => ({ id: c.id }));
}

export default function Dudas({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <EncabezadoApp seccion="caminos" paso={4} />
      <Suspense fallback={<p className="px-4 py-10 texto-m text-texto-3 md:px-12">Cargando…</p>}>
        <ContenidoDudas params={params} />
      </Suspense>
    </div>
  );
}

async function ContenidoDudas({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const carrera = verCarrera(id);

  return (
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-4 py-6 md:px-12 md:py-8">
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
            <div className="flex flex-col gap-2">
              <span className="texto-etiqueta text-primario">Momento 4 · Dudas</span>
              <h1 className="texto-h2">Resolvamos tus dudas</h1>
            </div>
            <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
              <aside className="flex flex-col gap-4 rounded-xl border border-borde-sutil bg-fondo-base p-5 lg:sticky lg:top-6">
                <span className="texto-etiqueta text-texto-3">Camino elegido</span>
                <h2 className="texto-h3">{carrera.nombre}</h2>
                <ul className="flex flex-col gap-2.5 texto-s text-texto">
                  <li className="flex items-center gap-2">
                    <Icono nombre="birrete" tamano={18} className="text-texto-3" /> {carrera.tipo}
                  </li>
                  <li className="flex items-center gap-2">
                    <Icono nombre="reloj" tamano={18} className="text-texto-3" /> {duracion(carrera.duracionAnios)}
                  </li>
                  <li className="flex items-center gap-2">
                    <Icono nombre="billetera" tamano={18} className="text-texto-3" />
                    {rangoPension(carrera.pensionMin, carrera.pensionMax)}
                  </li>
                </ul>
                {carrera.pensionMin === 0 && (
                  <div>
                    <Etiqueta tipo="publica" />
                  </div>
                )}
                <BotonEnlace href={`/caminos/${carrera.id}`} tipo="secundario" tamano="M" anchoCompleto>
                  <Icono nombre="atras" tamano={18} /> Ver el detalle
                </BotonEnlace>
                <BotonEnlace href={`/caminos/${carrera.id}/ruta`} tipo="secundario" tamano="M" anchoCompleto>
                  <Icono nombre="brujula" tamano={18} /> Mi hoja de ruta
                </BotonEnlace>
              </aside>
              <section aria-label="Chat de dudas" className="flex flex-col overflow-hidden rounded-xl border border-borde-sutil bg-fondo-base">
                <ChatDudas carreraId={carrera.id} nombre={carrera.nombre} />
              </section>
            </div>
          </>
        )}
      </main>
  );
}
