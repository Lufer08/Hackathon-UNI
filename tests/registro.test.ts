import { describe, expect, it } from "vitest";
import { promptConversacion } from "../prompts/conversacion";
import { PROMPT_DUDAS } from "../prompts/dudas";
import { REGLA_REGISTRO } from "../prompts/registro";

const prompts = { conversacion: promptConversacion(["programar", "tecnología"]), dudas: PROMPT_DUDAS };

describe("registro adaptable (D-018)", () => {
  it("la regla pide sobriedad si escribe formal y cercanía si escribe relajado, sin cambiar los datos", () => {
    expect(REGLA_REGISTRO).toMatch(/serio o formal/);
    expect(REGLA_REGISTRO).toMatch(/sin signos de exclamación/);
    expect(REGLA_REGISTRO).toMatch(/relajado/);
    expect(REGLA_REGISTRO).toMatch(/mismos datos/);
  });

  for (const [nombre, texto] of Object.entries(prompts)) {
    it(`el prompt de ${nombre} incluye la regla y conserva el cuidado del menor`, () => {
      expect(texto).toContain(REGLA_REGISTRO);
      expect(texto).toMatch(/angustia, presión familiar o miedo/);
      expect(texto).toMatch(/tutor/);
      expect(texto).toMatch(/psicólogo del colegio/);
      expect(texto).not.toContain("${");
    });
  }
});

describe("conversación flexible (D-019)", () => {
  const prompt = promptConversacion(["programar", "tecnología"]);

  it("obliga a responder la duda actual antes de retomar el perfil", () => {
    expect(prompt).toMatch(/RESPONDE SIEMPRE/);
    expect(prompt).toMatch(/nunca la ignores/);
    expect(prompt).toMatch(/No lo sé con certeza/);
  });
});
