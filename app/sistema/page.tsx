import { Boton, Burbuja, Chip, EncabezadoApp, Etiqueta, Icono, Progreso } from "@/components/ui";
import { TarjetaCamino } from "@/components/caminos/TarjetaCamino";
import type { Recomendacion } from "@/lib/contratos";
import { infoExtra } from "@/lib/motor/muestra";
import recomendacionesP01 from "@/mocks/recomendaciones-P01.json";
import { DemoCampoMensaje } from "./DemoCampoMensaje";

const RECOMENDACIONES = recomendacionesP01 as Recomendacion[];

// Vitrina de los componentes base (Figma · 🎨 Sistema de diseño). Sirve para revisar que el código coincide con el Figma.
// Dueño: frente C. No es parte del flujo de la demo.
export default function Sistema() {
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <EncabezadoApp seccion="caminos" paso={2} />
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 py-10 md:px-12">
        <h1 className="texto-h1">Componentes base</h1>

        <section className="flex flex-col gap-4">
          <h2 className="texto-h4">Botones</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Boton icono="flecha">Empezar a conversar</Boton>
            <Boton tipo="secundario">Probar con un perfil de ejemplo</Boton>
            <Boton tipo="fantasma" tamano="M">Salir</Boton>
            <Boton tamano="M" icono="flecha">Ver detalle</Boton>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="texto-h4">Chips de selección</h2>
          <div className="flex flex-wrap gap-2">
            <Chip seleccionado>Corta · 2 a 3 años</Chip>
            <Chip>Larga · 5 años</Chip>
            <Chip>Me da igual</Chip>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="texto-h4">Etiquetas de dato</h2>
          <div className="flex flex-wrap gap-2">
            <Etiqueta tipo="referencial" />
            <Etiqueta tipo="muestra" />
            <Etiqueta tipo="ficticio" />
            <Etiqueta tipo="no-lo-se" />
            <Etiqueta tipo="publica" />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="texto-h4">Progreso de los 4 momentos</h2>
          <Progreso paso={3} />
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="texto-h4">Chat</h2>
          <div className="flex flex-col gap-3 rounded-2xl border border-borde-sutil bg-fondo-base p-6">
            <Burbuja autor="rumbo">¡Hola! No hay respuestas correctas. ¿Qué haces en tu tiempo libre que se te pasan las horas?</Burbuja>
            <Burbuja autor="estudiante">Me paso horas en la compu.</Burbuja>
            <DemoCampoMensaje />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="texto-h4">Tarjetas de camino (mock de P01)</h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {RECOMENDACIONES.slice(0, 3).map((r, i) => (
              <TarjetaCamino
                key={r.carreraId}
                numero={(i + 1) as 1 | 2 | 3}
                recomendacion={r}
                sueldoRef={infoExtra(r.carreraId)?.sueldoRef}
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="texto-h4">Colores de los caminos</h2>
          <div className="flex flex-wrap gap-3">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`flex size-11 items-center justify-center rounded-md font-titulo text-lg font-bold ${
                  n === 1 ? "bg-camino-1 text-texto-sobre-oscuro" : n === 2 ? "bg-camino-2 text-texto" : "bg-camino-3 text-texto"
                }`}
              >
                {n}
              </span>
            ))}
            <span className="flex items-center gap-2 texto-s text-texto-2">
              <Icono nombre="info" tamano={16} /> Siempre con su número; sobre naranja o menta, texto en tinta.
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
