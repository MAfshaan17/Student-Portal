import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

server: {
  host: '0.0.0.0',
  port: 5173,
  allowedHosts: [
    'oscar-realtor-brave-gaming.trycloudflare.com'
  ]
}
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { "/api": "http://127.0.0.1:8000" } }
});
