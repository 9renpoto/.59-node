import { defineConfig } from "oxlint";
import solid from "eslint-plugin-solid/configs/v2";

export default defineConfig({
  jsPlugins: ["eslint-plugin-solid"],
  settings: solid.settings,
  overrides: [
    {
      files: ["packages/ui/{src,solid}/**/*.tsx"],
      rules: solid.rules,
    },
  ],
});
