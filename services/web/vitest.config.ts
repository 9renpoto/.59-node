import path from "node:path";
import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  root: __dirname,
  plugins: [solid()],
  server: {
    fs: {
      allow: [__dirname, path.resolve(__dirname, "../../")],
    },
  },
  test: {
    reporters: [
      ["junit", { outputFile: path.resolve(__dirname, "junit.xml") }],
    ],
    environment: "happy-dom",
    globals: true,
    setupFiles: path.resolve(__dirname, "src/tests/setup.ts"),
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      allowExternal: true,
      exclude: ["**/*.stories.*", "**/twind.config.ts"],
    },
    include: ["src/tests/**/*.test.tsx"],
  },
  resolve: {
    alias: [
      {
        find: "@app/ui/twind.config",
        replacement: path.resolve(
          __dirname,
          "../../packages/ui/twind.config.ts",
        ),
      },
    ],
  },
});
