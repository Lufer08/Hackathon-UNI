import { RegistrarVista } from "@/components/impacto/RegistrarVista";
import {
  ElegirCamino,
  InsigniaCamino,
  PorQue,
  ProsYContras,
  VolverACaminos,
} from "@/components/caminos/DetallePersonal";
import { duracion, rangoPension, rangoSueldo } from "@/components/caminos/formato";
import { BotonEnlace, EncabezadoApp, Etiqueta, Icono, type NombreIcono } from "@/components/ui";
import { cargarCarreras, fechaLarga, infoBecas, infoExtra, verCarrera } from "@/lib/motor";
import { Suspense, type ReactNode } from "react";

// Figma 05 · Detalle del camino (HU-18). Lo fijo (CSV y datos ficticios) se prerenderiza para las 40 carreras;
// lo que depende del perfil (puntaje, porqué, pros y contras) lo leen componentes cliente de sessionStorage.

export function generateStaticParams() {
  return cargarCarreras().map((c) => ({ id: c.id }));
}

function Tarjeta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`flex flex-col gap-4 rounded-xl border border-borde-sutil bg-fondo-base p-5 md:p-6 ${className}`}>{children}</section>;
}

function Fila({ icono, titulo, children }: { icono: NombreIcono; titulo: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-fondo-superficie text-texto-2">
        <Icono nombre={icono} tamano={18} />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="texto-etiqueta text-texto-3">{titulo}</span>
        <div className="texto-m text-texto">{children}</div>
      </div>
    </div>
  );
}

function NoEncontrado() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-xl border border-borde-sutil bg-fondo-base p-8 text-center">
      <span className="flex size-12 items-center justify-center rounded-lg bg-apoyo-suave text-texto-apoyo">
        <Icono nombre="brujula" tamano={24} />
      </span>
      <h1 className="texto-h3">No encontramos ese camino</h1>
      <p className="texto-m text-texto-2">Solo mostramos carreras de la lista del reto. Vuelve a tus caminos para elegir uno.</p>
      <BotonEnlace href="/caminos" icono="flecha">
        Ver mis caminos
      </BotonEnlace>
    </div>
  );
}

export default function Detalle({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <EncabezadoApp seccion="caminos" paso={3} />
      <Suspense fallback={<p className="px-4 py-10 texto-m text-texto-3 md:px-12">Cargando el camino…</p>}>
        <ContenidoDetalle params={params} />
      </Suspense>
    </div>
  );
}

async function ContenidoDetalle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const carrera = verCarrera(id);
  if (!carrera) {
    return (
      <main className="w-full px-4 py-10 md:px-12">
        <NoEncontrado />
      </main>
    );
  }

  const extra = infoExtra(carrera.id);
  const beca = infoBecas();
  const publica = carrera.pensionMin === 0;
  const hitos = extra?.admision
    ? [
        { fecha: extra.admision.fechaIdeal, texto: "Fecha ideal para postular", destacado: true },
        { fecha: extra.admision.proximoExamen, texto: "Próximo examen o proceso de admisión", destacado: false },
        ...(extra.admision.segundaOportunidad
          ? [{ fecha: extra.admision.segundaOportunidad, texto: "Segunda oportunidad", destacado: false }]
          : []),
      ].sort((a, b) => a.fecha.localeCompare(b.fecha))
    : [];
  const otros = extra?.beneficios ?? [];
  const beneficios = otros.some((b) => b.startsWith("Beca 18")) ? otros : [beca.nombre, ...otros];

  return (
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 pt-6 pb-28 md:px-12 md:pt-8 lg:pb-8">
        <VolverACaminos />
        <RegistrarVista evento="detalle_visto" />

        {/* Hero del camino */}
        <section className="flex flex-col gap-4 rounded-2xl bg-fondo-base p-6 shadow-flotante md:p-8">
          <InsigniaCamino carreraId={carrera.id} />
          <h1 className="texto-h2 md:texto-h1">{carrera.nombre}</h1>
          <div className="flex flex-wrap items-center gap-2 texto-m text-texto-2">
            <span>{carrera.tipo}</span>
            <span aria-hidden="true">·</span>
            <span>{carrera.area}</span>
            <span aria-hidden="true">·</span>
            <span>{duracion(carrera.duracionAnios)}</span>
            {publica && <Etiqueta tipo="publica" />}
          </div>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
          <div className="flex min-w-0 flex-col gap-6">
            {/* Ficha */}
            <Tarjeta>
              <h2 className="texto-h3">Ficha del camino</h2>
              <div className="grid gap-5 md:grid-cols-2">
                <Fila icono="requisitos" titulo="Requisitos">
                  {carrera.requisitos.join(", ")}
                </Fila>
                <Fila icono="reloj" titulo="Duración">
                  {duracion(carrera.duracionAnios)}
                </Fila>
                <Fila icono="billetera" titulo="Costo">
                  {rangoPension(carrera.pensionMin, carrera.pensionMax)}
                </Fila>
                <Fila icono="sueldo" titulo="Sueldo al empezar">
                  {extra?.sueldoRef ? (
                    <span className="flex flex-wrap items-center gap-2">
                      {rangoSueldo(extra.sueldoRef)} al mes <Etiqueta tipo="referencial" />
                    </span>
                  ) : (
                    <Etiqueta tipo="no-lo-se" />
                  )}
                </Fila>
                <Fila icono="maletin" titulo="Salidas laborales">
                  {carrera.salidasLaborales.join(" · ")}
                </Fila>
                <Fila icono="birrete" titulo="Cursos del colegio relacionados">
                  {carrera.cursosRelacionados.join(" · ")}
                </Fila>
              </div>
            </Tarjeta>

            {/* Cuándo postular */}
            {hitos.length > 0 && (
              <Tarjeta>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="texto-h3">Cuándo postular</h2>
                  <Etiqueta tipo="ficticio" />
                </div>
                <ol className="flex flex-col gap-0">
                  {hitos.map((h, i) => (
                    <li key={h.texto} className="flex gap-4">
                      <span className="flex flex-col items-center">
                        <span
                          className={`mt-1 size-3.5 shrink-0 rounded-full ${h.destacado ? "bg-sol ring-4 ring-sol-suave" : "border-2 border-borde-fuerte bg-fondo-base"}`}
                        />
                        {i < hitos.length - 1 && <span className="w-0.5 flex-1 bg-borde-sutil" />}
                      </span>
                      <span className="flex flex-col gap-0.5 pb-5">
                        <span className={`texto-m ${h.destacado ? "font-semibold text-texto" : "text-texto"}`}>{fechaLarga(h.fecha)}</span>
                        <span className={`texto-s ${h.destacado ? "text-texto-sol" : "text-texto-2"}`}>{h.texto}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="texto-pie text-texto-3">
                  Fechas de ejemplo para la demo. Las reales están en la web de admisión de cada institución.
                </p>
              </Tarjeta>
            )}

            <PorQue carreraId={carrera.id} />
            <ProsYContras carreraId={carrera.id} />
          </div>

          {/* Lateral */}
          <aside className="flex flex-col gap-4 lg:sticky lg:top-6">
            <Tarjeta>
              <ElegirCamino carreraId={carrera.id} />
              <p className="texto-s text-texto-2">Te acompañamos con tus dudas sobre este camino. Puedes cambiar de idea cuando quieras.</p>
              <div className="flex flex-col gap-2 border-t border-borde-sutil pt-4">
                <BotonEnlace href={`/caminos/${carrera.id}/ruta`} tipo="secundario" tamano="M" anchoCompleto>
                  <Icono nombre="brujula" tamano={18} /> Mi hoja de ruta
                </BotonEnlace>
                <BotonEnlace href={`/comparar?carrera=${carrera.id}`} tipo="secundario" tamano="M" anchoCompleto>
                  <Icono nombre="comparar" tamano={18} /> Comparar universidades
                </BotonEnlace>
                <BotonEnlace href={`/estudiantes?carrera=${carrera.id}`} tipo="secundario" tamano="M" anchoCompleto>
                  <Icono nombre="familia" tamano={18} /> Habla con un estudiante
                </BotonEnlace>
              </div>
            </Tarjeta>

            <Tarjeta>
              <h2 className="flex items-center gap-2 texto-h4">
                <Icono nombre="regalo" tamano={20} className="text-texto-sol" /> Beneficios y descuentos
              </h2>
              <ul className="flex flex-col gap-2">
                {beneficios.map((b) => (
                  <li key={b} className="flex gap-2 texto-s text-texto">
                    <Icono nombre="check" tamano={16} className="mt-0.5 shrink-0 text-camino-3-texto" />
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href={beca.enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-1.5 texto-s font-semibold text-primario hover:underline"
              >
                Requisitos de Beca 18 en PRONABEC <Icono nombre="externo" tamano={16} />
              </a>
              <div>
                <Etiqueta tipo="referencial" />
              </div>
            </Tarjeta>

            {extra?.dondeEstudiar?.length ? (
              <Tarjeta>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 texto-h4">
                    <Icono nombre="ubicacion" tamano={20} className="text-texto-2" /> Dónde estudiarlo
                  </h2>
                  <Etiqueta tipo="ficticio" />
                </div>
                <ul className="flex flex-col divide-y divide-borde-sutil">
                  {extra.dondeEstudiar.map((d) => (
                    <li key={`${d.ciudad}-${d.tipo}`} className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0">
                      <span className="texto-s font-semibold text-texto">
                        {d.ciudad} · {d.tipo}
                      </span>
                      <span className="texto-s text-texto-2">{d.costo}</span>
                    </li>
                  ))}
                </ul>
              </Tarjeta>
            ) : null}
          </aside>
        </div>
        {/* Celular: la acción principal siempre a mano (T-C-07) */}
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-borde-sutil bg-fondo-base/95 p-4 backdrop-blur lg:hidden">
          <ElegirCamino carreraId={carrera.id} />
        </div>
      </main>
  );
}
