import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import UserSearchList from "../interview/user-search/UserSearchList";

/**
 * Hidden grading tests (ฝั่ง interviewer) — ตรวจ core 4 ข้อ
 * fetch ถูก mock ไว้ ไม่ยิง network จริง -> เร็วและไม่ flaky
 *
 * เกณฑ์: assert เฉพาะพฤติกรรมที่ผู้ใช้เห็น (ข้อความบนจอ) ไม่ผูกกับวิธี implement
 * คำตอบที่สมเหตุสมผลของ candidate จึงผ่านได้ ไม่ว่าจะเขียนสไตล์ไหน
 */

const MOCK_USERS = [
  { id: 1, name: "Leanne Graham", username: "Bret", email: "leanne@ex.com" },
  { id: 2, name: "Ervin Howell", username: "Antonette", email: "ervin@ex.com" },
  {
    id: 3,
    name: "Clementine Bauch",
    username: "Samantha",
    email: "clem@ex.com",
  },
];

function mockFetchSuccess(data: unknown = MOCK_USERS) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => data,
    } as Response),
  );
}

function mockFetchFailure() {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network down")));
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("UserSearchList", () => {
  it("แสดง loading ตอนแรก แล้ว render users ที่ fetch มา", async () => {
    mockFetchSuccess();
    render(<UserSearchList />);

    // 1) loading state โผล่ก่อน (มีข้อความ/คำว่า loading อย่างใดอย่างหนึ่ง)
    expect(screen.getByText(/loading|กำลังโหลด|โหลด/i)).toBeInTheDocument();

    // 2) หลัง fetch เสร็จ user ต้องถูก render
    expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    expect(screen.getByText("Clementine Bauch")).toBeInTheDocument();
  });

  it("ช่องว่าง (ไม่พิมพ์อะไร) แสดง user ทั้งหมด", async () => {
    mockFetchSuccess();
    render(<UserSearchList />);

    await screen.findByText("Leanne Graham");
    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    expect(screen.getByText("Clementine Bauch")).toBeInTheDocument();
  });

  it("กรอง list แบบ real-time ตามที่พิมพ์ (case-insensitive)", async () => {
    mockFetchSuccess();
    const user = userEvent.setup();
    render(<UserSearchList />);

    await screen.findByText("Leanne Graham");

    const input = screen.getByRole("textbox");
    await user.type(input, "ervin"); // พิมพ์ตัวเล็ก แต่ต้องเจอ "Ervin Howell"

    await waitFor(() => {
      expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
      expect(screen.queryByText("Leanne Graham")).not.toBeInTheDocument();
      expect(screen.queryByText("Clementine Bauch")).not.toBeInTheDocument();
    });
  });

  it("แสดง error state เมื่อ fetch ล้มเหลว", async () => {
    mockFetchFailure();
    render(<UserSearchList />);

    // ต้องมีสัญญาณ error บนจอ (role=alert หรือข้อความ error/ผิดพลาด)
    await waitFor(() => {
      const alert = screen.queryByRole("alert");
      const text = screen.queryByText(/error|ผิดพลาด|เกิดข้อผิดพลาด|failed/i);
      expect(alert || text).toBeTruthy();
    });

    // และต้องไม่ค้างอยู่ที่ loading
    expect(
      screen.queryByText(/^loading$|^กำลังโหลด\.\.\.$/i),
    ).not.toBeInTheDocument();
  });
});
