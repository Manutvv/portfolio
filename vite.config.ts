import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://manutvv.github.io/portfolio/
export default defineConfig({
  base: "/portfolio/",
  plugins: [react()],
});
