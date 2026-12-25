import path from "node:path";
import preact from "@preact/preset-vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  root: __dirname,
  plugins: [preact()],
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
    server: {
      deps: {
        inline: [/packages\/ui\//, /@testing-library\/preact/],
      },
    },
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
      // Force a single preact instance (packages/ui and testing-library would
      // otherwise resolve the hoisted copy, which differs from this workspace's).
      {
        find: /^preact$/,
        replacement: path.resolve(
          __dirname,
          "node_modules/preact/dist/preact.mjs",
        ),
      },
      {
        find: /^preact\/jsx-(dev-)?runtime$/,
        replacement: path.resolve(
          __dirname,
          "node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs",
        ),
      },
      {
        find: /^preact\/hooks$/,
        replacement: path.resolve(
          __dirname,
          "node_modules/preact/hooks/dist/hooks.mjs",
        ),
      },
      {
        find: /^preact\/compat$/,
        replacement: path.resolve(
          __dirname,
          "node_modules/preact/compat/dist/compat.mjs",
        ),
      },
      {
        find: "@app/ui/LoginForm",
        replacement: path.resolve(
          __dirname,
          "../../packages/ui/src/LoginForm/LoginForm.tsx",
        ),
      },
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
