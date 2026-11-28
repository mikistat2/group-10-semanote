import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The dev server proxies /api to the Express server, so the browser only ever
// talks to its own origin and the Addis key never leaves the server.
// If you change PORT in server/.env, change it here too.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // lets you open it from your phone on the same Wi-Fi (see README)
    proxy: { "/api": "http://localhost:3001" },
  },
});
