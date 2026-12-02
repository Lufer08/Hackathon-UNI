import { describe, expect, it } from "vitest";
import { POST as rutaPost } from "../app/api/ruta/route";
import { enlaceResumen } from "../lib/enlaces";
import { hojaDeRuta, perfilEjemplo, recomendar } from "../lib/motor";

const ids = (perfilId: string) => {
  const p = perfilEjemplo(perfilId)!;
  return hojaDeRuta(recomendar(p)[0].carreraId, p)!.pasos.map((x) => x.id);
};

describe("HU-34 · Mi hoja de ruta", () => {
  it("todos los perfiles tienen entre 5 y 8 pasos, empiezan en casa y terminan en dudas", () => {
    for (let i = 1; i <= 10; i++) {
      const pasos = ids(`P${String(i).padStart(2, "0")}`);
      expect(pasos.length).toBeGreaterThanOrEqual(5);
      expect(pasos.length).toBeLessThanOrEqual(8);
      expect(pasos[0]).toBe("familia");
      expect(pasos.at(-1)).toBe("dudas");
    }
  });
  it("reacciona a la preocupación: costo → Beca 18, familia → tutor, mudanza → dónde estudiar", () => {
    expect(ids("P01")).toContain("beca");
    expect(ids("P09")).toContain("beca");
    expect(ids("P08")).toContain("tutor");
    expect(ids("P08")).not.toContain("beca");
    expect(ids("P04")).toContain("donde");
  });
  it("los datos de la muestra llevan la etiqueta de ficticios y el resumen no lleva datos personales", () => {
    const p = perfilEjemplo("P01")!;
    const r = hojaDeRuta("C27", p)!;
    expect(r.pasos.find((x) => x.id === "postular")?.etiqueta).toBe("ficticio");
    expect(r.pasos[0].enlace?.href).toBe("/resumen?carrera=C27&ciudad=Lima");
    expect(enlaceResumen("C27")).toBe("/resumen?carrera=C27");
  });
  it("la ruta valida la carrera y el perfil", async () => {
    const post = (b: unknown) => rutaPost(new Request("http://x/api/ruta", { method: "POST", body: JSON.stringify(b) }));
    const p = perfilEjemplo("P01");
    expect((await post({ carreraId: "C27", perfil: p })).status).toBe(200);
    expect((await post({ carreraId: "C99", perfil: p })).status).toBe(404);
    expect((await post({ carreraId: "C27" })).status).toBe(400);
  });
});
