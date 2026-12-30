import solid from "@astrojs/solid-js";
import cloudflare from "@astrojs/cloudflare";
import preact from "@astrojs/preact";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: cloudflare(),
  integrations: [
    solid({ include: "**/solid/**" }),
    preact({ exclude: "**/solid/**" }),
  ],
});
