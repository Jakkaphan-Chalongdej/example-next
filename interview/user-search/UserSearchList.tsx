"use client";

import { useEffect, useState } from "react";

/**
 * โจทย์: User Search List  (เวลา ~15 นาที)
 * -------------------------------------------------------------
 * ดึงรายชื่อ user จาก API แล้วมีช่อง search กรองชื่อแบบ real-time
 * API: https://jsonplaceholder.typicode.com/users
 *
 * สิ่งที่ต้องทำ (มี TODO 4 จุดด้านล่าง):
 *   1. fetch users ด้วย useEffect (ตอน mount)
 *   2. แสดงผลเป็น list (โชว์อย่างน้อย "ชื่อ" ของ user)
 *   3. ช่อง input ค้นหา กรองตามชื่อทันทีที่พิมพ์ (case-insensitive)
 *   4. จัดการ loading / error state
 *
 * หมายเหตุ: state ที่จำเป็นเตรียมไว้ให้แล้ว — โฟกัสที่ logic ได้เลย
 */

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
};

export default function UserSearchList() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // TODO 1: fetch users จาก API ตอน component mount
  //         - เซ็ต users เมื่อสำเร็จ
  //         - จัดการ loading ให้ถูกต้อง (เริ่ม true -> false เมื่อเสร็จ)
  //         - ถ้าพลาดให้เซ็ต error

  useEffect(() => {
    // ...เขียนตรงนี้
  }, []);

  // TODO 3: กรอง users ตามค่า search (ตามชื่อ, case-insensitive, real-time)
  const filteredUsers: User[] = users; // <-- แก้ให้กรองจริง

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", display: "grid", gap: 12 }}>
      <h1>User Search</h1>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="ค้นหาชื่อ..."
        aria-label="Search users by name"
      />

      {/* TODO 4: แสดง loading state ตรงนี้ โดยใช้คำว่า "กำลังโหลด..." */}

      {/* TODO 4: แสดง error state ตรงนี้ โดยใช้คำว่า "เกิดข้อผิดพลาด" ตาม error message */}

      {/* TODO 2: แสดง filteredUsers เป็น list ตรงนี้ */}
    </div>
  );
}
