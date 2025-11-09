/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
  ],
  test: {
    globals: true, // Allows using test, expect, etc. without explicit imports
    environment: "jsdom", // Specifies the testing environment
    includeSource: ["src/**/*.{ts,tsx}"], // Include source files for coverage
    setupFiles: "./src/setupTests.ts", // Path to your test setup file
  },
});
