import { NavbarInicio } from "@/components/inicio/NavbarInicio";
import { BotonEnlace, Etiqueta, Icono, type NombreIcono } from "@/components/ui";

// HU-37 · Rumbo para colegios (`/colegios`, D-020). Costos de docs/pitch/costo.md (referenciales); sin cifras inventadas.

export const metadata = { title: "Rumbo para colegios" };

const SESION: { tiempo: string; titulo: string; texto: string; icono: NombreIcono }[] = [
  {
    tiempo: "Antes · 5 min",
    titulo: "Comparte el link",
    texto: "Los alumnos abren Rumbo en su celular o en la sala de cómputo. No necesitan cuenta ni instalar nada.",
    icono: "externo",
  },
  {
    tiempo: "Durante · 25 min",
    titulo: "Cada alumno conversa con Rumbo",
    texto: "Rumbo los conoce en una charla corta, les muestra 3 caminos reales con el porqué y resuelve sus dudas. Si alguno siente presión o angustia, le sugiere hablar contigo o con el psicólogo.",
    icono: "chat",
  },
  {
    tiempo: "Después · 15 min",
    titulo: "Miras el resumen del aula",
    texto: "Cada alumno copia su código anónimo. Lo pegas en el panel del tutor y ves qué les preocupa como grupo, con ideas para la próxima tutoría.",
    icono: "birrete",
  },
];

const PRIVACIDAD: { titulo: string; texto: string; icono: NombreIcono }[] = [
  { titulo: "Sin cuentas ni base de datos", texto: "Todo vive en el navegador del alumno y se borra al cerrar la pestaña.", icono: "candado" },
  { titulo: "Códigos anónimos", texto: "Solo dicen intereses, preocupaciones y caminos: nada de nombres, ciudades ni notas.", icono: "escudo" },
  { titulo: "Neutral", texto: "Ninguna universidad paga por aparecer y no hay rankings.", icono: "balanza" },
  { titulo: "No decide por nadie", texto: "Orienta y explica; la decisión es del alumno y su familia.", icono: "corazon" },
];

export default function Colegios() {
  return (
    <div className="flex flex-1 flex-col">
      <NavbarInicio />
      <main className="flex flex-col">
        <section className="bg-fondo-superficie">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-14 md:px-12 md:py-20">
            <span className="texto-etiqueta text-primario">Rumbo para colegios</span>
            <h1 className="max-w-3xl texto-h1 md:texto-display">Orientación vocacional para toda el aula, en una tutoría</h1>
            <p className="max-w-2xl texto-l text-texto-2">
              Rumbo acompaña a cada alumno de 4.° y 5.° de secundaria a elegir qué estudiar, y te da a ti una foto de lo que le
              preocupa al grupo. Gratis para el alumno y sin guardar sus datos.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <BotonEnlace href="/tutor" icono="flecha">
                Abrir el panel del tutor
              </BotonEnlace>
              <BotonEnlace href="/conversacion" tipo="secundario">
                Probar Rumbo como alumno
              </BotonEnlace>
            </div>
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-4 py-14 md:px-12 md:py-20">
          <div className="flex flex-col gap-2">
            <h2 className="texto-h2">Una tutoría de 45 minutos</h2>
            <p className="texto-m text-texto-2">Una guía simple para usarlo con tu sección.</p>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {SESION.map((s) => (
              <li key={s.titulo} className="flex flex-col gap-3 rounded-xl border border-borde-sutil bg-fondo-base p-6">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primario-suave text-primario">
                  <Icono nombre={s.icono} />
                </span>
                <span className="texto-etiqueta text-texto-3">{s.tiempo}</span>
                <h3 className="texto-h4">{s.titulo}</h3>
                <p className="texto-s text-texto-2">{s.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-fondo-superficie">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 py-14 md:px-12 md:py-20">
            <h2 className="texto-h2">Cuidamos a tus alumnos</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PRIVACIDAD.map((p) => (
                <li key={p.titulo} className="flex flex-col gap-3 rounded-xl bg-fondo-base p-6">
                  <Icono nombre={p.icono} className="text-camino-3-texto" />
                  <h3 className="texto-m font-semibold text-texto">{p.titulo}</h3>
                  <p className="texto-s text-texto-2">{p.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-14 md:px-12 md:py-20">
          <h2 className="texto-h2">¿Cuánto cuesta?</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-xl border border-borde-sutil bg-fondo-base p-6">
              <span className="texto-etiqueta text-texto-3">Hoy</span>
              <p className="texto-dato text-texto">S/ 0</p>
              <p className="texto-s text-texto-2">Funciona con las capas gratuitas del modelo de IA y del hosting.</p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl border border-borde-sutil bg-fondo-base p-6">
              <span className="texto-etiqueta text-texto-3">Si pagáramos el modelo</span>
              <p className="texto-dato text-texto">≈ S/ 22</p>
              <p className="texto-s text-texto-2">por cada 1 000 alumnos (unos 2 céntimos por conversación).</p>
              <div>
                <Etiqueta tipo="referencial" />
              </div>
            </div>
          </div>
          <p className="texto-pie text-texto-3">
            Costo calculado con los tokens medidos en una conversación real y precios públicos de referencia (diciembre de 2026). Las
            universidades no pagan, para mantener la neutralidad.
          </p>
        </section>
      </main>
    </div>
  );
}
