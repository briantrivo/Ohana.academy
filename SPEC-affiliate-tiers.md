# Spec: Hệ Thống Cấp Bậc Affiliate 1 Sao – 2 Sao – 3 Sao (Ohana Academy)
> **Status:** ✅ APPROVED (Đã chốt toàn bộ 4 quy tắc với anh Võ Quốc Trí ngày 29/11/2026)

## 1. Objective
Nâng cấp module **Ohana Affiliate** lên **hệ thống phân hạng 3 cấp bậc (Star Tiers)**, giữ nguyên cơ chế **1 Link Affiliate duy nhất (`/?ref=CODE`)**:

| Cấp Bậc Affiliate | Điều Kiện Hoa Hồng Tích Lũy (`pending + paid`) | Gói / Khóa Thương Mại | Hội Viên Membership |
| :--- | :--- | :---: | :---: |
| ⭐ **Affiliate 1 Sao** *(Mặc định)* | Khởi điểm (`0đ` → `< 2.000.000đ`) | **`10%`** | **`20%`** |
| ⭐⭐ **Affiliate 2 Sao** | Chạm mốc **`>= 2.000.000đ`** (hoặc Admin đặc cách 2 Sao) | **`13%`** | **`25%`** |
| ⭐⭐⭐ **Affiliate 3 Sao** | Chạm mốc **`>= 10.000.000đ`** (hoặc Admin đặc cách 3 Sao) | **`16%`** | **`30%`** |

---

## 2. Confirmed Business Rules (Đã Chốt)
1. **Chạm mốc là lên hạng ngay (`>=`)**: Hoa hồng tích lũy `>= 2.000.000đ` lên ngay **Affiliate 2 Sao**; `>= 10.000.000đ` lên ngay **Affiliate 3 Sao**.
2. **Nguồn tính hoa hồng tích lũy**: Cộng tổng `commissionAmount` của tất cả đơn đã thanh toán thành công thuộc người giới thiệu (**`pending + paid`, loại trừ `cancelled`**). Khách thanh toán xong là CTV được cộng tích lũy xét hạng ngay không cần chờ Admin chuyển khoản xong.
3. **Thời điểm áp dụng tỷ lệ mới (Prospective)**: Khi một đơn giúp CTV chạm/vượt mốc 2tr hoặc 10tr, đơn đó vẫn tính theo hạng hiện tại trước đơn đó; **từ đơn thanh toán tiếp theo trở đi** tự động áp tỷ lệ hạng mới (`13%/25%` hoặc `16%/30%`), không hồi tố sửa tiền các đơn cũ.
4. **Đặc cách nâng Sao thủ công từ Admin**: Admin có thể đặc cách nâng thẳng lên **2 Sao** hoặc **3 Sao** (hoặc trả về **Tự động theo doanh số**) ngay trong tab Quản trị Affiliate tại `/admin`. Hạng thực tế áp dụng `max(hạng tự động theo tích lũy, hạng đặc cách)`.

---

## 3. Commands
```powershell
node --test tests/membership.test.mjs tests/affiliate.test.mjs tests/quiz-coverage.test.mjs
npx.cmd tsc --noEmit
npm.cmd run build
npx.cmd --yes vercel --prod --yes
```
