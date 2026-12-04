/** The one test configuration (D4: Vitest everywhere). Run it on the Bun runtime (`bun --bun vitest run`). */
import { defineConfig } from "vitest/config";

export default defineConfig({
  root: import.meta.dirname,
  test: { include: ["scripts/**/*.test.ts"], exclude: ["**/node_modules/**"] },
});
