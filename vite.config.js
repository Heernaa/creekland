import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Rutas relativas para que funcione en GitHub Pages (subcarpeta /riverland_manual/)
  base: "./",
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      // Cada página HTML nueva debe añadirse aquí para que entre en el build
      input: [
        "index.html",
        "src/html/artistas.html",
        "src/html/escenarios.html",
        "src/html/entradas.html",
        "src/html/compra-entrada.html",
      ],
    },
  },
});
