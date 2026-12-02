import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { POST as chat } from "../app/api/chat/route";
import { POST as dudas } from "../app/api/dudas/route";
import { hayRiesgo, lineasVerificadas, respuestaCrisis } from "../lib/agente/crisis";
import { hayAngustia } from "../lib/agente/pedidos";
import { perfilEjemplo } from "../lib/motor";

describe("HU-40 · protocolo de crisis", () => {
  let antes: string | undefined;
  beforeEach(() => {
    antes = process.env.DEMO_OFFLINE;
    process.env.DEMO_OFFLINE = "0";
  });
  afterEach(() => {
    process.env.DEMO_OFFLINE = antes;
  });

  it("detecta señales de riesgo y no confunde preocupaciones comunes", () => {
    ["ya no quiero vivir", "a veces pienso en suicidarme", "quiero hacerme daño", "me quiero morir con todo esto", "Estaría mejor muerta"].forEach((t) =>
      expect(hayRiesgo(t), t).toBe(true),
    );
    ["me preocupa el costo", "¿dónde voy a vivir si me mudo?", "me muero de ganas de estudiar diseño", "mis papás me presionan"].forEach((t) =>
      expect(hayRiesgo(t), t).toBe(false),
    );
    expect(hayAngustia("¿dónde voy a vivir si me mudo?")).toBe(false);
  });

  it("la respuesta pide hablar ya con un adulto y no inventa números si no hay línea verificada", () => {
    const r = respuestaCrisis();
    expect(r).toMatch(/adulto de confianza/);
    expect(r).toMatch(/psicólogo/);
    if (!lineasVerificadas().length) expect(r).not.toMatch(/\d{3}/);
  });

  it("chat y dudas responden sin modelo (aunque haya claves) con la respuesta fija", async () => {
    const c = await chat(
      new Request("http://x/api/chat", {
        method: "POST",
        body: JSON.stringify({ mensajes: [{ rol: "rumbo", texto: "Hola" }, { rol: "estudiante", texto: "no quiero vivir más" }] }),
      }),
    );
    expect(c.headers.get("x-rumbo-fuente")).toBe("crisis");
    expect((await c.json()).respuesta).toBe(respuestaCrisis());
    const d = await dudas(
      new Request("http://x/api/dudas", {
        method: "POST",
        body: JSON.stringify({ carreraId: "C27", pregunta: "creo que voy a hacerme daño", perfil: perfilEjemplo("P01") }),
      }),
    );
    expect(d.headers.get("x-rumbo-fuente")).toBe("crisis");
  });
});
