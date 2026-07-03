import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// เคลียร์ DOM ระหว่าง test แต่ละตัว กันสถานะรั่วข้ามเทสต์
afterEach(() => {
  cleanup();
});
