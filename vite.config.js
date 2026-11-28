import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Vercel publica na raiz ("/"). O GitHub Pages, enquanto existir, usa BASE_PATH=/budget-app-vite/
  // (definido no workflow), porque o site fica em luandersonarlindo.github.io/budget-app-vite/.
  base: command === "build" ? process.env.BASE_PATH || "/" : "/",
  plugins: [react(), tailwindcss()],
  // A API roda à parte (server/dev.js): no Docker é http://api:3001, fora dele http://localhost:3001.
  server: {
    proxy: {
      "/api": process.env.API_PROXY_TARGET || "http://localhost:3001",
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Vitest: testes das funções puras (src/**/*.test.js), sem navegador.
  test: {
    include: ["src/**/*.test.js", "server/**/*.test.js"],
    setupFiles: ["./src/test/setup.js"],
  },
}))