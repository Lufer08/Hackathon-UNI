import { BotonEnlace, Icono } from "@/components/ui";
import type { Perfil, Preocupacion } from "@/lib/contratos";
import type { ReactNode } from "react";
import { capital } from "./formato";

// Barra "Así te entendí" del Figma 04: el perfil que usó el motor, con botón para corregirlo.

const PREOCUPACIONES: Record<Preocupacion, string> = {
  costo: "el costo",
  duracion: "que dure mucho",
  familia: "lo que piensa tu familia",
  mudanza: "tener que mudarte",
  elegir_mal: "elegir mal",
  notas: "que tus notas no alcancen",
  no_existe_en_ciudad: "que no exista en tu ciudad",
  indecision: "no saber qué te gusta",
};

const DURACION = { corta: "corta", larga: "larga", indiferente: "" } as const;
const TIPO = { tecnico: "técnico", universidad: "universidad", indiferente: "" } as const;

export function notasDestacadas(perfil: Perfil): string[] {
  const entradas = Object.entries(perfil.notas);
  const ad = entradas.filter(([, n]) => n === "AD");
  return (ad.length ? ad : entradas.filter(([, n]) => n === "A")).map(([curso, n]) => `${n} en ${curso}`);
}

export function textoPreferencia(perfil: Perfil): string {
  if (perfil.preferenciaTexto) return perfil.preferenciaTexto;
  const partes = [DURACION[perfil.preferencias.duracion] && `carrera ${DURACION[perfil.preferencias.duracion]}`, TIPO[perfil.preferencias.tipo]].filter(Boolean);
  return partes.length ? partes.join(", ") : "sin preferencia";
}

export function textoPreocupacion(perfil: Perfil): string {
  if (perfil.preocupacionTexto) return perfil.preocupacionTexto;
  return perfil.preocupaciones.map((p) => PREOCUPACIONES[p]).join(", ") || "ninguna en especial";
}

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="texto-etiqueta text-texto-3">{titulo}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

const Pastilla = ({ children, clases = "bg-primario-suave text-primario" }: { children: ReactNode; clases?: string }) => (
  <span className={`rounded-full px-3 py-1 texto-s font-semibold ${clases}`}>{children}</span>
);

export function AsiTeEntendi({ perfil }: { perfil: Perfil }) {
  const notas = notasDestacadas(perfil);
  return (
    <section
      aria-labelledby="asi-te-entendi"
      className="flex flex-col gap-5 rounded-xl border border-borde-sutil bg-fondo-base p-5 md:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="asi-te-entendi" className="flex items-center gap-2 texto-h4">
            <Icono nombre="chat" tamano={20} className="text-primario" />
            Así te entendí
          </h2>
          {perfil.id && <span className="texto-etiqueta text-texto-3">Perfil de ejemplo {perfil.id} · {perfil.ciudad}</span>}
        </div>
        <BotonEnlace href="/conversacion" tipo="fantasma" tamano="M" className="-mr-2">
          <Icono nombre="lapiz" tamano={18} /> Corregir
        </BotonEnlace>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Grupo titulo="Te gusta">
          {perfil.intereses.map((i) => (
            <Pastilla key={i}>{i}</Pastilla>
          ))}
        </Grupo>
        <Grupo titulo="Te va bien en">
          {notas.length ? (
            notas.map((n) => (
              <Pastilla key={n} clases="bg-camino-3-suave text-camino-3-texto">
                {n}
              </Pastilla>
            ))
          ) : (
            <span className="texto-s text-texto-2">Aún no lo sé</span>
          )}
        </Grupo>
        <Grupo titulo="Prefieres">
          <span className="texto-s text-texto">{capital(textoPreferencia(perfil))}</span>
        </Grupo>
        <Grupo titulo="Te preocupa">
          <span className="texto-s text-texto">{capital(textoPreocupacion(perfil))}</span>
        </Grupo>
      </div>
    </section>
  );
}
