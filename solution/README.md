# โจทย์สัมภาษณ์: User Search List

**ตำแหน่ง:** Front-end (ประสบการณ์ 1–3 ปี) · **เวลา:** ~15 นาที
**เป้าหมาย:** คัดกรองคนที่ลงมือทำงานจริงได้ทันที (fetch async → state → render → derived view + loading/error)

---

## สำหรับ candidate

แก้ไฟล์ [`UserSearchList.tsx`](./UserSearchList.tsx) เท่านั้น มี `// TODO` บอก 4 จุดที่ต้องเติม

สร้าง component ที่:
1. **fetch** รายชื่อ user จาก `https://jsonplaceholder.typicode.com/users` ด้วย `useEffect` ตอน mount
2. **แสดงผลเป็น list** (โชว์อย่างน้อยชื่อของแต่ละ user)
3. **ค้นหาแบบ real-time** — พิมพ์ในช่อง search แล้วกรองตามชื่อทันที (case-insensitive)
4. **จัดการ loading / error state**

> `state` ที่จำเป็น (`users`, `search`, `loading`, `error`) เตรียมไว้ให้แล้ว — โฟกัสที่ logic

ข้อจำกัด: ใช้ React + hooks พื้นฐาน (ไม่ต้องใช้ library ดึงข้อมูลเพิ่ม), ไม่ต้องทำ styling

---

## สำหรับ interviewer

### ไฟล์
| ไฟล์ | ใช้ทำอะไร |
|---|---|
| `UserSearchList.tsx` | โจทย์ (scaffold + TODO) — ส่งให้ candidate |
| `UserSearchList.solution.tsx` | เฉลย — **ห้ามส่งให้ candidate** |
| `UserSearchList.test.tsx` | hidden test ตรวจ 4 ข้อ (mock `fetch`) — **ห้ามส่งให้ candidate** |

### วิธีรัน test (ต้องใช้ Node ≥ 18)

```bash
# repo นี้ default node เป็น v14 ซึ่งเก่าเกินไป — สลับเป็น v20 ก่อน
nvm use 20        # หรือ nvm use 18
npm test
```

test อ่านจาก `./UserSearchList` → รันกับโค้ดที่ candidate เขียนโดยตรง
(ก่อนสัมภาษณ์: ยืนยันว่า test ถูกต้องได้โดยชั่วคราวเอาเนื้อ `UserSearchList.solution.tsx`
ไปวางใน `UserSearchList.tsx` แล้วรัน `npm test` → ต้องผ่านครบ 4)

### เกณฑ์ให้คะแนน (rubric)

| Test | สิ่งที่วัด | ผ่าน = |
|---|---|---|
| 1 | fetch + render list + loading | 🟢 |
| 2 | ช่องค้นหาว่าง → แสดงครบทุกคน | 🟢 |
| 3 | กรอง real-time (case-insensitive) | 🟢 |
| 4 | error state เมื่อ fetch ล้มเหลว | 🟢 |

- **4/4 เขียว** = ผ่านชัดเจน (ทำงานได้จริง)
- **2–3/4** = พอได้ ดูจุดที่พลาดประกอบ
- **0–1/4** = ไม่ผ่าน

### คำถามต่อยอด (แยก "เขียนได้" ออกจาก "เข้าใจ")
ถามปากเปล่าถ้ายังมีเวลา — ไม่นับใน test:
- cleanup / `AbortController` ตอน component unmount หรือ re-fetch สำคัญยังไง?
- ทำไมต้องเช็ค `res.ok`? (`fetch` ไม่ throw เองเมื่อได้ 4xx/5xx)
- ทำไม filter ควรเป็น **derived state** (คำนวณจาก users+search) แทนที่จะเก็บผล filter ไว้ใน `useState` อีกตัว?
- ถ้าพิมพ์เร็วๆ / list ใหญ่ จะ optimize ยังไง? (debounce, `useMemo`)
