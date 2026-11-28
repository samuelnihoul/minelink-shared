import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  test: {
    environment: "node",
    env: {
      SESSION_SECRET: "test-session-secret-32b-minimum",
      BCRYPT_ROUNDS: "4",
    },
  },
});
