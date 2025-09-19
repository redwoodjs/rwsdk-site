import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { redwood } from "rwsdk/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import contentCollections from "@content-collections/vite";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "content-collections": path.resolve(
        __dirname,
        ".content-collections/generated"
      ),
    },
  },
  environments: {
    ssr: {},
  },
  plugins: [
    cloudflare({
      viteEnvironment: { name: "worker" },
    }),
    redwood(),
    tailwindcss(),
    contentCollections(),
  ],
});
