# Task Checklist: Affiliate 1 Sao – 2 Sao – 3 Sao

- [x] **Spec Approved**: Đã thống nhất 4 quy tắc với anh Trí (`SPEC-affiliate-tiers.md`)
- [x] **Task 1**: Types & Schema (`lms.ts`, `schema.sql`, `supabase.ts`, `server-db.ts`, `auth-crypto.ts`)
  - Verification: `npx.cmd tsc --noEmit` passed
- [x] **Task 2**: TDD Core Logic (`tests/affiliate.test.mjs` RED -> `src/lib/affiliate.ts` GREEN)
  - Verification: `node --test tests/affiliate.test.mjs` 9/9 passed
- [x] **Task 3**: Backend APIs (`api/affiliate/route.ts`, `api/admin/affiliate/route.ts`, kiểm tra `orders/route.ts` & `webhooks/payment/route.ts`)
  - Verification: `npx.cmd tsc --noEmit` passed
- [x] **Task 4**: UI Cổng Affiliate (`src/app/affiliate/page.tsx`, `src/app/affiliate/layout.tsx`)
- [x] **Task 5**: UI Admin & Copy toàn hệ thống (`src/app/admin/page.tsx`, `src/app/my-learning/page.tsx`, `src/app/layout.tsx`, `src/lib/seed-data.ts`)
- [x] **Task 6**: Full Tests (`16/16`), Build (`next build`), Supabase Migration (`affiliate_tier_override`, `referrer_tier`), Git Push & Vercel Deploy (`--prod`)
- [ ] **Task 7**: Live Browser & API Verification trên `https://ohanaai-academy.vercel.app`
