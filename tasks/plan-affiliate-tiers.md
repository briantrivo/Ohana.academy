# Implementation Plan: Hệ Thống Affiliate 1 Sao – 2 Sao – 3 Sao

## Overview
Triển khai hệ thống cấp bậc Affiliate 1 Sao (`10%/20%`), 2 Sao (`>= 2.000.000đ`, `13%/25%`), 3 Sao (`>= 10.000.000đ`, `16%/30%`) kèm tính tích lũy `pending + paid`, áp dụng prospective từ đơn kế tiếp và quyền Admin đặc cách xét thẳng 2 Sao / 3 Sao trên Ohana Academy LMS.

## Architecture Decisions
- **Single Source of Truth tại `src/lib/affiliate.ts`**: Tập trung toàn bộ bảng cấu hình `AFFILIATE_TIERS`, hàm tính tổng hoa hồng tích lũy `calculateCumulativeCommissionEarned`, phân giải cấp `resolveAffiliateTier` (`>= 2_000_000`, `>= 10_000_000`, `max(autoTier, overrideTier)`), tiến độ `getAffiliateTierProgress`, và tính hoa hồng trong `createCommissionForPaidOrder` (nhận `existingCommissions` hiện có để đảm bảo prospective rate). Giữ file thuần TypeScript để `node --test tests/affiliate.test.mjs` chạy trực tiếp.
- **Database Migration an toàn (`src/lib/supabase.ts` + `supabase/schema.sql`)**: Thêm 2 cột nullable `affiliate_tier_override integer` trên `ohana_users` và `referrer_tier integer` trên `ohana_affiliate_commissions`, điền map đầy đủ trong `src/lib/server-db.ts` và `sanitizeUser` trong `src/lib/auth-crypto.ts`.
- **UI đồng bộ không gây hiểu nhầm `10%–20%`**: Cập nhật động tại `/affiliate`, `/admin`, `/my-learning`, metadata `layout.tsx`, `affiliate/layout.tsx`, và `seed-data.ts` (hiển thị dải `10%–16%` / `20%–30%` và cấp Sao thực tế).

## Task List

### Phase 1: Foundation (Types, Schema, TDD Core Logic)
- [ ] Task 1: Cập nhật `src/types/lms.ts`, `supabase/schema.sql`, `src/lib/supabase.ts`, `src/lib/server-db.ts`, `src/lib/auth-crypto.ts` thêm `AffiliateTierLevel`, `affiliateTierOverride` & `referrerTier`
- [ ] Task 2: Viết TDD failing tests trong `tests/affiliate.test.mjs` cho 1/2/3 Sao (`>= 2tr`, `>= 10tr`), `pending+paid`, loại trừ `cancelled`, prospective upgrade, manual override & tiến độ `%`, rồi cài đặt `src/lib/affiliate.ts` để pass RED→GREEN

### Checkpoint: Foundation
- [ ] `node --test tests/affiliate.test.mjs` pass 100%

### Phase 2: Backend APIs
- [ ] Task 3: Cập nhật `src/app/api/affiliate/route.ts` trả về `tierProgress` & `tiers`, cập nhật `src/app/api/admin/affiliate/route.ts` thêm action `set_user_affiliate_tier` (`null | 2 | 3`), kiểm tra `src/app/api/orders/route.ts` & `src/app/api/webhooks/payment/route.ts`

### Checkpoint: Backend APIs
- [ ] `npx.cmd tsc --noEmit` & all unit tests pass

### Phase 3: Frontend UI & Copy Sync
- [ ] Task 4: Nâng cấp `src/app/affiliate/page.tsx` với Huy hiệu cấp Sao, tỷ lệ động, thanh tiến độ thăng hạng & bảng quyền lợi 3 cấp
- [ ] Task 5: Nâng cấp `src/app/admin/page.tsx` hiển thị badge Sao + tỷ lệ thực tế trên bảng hoa hồng & bộ chọn đặc cách `Tự động / ⭐ 2 Sao / ⭐ 3 Sao` cho từng user; cập nhật copy `10%–16% • 20%–30%` trên `my-learning/page.tsx`, `layout.tsx`, `affiliate/layout.tsx`, `webhooks/payment/route.ts`, `seed-data.ts`

### Checkpoint: Build, Sync & Live QA
- [ ] Task 6: Chạy full tests (`tests/*.test.mjs`), `npx.cmd tsc --noEmit`, `npm.cmd run build`, chạy migration schema lên Supabase live, commit + push & deploy Vercel `--prod`
- [ ] Task 7: Kiểm thử live API (`/api/affiliate`, `/api/admin/affiliate`) và duyệt trình duyệt kiểm tra `/affiliate` trên `https://ohanaai-academy.vercel.app`

## Risks and Mitigations
| Risk | Impact | Mitigation |
|---|---|---|
| PostgREST schema cache chưa nhận cột mới `affiliate_tier_override` / `referrer_tier` khi vừa deploy | Med | Chạy SQL `ALTER TABLE ...` + `NOTIFY pgrst, 'reload schema'` trực tiếp trước hoặc trong verify trước khi test live |
| Client UI cũ hiển thị cứng `10% / 20%` gây hiểu nhầm cho CTV 2-3 Sao | Med | Quét `Select-String` lại toàn bộ `src/` đảm bảo mọi nơi đều phản ánh 1–3 Sao (`10–16%` / `20–30%`) |
