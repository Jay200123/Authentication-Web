import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // Set up plugin for React and Tailwind CSS
  plugins: [react(), tailwindcss()],

  //Set up resolve aliases for cleaner imports
  resolve: {
    //Set up aliases for easier imports
    extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
    // Define aliases for directories
    alias: {
      "@": "/src",
      "@components": "/src/components",
      "@layouts": "/src/layouts",
      "@pages": "/src/pages",
      "@router": "/src/router",
      "@assets": "/src/assets",
      "@state": "/src/state",
      "@slice": "/src/state/slice",
      "@store": "/src/state/stores",
      "@validations": "/src/validations",
      "@utils": "/src/utils",
    },
  },
});
