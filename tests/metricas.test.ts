import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as evento } from "../app/api/evento/route";
import { diaLima, EVENTOS, esEvento, registrar, totales } from "../lib/metricas";

const post = (cuerpo: unknown) => evento(new Request("http://x/api/evento", { method: "POST", body: JSON.stringify(cuerpo) }));

describe("HU-38 · medición anónima", () => {
  const antes = { ...process.env };
  beforeEach(() => {
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.KV_REST_API_URL;
    delete process.env.KV_REST_API_TOKEN;
  });
  afterEach(() => {
    process.env = { ...antes };
    vi.unstubAllGlobals();
  });

  it("solo acepta eventos de la lista cerrada", async () => {
    expect(esEvento("perfil_listo")).toBe(true);
    expect(esEvento("nombre_del_alumno")).toBe(false);
    expect((await post({ evento: "perfil_listo" })).status).toBe(204);
    expect((await post({ evento: "hackeo" })).status).toBe(400);
  });

  it("sin variables no mide nada y no falla", async () => {
    const f = vi.fn();
    vi.stubGlobal("fetch", f);
    expect(await registrar("util_si")).toBe(false);
    expect(await totales()).toBeNull();
    expect(f).not.toHaveBeenCalled();
  });

  it("con Upstash suma el contador del día en Lima y no envía nada más", async () => {
    process.env.UPSTASH_REDIS_REST_URL = "https://ejemplo.upstash.io";
    process.env.UPSTASH_REDIS_REST_TOKEN = "t";
    const f = vi.fn(async () => new Response(JSON.stringify([{ result: 1 }, { result: 1 }])));
    vi.stubGlobal("fetch", f);
    expect(await registrar("util_si")).toBe(true);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://ejemplo.upstash.io/pipeline");
    const comandos = JSON.parse(init.body as string);
    expect(comandos[0]).toEqual(["INCR", `rumbo:ev:${diaLima()}:util_si`]);
    expect(JSON.stringify(comandos)).not.toMatch(/ip|perfil|texto/i);
  });

  it("suma los totales de varios días", async () => {
    process.env.KV_REST_API_URL = "https://kv";
    process.env.KV_REST_API_TOKEN = "t";
    const valores = Array.from({ length: 2 * EVENTOS.length }, (_, i) => (EVENTOS[i % EVENTOS.length] === "util_si" ? "3" : null));
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify([{ result: valores }]))));
    const t = (await totales(2))!;
    expect(t.util_si).toBe(6);
    expect(t.perfil_listo).toBe(0);
  });

  it("el día se calcula en hora de Lima", () => {
    expect(diaLima(new Date("2026-12-02T03:00:00Z"))).toBe("2026-12-01");
  });
});
