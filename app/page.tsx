import { MenuPerfiles, type ResumenPerfil } from "@/components/inicio/MenuPerfiles";
import { NavbarInicio } from "@/components/inicio/NavbarInicio";
import { BotonEnlace, Icono, MarcaRumbo, MOMENTOS, type NombreIcono } from "@/components/ui";
import { cargarCarreras, infoBecas, perfilesEjemplo } from "@/lib/motor";
import Image from "next/image";
import hero from "@/public/hero-estudiante.jpg";

// Figma 01 · Inicio (con el menú 02 de perfiles de ejemplo). Dueño: frente C.

const PASOS: { icono: NombreIcono; texto: string }[] = [
  { icono: "chat", texto: "Conversamos de lo que te gusta, tus cursos fuertes, lo que prefieres y lo que te preocupa." },
  { icono: "brujula", texto: "Te mostramos 3 caminos con requisitos, duración, costo y salidas laborales." },
  { icono: "info", texto: "Ves el porqué de cada uno: qué parte de tu perfil suma y cuánto." },
  { icono: "familia", texto: "Resolvemos tus dudas sobre el camino que elegiste, y te ayudamos a contárselo a tu familia." },
];

const CONFIANZA: { icono: NombreIcono; titulo: string; texto: string }[] = [
  {
    icono: "candado",
    titulo: "No guardamos tus datos",
    texto: "Todo vive en tu navegador y se borra al cerrar la pestaña. No pedimos tu nombre ni tu correo.",
  },
  {
    icono: "balanza",
    titulo: "Somos neutrales",
    texto: "Ninguna universidad paga por aparecer. No hay rankings ni promociones.",
  },
  {
    icono: "escudo",
    titulo: "No inventamos",
    texto: "Solo sugerimos carreras de una lista real. Si un dato es referencial, lo decimos; si no sabemos algo, también.",
  },
];

export default function Inicio() {
  const perfiles: ResumenPerfil[] = perfilesEjemplo().map((p) => ({
    id: p.id ?? "",
    ciudad: p.ciudad,
    preocupacion: p.preocupacionTexto,
  }));
  const totalCarreras = cargarCarreras().length;
  const sellos = [
    { icono: "candado" as const, texto: "No guardamos tus datos" },
    { icono: "birrete" as const, texto: `${totalCarreras} carreras y técnicos reales` },
    { icono: "balanza" as const, texto: "Ninguna universidad paga por aparecer" },
  ];

  return (
    <div className="flex flex-1 flex-col bg-fondo-base">
      <NavbarInicio />

      <main className="flex flex-col">
        {/* Hero */}
        <section className="bg-fondo-superficie">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-12 md:px-12 md:py-20 lg:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col gap-6">
              <h1 className="texto-h1 md:texto-display">Descubre qué estudiar conversando, no llenando un test</h1>
              <p className="texto-l text-texto-2">
                Cuéntanos qué te gusta y qué te preocupa. Te mostramos 3 caminos reales, el porqué de cada uno, y te
                acompañamos con tus dudas.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <BotonEnlace href="/conversacion" icono="flecha" className="w-full sm:w-auto">
                  Empezar a conversar
                </BotonEnlace>
                <MenuPerfiles perfiles={perfiles} anchoCompleto />
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
                {sellos.map((s) => (
                  <li key={s.texto} className="flex items-center gap-1.5 texto-s text-texto-2">
                    <Icono nombre={s.icono} tamano={16} className="text-camino-3-texto" />
                    {s.texto}
                  </li>
                ))}
              </ul>
            </div>
            <Image
              src={hero}
              alt="Estudiante sonriendo mientras usa su laptop"
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="mx-auto flex w-full max-w-[1200px] scroll-mt-20 flex-col gap-8 px-4 py-14 md:px-12 md:py-20">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="texto-etiqueta text-primario">Cómo funciona</span>
            <h2 className="texto-h2">4 momentos, a tu ritmo</h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MOMENTOS.map((m, i) => (
              <li key={m} className="flex flex-col gap-3 rounded-xl border border-borde-sutil bg-fondo-base p-5">
                <span className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-md bg-primario-suave text-primario">
                    <Icono nombre={PASOS[i].icono} tamano={20} />
                  </span>
                  <span className="texto-etiqueta text-texto-3">Paso {i + 1}</span>
                </span>
                <h3 className="texto-h4">{m}</h3>
                <p className="texto-s text-texto-2">{PASOS[i].texto}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Por qué confiar */}
        <section id="por-que-confiar" className="scroll-mt-20 bg-fondo-superficie">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 py-14 md:px-12 md:py-20">
            <div className="flex max-w-2xl flex-col gap-3">
              <span className="texto-etiqueta text-primario">Por qué confiar</span>
              <h2 className="texto-h2">Te orientamos; la decisión es tuya</h2>
            </div>
            <ul className="grid gap-4 md:grid-cols-3">
              {CONFIANZA.map((c) => (
                <li key={c.titulo} className="flex flex-col gap-3 rounded-xl bg-fondo-base p-6">
                  <span className="flex size-10 items-center justify-center rounded-md bg-camino-3-suave text-camino-3-texto">
                    <Icono nombre={c.icono} tamano={20} />
                  </span>
                  <h3 className="texto-h4">{c.titulo}</h3>
                  <p className="texto-s text-texto-2">{c.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Llamado final */}
        <section className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-12 md:py-20">
          <div className="flex flex-col items-start gap-6 rounded-2xl bg-fondo-tinta p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="flex flex-col gap-2">
              <h2 className="texto-h2 text-texto-sobre-oscuro">¿Listo para encontrar tu rumbo?</h2>
              <p className="texto-m text-texto-sobre-oscuro/80">Son entre 6 y 10 preguntas. No necesitas registrarte.</p>
            </div>
            <BotonEnlace href="/conversacion" icono="flecha" className="w-full md:w-auto">
              Empezar a conversar
            </BotonEnlace>
          </div>
        </section>
      </main>

      {/* Pie con Beca 18 */}
      <footer className="border-t border-borde-sutil">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-10 md:flex-row md:items-start md:justify-between md:px-12">
          <div className="flex max-w-sm flex-col gap-3">
            <span className="flex items-center gap-2.5">
              <MarcaRumbo tamano={28} />
              <span className="font-titulo text-lg font-bold text-texto">Rumbo</span>
            </span>
            <p className="texto-s text-texto-3">
              Prototipo del equipo @ALTOKE para el hackathon (track IA y Educación). Los perfiles de ejemplo son ficticios.
            </p>
            <a href="/colegios" className="flex w-fit items-center gap-1.5 texto-s font-semibold text-primario hover:underline">
              ¿Eres tutor o director? Rumbo para colegios <Icono nombre="flecha" tamano={16} />
            </a>
          </div>
          <div className="flex max-w-md flex-col gap-2 rounded-xl bg-sol-suave p-5">
            <span className="flex items-center gap-2 texto-s font-semibold text-texto-sol">
              <Icono nombre="birrete" tamano={18} />
              ¿Te preocupa pagar la carrera?
            </span>
            <p className="texto-s text-texto-2">
              Beca 18 del PRONABEC financia estudios superiores a estudiantes con buen rendimiento y pocos recursos.
              Revisa los requisitos en su web oficial.
            </p>
            <a
              href={infoBecas().enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-1.5 texto-s font-semibold text-primario hover:underline"
            >
              Ir a PRONABEC <Icono nombre="externo" tamano={16} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
