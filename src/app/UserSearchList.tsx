"use client";

import { useEffect, useMemo, useState } from "react";

// โครงสร้างข้อมูล user เท่าที่ใช้จริงจาก API
// https://jsonplaceholder.typicode.com/users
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
    // ใช้ AbortController กัน state update หลัง component unmount / re-fetch
    const controller = new AbortController();

    async function fetchUsers() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });

        // fetch ไม่ throw เองเมื่อเป็น 4xx/5xx ต้องเช็ค res.ok เอง
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const data: User[] = await res.json();
        setUsers(data);
      } catch (err) {
        // ถ้าถูก abort ไม่ถือเป็น error ที่ต้องโชว์ user
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  // 3. กรองตามชื่อทันทีที่พิมพ์ (real-time) — useMemo กันคำนวณซ้ำโดยไม่จำเป็น
  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return users;
    return users.filter((user) => user.name.toLowerCase().includes(keyword));
  }, [users, search]);

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-4">
      <h1 className="text-xl font-semibold">User Search</h1>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="ค้นหาชื่อ..."
        aria-label="Search users by name"
        className="w-full rounded-lg border border-black/15 dark:border-white/20 bg-transparent px-3 py-2 outline-none focus:border-blue-500"
      />

      {/* 4. จัดการ loading / error state */}
      {loading && <p className="text-sm opacity-70">กำลังโหลด...</p>}

      {error && !loading && (
        <p className="text-sm text-red-500" role="alert">
          เกิดข้อผิดพลาด: {error}
        </p>
      )}

      {/* 2. แสดงเป็น list */}
      {!loading && !error && (
        <>
          {filteredUsers.length === 0 ? (
            <p className="text-sm opacity-70">ไม่พบผู้ใช้ที่ตรงกับ "{search}"</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {filteredUsers.map((user) => (
                <li
                  key={user.id}
                  className="rounded-lg border border-black/10 dark:border-white/15 px-3 py-2"
                >
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm opacity-70">
                    @{user.username} · {user.email}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
