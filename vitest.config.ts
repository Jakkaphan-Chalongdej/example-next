import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // ข้าม PostCSS/Tailwind ของโปรเจกต์ — เทสต์ไม่ต้องใช้ CSS (component ใช้ inline style)
  css: { postcss: {} },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
});
