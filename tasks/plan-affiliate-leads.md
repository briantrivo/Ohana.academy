# Implementation Plan: Bảng Khách Đăng Ký Qua Link Affiliate (F1 Leads)

- [ ] Task 1: Viết TDD tests trong `tests/affiliate.test.mjs` cho `collectReferredLeadsForUser` (lọc đúng F1 theo `referredByUserId`, fallback SĐT từ order, phân loại `registered` / `pending_order` / `purchased`, tính `totalSpent` & `totalCommissionGenerated` loại trừ `cancelled`, sắp xếp mới nhất trước).
- [ ] Task 2: Cài đặt `ReferredLeadStatus`, `ReferredLeadItem` & `collectReferredLeadsForUser` trong `src/lib/affiliate.ts` + re-export types ở `src/types/lms.ts`.
- [ ] Task 3: Cập nhật `GET /api/affiliate` (`src/app/api/affiliate/route.ts`) trả thêm `referredLeads` (full email & phone cho F1 của CTV) + `buyerPhone` & unmasked `buyerEmail` trên `commissions` của chính CTV đó.
- [ ] Task 4: Cập nhật UI `src/app/affiliate/page.tsx` thêm section **Danh Sách Khách Đã Đăng Ký Qua Link** (bộ lọc trạng thái, thống kê nhanh, hiện Email, SĐT, nút copy & nút nhắn Zalo `zalo.me`, ngày đăng ký, đơn hàng & hoa hồng) + hiển thị thêm số F1 trên `src/app/admin/page.tsx`.
- [ ] Task 5: Chạy unit tests, `tsc --noEmit`, `npm run build`, push `main`, verify Vercel Ready & kiểm thử live endpoints.
