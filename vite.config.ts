import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tamaguiPlugin } from "@tamagui/vite-plugin";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    tamaguiPlugin({
      // points to your tamagui config file
      config: "./tamagui.config.ts",
      // points to any linked packages or node_modules
      // that have tamagui components to optimize
      components: ["tamagui"],
      // turns on the optimizing compiler
      optimize: true,
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 8082,
    open: true,
    hmr: {
      overlay: false,
    },
  },
});
