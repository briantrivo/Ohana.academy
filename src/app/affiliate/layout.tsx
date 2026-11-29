import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cổng Đối Tác Affiliate 1–3 Sao — Hoa Hồng 10% Đến 30% Trọn Đời",
  description:
    "Chia sẻ 1 link duy nhất trên toàn hệ thống Ohana Academy: nhận 10%–16% mọi gói thương mại và 20%–30% trọn đời cho Gói Hội Viên Membership theo cấp 1–2–3 Sao.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/affiliate",
    title: "Chương Trình Affiliate 1–3 Sao Ohana Academy — Hoa Hồng 10% Đến 30%",
    description:
      "Chia sẻ 1 link duy nhất: nhận 10%–16% mọi Khóa/Gói Thương Mại & 20%–30% trọn đời cho Gói Hội Viên Membership.",
    images: [
      {
        url: "/ohana/banner_ohana_ai_mastery_cyber.jpg",
        width: 1024,
        height: 576,
        type: "image/jpeg",
        alt: "Chương Trình Affiliate Ohana Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chương Trình Affiliate 1–3 Sao Ohana Academy — Hoa Hồng 10% Đến 30%",
    description:
      "Chia sẻ 1 link duy nhất, tự động ghi nhận hoa hồng 10%–30% theo cấp 1–2–3 Sao trên toàn hệ thống.",
    images: ["/ohana/banner_ohana_ai_mastery_cyber.jpg"],
  },
};

export default function AffiliateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
