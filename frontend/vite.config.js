import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // reachable from your phone on the same Wi-Fi
    allowedHosts: [".devtunnels.ms"], // VS Code port forwarding links
    proxy: { "/api/": "http://localhost:8000" }, // FastAPI backend (trailing slash so /api.js isn't forwarded)
  },
});
