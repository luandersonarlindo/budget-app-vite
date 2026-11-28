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
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Vitest: testes das funções puras (src/**/*.test.js), sem navegador.
  test: {
    include: ["src/**/*.test.js"],
    setupFiles: ["./src/test/setup.js"],
  },
}))