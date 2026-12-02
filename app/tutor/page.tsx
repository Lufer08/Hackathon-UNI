import { NavbarInicio } from "@/components/inicio/NavbarInicio";
import { PanelTutor } from "@/components/tutor/PanelTutor";
import { crearCodigo } from "@/lib/codigo";
import { cargarCarreras, obtenerEtiquetas, perfilesEjemplo, recomendar } from "@/lib/motor";
import { Suspense } from "react";

// HU-36 · Panel del tutor (`/tutor`). El servidor solo entrega la lista de carreras y etiquetas del CSV para validar
// los códigos, y los códigos del aula de ejemplo (los 10 perfiles ficticios). Los códigos reales nunca llegan aquí.

export const metadata = { title: "Panel del tutor · Rumbo" };

export default function Tutor({ searchParams }: { searchParams: Promise<{ ejemplo?: string }> }) {
  const carreras = cargarCarreras().map((c) => ({ id: c.id, nombre: c.nombre, area: c.area }));
  const ejemplo = perfilesEjemplo()
    .map((p) => crearCodigo(p, recomendar(p)))
    .join("\n");
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <div className="print:hidden">
        <NavbarInicio />
      </div>
      <main className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 px-4 py-8 md:px-12 md:py-10">
        <div className="flex flex-col gap-2">
          <span className="texto-etiqueta text-primario">Para tutores</span>
          <h1 className="texto-h2 md:texto-h1">Lo que le preocupa a tu aula</h1>
          <p className="max-w-2xl texto-m text-texto-2">
            Junta los códigos anónimos de tus alumnos y mira qué les gusta, qué les preocupa y qué caminos están explorando. Así
            preparas la tutoría con lo que el grupo necesita.
          </p>
        </div>
        <Suspense fallback={<PanelTutor carreras={carreras} etiquetas={obtenerEtiquetas()} ejemplo={ejemplo} />}>
          <PanelConEjemplo searchParams={searchParams} carreras={carreras} etiquetas={obtenerEtiquetas()} ejemplo={ejemplo} />
        </Suspense>
      </main>
    </div>
  );
}

async function PanelConEjemplo({
  searchParams,
  ...props
}: { searchParams: Promise<{ ejemplo?: string }> } & Omit<Parameters<typeof PanelTutor>[0], "conEjemplo">) {
  const { ejemplo } = await searchParams;
  return <PanelTutor {...props} conEjemplo={ejemplo === "1"} />;
}
