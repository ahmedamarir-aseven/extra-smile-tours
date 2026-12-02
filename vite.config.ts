import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    TanStackRouterVite({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes("node_modules")) {
                if (id.includes("leaflet")) return "vendor-leaflet";
                if (id.includes("lucide-react")) return "vendor-icons";
                if (id.includes("@tanstack")) return "vendor-router";
                if (id.includes("react-dom") || id.includes("\\react\\") || id.includes("/react/")) {
                  return "vendor-react";
                }
              }
            },
          },
        },
      },
}));
