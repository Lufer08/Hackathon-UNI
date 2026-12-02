import { NavbarInicio } from "@/components/inicio/NavbarInicio";
import { Icono } from "@/components/ui";
import { medicionActiva, totales, type Evento, type Totales } from "@/lib/metricas";
import { connection } from "next/server";
import { Suspense } from "react";

// HU-38 · Impacto (`/impacto`, D-024): totales anónimos de los últimos 30 días. Solo contadores: sin IP, ids ni texto.

export const metadata = { title: "Impacto · Rumbo" };

const EMBUDO: { evento: Evento; texto: string; base?: Evento }[] = [
  { evento: "conversacion_inicio", texto: "Empezaron a conversar" },
  { evento: "perfil_listo", texto: "Terminaron la conversación", base: "conversacion_inicio" },
  { evento: "ejemplo_usado", texto: "Probaron un perfil de ejemplo" },
  { evento: "caminos_vistos", texto: "Vieron sus 3 caminos" },
  { evento: "simulador_usado", texto: "Exploraron con “¿Y si…?”", base: "caminos_vistos" },
  { evento: "detalle_visto", texto: "Abrieron el detalle de un camino" },
  { evento: "duda_enviada", texto: "Preguntas en Dudas" },
  { evento: "resumen_familia", texto: "Pidieron el resumen para su familia" },
  { evento: "ruta_vista", texto: "Abrieron su hoja de ruta", base: "caminos_vistos" },
  { evento: "codigo_copiado", texto: "Copiaron su código para el tutor", base: "caminos_vistos" },
];

const pct = (n: number, base: number) => (base ? `${Math.round((n / base) * 100)} %` : "—");

function Tablero({ t }: { t: Totales }) {
  const respuestas = t.util_si + t.util_algo + t.util_no;
  return (
    <div className="flex flex-col gap-6">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EMBUDO.map((e) => (
          <li key={e.evento} className="flex flex-col gap-1 rounded-xl border border-borde-sutil bg-fondo-base p-5">
            <span className="texto-dato text-texto">{t[e.evento]}</span>
            <span className="texto-s text-texto-2">{e.texto}</span>
            {e.base && (
              <span className="texto-pie text-texto-3">
                {pct(t[e.evento], t[e.base])} de “{EMBUDO.find((x) => x.evento === e.base)!.texto.toLowerCase()}”
              </span>
            )}
          </li>
        ))}
      </ul>
      <section className="flex flex-col gap-3 rounded-xl bg-fondo-base p-5 md:p-6">
        <h2 className="texto-h4">¿Te ayudó Rumbo?</h2>
        <p className="texto-s text-texto-2">{respuestas} respuestas</p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {[
            ["Sí", t.util_si, "bg-camino-3-suave text-camino-3-texto"],
            ["Más o menos", t.util_algo, "bg-sol-suave text-texto-sol"],
            ["No", t.util_no, "bg-camino-2-suave text-camino-2-texto"],
          ].map(([texto, n, clases]) => (
            <li key={texto as string} className={`flex items-baseline justify-between rounded-lg p-4 ${clases}`}>
              <span className="texto-m font-semibold">{texto}</span>
              <span className="texto-m">
                {n} · {pct(n as number, respuestas)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

async function Datos() {
  await connection();
  if (!medicionActiva()) {
    return (
      <p className="rounded-xl border border-borde-sutil bg-fondo-base p-6 texto-m text-texto-2">
        La medición está apagada: faltan las variables de entorno de Upstash Redis. La app funciona igual.
      </p>
    );
  }
  const t = await totales(30);
  if (!t) return <p className="texto-m text-texto-2">No pude leer los contadores ahora. Prueba en un momento.</p>;
  return <Tablero t={t} />;
}

export default function Impacto() {
  return (
    <div className="flex flex-1 flex-col bg-fondo-superficie">
      <NavbarInicio />
      <main className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 px-4 py-8 md:px-12 md:py-10">
        <div className="flex flex-col gap-2">
          <span className="texto-etiqueta text-primario">Cómo medimos el impacto</span>
          <h1 className="texto-h2 md:texto-h1">Rumbo en números</h1>
          <p className="max-w-2xl texto-m text-texto-2">Totales de los últimos 30 días. Cada número es un contador anónimo por día.</p>
        </div>
        <Suspense fallback={<p className="texto-m text-texto-3">Cargando…</p>}>
          <Datos />
        </Suspense>
        <p className="flex items-center gap-1.5 texto-pie text-texto-3">
          <Icono nombre="candado" tamano={14} /> No guardamos IP, nombres, conversaciones ni perfiles: solo cuántas veces pasó cada cosa.
        </p>
      </main>
    </div>
  );
}
