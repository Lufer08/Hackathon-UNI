// HU-39 (D-025): configuración solo para `npm run eval` (agente real con claves). `npm test` no la usa.
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { include: ["evals/**/*.eval.ts"], testTimeout: 15 * 60_000, hookTimeout: 60_000, fileParallelism: false },
});
