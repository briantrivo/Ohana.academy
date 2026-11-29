# Task Checklist: Bảng Khách Đăng Ký Qua Link Affiliate (F1 Leads)

- [x] Task 1: TDD tests (`tests/affiliate.test.mjs`) RED -> `src/lib/affiliate.ts` & `src/types/lms.ts` GREEN
- [x] Task 2: API `src/app/api/affiliate/route.ts` trả `referredLeads` (full email + phone) scoped strictly to `referrerUserId`
- [x] Task 3: UI `/affiliate` thêm bảng **Khách Hàng Đã Đăng Ký Qua Link** kèm filter + copy Email/SĐT + nút Zalo & cập nhật `/admin` hiển thị số F1
- [x] Task 4: Full unit tests (`17/17`), `tsc --noEmit`, `npm run build`, commit & push -> Vercel Ready -> live API/security check
