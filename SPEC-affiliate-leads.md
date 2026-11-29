# Spec: Danh Sách Khách Đăng Ký Qua Link Affiliate (Leads F1)

## 1. Objective
Cho phép người làm Affiliate theo dõi ngay trên `/affiliate` toàn bộ danh sách khách hàng đã đăng ký tài khoản hoặc tạo đơn qua link giới thiệu `?ref=...` của mình (`referredByUserId === referrerUserId`), bao gồm **Họ tên, Email, Số điện thoại, Ngày đăng ký, Trạng thái chuyển đổi** để chủ động chăm sóc qua Zalo/Email/Điện thoại.

## 2. Scope & Security Rules
- **Chỉ trả dữ liệu F1 của chính CTV đang đăng nhập**: `GET /api/affiliate` lọc chặt `u.referredByUserId === userRecord.id && u.id !== userRecord.id` sau khi xác thực session & điều kiện Affiliate.
- **Hiển thị đầy đủ Email & SĐT theo yêu cầu chủ hệ thống**: Trả `email` đầy đủ và `phone` (ưu tiên `user.phone`, fallback sang `order.customerPhone` nếu khách đăng nhập Google chưa nhập SĐT ở profile nhưng đã điền ở form thanh toán) trên `referredLeads` và `commissions` của chính CTV đó trong `/api/affiliate`.
- **Giữ `/api/state` sạch dữ liệu người dùng khác**: Không mở lộ `db.users` hay thông tin khách ở `/api/state` cho khách vãng lai hoặc học viên thông thường.
- **Trạng thái chuyển đổi Leads**:
  - `registered`: Mới đăng ký tài khoản / học thử miễn phí (chưa có đơn trả phí)
  - `pending_order`: Đã tạo đơn VietQR đang chờ chuyển khoản (ưu tiên chăm sóc chốt đơn)
  - `purchased`: Đã thanh toán khóa học hoặc đang có Gói Hội Viên Membership active

## 3. Verification
- `node --test tests/membership.test.mjs tests/affiliate.test.mjs tests/quiz-coverage.test.mjs`
- `npx.cmd tsc --noEmit` & `npm.cmd run build`
- Live checks on `https://ohanaai-academy.vercel.app`: `/api/affiliate` returns `401` unauthenticated, `/api/state` leaks `0` users/leads.
