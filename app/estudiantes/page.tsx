import { Estudiantes } from "@/components/estudiantes/Estudiantes";
import { EncabezadoApp, Etiqueta } from "@/components/ui";
import { cargarCarreras } from "@/lib/motor";
import { Suspense } from "react";

// Figma 08 · Habla con un estudiante (`/estudiantes`, HU-30). Estudiantes ficticios y cita simulada (D-005).
export default function PaginaEstudiantes() {
  const carreras = cargarCarreras().map((c) => ({ id: c.id, nombre: c.nombre }));
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <EncabezadoApp seccion="estudiantes" paso={3} />
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-6 md:px-12 md:py-8">
        <div className="flex flex-col gap-3">
          <h1 className="texto-h2">Habla con un estudiante</h1>
          <p className="texto-m text-texto-2">
            Estudiantes verificados de 5.° ciclo o más te cuentan cómo es la carrera por dentro.
          </p>
          <div>
            <Etiqueta tipo="ficticio" />
          </div>
        </div>
        <Suspense fallback={<p className="texto-m text-texto-3">Cargando…</p>}>
          <Estudiantes carreras={carreras} />
        </Suspense>
      </main>
    </div>
  );
}
