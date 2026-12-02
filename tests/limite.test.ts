import { beforeEach, describe, expect, it } from "vitest";
import { POST as dudas } from "../app/api/dudas/route";
import { dentroDelLimite, MAXIMO_POR_MINUTO, reiniciarLimite } from "../lib/limite";

const pedido = (ip?: string) => new Request("http://x/api/dudas", { method: "POST", headers: ip ? { "x-forwarded-for": ip } : {}, body: "{}" });

describe("HU-41 · límite de uso por IP (solo en memoria)", () => {
  beforeEach(reiniciarLimite);
  it("deja pasar hasta el máximo por minuto y luego corta; otra IP no se ve afectada", () => {
    for (let i = 0; i < MAXIMO_POR_MINUTO; i++) expect(dentroDelLimite(pedido("1.1.1.1"), 1000)).toBe(true);
    expect(dentroDelLimite(pedido("1.1.1.1"), 1000)).toBe(false);
    expect(dentroDelLimite(pedido("2.2.2.2"), 1000)).toBe(true);
    expect(dentroDelLimite(pedido("1.1.1.1"), 1000 + 61_000)).toBe(true);
  });
  it("sin IP (local) no limita", () => {
    for (let i = 0; i < MAXIMO_POR_MINUTO + 5; i++) expect(dentroDelLimite(pedido(), 1000)).toBe(true);
  });
  it("la ruta responde 429 con Retry-After", async () => {
    for (let i = 0; i < MAXIMO_POR_MINUTO; i++) dentroDelLimite(pedido("3.3.3.3"));
    const r = await dudas(pedido("3.3.3.3"));
    expect(r.status).toBe(429);
    expect(r.headers.get("Retry-After")).toBe("60");
  });
});
