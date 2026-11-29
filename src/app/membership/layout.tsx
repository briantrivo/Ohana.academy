import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gói Hội Viên VIP Membership — Cập Nhật Bài Học AI Hàng Tháng",
  description:
    "Chỉ từ 299.000đ/tháng mở khóa toàn bộ kho bài học AI & Automation cập nhật mới mỗi tuần cùng Group Zalo Hội Viên Ohana Career.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/membership",
    title: "Hội Viên VIP Ohana Membership — Cập Nhật Bài Học AI Hàng Tháng",
    description:
      "Chỉ từ 299.000đ/tháng mở khóa kho bài học AI & Prompt thực chiến cập nhật liên tục + Group Zalo hỗ trợ trực tiếp.",
    images: [
      {
        url: "/ohana/banner_ohana_ai_mastery_cyber.jpg",
        width: 1024,
        height: 576,
        type: "image/jpeg",
        alt: "Gói Hội Viên VIP Ohana Membership",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hội Viên VIP Ohana Membership — Cập Nhật Bài Học AI Hàng Tháng",
    description:
      "Mở khóa kho bài học AI & Automation cập nhật hàng tuần chỉ từ 299.000đ/tháng.",
    images: ["/ohana/banner_ohana_ai_mastery_cyber.jpg"],
  },
};

export default function MembershipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
