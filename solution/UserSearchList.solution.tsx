"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * เฉลย (ฝั่ง interviewer) — ห้ามส่งให้ candidate
 * ใช้ยืนยันว่า test suite ผ่านกับคำตอบที่ถูกต้อง และใช้คุยหลังสัมภาษณ์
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

  // 1. fetch users ด้วย useEffect
  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });
        // fetch ไม่ throw เองเมื่อ 4xx/5xx ต้องเช็ค res.ok
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  // 3. กรองแบบ real-time (derived state, ไม่เก็บซ้ำใน useState)
  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return users;
    return users.filter((u) => u.name.toLowerCase().includes(keyword));
  }, [users, search]);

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

      {/* 4. loading / error state */}
      {loading && <p>กำลังโหลด...</p>}
      {error && !loading && <p role="alert">เกิดข้อผิดพลาด: {error}</p>}

      {/* 2. render list */}
      {!loading && !error && (
        <ul>
          {filteredUsers.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
