import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
process.env.VITE_SITE_URL ??= production ? `https://${production}` : "http://localhost:4173";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
