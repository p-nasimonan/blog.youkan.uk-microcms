// .env は astro 設定ファイルでは読まれないので, 手動で読み込ませる
// @see https://docs.astro.build/ja/guides/environment-variables/
import { loadEnv } from "vite";
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import vercel from "@astrojs/vercel";

const { USE_MOCK, PUBLIC_SITE_URL } = loadEnv(
  process.env.NODE_ENV || "development",
  process.cwd(),
  ""
);

export default defineConfig({
  site: PUBLIC_SITE_URL || "https://blog.youkan.uk/",
  publicDir: USE_MOCK === "true" ? "public-mock" : "public",
  integrations: [tailwind()],
  adapter: vercel(),
  vite: {
    define: {
      "import.meta.env.USE_MOCK": JSON.stringify(USE_MOCK),
    },
  },
});