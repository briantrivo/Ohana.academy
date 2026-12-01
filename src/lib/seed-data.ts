import { DEFAULT_MEMBERSHIP_PLANS } from "@/lib/membership";
import { ActivationCode, Course, LMSDatabase } from "@/types/lms";

export const OHANA_BANK_CONFIG = {
  bankId: "ACB",
  bankName: "Ngân hàng ACB - TMCP Á Châu",
  accountNo: "49682677",
  accountName: "VO QUOC TRI",
  fallbackQrImage:
    "https://img.vietqr.io/image/ACB-49682677-compact2.png?accountName=VO%20QUOC%20TRI",
};

export const INITIAL_ACTIVATION_CODES: ActivationCode[] = [
  {
    code: "OHANA-NOIBO-2026",
    label: "Mã mở khóa toàn bộ chương trình Đào tạo Nội bộ Ohana",
    targetCourseId: "ALL_INTERNAL",
    maxUses: 999,
    usedCount: 18,
    active: true,
    createdAt: "2026-11-01T08:00:00.000Z",
  },
  {
    code: "HOCBONG-OHANA-AI",
    label: "Mã học bổng 100% khóa OHANA AI EXPERT (Dành cho khách VIP/Offline)",
    targetCourseId: "course-ohana-ai-academy",
    maxUses: 50,
    usedCount: 4,
    active: true,
    createdAt: "2026-11-15T08:00:00.000Z",
  },
];

export const SAMPLE_MEMBERSHIP_COURSE: Course = {
  id: "course-ohana-ai-membership-hub",
  slug: "kho-bai-hoc-ai-cap-nhat-hang-thang",
  title: "OHANA AI MEMBERSHIP — Kho Bài Học AI & Automation Cập Nhật Hàng Tháng",
  subtitle:
    "Thư viện bài giảng thực chiến cập nhật liên tục mỗi tuần/tháng dành riêng cho Hội viên Ohana Membership: công cụ AI mới nhất, quy trình tạo nội dung, tự động hóa bán hàng và bộ Prompt ứng dụng ngay.",
  category: "Hội Viên Membership",
  accessType: "membership",
  includedInMembership: true,
  price: 0,
  thumbnail: "/ohana/banner_ohana_ai_mastery_cyber.jpg",
  introVideoUrl: "https://www.youtube.com/watch?v=CZDqmPXM26A",
  scheduleInfo: "Cập nhật bài học & bộ Prompt mới liên tục hàng tuần cho Hội viên còn hạn",
  instructor: {
    name: "Brian Võ (Võ Quốc Trí)",
    role: "Market Director & AI Strategist — Astronixa Ohana",
    avatar: "/ohana/astronixa_logo.jpg",
  },
  level: "Cập nhật liên tục",
  totalDuration: "Cập nhật hàng tuần",
  studentsCount: 128,
  rating: 5.0,
  badge: "Hội Viên VIP • Cập Nhật Mới",
  highlights: [
    "Học không giới hạn toàn bộ bài giảng AI, Video & Automation mới đăng mỗi tuần",
    "Tải trọn bộ file Prompt, kịch bản bán hàng và tài liệu đính kèm trong từng bài",
    "Chủ động đăng ký theo tháng / quý / năm — tự động cộng dồn ngày khi gia hạn",
    "Lưu trọn đời tiến độ học tập kể cả khi tạm ngưng gia hạn",
  ],
  certificateIssuer: "Ohana AI Academy — Astronixa Ecosystem",
  chapters: [
    {
      id: "ch-mem-2026-11",
      title: "Cập Nhật Tháng 11/2026 — AI Ứng Dụng Kinh Doanh & Nội Dung Tự Động",
      subtitle: "Các chuyên đề thực chiến mới nhất dành riêng cho Hội viên Ohana Membership",
      lessons: [
        {
          id: "les-mem-01",
          title: "Định Hướng Kho Hội Viên & Lộ Trình Cập Nhật Công Cụ AI Hàng Tháng",
          duration: "08:30",
          videoUrl: "https://www.youtube.com/watch?v=CZDqmPXM26A",
          isFreePreview: true,
          publishedAt: "2026-11-28T08:00:00.000Z",
          summary:
            "Giới thiệu cách khai thác hiệu quả thư viện bài học cập nhật hàng tháng, bộ tài liệu đính kèm và lộ trình thực hành ra kết quả nhanh nhất cho Hội viên Ohana.",
        },
        {
          id: "les-mem-02",
          title: "Cập Nhật #01: Quy Trình Sản Xuất Video AI & Poster Đa Kênh Trong 15 Phút",
          duration: "14:49",
          videoUrl: "https://www.youtube.com/watch?v=7f0yY02oI_M&list=PLfgrGuKaRnYY",
          publishedAt: "2026-11-27T09:00:00.000Z",
          summary:
            "Cập nhật công thức kết hợp bộ công cụ AI tạo ảnh thương hiệu, viết kịch bản bán hàng và dựng video ngắn chuyển đổi cao cho chủ kinh doanh.",
        },
        {
          id: "les-mem-03",
          title: "Cập Nhật #02: Xây Dựng Hệ Thống AI Tự Động Hóa Chăm Sóc & Chốt Đơn",
          duration: "12:53",
          videoUrl: "https://www.youtube.com/watch?v=06sP-j1P3_E&list=PLetC2FIqwUZM",
          publishedAt: "2026-11-25T09:00:00.000Z",
          summary:
            "Hướng dẫn triển khai trợ lý AI hỗ trợ tư vấn khách hàng, cá nhân hóa nội dung chăm sóc và tối ưu hiệu suất làm việc nhóm.",
          quiz: [
            {
              id: "q-mem-1",
              question:
                "Quy trình sản xuất Video AI & Poster đa kênh trong 15 phút (Cập Nhật #01) mang lại lợi thế nào cho chủ kinh doanh?",
              options: [
                "Phải thuê thêm đội thiết kế riêng tốn chi phí cao",
                "Rút ngắn thời gian làm truyền thông thủ công mà vẫn giữ hình ảnh thương hiệu đồng bộ trên Facebook, Zalo và Ohana",
                "Chỉ dùng được một lần duy nhất không thể nhân bản",
                "Không thể áp dụng cho ngành dịch vụ hay bán lẻ",
              ],
              correctIndex: 1,
              explanation:
                "Kết hợp công cụ AI tạo ảnh, viết kịch bản và dựng video giúp duy trì nhịp truyền thông đa kênh nhanh, đều và đồng nhất nhận diện.",
            },
            {
              id: "q-mem-2",
              question:
                "Hệ thống AI tự động hóa chăm sóc & chốt đơn (Cập Nhật #02) đạt tỷ lệ chuyển đổi cao nhất khi kết hợp yếu tố nào?",
              options: [
                "Gửi tin nhắn mẫu chung chung giống hệt nhau cho mọi khách",
                "Cá nhân hóa kịch bản chăm sóc theo điểm chạm khách hàng, nạp dữ liệu sản phẩm chuẩn và kết nối người tư vấn kịp thời",
                "Bỏ qua hoàn toàn câu hỏi thực tế của khách hàng",
                "Chỉ gửi báo giá ngay mà không tư vấn nhu cầu",
              ],
              correctIndex: 1,
              explanation:
                "Trợ lý AI được nạp dữ liệu sản phẩm chính xác kết hợp kịch bản chăm sóc cá nhân hóa giúp tăng niềm tin và tỷ lệ chốt đơn bền vững.",
            },
          ],
        },
      ],
    },
    {
      id: "ch-mem-coaching-inbound",
      title: "Coaching Hội Viên — Ứng Dụng AI Xây Nguồn Khách Hàng Vô Tận",
      subtitle:
        "Chuỗi 6 buổi Coaching thực chiến từ kênh YouTube Ohana (mở khóa học thử 2 tập đầu tiên)",
      lessons: [
        {
          id: "les-mem-pl-01",
          title:
            "Cách Xây Nguồn Khách Hàng Tự Tìm Đến 0đ: Outbound vs Inbound & Quy Tắc 20 Điểm Chạm (Tập 1/6)",
          duration: "09:46",
          videoUrl: "https://www.youtube.com/watch?v=7D4bmOtybrY&list=PLSI-BpiVeoqs",
          isFreePreview: true,
          publishedAt: "2026-11-30T10:00:00.000Z",
          summary:
            "Phân biệt chiến lược Outbound và Inbound Marketing 0đ, cách ứng dụng quy tắc 20 điểm chạm để khách hàng chủ động tìm đến và tin tưởng trước khi mua.",
        },
        {
          id: "les-mem-pl-02",
          title:
            "Cách Chuẩn Hóa Profile Zalo Uy Tín & Gom 3 Tệp Data Khách Hàng Vàng Dùng AI (Tập 2/6)",
          duration: "15:14",
          videoUrl: "https://www.youtube.com/watch?v=cvp8ByV908A&list=PLSI-BpiVeoqs",
          isFreePreview: true,
          publishedAt: "2026-11-30T11:00:00.000Z",
          summary:
            "Hướng dẫn tối ưu Profile Zalo cá nhân chuyên nghiệp, tạo ấn tượng ngay từ giây đầu tiên và phương pháp gom 3 tệp khách hàng tiềm năng chất lượng cao bằng AI.",
        },
        {
          id: "les-mem-pl-03",
          title:
            "Bí Mật Phễu Marketing 4 Tầng & Công Thức 3-7-30-30-30 Biến Khách Lạ Thành VIP (Tập 3/6)",
          duration: "28:24",
          videoUrl: "https://www.youtube.com/watch?v=l3mwlrkxBDM&list=PLSI-BpiVeoqs",
          publishedAt: "2026-11-30T12:00:00.000Z",
          summary:
            "Thiết kế phễu Marketing 4 tầng bài bản và lộ trình chăm sóc 3-7-30-30-30 giúp chuyển đổi khách hàng lạ thành khách trung thành và đối tác đồng hành.",
        },
        {
          id: "les-mem-pl-04",
          title:
            "Đóng Gói Bộ Quà 0đ Thu Data Tự Động & Demo Simple Zalo Kết Bạn Tiềm Năng (Tập 4/6)",
          duration: "21:51",
          videoUrl: "https://www.youtube.com/watch?v=Wq0q0CDhkgw&list=PLSI-BpiVeoqs",
          publishedAt: "2026-11-30T13:00:00.000Z",
          summary:
            "Thực hành đóng gói Lead Magnet 0đ hấp dẫn để thu hút khách hàng tiềm năng tự động và kết hợp quy trình kết bạn đúng tệp trên Zalo.",
        },
        {
          id: "les-mem-pl-05",
          title:
            "Thực Chiến Antigravity & 3 AI Agent Tự Tạo Content, Banner, Video Đa Kênh (Tập 5/6)",
          duration: "21:44",
          videoUrl: "https://www.youtube.com/watch?v=9OwZ849UnTw&list=PLSI-BpiVeoqs",
          publishedAt: "2026-11-30T14:00:00.000Z",
          summary:
            "Vận hành Google Antigravity cùng 3 AI Agent tự động viết content, thiết kế banner thương hiệu và sản xuất video marketing đồng bộ đa kênh.",
        },
        {
          id: "les-mem-pl-06",
          title:
            "Kiến Trúc Skill, Workflow Tự Động & Hệ Sinh Thái SaaS Ohana AI (Tập 6/6 - Tập Cuối)",
          duration: "19:41",
          videoUrl: "https://www.youtube.com/watch?v=huyctzehhEk&list=PLSI-BpiVeoqs",
          publishedAt: "2026-11-30T15:00:00.000Z",
          summary:
            "Tổng hợp kiến trúc Skill & Workflow tự động hóa toàn diện, kết nối hệ sinh thái SaaS Ohana AI để nhân bản hệ thống tạo khách hàng bền vững.",
          quiz: [
            {
              id: "q-mem-pl-1",
              question:
                "Trong Tập 1 & Tập 2 Coaching Hội Viên, hai yếu tố nền tảng giúp xây nguồn khách hàng 0đ tự tìm đến là gì?",
              options: [
                "Chạy quảng cáo ngân sách lớn ngay từ ngày đầu",
                "Kết hợp Inbound 20 điểm chạm với Profile Zalo chuẩn hóa uy tín và 3 tệp Data khách hàng vàng",
                "Chỉ gửi tin nhắn spam hàng loạt không cần profile",
                "Không cần chia sẻ giá trị cho khách hàng",
              ],
              correctIndex: 1,
              explanation:
                "Khi profile Zalo uy tín kết hợp chiến lược Inbound đúng tệp 20 điểm chạm, khách hàng sẽ chủ động tìm hiểu và tin tưởng bạn tự nhiên.",
            },
            {
              id: "q-mem-pl-2",
              question:
                "Vai trò của Phễu Marketing 4 tầng, Bộ Quà 0đ và 3 AI Agent trong chuỗi bài học là gì?",
              options: [
                "Chỉ dùng để lưu trữ video ngoại tuyến",
                "Thu hút data tự động, nuôi dưỡng theo công thức 3-7-30-30-30 và duy trì xuất bản content/banner/video đa kênh liên tục",
                "Thay thế hoàn toàn sản phẩm chính",
                "Chỉ áp dụng cho doanh nghiệp trên 500 nhân sự",
              ],
              correctIndex: 1,
              explanation:
                "Phễu 4 tầng + Lead Magnet 0đ giúp gom và nuôi dưỡng data bài bản, còn hệ thống AI Agent đảm bảo nội dung truyền thông chạy đều đặn mỗi ngày.",
            },
          ],
        },
      ],
    },
  ],
  createdAt: "2026-11-28T08:00:00.000Z",
};

export const SAMPLE_COACHING_MEMBERSHIP_COURSE: Course = {
  id: "course-coaching-chuyen-doi-so",
  slug: "coaching-chuyen-doi-so-ai",
  title:
    "COACHING CHUYỂN ĐỔI SỐ AI — Tư Vấn Chiến Lược Theo Mô Hình Kinh Doanh Của Bạn",
  tagline:
    "Đồng hành thiết kế hệ thống AI theo đúng mô hình kinh doanh của bạn — Kèm Full quyền lợi Hội Viên VIP 1 Năm, 2 buổi Coaching/tháng & cơ hội cùng làm dự án chia Cổ Phần Doanh Nghiệp.",
  subtitle:
    "- Coaching chuyển đổi số AI theo mô hình kinh doanh của bạn: Khảo sát thực tế quy trình, tư vấn kiến trúc AI Agent, Marketing, bán hàng & vận hành phù hợp đúng ngành nghề của bạn.\n- Full quyền lợi của Hội Viên năm (365 ngày VIP): Tự động mở khóa toàn bộ Kho bài học AI & Automation cập nhật hàng tuần, thư viện Prompt, tài liệu & Group Zalo VIP.\n- Được 2 Buổi Coaching chuyên sâu mỗi tháng (24 buổi/năm): Cập nhật liên tục xu hướng công nghệ AI mới nhất, công cụ tiên phong và tháo gỡ trực tiếp vướng mắc triển khai.\n- Kết hợp đồng hành cùng làm dự án sản phẩm số, được cùng chia Cổ Phần Doanh Nghiệp trong hệ sinh thái Astronixa — Ohana.\n- Được chia sẻ, giao lưu & kết nối cùng Cộng đồng học viên Khóa Coaching gồm các chủ doanh nghiệp, nhà sáng lập và đối tác chiến lược.\n- Được ưu tiên biết trước Chiến lược và Dự án mới, đón đầu cơ hội hợp tác liên tục trong xu thế công nghệ hiện nay.",
  category: "Hội Viên Membership",
  accessType: "membership",
  includedInMembership: false,
  price: 25000000,
  thumbnail: "/ohana/banner_coaching_chuyen_doi_so.jpg",
  introVideoUrl: "https://youtu.be/WfeTxDgc2FY",
  scheduleInfo:
    "Gói Hội Viên Coaching 1 Năm (365 ngày) • 2 Buổi Coaching xu hướng AI mới/tháng • Kèm Full quyền lợi Hội Viên Năm & Cơ hội đồng hành Cổ Phần Dự Án Số",
  instructor: {
    name: "Brian Võ (Võ Quốc Trí) & Ban Điều Hành Astronixa",
    role: "Market Director & AI Strategy Lead — Astronixa Ohana",
    avatar: "/ohana/astronixa_logo.jpg",
  },
  level: "Chủ Doanh Nghiệp & Đối Tác Chiến Lược",
  totalDuration: "1 Năm (24 Buổi Coaching + Full VIP 365 ngày)",
  studentsCount: 36,
  rating: 5.0,
  badge: "VIP Coaching 1:1 • Cổ Phần Dự Án",
  targetAudience: [
    {
      title: "Chủ Doanh Nghiệp & Founder",
      description:
        "Cần tư vấn chiến lược chuyển đổi số AI bài bản theo đúng mô hình kinh doanh để tăng doanh thu, giảm chi phí nhân sự vận hành.",
      outcome: "Sở hữu lộ trình & hệ thống AI vận hành thực tế cho doanh nghiệp",
    },
    {
      title: "Leader & Đối Tác Kinh Doanh",
      description:
        "Muốn nắm bắt xu hướng công nghệ AI mới nhất mỗi tháng qua 2 buổi Coaching trực tiếp và áp dụng ngay cho đội ngũ.",
      outcome: "Luôn đi trước thị trường 6–12 tháng về công cụ & tự động hóa AI",
    },
    {
      title: "Nhà Đầu Tư & Đồng Sáng Lập Sản Phẩm Số",
      description:
        "Tìm kiếm môi trường đồng hành làm dự án công nghệ thật, chia sẻ lợi ích lâu dài và cơ hội cùng chia Cổ Phần Doanh Nghiệp.",
      outcome: "Ưu tiên biết trước chiến lược, dự án mới & tham gia hợp tác cổ phần",
    },
  ],
  highlights: [
    "Coaching chuyển đổi số AI trực tiếp theo mô hình kinh doanh riêng của bạn",
    "Full quyền lợi của Hội Viên VIP trọn 1 Năm (365 ngày học không giới hạn)",
    "Tham gia 2 Buổi Coaching mỗi tháng cập nhật xu hướng & công nghệ AI mới nhất",
    "Kết hợp đồng hành cùng làm dự án sản phẩm số & cơ hội chia Cổ Phần Doanh Nghiệp",
    "Giao lưu, kết nối và học hỏi trực tiếp trong Cộng đồng học viên Khóa Coaching",
    "Ưu tiên biết trước Chiến lược và Dự án mới — hợp tác liên tục theo xu thế công nghệ",
  ],
  gifts: [
    "Kích hoạt ngay Full quyền lợi Hội Viên VIP 1 Năm (365 ngày)",
    "24 Buổi Coaching xu hướng công nghệ AI mới nhất trong 12 tháng (2 buổi/tháng)",
    "Tư vấn chiến lược Chuyển đổi số AI theo mô hình kinh doanh riêng",
    "Đặc quyền vào Cộng đồng Coaching & ưu tiên hợp tác dự án số chia Cổ Phần",
  ],
  certificateIssuer: "Ohana Academy & Astronixa Ecosystem",
  chapters: [
    {
      id: "ch-coach-01",
      title: "Lộ Trình Coaching Chuyển Đổi Số AI & Đồng Hành Dự Án (12 Tháng)",
      subtitle:
        "Khung tư vấn chiến lược 1:1, chuỗi 2 buổi Coaching/tháng & cơ chế hợp tác dự án sản phẩm số",
      lessons: [
        {
          id: "les-coach-01",
          title:
            "Giai Đoạn 1: Audit Mô Hình Kinh Doanh & Thiết Kế Kiến Trúc Chuyển Đổi Số AI",
          duration: "25:00",
          videoUrl: "https://youtu.be/WfeTxDgc2FY",
          isFreePreview: true,
          publishedAt: "2026-12-01T08:00:00.000Z",
          summary:
            "Đánh giá điểm nghẽn hiện tại trong mô hình kinh doanh, xác định các quy trình ưu tiên tự động hóa bằng AI (Marketing, Sales, CSKH, Vận hành) và chốt KPI chuyển đổi số theo từng quý.",
        },
        {
          id: "les-coach-02",
          title:
            "Giai Đoạn 2: Chuỗi 2 Buổi Coaching / Tháng — Cập Nhật Xu Hướng Công Nghệ AI Mới Nhất",
          duration: "22:00",
          videoUrl: "https://www.youtube.com/watch?v=9OwZ849UnTw",
          publishedAt: "2026-12-01T09:00:00.000Z",
          summary:
            "Lịch sinh hoạt cố định 2 buổi Coaching mỗi tháng cùng Ban Điều Hành: cập nhật model AI mới, hệ thống AI Agent tự động hóa và tối ưu trực tiếp chiến dịch cho từng học viên Coaching.",
        },
        {
          id: "les-coach-03",
          title:
            "Giai Đoạn 3: Đồng Hành Xây Dự Án Sản Phẩm Số, Cộng Đồng Coaching & Cơ Chế Cổ Phần",
          duration: "20:00",
          videoUrl: "https://www.youtube.com/watch?v=huyctzehhEk",
          publishedAt: "2026-12-01T10:00:00.000Z",
          summary:
            "Cơ chế giao lưu Cộng đồng học viên Khóa Coaching, ưu tiên tiếp cận chiến lược dự án mới của hệ sinh thái Astronixa — Ohana và quy trình cùng làm sản phẩm số để chia Cổ Phần Doanh Nghiệp.",
          quiz: [
            {
              id: "q-coach-1",
              question:
                "Thành viên đăng ký gói Coaching Chuyển Đổi Số AI (25.000.000đ/năm) nhận được tần suất Coaching cập nhật xu hướng công nghệ mới là bao nhiêu?",
              options: [
                "Chỉ 1 buổi duy nhất cả năm",
                "2 Buổi Coaching mỗi tháng (24 buổi/năm) kèm Full quyền lợi Hội Viên VIP 1 Năm",
                "Chỉ xem tài liệu PDF không có buổi Coaching",
                "Chỉ hỗ trợ khi mua thêm gói lẻ khác",
              ],
              correctIndex: 1,
              explanation:
                "Gói Coaching 1 Năm bao gồm 2 buổi Coaching chuyên sâu mỗi tháng về xu hướng AI mới nhất cùng toàn bộ quyền lợi Hội Viên Năm (365 ngày).",
            },
            {
              id: "q-coach-2",
              question:
                "Ngoài quyền lợi học tập & tư vấn mô hình kinh doanh, học viên Coaching còn có đặc quyền hợp tác nào nổi bật?",
              options: [
                "Không có quyền lợi cộng đồng hay hợp tác dự án",
                "Giao lưu Cộng đồng Coaching, ưu tiên biết trước Chiến lược & Dự án mới và cơ hội đồng hành làm sản phẩm số chia Cổ Phần Doanh Nghiệp",
                "Chỉ được học lại video cũ năm trước",
                "Không được truy cập Kho Hội Viên Membership",
              ],
              correctIndex: 1,
              explanation:
                "Học viên Coaching được đồng hành làm dự án sản phẩm số cùng hệ sinh thái, ưu tiên biết trước chiến lược mới và cơ hội chia Cổ Phần Doanh Nghiệp.",
            },
          ],
        },
      ],
    },
  ],
  createdAt: "2026-12-01T08:00:00.000Z",
};

export const INITIAL_COURSES: Course[] = [
  SAMPLE_MEMBERSHIP_COURSE,
  SAMPLE_COACHING_MEMBERSHIP_COURSE,
  {
    id: "course-ohana-ai-academy",
    slug: "ohana-ai-academy-thuc-chien",
    title: "OHANA AI EXPERT — Làm Chủ AI Kinh Doanh Tạo Doanh Số Thực Chiến",
    subtitle:
      'Khóa đào tạo 4 Tuần Chuyên Sâu (8 buổi Online + 4 buổi Workshop Kèm Cặp 1:1). Phá vỡ bẫy "biết nhiều – làm ít", đóng gói cỗ máy AI Marketing, Video, Content & AI Agent tự động chốt đơn trên Zalo và Fanpage.',
    category: "AI Kinh Doanh Thực Chiến",
    accessType: "commercial",
    price: 6600000,
    originalPrice: 12999000,
    thumbnail: "/ohana/banner_ohana_ai_expert_cyber.jpg",
    introVideoUrl: "https://www.youtube.com/watch?v=CZDqmPXM26A",
    scheduleInfo:
      "Khai giảng Tháng 12/2026 • Lớp quy mô nhỏ từ 10 học viên • Quỹ Khuyến Học Astronixa tài trợ 49% (Tiết kiệm 6.399.000đ)",
    instructor: {
      name: "Brian Võ (Võ Quốc Trí) & Đội Ngũ Cố Vấn Astronixa",
      role: "Market Director — Ohana Career & Astronixa LLC",
      avatar: "/ohana/astronixa_logo.jpg",
    },
    level: "No-Code • Từ A–Z",
    totalDuration: "4 Tuần (8 Online + 4 Workshop)",
    studentsCount: 486,
    rating: 4.9,
    badge: "Học bổng Astronixa 49%",
    highlights: [
      '01. Phá vỡ bẫy "Biết Nhiều - Làm Ít": Chuyển dịch từ lý thuyết prompt suông sang mang về doanh số & khách hàng thật.',
      "02. Kết nối mảnh ghép kỹ năng: Liên kết công cụ AI rời rạc thành năng lực cốt lõi giải quyết trực diện bài toán vận hành.",
      "03. Rút ngắn lộ trình thử sai: Thừa hưởng quy trình chuẩn hóa đã kiểm chứng, tiết kiệm hàng chục triệu chi phí thử nghiệm.",
      "04. Workshop thực hành miễn phí: Đặc quyền tham gia các buổi Workshop cập nhật AI định kỳ hàng tháng miễn phí.",
      "05. Giải quyết bài toán thực tế: Mọi bài tập ứng dụng trực tiếp vào sản phẩm bán hàng và dự án của chính học viên.",
      "06. Đóng gói hệ thống AI riêng: Tích hợp công cụ thành cỗ máy AI độc bản vận hành tự động cho mục tiêu dài hạn.",
      "07. Bằng chứng nhận từ Viện KHCN: Cấp Chứng chỉ tốt nghiệp của Viện Phát Triển Khoa Học Công Nghệ & Giáo Dục.",
      "08. Cam kết cơ hội việc làm: Kết nối dự án, cộng tác viên phân phối và cơ hội việc làm thực tế trong mạng lưới Ohana Career.",
      "09. Tặng bộ quà tặng 3 Triệu Đồng: Combo tài liệu AI chuyên nghiệp độc quyền & Bộ Quà Tặng cao cấp từ Astronixa.",
    ],
    targetAudience: [
      {
        title: "Chủ Doanh Nghiệp & Quản Lý",
        description:
          "Tự động hóa bộ máy bán hàng, cắt giảm chi phí nhân sự marketing, triển khai AI Agent trực chat chốt đơn 24/7.",
        outcome: "Đầu ra: 1 Cỗ máy AI tối ưu chi phí & ra đơn tự động",
      },
      {
        title: "Kinh Doanh Online & Marketer",
        description:
          "Chấm dứt cảnh bí ý tưởng, tự tay sản xuất hình ảnh bán hàng, video AI viral và bài viết thương hiệu 30 ngày chỉ trong 1 buổi.",
        outcome: "Đầu ra: Ma trận nội dung & Video AI marketing thực chiến",
      },
      {
        title: "Freelancer & Muốn Đổi Ngành",
        description:
          "Sở hữu kỹ năng AI thực tế chuẩn quốc gia để nhận hợp đồng, xây dựng thương hiệu cá nhân và gia tăng nguồn thu nhập thứ hai.",
        outcome: "Đầu ra: Bằng chứng nhận Viện KHCN + Cơ hội việc làm",
      },
    ],
    gifts: [
      "8 buổi học Online chuyên sâu cùng chuyên gia (có video quay lại xem trọn đời)",
      "4 buổi Workshop cầm tay chỉ việc 1:1 trực tiếp trên laptop ra sản phẩm thật",
      "Bằng chứng nhận chính thức từ Viện Phát Triển Khoa Học Công Nghệ & Giáo Dục",
      "TẶNG: Combo tài liệu AI chuyên nghiệp trị giá 3.000.000đ",
      "TẶNG: Vé tham gia Workshop AI cập nhật hàng tháng cùng cộng đồng Ohana",
      "Ưu tiên kết nối dự án & cơ hội thu nhập trong hệ sinh thái Ohana Career",
    ],
    gallery: [
      {
        src: "/ohana/workshop_gallery/workshop_photo_01.jpg",
        tag: "Workshop 1:1",
        title: "Cầm Tay Chỉ Việc 1:1",
        description: "Hướng dẫn trực tiếp trên laptop của học viên, giải quyết triệt để từng bài toán.",
      },
      {
        src: "/ohana/workshop_gallery/workshop_photo_02.jpg",
        tag: "Không Gian Học",
        title: "Không Gian Đào Tạo Hiện Đại",
        description: "Môi trường công nghệ cao tạo cảm hứng sáng tạo và tập trung cao độ.",
      },
      {
        src: "/ohana/workshop_gallery/workshop_photo_03.jpg",
        tag: "Sửa Lỗi Prompt",
        title: "Tối Ưu Prompt Chuyên Sâu",
        description: "Giảng viên trực tiếp audit prompt và cấu trúc kịch bản video AI chuẩn viral.",
      },
      {
        src: "/ohana/workshop_gallery/workshop_photo_04.jpg",
        tag: "Sản Phẩm Đầu Tay",
        title: "Ra Kết Quả Ngay Tại Buổi Học",
        description: "Học viên hào hứng khi tự tay đóng gói bộ ấn phẩm marketing và bot bán hàng đầu tiên.",
      },
      {
        src: "/ohana/workshop_gallery/workshop_photo_05.jpg",
        tag: "Thực Chiến Doanh Nghiệp",
        title: "Giải Quyết Bài Toán Doanh Nghiệp",
        description: "Phân tích thực trạng mô hình kinh doanh để ứng dụng AI tối ưu chi phí.",
      },
      {
        src: "/ohana/workshop_gallery/workshop_photo_06.jpg",
        tag: "Đóng Gói AI Agent",
        title: "Demo Trợ Lý Ảo Vận Hành",
        description: "Nạp dữ liệu kinh doanh riêng và kích hoạt bot tự động phản hồi khách hàng 24/7.",
      },
      {
        src: "/ohana/workshop_gallery/workshop_photo_07.jpg",
        tag: "Mạng Lưới Đối Tác",
        title: "Gắn Kết & Mở Rộng Quan Hệ",
        description: "Cơ hội gặp gỡ các chủ doanh nghiệp, nhà bán lẻ và chuyên gia chuyển đổi số.",
      },
      {
        src: "/ohana/workshop_gallery/workshop_photo_08.jpg",
        tag: "Nghiệm Thu Khóa Học",
        title: "Nghiệm Thu Landing Page & Phễu",
        description: "Học viên tự tin thuyết trình về hệ thống phễu và chiến dịch marketing vừa xây dựng.",
      },
      {
        src: "/ohana/workshop_gallery/workshop_photo_09.jpg",
        tag: "Lễ Tốt Nghiệp",
        title: "Tự Hào Nhận Bằng Chứng Nhận",
        description: "Khoảnh khắc đáng nhớ nhận chứng chỉ tốt nghiệp danh giá từ Viện Phát Triển KHCN & Giáo Dục.",
      },
    ],
    faqs: [
      {
        question: "Cộng Đồng Ohana có đào tạo AI thực chiến và có uy tín trên thị trường không?",
        answer:
          "Cộng đồng Ohana được vận hành bởi Công ty TNHH Astronixa – đơn vị tiên phong phát triển hệ sinh thái số toàn diện (Super App, AI Agent) đã được báo chí chính thống ghi nhận. Không chỉ đào tạo AI thực chiến ứng dụng ngay vào kinh doanh và Affiliate, Ohana còn cung cấp nền tảng công nghệ thực tế để học viên tạo ra thu nhập bền vững.",
        linkUrl:
          "https://doanhnghiephoinhap.vn/astronixa-phat-trien-he-sinh-thai-so-ohana-huong-den-thi-truong-viet-nam-151176.html",
        linkLabel: "Đọc bài viết trên Báo Doanh Nghiệp & Hội Nhập",
      },
      {
        question: "Tôi không biết gì về lập trình hoặc công nghệ có học được không?",
        answer:
          "Hoàn toàn được! Khóa học được thiết kế theo phương thức No-Code, chỉ tập trung vào việc làm chủ các ứng dụng AI sẵn có, tư duy prompt tối ưu và quy trình tự động hóa thao tác kéo thả dễ dàng.",
      },
      {
        question: "Nếu tôi bận một buổi học Online thì có được học bù không?",
        answer:
          "Toàn bộ các buổi học Online đều được quay lại video chất lượng cao kèm tài liệu bài tập ngay trên hệ thống LMS này. Ngoài ra, bạn có 4 buổi Workshop trực tiếp vào cuối tuần để được trợ giảng kèm cặp giải đáp mọi khúc mắc.",
      },
      {
        question: "Bằng chứng nhận có giá trị pháp lý và công nhận ra sao?",
        answer:
          "Bằng được cấp chính thức bởi Viện Phát Triển Khoa Học Công Nghệ & Giáo Dục, có mộc đỏ và mã số học viên lưu trữ trên hệ sinh thái giáo dục của Viện, giúp bảo chứng năng lực thực tế và gia tăng uy tín hồ sơ doanh nghiệp.",
      },
      {
        question: "Cam kết cơ hội việc làm sau khóa học được thực hiện như thế nào?",
        answer:
          "Học viên tốt nghiệp đạt tiêu chuẩn sẽ được ưu tiên tham gia các dự án triển khai AI cho đối tác của Astronixa và nhận các cơ hội phân phối, hợp tác gia tăng thu nhập trong mạng lưới Ohana Career.",
      },
    ],
    certificateIssuer: "Viện Phát Triển Khoa Học Công Nghệ & Giáo Dục",
    certificateImage: "/ohana/chung_chi_vien_khcn_ohana.jpg",
    createdAt: "2026-11-01T00:00:00.000Z",
    chapters: [
      {
        id: "ch-w1-b1",
        title: "TUẦN 01 — BUỔI 1: Thực Chiến Tạo Ảnh Avatar, Poster & Video AI (Trọn Bộ 6 Tập)",
        subtitle: "Danh sách phát chính thức Buổi 1 • Kèm bộ Prompt 6 Yếu Tố & Case Study thực tế",
        bannerUrl: "/ohana/banner_tuan_01_visual_video.jpg",
        lessons: [
          {
            id: "les-b1-1",
            title: "Buổi 1 (Tập 1/6): Lộ Trình 3 Buổi Làm Chủ AI Từ Số 0 & 7 Ngành Nghề Đột Phá",
            duration: "10:50",
            videoUrl: "https://www.youtube.com/watch?v=o10JdU9NWmI&list=PLfgrGuKaRnYY",
            isFreePreview: true,
            summary:
              "Tổng quan lộ trình 3 buổi làm chủ AI từ số 0 và cách ứng dụng AI đột phá doanh số cho 7 nhóm ngành nghề kinh doanh thực tế.",
            resources: [
              { title: "Combo Tài Liệu Prompt Thiết Kế Banner Thương Mại (PDF)", url: "#prompt-pack" },
            ],
          },
          {
            id: "les-b1-2",
            title: "Buổi 1 (Tập 2/6): Cách Tạo Ảnh Avatar Doanh Nhân Chuẩn Studio 0đ Bằng ChatGPT & Prompt 6 Yếu Tố",
            duration: "14:49",
            videoUrl: "https://www.youtube.com/watch?v=hwyQErnVyrU&list=PLfgrGuKaRnYY",
            summary:
              "Thực hành công thức Prompt 6 Yếu Tố để tạo bộ ảnh Avatar doanh nhân, chuyên gia sắc nét chuẩn Studio với chi phí 0đ.",
          },
          {
            id: "les-b1-3",
            title: "Buổi 1 (Tập 3/6): Kỹ Thuật Ghép Mặt Vào Ảnh Tham Chiếu Tài Lộc Giữ Nguyên Thần Thái Chỉ 1 Lệnh AI",
            duration: "06:48",
            videoUrl: "https://www.youtube.com/watch?v=60qXtIPROvs&list=PLfgrGuKaRnYY",
            summary:
              "Bí quyết giữ nguyên 100% khuôn mặt và thần thái nhân vật khi đưa vào bất kỳ bối cảnh ảnh mẫu sang trọng nào chỉ với 1 câu lệnh.",
          },
          {
            id: "les-b1-4",
            title: "Buổi 1 (Tập 4/6): Cách Thiết Kế Poster Chúc Mừng & Sự Kiện Chuẩn Studio Trong 3 Phút Bằng AI",
            duration: "12:53",
            videoUrl: "https://www.youtube.com/watch?v=0LYg761Q5c4&list=PLfgrGuKaRnYY",
            summary:
              "Quy trình lên bố cục, phối màu và xuất bản Poster sự kiện, thiệp chúc mừng chuyên nghiệp trong 3 phút.",
          },
          {
            id: "les-b1-5",
            title: "Buổi 1 (Tập 5/6): Kho Mẫu Poster Pinterest & Câu Thần Chú Ghép Mọi Nhân Vật Bằng AI Không Giới Hạn",
            duration: "11:10",
            videoUrl: "https://www.youtube.com/watch?v=VitF5Oks2_E&list=PLfgrGuKaRnYY",
            summary:
              "Khai thác kho ý tưởng Pinterest và câu thần chú biến hóa nhân vật không giới hạn cho chiến dịch truyền thông.",
          },
          {
            id: "les-b1-6",
            title: "Buổi 1 (Tập 6/6): Biến Ảnh AI Thành Video Quảng Cáo Triệu View — Case Study Lẩu Gà 109 & Hoàng Đế Ohana",
            duration: "10:54",
            videoUrl: "https://www.youtube.com/watch?v=p9S_nIeaoYM&list=PLfgrGuKaRnYY",
            summary:
              "Chuyển hóa ảnh tĩnh AI thành video quảng cáo có chuyển động mượt mà thông qua case study thực tế F&B & thương hiệu Ohana.",
            quiz: [
              {
                id: "q-b1-1",
                question:
                  "Để tạo ảnh Avatar doanh nhân và Poster thương mại sắc nét chuẩn Studio ngay lần đầu bằng AI (Buổi 1), cần viết câu lệnh theo công thức nào?",
                options: [
                  "Chỉ gõ 2–3 từ ngắn gọn không mô tả bối cảnh",
                  "Prompt 6 yếu tố (Chủ thể, Trang phục/Thần thái, Bối cảnh, Ánh sáng, Góc máy, Phong cách/Tỷ lệ) kết hợp ảnh tham chiếu chuẩn",
                  "Không bao giờ dùng ảnh tham chiếu khuôn mặt",
                  "Viết ngẫu nhiên không cần tỷ lệ khung hình",
                ],
                correctIndex: 1,
                explanation:
                  "Công thức Prompt 6 yếu tố kết hợp ảnh tham chiếu giúp giữ nguyên thần thái nhân vật và tạo ra ấn phẩm thương mại chuẩn Studio.",
              },
              {
                id: "q-b1-2",
                question:
                  "Quy trình chuẩn để biến ảnh tĩnh AI thành Video quảng cáo hút khách trong Tập 6/6 là gì?",
                options: [
                  "Dùng ảnh mờ vỡ nét để AI tự đoán sản phẩm",
                  "Thiết kế ảnh gốc/Poster chuẩn bố cục trước rồi chuyển sang công cụ tạo chuyển động Video AI kèm thông điệp rõ ràng",
                  "Đăng ảnh tĩnh thô không có kịch bản hay thông điệp",
                  "Chỉ chèn nhạc nền mà không hiển thị sản phẩm",
                ],
                correctIndex: 1,
                explanation:
                  "Ảnh gốc có bố cục, ánh sáng và nhận diện chuẩn là nền tảng giúp video AI chuyển động mượt và truyền tải đúng thông điệp bán hàng.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-w1-b2",
        title: "TUẦN 01 — BUỔI 2: Thực Chiến Trợ Lý AI Viết Bài & Làm Video AI Tự Động (Trọn Bộ 6 Tập)",
        subtitle: "Danh sách phát chính thức Buổi 2 • Gemini Gem, Vũ Tư AI & Workshop 1",
        lessons: [
          {
            id: "les-b2-1",
            title: "Buổi 2 (Tập 1/6): Cách Tạo Trợ Lý AI Viết Bài Bán Hàng Trên Gemini Gem Từ Khung 4IS & 50 Content Hook",
            duration: "10:27",
            videoUrl: "https://www.youtube.com/watch?v=i8Hg_9-nj1Y&list=PLetC2FIqwUZM",
            isFreePreview: true,
            summary:
              "Hướng dẫn cấu hình Trợ lý AI viết bài bán hàng tự động trên Gemini Gem theo công thức 4IS và kho 50 câu hook giữ chân người đọc.",
            resources: [
              { title: "Khung 4IS & 50 Content Hook Chốt Đơn Đa Ngành", url: "#video-script" },
            ],
          },
          {
            id: "les-b2-2",
            title: "Buổi 2 (Tập 2/6): Thực Chiến Trợ Lý AI Viết Bài Quảng Cáo 150 Từ Cho F&B, Mỹ Phẩm, BĐS & Bảo Hiểm",
            duration: "12:40",
            videoUrl: "https://www.youtube.com/watch?v=YbBNGAzcm9M&list=PLetC2FIqwUZM",
            summary:
              "Áp dụng trợ lý AI viết bài quảng cáo ngắn gọn 150 từ đánh trúng tâm lý mua hàng cho 4 ngành chủ lực.",
          },
          {
            id: "les-b2-3",
            title: "Buổi 2 (Tập 3/6): AI Nhìn 1 Ảnh Tự Viết Bài Nông Nghiệp, Nha Khoa & Ra Mắt Tool Làm Video Vũ Tư AI",
            duration: "07:32",
            videoUrl: "https://www.youtube.com/watch?v=1mSLB5tebbg&list=PLetC2FIqwUZM",
            summary:
              "Kỹ thuật AI đọc hiểu hình ảnh sản phẩm thực tế để viết bài bán hàng & giới thiệu quy trình làm video với công cụ Vũ Tư AI.",
          },
          {
            id: "les-b2-4",
            title: "Buổi 2 (Tập 4/6): Hướng Dẫn Thực Chiến Làm Video AI 40 Giây Quán Lẩu Gà 109 Trên Vũ Tư AI Từ A–Z",
            duration: "12:41",
            videoUrl: "https://www.youtube.com/watch?v=DuUWw2F5qvM&list=PLetC2FIqwUZM",
            summary:
              "Cầm tay chỉ việc từng bước tạo video AI 40 giây hoàn chỉnh có thoại tiếng Việt tự nhiên cho quán ăn và dịch vụ.",
          },
          {
            id: "les-b2-5",
            title: "Buổi 2 (Tập 5/6): Cách Nhân Bản 15–20 Video AI Hàng Loạt & Bí Quyết Tối Ưu Tài Khoản Gemini Pro 180k",
            duration: "13:21",
            videoUrl: "https://www.youtube.com/watch?v=GzNAV64W18g&list=PLetC2FIqwUZM",
            summary:
              "Quy trình sản xuất 15–20 video quảng cáo hàng loạt tiết kiệm tối đa thời gian và chi phí tài khoản AI.",
          },
          {
            id: "les-b2-6",
            title: "Buổi 2 (Tập 6/6): Tuyển Tập Video AI Triệu View Đa Ngành (F&B, Nông Nghiệp, Affiliate) & Tổng Kết Buổi 2",
            duration: "12:42",
            videoUrl: "https://www.youtube.com/watch?v=y7GWZpijNz8&list=PLetC2FIqwUZM",
            summary:
              "Phân tích các mẫu video AI đạt tương tác cao thực tế ở đa ngành hàng và tổng kết bài tập thực hành Tuần 01.",
          },
          {
            id: "les-w1-3",
            title: "Workshop 1 (Thực hành): Hoàn thiện Bộ 10 Banner 1080x1080 & Video AI 40s dự án cá nhân",
            duration: "90:00",
            videoUrl: "https://www.youtube.com/playlist?list=PLfgrGuKaRnYY",
            summary:
              "Cầm tay chỉ việc: Tự tay xuất bản trọn bộ 10 banner 1080x1080 và video AI hoàn chỉnh cho chính dự án kinh doanh của bạn.",
            quiz: [
              {
                id: "q-b2-1",
                question:
                  "Khi huấn luyện Trợ lý AI viết bài bán hàng trên Gemini Gem trong Buổi 2, bộ công thức nào giúp bài viết thu hút và chốt đơn hiệu quả?",
                options: [
                  "Viết lan man dài hàng nghìn chữ không có mở đầu thu hút",
                  "Khung cấu trúc bài bán hàng 4IS kết hợp kho 50 Content Hook mở đầu giữ chân người đọc",
                  "Sao chép nguyên văn bài của đối thủ không chỉnh sửa",
                  "Chỉ đăng giá sản phẩm mà không nêu lợi ích khách hàng",
                ],
                correctIndex: 1,
                explanation:
                  "Khung 4IS kết hợp 50 Content Hook giúp Trợ lý AI trên Gemini Gem viết bài ngắn gọn, đúng tâm lý mua hàng cho đa ngành.",
              },
              {
                id: "q-b2-2",
                question:
                  "Sản phẩm đầu ra thực chiến của Buổi 2 & Workshop 1 kết hợp công cụ Vũ Tư AI là gì?",
                options: [
                  "Chỉ đọc lý thuyết mà không xuất bản sản phẩm",
                  "Bộ 10 Banner 1080x1080 và Video AI 40 giây có thoại tự nhiên áp dụng ngay cho dự án kinh doanh cá nhân",
                  "Một đoạn văn bản nháp chưa có hình ảnh",
                  "Chỉ tạo duy nhất 1 ảnh đại diện",
                ],
                correctIndex: 1,
                explanation:
                  "Mỗi học viên hoàn thiện trọn bộ 10 Banner 1080x1080 cùng Video AI 40 giây để đăng bán hàng ngay sau Workshop 1.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-w2",
        title: "TUẦN 02: Content Engine & Hệ Thống AI Agent",
        subtitle: "Sản phẩm: Ma trận 30 ngày bài viết + Trợ lý ảo riêng",
        bannerUrl: "/ohana/banner_tuan_02_content_agent.jpg",
        lessons: [
          {
            id: "les-w2-1",
            title: "Buổi 3 (Online): Hệ thống Content 30 ngày thương hiệu",
            duration: "45:00",
            videoUrl: "https://www.youtube.com/watch?v=jHv63Uvk5VA",
            summary:
              "Lên ý tưởng, cấu trúc bài viết và phong cách cá nhân hóa với AI, tự động lên lịch nội dung cả tháng cho Facebook, Zalo & Ohana.",
          },
          {
            id: "les-w2-2",
            title: "Buổi 4 (Online): Hệ thống AI Agent tự động hóa công việc",
            duration: "50:00",
            videoUrl: "https://www.youtube.com/watch?v=F4Zu5ZZAG7I",
            summary:
              "Xây dựng trợ lý AI chuyên trách xử lý văn bản, tóm tắt dữ liệu, nghiên cứu đối thủ và lập báo cáo tự động.",
          },
          {
            id: "les-w2-3",
            title: "Workshop 2 (Thực hành): Đóng gói Trợ lý ảo riêng & Nạp dữ liệu độc quyền",
            duration: "90:00",
            videoUrl: "https://vimeo.com/76979871",
            summary:
              "Đóng gói trợ lý ảo riêng của bạn và nạp dữ liệu bảng giá, sản phẩm độc quyền để bot phục vụ công việc hàng ngày.",
            quiz: [
              {
                id: "q-w2-1",
                question:
                  "Hệ thống Content Engine 30 ngày (Buổi 3) giúp cá nhân và doanh nghiệp giải quyết vấn đề lớn nhất nào?",
                options: [
                  "Bí ý tưởng, đăng bài thất thường và thiếu phong cách thương hiệu nhất quán",
                  "Không cần xác định tệp khách hàng mục tiêu",
                  "Tự động bỏ qua việc kiểm duyệt chất lượng nội dung",
                  "Chỉ áp dụng được cho 1 kênh mạng xã hội duy nhất",
                ],
                correctIndex: 0,
                explanation:
                  "Content Engine 30 ngày chuẩn hóa ý tưởng, cấu trúc và giọng văn cá nhân hóa, giúp lên lịch nội dung đều đặn trọn cả tháng.",
              },
              {
                id: "q-w2-2",
                question:
                  "Vì sao cần nạp dữ liệu độc quyền (bảng giá, thông tin sản phẩm, FAQ) khi đóng gói Trợ lý AI riêng ở Workshop 2?",
                options: [
                  "Để Trợ lý AI trả lời chung chung như công cụ công cộng",
                  "Giúp Trợ lý AI hiểu sâu sản phẩm, báo giá chính xác và phản hồi đúng quy trình riêng của doanh nghiệp",
                  "Không có tác dụng gì đến câu trả lời của AI",
                  "Chỉ để làm tăng dung lượng bộ nhớ",
                ],
                correctIndex: 1,
                explanation:
                  "Nạp tri thức độc quyền giúp Trợ lý AI hoạt động như nhân sự am hiểu thực sự sản phẩm và chính sách của chính bạn.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-w3",
        title: "TUẦN 03: Chiến Lược Phễu & Thiết Kế Landing Page",
        subtitle: "Sản phẩm: Landing Page bán hàng hoàn chỉnh",
        bannerUrl: "/ohana/banner_tuan_03_funnel_landing.jpg",
        lessons: [
          {
            id: "les-w3-1",
            title: "Buổi 5 (Online): Xây dựng chiến lược phễu bán hàng bằng AI",
            duration: "45:00",
            videoUrl: "https://www.youtube.com/watch?v=IHZwWFHWa-w",
            summary:
              "Vẽ hành trình khách hàng từ mồi câu (Lead magnet) đến sản phẩm chủ lực và Upsell bằng AI.",
          },
          {
            id: "les-w3-2",
            title: "Buổi 6 (Online): Thiết kế Landing Page chuyển đổi doanh thu",
            duration: "52:00",
            videoUrl: "https://www.youtube.com/watch?v=tgbNymZ7vqY",
            summary:
              "Dùng AI viết kịch bản giật gân, dàn trang chuẩn UX/UI và xuất bản website bán hàng chuyên nghiệp.",
          },
          {
            id: "les-w3-3",
            title: "Workshop 3 (Thực hành): Audit & Tối ưu Landing Page chốt đơn",
            duration: "90:00",
            videoUrl: "https://vimeo.com/76979871",
            summary:
              "Chuyên gia trực tiếp audit và chỉnh sửa giao diện Landing Page của bạn để tối đa tỷ lệ chốt đơn.",
            quiz: [
              {
                id: "q-w3-1",
                question:
                  "Thứ tự chuẩn của một Phễu Bán Hàng (Sales Funnel) chuyển đổi cao được xây dựng trong Tuần 03 là gì?",
                options: [
                  "Chốt gói đắt nhất ngay khi khách chưa biết thương hiệu",
                  "Mồi câu giá trị (Lead Magnet) → Sản phẩm đầu phễu/chủ lực → Chăm sóc & gia tăng giá trị (Upsell)",
                  "Chỉ chạy quảng cáo mà không cần trang đích hay chăm sóc",
                  "Thu thập thông tin khách hàng rồi bỏ trống không liên hệ",
                ],
                correctIndex: 1,
                explanation:
                  "Phễu bán hàng từng bước tạo niềm tin từ Lead Magnet đến sản phẩm chủ lực và Upsell giúp tối ưu chi phí và giá trị vòng đời khách hàng.",
              },
              {
                id: "q-w3-2",
                question:
                  "Khi Audit tối ưu Landing Page bán hàng ở Workshop 3, yếu tố nào tác động mạnh nhất đến tỷ lệ chốt đơn?",
                options: [
                  "Chèn càng nhiều chữ dài đặc kín màn hình càng tốt",
                  "Tiêu đề đánh trúng nỗi đau/lợi ích, minh chứng uy tín rõ ràng, hiển thị chuẩn di động và nút CTA nổi bật",
                  "Ẩn nút đăng ký xuống tận cuối trang không ai thấy",
                  "Dùng 10 phông chữ khác nhau trên cùng 1 trang",
                ],
                correctIndex: 1,
                explanation:
                  "Bố cục rõ ràng, thông điệp đúng nhu cầu, bằng chứng thực tế và CTA dễ bấm trên điện thoại quyết định tỷ lệ chuyển đổi của Landing Page.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-w4",
        title: "TUẦN 04: Tự Động Hóa Đa Kênh & Lễ Tốt Nghiệp",
        subtitle: "Sản phẩm: Bot bán hàng Zalo/FB + Bằng chứng nhận",
        bannerUrl: "/ohana/banner_tuan_04_automation_grad.jpg",
        lessons: [
          {
            id: "les-w4-1",
            title: "Buổi 7 (Online): Tích hợp & Hoàn thiện hệ sinh thái AI",
            duration: "45:00",
            videoUrl: "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
            summary:
              "Đồng bộ các luồng dữ liệu tự động giữa mạng xã hội, form khách hàng và kho lưu trữ.",
          },
          {
            id: "les-w4-2",
            title: "Buổi 8 (Online): Bán hàng tự động Zalo OA & Fanpage",
            duration: "48:00",
            videoUrl: "https://www.youtube.com/watch?v=CZDqmPXM26A",
            summary:
              "Cài đặt AI Agent trực tiếp tư vấn, báo giá và xin số điện thoại tự động qua tin nhắn 24/7.",
          },
          {
            id: "les-w4-quiz",
            title: "Workshop 4 (Lễ Tốt Nghiệp): Nghiệm thu Hệ thống & Sát hạch Cấp Chứng Chỉ Viện KHCN",
            duration: "60:00",
            videoUrl: "https://www.youtube.com/watch?v=CZDqmPXM26A",
            summary:
              "Chạy nghiệm thu hệ thống bán hàng thực tế, hoàn thành bài thi sát hạch đạt ≥ 80% để nhận Bằng Chứng Nhận từ Viện Phát Triển KHCN & Giáo Dục.",
            quiz: [
              {
                id: "q1",
                question: "Mục tiêu cốt lõi nhất của phương pháp học 4 Tuần (8 Buổi Online + 4 Workshop) tại Ohana AI Academy là gì?",
                options: [
                  "Chỉ học thuộc lòng lý thuyết prompt mà không cần làm sản phẩm",
                  'Phá vỡ bẫy "biết nhiều - làm ít", đóng gói ra sản phẩm thật (Ảnh, Video, Content 30 ngày, Landing Page & Bot bán hàng)',
                  "Chỉ tập trung học lập trình code thuần từ đầu",
                  "Không áp dụng vào sản phẩm kinh doanh hiện tại",
                ],
                correctIndex: 1,
                explanation:
                  "Ohana AI Academy đào tạo theo hướng thực chiến 100%, giúp học viên đóng gói hoàn chỉnh cỗ máy AI bán hàng ngay trong 4 tuần.",
              },
              {
                id: "q2",
                question: "Trong Tuần 03, hành trình phễu bán hàng chuẩn gồm những thành phần nào?",
                options: [
                  "Chỉ đăng một đường link chuyển khoản không giới thiệu giá trị",
                  "Mồi câu thu hút (Lead Magnet) -> Sản phẩm chủ lực -> Chăm sóc & Upsell bằng AI",
                  "Gửi tin nhắn hàng loạt không phân loại khách hàng",
                  "Bỏ qua khâu thiết kế Landing Page",
                ],
                correctIndex: 1,
                explanation:
                  "Cấu trúc phễu từ Lead Magnet đến sản phẩm chủ lực và Upsell giúp tối đa hóa tỷ lệ chuyển đổi và giá trị trọn đời khách hàng.",
              },
              {
                id: "q3",
                question: "Đơn vị bảo chứng và cấp Giấy chứng nhận tốt nghiệp cho khóa Ohana AI Expert là đơn vị nào?",
                options: [
                  "Không có đơn vị bảo chứng",
                  "Viện Phát Triển Khoa Học Công Nghệ & Giáo Dục (kết hợp cùng Hệ sinh thái Astronixa Ohana)",
                  "Một diễn đàn tự phát ẩn danh",
                  "Chỉ gửi tin nhắn text qua điện thoại",
                ],
                correctIndex: 1,
                explanation:
                  "Học viên hoàn thành 8 buổi học và 4 kỳ Workshop được cấp Bằng chứng nhận từ Viện Phát Triển KHCN & Giáo Dục.",
              },
              {
                id: "q4",
                question: "Khi thanh toán học phí qua VietQR ACB (VO QUOC TRI - STK 49682677), hệ thống Webhook mở khóa dựa vào yếu tố nào?",
                options: [
                  "Đợi 3 ngày làm việc sau khi chuyển khoản",
                  "Mã đơn hàng duy nhất (OHANAxxxxxx) trong nội dung chuyển khoản khớp với số tiền thực nhận",
                  "Tên thiết bị điện thoại của người mua",
                  "Ảnh đại diện Zalo của học viên",
                ],
                correctIndex: 1,
                explanation:
                  "Webhook SePay/PayOS đối soát tự động Mã đơn hàng và số tiền để kích hoạt khóa học ngay lập tức.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-ai-agent-automation",
    slug: "xay-dung-doi-quan-ai-agent-da-kenh",
    title:
      "XÂY DỰNG 5 AI AGENT LÀM VIỆC CHO BẠN 24/7 KHÔNG NGỦ ĐỂ TỰ ĐỘNG HÓA CÔNG VIỆC",
    tagline:
      "Chiến lược vận hành xây dựng thương hiệu cá nhân hoàn toàn tự động, Marketing sản phẩm dịch vụ để bạn có nguồn khách hàng vô tận.",
    subtitle:
      "- Nhận ngay BỘ QUÀ TẶNG HỆ THỐNG 5 AI AGENT làm việc ngày đêm cho bạn như:\n+ Trợ Lý 1: AI Post Bài tự động xây Thương Hiệu cá nhân đa nền tảng.\n+ Trợ Lý 2: AI Làm Video Marketing Google Flow thu hút khách hàng tiềm năng.\n+ Trợ Lý 3: AI Làm Landing Page trang bán hàng siêu chuyển đổi.\n+ Trợ Lý 4: AI Dựng Video Remotion quảng bá chi tiết sản phẩm dịch vụ.\n+ Trợ Lý 5: AI Tự động Chăm sóc & Hâm nóng khách hàng.\n- Hướng dẫn Set Up Full Quy trình từ cơ bản tới nâng cao: Giúp bạn tiết kiệm chi phí, Tăng Doanh Thu và Lợi Nhuận, Giảm thời gian làm việc thủ công.\n- Hệ thống Content 30 ngày thương hiệu: Lên ý tưởng, cấu trúc bài viết và phong cách cá nhân hóa với AI, tự động lên lịch nội dung cả tháng.\n- Tham gia group cộng đồng Học Viên để được hỏi đáp cho từng trường hợp cụ thể.\n- Được làm Affiliate nhận hoa hồng 10%–30% (theo cấp 1–3 Sao) cho toàn bộ hệ thống sản phẩm & Membership Ohana AI Academy.\n- Được Tham gia Workshop Thực Hành MIỄN PHÍ mỗi tháng.\n- Ngoài ra được hướng dẫn kết nối cơ hội dự án của Trí đang phát triển, cộng tác viên phân phối và việc làm thực tế ngay sau khóa học nhằm tạo thêm nguồn thu nhập bền vững.",
    category: "AI Agent & Vận Hành",
    accessType: "commercial",
    price: 499000,
    originalPrice: 1990000,
    thumbnail: "/ohana/banner_xay_dung_5_ai_agent_24_7.jpg",
    introVideoUrl:
      "https://youtube.com/playlist?list=PLBgiViakV3WU&si=Wt-lhDdG6OHmoSoA",
    demoPlaylist: {
      heading: "Video Demo Minh Họa Thực Tế — Hệ Thống 5 AI Agent 24/7",
      subheading:
        "Chọn trực tiếp từng Trợ Lý AI bên dưới để xem quy trình vận hành thực chiến, hoặc phát trọn bộ Playlist tự động.",
      playlistUrl:
        "https://youtube.com/playlist?list=PLBgiViakV3WU&si=Wt-lhDdG6OHmoSoA",
      items: [
        {
          id: "demo-all-playlist",
          badge: "Trọn Bộ Playlist",
          title: "Phát Liên Tục 5 AI Agent",
          description:
            "Xem tuần tự toàn bộ danh sách video demo thực tế (tự động cập nhật video mới).",
          videoUrl:
            "https://youtube.com/playlist?list=PLBgiViakV3WU&si=Wt-lhDdG6OHmoSoA",
        },
        {
          id: "demo-agent-1-post",
          badge: "Trợ Lý 1 • Demo 2/5",
          title: "AI Đăng Bài Cá Nhân Đa Kênh",
          description:
            "Tự động lên bài 3 ca/ngày lên Zalo & Facebook, chạy ngầm xây thương hiệu cá nhân.",
          videoUrl:
            "https://www.youtube.com/watch?v=DMxaH71CRdI&list=PLBgiViakV3WU",
        },
        {
          id: "demo-agent-2-flow",
          badge: "Trợ Lý 2 • Demo 3/5",
          title: "AI Video Marketing Google Flow",
          description:
            "Vũ Tư AI tạo video Marketing thu hút khách hàng & xuất bản đa kênh tự động.",
          videoUrl:
            "https://www.youtube.com/watch?v=dbm0Ok9z2H4&list=PLBgiViakV3WU",
        },
        {
          id: "demo-agent-3-lp",
          badge: "Trợ Lý 3 • Demo 1/5",
          title: "AI Làm Landing Page Phễu 9 Tầng",
          description:
            "Thiết kế trang bán hàng siêu chuyển đổi, cài 1 lần nhân bản mọi chiến dịch.",
          videoUrl:
            "https://www.youtube.com/watch?v=8iNdnTCmsBo&list=PLBgiViakV3WU",
        },
        {
          id: "demo-agent-4-remotion",
          badge: "Trợ Lý 4 • Video Remotion",
          title: "AI Dựng Video Remotion",
          description:
            "Quảng bá chi tiết sản phẩm dịch vụ (đang cập nhật nối tiếp trong Playlist).",
          videoUrl:
            "https://youtube.com/playlist?list=PLBgiViakV3WU&si=Wt-lhDdG6OHmoSoA",
        },
        {
          id: "demo-agent-5-care",
          badge: "Trợ Lý 5 • Demo 4/5",
          title: "AI Tin Tức & CSKH Google News",
          description:
            "Tự động tổng hợp tin tức, xuất poster 1080×1920 hâm nóng khách hàng Zalo & FB.",
          videoUrl:
            "https://www.youtube.com/watch?v=3dChy1a_QB8&list=PLBgiViakV3WU",
        },
      ],
    },
    scheduleInfo:
      "Tặng trọn bộ 5 AI Agent làm việc 24/7 • Workshop Thực Hành MIỄN PHÍ mỗi tháng • Quyền lợi Affiliate 1–3 Sao (10–30%) toàn hệ thống Ohana AI Academy",
    instructor: {
      name: "Brian Võ (Võ Quốc Trí)",
      role: "Market Director — Astronixa Ohana",
      avatar: "/ohana/astronixa_logo.jpg",
    },
    level: "Thực chiến ứng dụng",
    totalDuration: "2 Buổi Thực Chiến (42 phút) + Bộ 5 AI Agent",
    studentsCount: 312,
    rating: 4.9,
    badge: "Best Seller • Tặng 5 AI Agent",
    highlights: [
      "Tặng trọn bộ Hệ thống 5 AI Agent làm việc 24/7: AI Post bài đa nền tảng, Video Google Flow, Landing Page chuyển đổi, Video Remotion & AI Chăm sóc khách hàng",
      "Hướng dẫn Set Up Full Quy trình từ cơ bản tới nâng cao cùng Hệ thống Content 30 ngày thương hiệu tự động lên lịch cả tháng",
      "Tham gia Group cộng đồng Học Viên hỏi đáp 1:1, Workshop Thực Hành MIỄN PHÍ mỗi tháng & nhận Affiliate 1–3 Sao (10–30% hoa hồng mọi khóa học)",
      "Kết nối trực tiếp cơ hội dự án đang phát triển, cộng tác viên phân phối và việc làm thực tế ngay sau khóa học để tạo thu nhập bền vững",
    ],
    certificateIssuer: "Ohana Academy — Astronixa Ecosystem",
    createdAt: "2026-11-10T00:00:00.000Z",
    chapters: [
      {
        id: "ch-ag-1",
        title: "NỘI DUNG KHÓA HỌC: XÂY DỰNG 5 AI AGENT LÀM VIỆC CHO BẠN 24/7",
        subtitle:
          "Chiến lược vận hành xây dựng thương hiệu cá nhân hoàn toàn tự động, Marketing sản phẩm dịch vụ để bạn có nguồn khách hàng vô tận.",
        bannerUrl: "/ohana/poster_5_ai_agent_24_7_antigravity.jpg",
        lessons: [
          {
            id: "les-ag-1",
            title:
              "Buổi 1: Thực Chiến Antigravity & 3 AI Agent Tự Tạo Content, Banner, Video Đa Kênh",
            duration: "21:44",
            videoUrl: "https://www.youtube.com/watch?v=9OwZ849UnTw",
            summary:
              "Hướng dẫn thực chiến triển khai Google Antigravity kết hợp 3 AI Agent tự động sản xuất nội dung, thiết kế banner và dựng video quảng bá đa nền tảng.",
            quiz: [
              {
                id: "q-ag-1-1",
                question:
                  "Trong Buổi 1 thực chiến Google Antigravity, mô hình 3 AI Agent phối hợp cùng nhau thực hiện những đầu việc cốt lõi nào?",
                options: [
                  "Chỉ trả lời tin nhắn văn bản đơn lẻ",
                  "Tự động sản xuất nội dung (Content), thiết kế Banner thương hiệu và dựng Video quảng bá đa kênh",
                  "Chỉ chỉnh sửa bảng tính kế toán nội bộ",
                  "Không thể phối hợp nhiều công cụ cùng lúc",
                ],
                correctIndex: 1,
                explanation:
                  "Mô hình 3 AI Agent trên Antigravity giúp đồng bộ trọn chuỗi Content + Banner + Video đa nền tảng nhanh chóng và nhất quán.",
              },
              {
                id: "q-ag-1-2",
                question:
                  "Lợi ích lớn nhất khi ứng dụng Google Antigravity và đội ngũ AI Agent thay cho thao tác thủ công là gì?",
                options: [
                  "Tăng thời gian làm việc thủ công mỗi ngày",
                  "Tiết kiệm chi phí, giảm thao tác lặp lại và duy trì nhịp marketing xây thương hiệu cá nhân 24/7",
                  "Chỉ hoạt động được khi có 10 nhân sự trực máy",
                  "Không thể tùy biến theo ngành nghề kinh doanh",
                ],
                correctIndex: 1,
                explanation:
                  "Tự động hóa quy trình bằng AI Agent giúp một cá nhân hoặc đội nhóm tinh gọn vận hành hệ thống marketing liên tục 24/7.",
              },
            ],
          },
          {
            id: "les-ag-2",
            title:
              "Buổi 2: Kiến Trúc Skill, Workflow Tự Động & Hệ Sinh Thái SaaS Ohana AI",
            duration: "19:41",
            videoUrl: "https://www.youtube.com/watch?v=huyctzehhEk",
            summary:
              "Tổng hợp kiến trúc Skill & Workflow vận hành tự động và lộ trình triển khai Hệ sinh thái SaaS Ohana AI giúp tự động hóa công việc 24/7.",
            quiz: [
              {
                id: "q-ag-1",
                question:
                  "Đâu là 2 trụ cột chính giúp hệ thống 5 AI Agent vận hành tự động 24/7 mang lại nguồn khách hàng bền vững?",
                options: [
                  "Chỉ viết bài thủ công mỗi ngày không cần lên lịch",
                  "Hệ thống Content 30 ngày thương hiệu tự động lên lịch + Bộ AI Agent tạo Content, Banner, Video, Landing Page & Chăm sóc khách hàng",
                  "Chỉ sử dụng AI để dịch văn bản đơn lẻ",
                  "Không cần cá nhân hóa phong cách thương hiệu",
                ],
                correctIndex: 1,
                explanation:
                  "Kết hợp Google Antigravity, Hệ thống Content 30 ngày và Bộ 5 AI Agent giúp tự động hóa toàn diện từ nội dung, hình ảnh, video đến chăm sóc khách hàng.",
              },
              {
                id: "q-ag-2",
                question:
                  "Trong Buổi 2, vai trò cốt lõi của việc đóng gói Skill & Workflow tự động trên Hệ sinh thái SaaS Ohana AI là gì?",
                options: [
                  "Viết lại toàn bộ câu lệnh thủ công từ đầu mỗi lần chạy",
                  "Chuẩn hóa quy trình theo từng bước rõ ràng để AI Agent thực thi nhất quán, ít lỗi và dễ nhân bản cho đội nhóm",
                  "Chỉ dùng để lưu trữ ảnh tĩnh không tự động hóa",
                  "Loại bỏ hoàn toàn nhu cầu xây dựng thương hiệu cá nhân",
                ],
                correctIndex: 1,
                explanation:
                  "Đóng gói Skill & Workflow chuẩn hóa giúp hệ thống AI chạy đúng kịch bản lặp lại ổn định và dễ dàng chuyển giao cho cộng tác viên/đội ngũ.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-gemini-pro-ai-account",
    slug: "tai-khoan-su-dung-va-van-hanh-ai-agent",
    title:
      "TÀI KHOẢN GEMINI PRO ĐỂ SỬ DỤNG VÀ VẬN HÀNH AI AGENT VỚI HIỆU SUẤT CAO CỦA GOOGLE",
    tagline:
      "Cung cấp Model Gemini Pro sử dụng Antigravity, NoteBook LM, Google Flow, Dung lượng lưu trữ 5 TB, Google AI Studio để ứng dụng và thực hành AI.",
    subtitle:
      "- Ứng dụng Gemini: Tận hưởng giới hạn sử dụng cao gấp bốn lần so với khi không sử dụng gói Google AI, cùng với quyền truy cập vào mẫu Gemini 4 Neon, Deep Research và nhiều hơn nữa.\n- Gemini Notebook: Mở rộng khả năng tiếp cận với đối tác nghiên cứu của chúng tôi thông qua các bản tóm tắt bằng âm thanh và video, bài kiểm tra trắc nghiệm và nhiều nội dung khác.\n- Google Flow: Tận dụng tối đa quyền truy cập vào studio sáng tạo AI của chúng tôi để tạo ra những cảnh quay và câu chuyện điện ảnh với các mô hình tạo sinh tiên tiến của Google.\n- Dung lượng lưu trữ 5 TB: Tổng dung lượng lưu trữ cho Google Photos, Drive và Gmail.\n- Google AI Studio: Tận dụng tối đa khả năng tạo mẫu, thử nghiệm và xây dựng với mô hình Gemini 4 Neon và các mô hình tạo phương tiện của chúng tôi.\n- Gemini trong Android Studio: Tăng tốc quá trình phát triển ứng dụng Android của bạn với những giới hạn được mở rộng cho các mô hình Gemini tốt nhất của chúng tôi để hỗ trợ trí tuệ nhân tạo (AI) hiệu quả.\n- Google Antigravity: Giới hạn tỷ lệ truy cập vào các mô hình tiên tiến, bao gồm Gemini 4 Carbon và Opus 5.5, trong Google Antigravity, nền tảng phát triển tác nhân của chúng tôi. Flex by Google Pay, một thẻ tín dụng đồng thương hiệu.\n- Gemini trong Chrome: Tăng cường khả năng truy cập vào tính năng tự động duyệt web của Chrome để hỗ trợ bạn hoàn thành các tác vụ. Ảnh, tập tin và email của bạn sẽ vẫn được bảo mật, ngay cả khi bạn chia sẻ dung lượng lưu trữ.\n- Google Health Premium: Nhận hướng dẫn cá nhân hóa được xây dựng bằng Gemini sau khi ghép nối thiết bị Pixel Watch hoặc Fitbit.\n- Google Flow Music: Nhận quyền truy cập vào Gemini 4 Carbon, Nano Banana Pro và nhiều hơn nữa.",
    category: "Tài Khoản AI & Công Cụ",
    accessType: "commercial",
    price: 500000,
    thumbnail: "/ohana/poster_tai_khoan_gemini_pro_5tb.jpg",
    scheduleInfo:
      "Dùng chính Gmail cá nhân tham gia Family Gemini Pro • Không cần đổi Gmail • Bảo mật tuyệt đối & có chế độ bảo hành",
    instructor: {
      name: "Brian Võ & Đội Ngũ Kỹ Thuật Ohana",
      role: "Hỗ Trợ Cấp Tài Khoản & Vận Hành AI",
      avatar: "/ohana/astronixa_logo.jpg",
    },
    level: "Mọi học viên & Chủ kinh doanh",
    totalDuration: "Kích hoạt trực tiếp Gmail cá nhân • 5 TB",
    studentsCount: 168,
    rating: 5.0,
    badge: "Gemini Pro • 5 TB • Bảo Hành",
    highlights: [
      "Dùng chính Gmail cá nhân tham gia gói Family Gemini Pro — không cần dùng tài khoản lạ, bảo mật an toàn tuyệt đối bằng hệ thống của Google",
      "5 TB dung lượng lưu trữ Google Drive, Gmail & Google Photos kèm quyền truy cập Gemini 4 Carbon/Neon, Deep Research và Nano Banana Pro",
      "Mở rộng hạn mức Google Antigravity (Gemini 4 Carbon & Opus 5.5), NoteBook LM Pro, Google Flow, Google AI Studio & Gemini trong Chrome",
      "Quy trình kích hoạt 3 bước siêu nhanh (Gửi Gmail → Thêm vào Family → Sử dụng trực tiếp) kèm hỗ trợ kỹ thuật & bảo hành từ đội ngũ Ohana",
    ],
    faqs: [
      {
        question: "Tôi có cần đổi sang Gmail khác hay dùng tài khoản lạ không?",
        answer:
          "Không cần. Bạn gửi chính Gmail cá nhân đang sử dụng để đội ngũ Ohana thêm vào gói Family Gemini Pro. Toàn bộ ảnh, tập tin và email của bạn vẫn bảo mật riêng tư tuyệt đối theo cơ chế của Google.",
      },
      {
        question: "Cần lưu ý gì sau khi tham gia Family Gemini Pro để được bảo hành?",
        answer:
          "Bạn sử dụng đúng Gmail đã đăng ký, không tự ý thoát nhóm Family hoặc thay đổi cài đặt liên quan. Dung lượng 5 TB hiển thị theo cơ chế chia sẻ Family của gói Google AI Pro / Google One và được bảo hành theo thời gian thông báo khi mua.",
      },
    ],
    certificateIssuer: "Ohana Academy — Astronixa Ecosystem",
    createdAt: "2026-11-29T08:00:00.000Z",
    chapters: [
      {
        id: "ch-gem-1",
        title: "HƯỚNG DẪN KÍCH HOẠT & VẬN HÀNH TÀI KHOẢN GEMINI PRO 5 TB",
        subtitle:
          "3 bước tham gia Family bằng chính Gmail cá nhân, kích hoạt Google Antigravity, NoteBook LM, Google Flow & lưu ý bảo hành",
        bannerUrl: "/ohana/poster_tai_khoan_gemini_pro_5tb.jpg",
        lessons: [
          {
            id: "les-gem-1",
            title:
              "Hướng Dẫn 3 Bước Kích Hoạt Family Gemini Pro 5 TB & Thực Hành Vận Hành AI Agent",
            duration: "21:44",
            videoUrl: "https://www.youtube.com/watch?v=9OwZ849UnTw",
            summary:
              "Bước 1: Gửi Gmail cá nhân muốn tham gia Family sau khi thanh toán VietQR. Bước 2: Đội ngũ Ohana thêm Gmail của bạn vào gói Family Gemini Pro 5 TB. Bước 3: Xác nhận lời mời và sử dụng ngay Gemini 4, Antigravity, NoteBook LM Pro, Google Flow, AI Studio trực tiếp trên Gmail cá nhân.",
            quiz: [
              {
                id: "q-gem-1",
                question:
                  "Khi đăng ký gói Tài khoản Family Gemini Pro 5 TB tại Ohana Academy, bạn sử dụng email nào để tham gia?",
                options: [
                  "Bắt buộc phải mua lại một email lạ của người khác",
                  "Dùng chính Gmail cá nhân của bạn — ảnh, tệp tin và email vẫn được Google bảo mật riêng tư tuyệt đối",
                  "Không cần dùng tài khoản Google",
                  "Phải chia sẻ mật khẩu Gmail cho người khác",
                ],
                correctIndex: 1,
                explanation:
                  "Bạn chỉ cần cung cấp địa chỉ Gmail cá nhân để nhận lời mời vào Family — không cần đổi Gmail và không bao giờ phải chia sẻ mật khẩu.",
              },
              {
                id: "q-gem-2",
                question:
                  "Để đảm bảo quyền lợi bảo hành trọn vẹn sau khi tham gia gói Family Gemini Pro 5 TB, người dùng cần lưu ý điều gì?",
                options: [
                  "Tự ý thoát khỏi nhóm Family rồi tham gia lại liên tục",
                  "Sử dụng đúng Gmail đã đăng ký, không tự ý thoát nhóm Family hoặc tự thay đổi cài đặt liên quan",
                  "Xóa toàn bộ tài khoản Google ngay sau khi kích hoạt",
                  "Không có bất kỳ lưu ý nào khi sử dụng",
                ],
                correctIndex: 1,
                explanation:
                  "Giữ nguyên trạng thái thành viên Family trên đúng Gmail đã đăng ký giúp hệ thống duy trì ổn định dung lượng 5 TB, hạn mức Gemini 4 & quyền lợi bảo hành.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-ohana-career-partner",
    slug: "quy-trinh-phat-trien-thi-truong-ohana-career",
    title: "SALE & NETWORK - ĐÀO TẠO XÂY HỆ THỐNG BÁN HÀNG SẢN PHẨM SỐ OHANA",
    tagline:
      "Hướng Dẫn Phát Triển Hệ thống Affiliate Công Nghệ & Đối Tác Ohana Career",
    subtitle:
      "Chương trình đào tạo Hệ thống Astronixa được xây dựng theo lộ trình bài bản gồm 8 chương, giúp học viên phát triển toàn diện từ tư duy, kỹ năng đến năng lực xây dựng hệ thống kinh doanh bền vững.\n\nChương trình bắt đầu với việc xây dựng niềm tin, thái độ tích cực, xác định mục tiêu và lập kế hoạch rõ ràng. Học viên tiếp tục được hướng dẫn cách lập danh sách khách hàng, phát triển kỹ năng tiếp cận, tuyển dụng và xây dựng đội ngũ hiệu quả.\n\nBên cạnh đó, chương trình đào tạo kỹ năng truyền đạt thông tin, xử lý từ chối, sử dụng công nghệ Web/App của Astronixa, kỹ năng chốt và giải đáp các câu hỏi thường gặp.\n\nCuối cùng, học viên được trang bị phương pháp chăm sóc khách hàng, gắn kết hệ thống thông qua các sự kiện và nâng cao tư duy tham vấn để đồng hành, hỗ trợ đội nhóm phát triển lâu dài, phát triển quản lý chủ chốt trong cộng đồng Ohana.\n\nĐây là nền tảng giúp mỗi thành viên xây dựng sự nghiệp vững chắc, tạo giá trị cho cộng đồng và phát triển bền vững cùng Astronixa.",
    category: "Đào Tạo Nội Bộ Ohana",
    accessType: "internal",
    price: 0,
    thumbnail: "/ohana/ohana_executive_training.jpg",
    introVideoUrl: "https://www.youtube.com/watch?v=qa_af5u0fTY&list=PLal05KouIuHs",
    scheduleInfo: "Lộ trình 8 chương bài bản • Đã cập nhật trọn bộ 6 Modul (36 tập Video HD)",
    instructor: {
      name: "Brian Võ & Đội Ngũ Leader Toàn Quốc",
      role: "Khối Phát Triển Thị Trường Ohana",
      avatar: "/ohana/astronixa_logo.jpg",
    },
    level: "Leader & Chuyên viên",
    totalDuration: "9 giờ 18 phút",
    studentsCount: 295,
    rating: 5.0,
    badge: "Nội bộ Leader",
    internalPasscode: "OHANA-NOIBO-2026",
    highlights: [
      "Xây dựng niềm tin, thái độ tích cực, xác định mục đích, mục tiêu và lập kế hoạch rõ ràng theo lộ trình 8 chương",
      "Nắm vững sơ đồ trả thưởng, 6 quyền lợi vàng, chính sách cổ phần và chiến dịch phát triển hệ thống Astronixa",
      "Thành thạo lập danh sách khách hàng tiềm năng, điền Form HD, kỹ năng tiếp cận, sưởi ấm, mở nắp chai và tuyển dụng đội ngũ",
      "Làm chủ kỹ năng truyền đạt thông tin, xử lý từ chối, công nghệ Web/App Astronixa, tổ chức sự kiện và tư duy tham vấn phát triển quản lý chủ chốt Ohana",
    ],
    certificateIssuer: "Khối Phát Triển Thị Trường — Ohana Career",
    createdAt: "2026-11-05T00:00:00.000Z",
    chapters: [
      {
        id: "ch-sn-1",
        title: "Bài 1: Đào Tạo Sale Ohana Career Khóa 1 — Ngôi Nhà Doanh Nghiệp (Trọn Bộ 6 Tập)",
        subtitle: "Xây dựng nền tảng 8 tầng Ngôi Nhà Doanh Nghiệp, niềm tin 100% và 7 tâm thái người làm chủ",
        lessons: [
          {
            id: "les-sn-1-1",
            title: "[Tập 1/6] Ngôi Nhà Doanh Nghiệp (8 Tầng) & Lộ Trình AI Affiliate 4 Module | Ohana Career K01",
            duration: "10:38",
            videoUrl: "https://www.youtube.com/watch?v=qa_af5u0fTY&list=PLal05KouIuHs",
            isFreePreview: true,
            summary: "Tổng quan cấu trúc Ngôi Nhà Doanh Nghiệp 8 tầng và lộ trình AI Affiliate 4 Module bài bản tại Ohana Career.",
          },
          {
            id: "les-sn-1-2",
            title: "[Tập 2/6] Lộ Trình 8 Bài Đào Tạo Sale & Network Thực Chiến Tạo Đội Thủ Lĩnh | Ohana Career",
            duration: "07:49",
            videoUrl: "https://www.youtube.com/watch?v=vueV1qH4nYU&list=PLal05KouIuHs",
            summary: "Bản đồ chi tiết 8 bài đào tạo Sale & Network giúp nhân bản đội ngũ thủ lĩnh phát triển bền vững.",
          },
          {
            id: "les-sn-1-3",
            title: "[Tập 3/6] Niềm Tin 100% (Không Phải 99%) & Sức Mạnh Công Cụ Tỷ Đô Astronixa | Ohana Career",
            duration: "12:28",
            videoUrl: "https://www.youtube.com/watch?v=g7npTHRtf4s&list=PLal05KouIuHs",
            summary: "Xây dựng niềm tin tuyệt đối 100% vào tầm nhìn, nền tảng và hệ sinh thái công cụ công nghệ Astronixa.",
          },
          {
            id: "les-sn-1-4",
            title: "[Tập 4/6] Hệ Thống Ohana-C & Công Thức Bùng Nổ Thu Nhập Affiliate 3–6 Tháng | Ohana Career",
            duration: "09:25",
            videoUrl: "https://www.youtube.com/watch?v=0kSoedfWOIc&list=PLal05KouIuHs",
            summary: "Cơ chế vận hành Hệ thống Ohana-C và công thức bứt phá thu nhập Affiliate thực chiến trong 3–6 tháng.",
          },
          {
            id: "les-sn-1-5",
            title: "[Tập 5/6] Sức Mạnh Đội Ngũ (Upline – Downline) & Niềm Tin 1.000% Bản Thân | Ohana Career",
            duration: "09:09",
            videoUrl: "https://www.youtube.com/watch?v=kpSOvKeAkFY&list=PLal05KouIuHs",
            summary: "Tư duy phối hợp đồng bộ giữa tuyến trên và tuyến dưới cùng năng lực tin tưởng tuyệt đối vào bản thân.",
          },
          {
            id: "les-sn-1-6",
            title: "[Tập 6/6] 7 Tâm Thái Người Làm Chủ & 2 Bước Leader Bùng Nổ Thị Trường | Ohana Career K01",
            duration: "16:33",
            videoUrl: "https://www.youtube.com/watch?v=9wWnzvdW6Nc&list=PLal05KouIuHs",
            summary: "7 tâm thái cốt lõi của người làm chủ sự nghiệp và 2 bước hành động ngay giúp Leader mở rộng thị trường.",
            quiz: [
              {
                id: "q-sn-1-1",
                question:
                  "Trong Bài 1 (Ngôi Nhà Doanh Nghiệp 8 Tầng), vì sao người phát triển hệ thống Ohana cần xây dựng \"Niềm tin 100%\" thay vì 99%?",
                options: [
                  "Vì 99% đã quá đủ để bỏ qua việc học tập",
                  "Chỉ cần 1% nghi ngờ sẽ làm lung lay hành động khi gặp từ chối; niềm tin tuyệt đối vào tầm nhìn, công cụ, đội ngũ và bản thân là nền móng bền vững",
                  "Chỉ cần tin vào người tuyến trên mà không cần tin bản thân",
                  "Niềm tin không ảnh hưởng đến kết quả xây đội ngũ",
                ],
                correctIndex: 1,
                explanation:
                  "Niềm tin 100% vào công cụ Astronixa, đội ngũ Upline – Downline và bản thân là nền móng để vượt qua trở ngại và dẫn dắt đội nhóm.",
              },
              {
                id: "q-sn-1-2",
                question:
                  "Đâu là tinh thần cốt lõi của \"7 Tâm Thái Người Làm Chủ\" trong hệ thống Ohana Career?",
                options: [
                  "Chờ đợi tuyến trên làm thay toàn bộ công việc",
                  "Chủ động học tập, nhận trách nhiệm 100%, phối hợp chặt chẽ Upline – Downline và kiên trì hành động theo lộ trình 8 bài",
                  "Làm việc cảm tính không cần bám theo hệ thống",
                  "Chỉ tập trung bán lẻ một lần rồi dừng lại",
                ],
                correctIndex: 1,
                explanation:
                  "Người làm chủ luôn chủ động học hỏi, chịu trách nhiệm 100% kết quả của mình và đồng hành kỷ luật cùng hệ thống Ohana-C.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-sn-2",
        title: "Bài 2 & 3: Đào Tạo Sale Ohana Career Khóa 1 — Sơ Đồ Trả Thưởng, Quyền Lợi & Chính Sách (Trọn Bộ 6 Tập)",
        subtitle: "Hiểu sâu 6 quyền lợi vàng, hoa hồng Affiliate, Leadership Bonus, cổ tức và chiến dịch RP",
        lessons: [
          {
            id: "les-sn-2-1",
            title: "[Tập 1/6] Tổng Quan 6 Quyền Lợi Vàng & Chính Sách Trả Thưởng Astronixa | Ohana Career Bài 2 & 3",
            duration: "12:44",
            videoUrl: "https://www.youtube.com/watch?v=TjEph3J8zjI&list=PLBciTYuHnthY",
            summary: "Hệ thống hóa trọn bộ 6 quyền lợi vàng và cấu trúc chính sách trả thưởng minh bạch của Astronixa.",
          },
          {
            id: "les-sn-2-2",
            title: "[Tập 2/6] Bảng So Sánh Hoa Hồng Affiliate & Sức Mạnh Sao Chép Gói 108$ – 508$ | Ohana Career",
            duration: "16:26",
            videoUrl: "https://www.youtube.com/watch?v=C21w5eaNWs0&list=PLBciTYuHnthY",
            summary: "Phân tích bảng so sánh quyền lợi hoa hồng Affiliate và sức mạnh nhân bản từ các gói khởi động.",
          },
          {
            id: "les-sn-2-3",
            title: "[Tập 3/6] Hoa Hồng Leadership Bonus: Tính Chênh Lệch Nhánh & Mốc 1 Tỷ/Tháng | Ohana Career",
            duration: "18:53",
            videoUrl: "https://www.youtube.com/watch?v=4mR4F5Peu5g&list=PLBciTYuHnthY",
            summary: "Cách tính chính xác hoa hồng chênh lệch nhánh Leadership Bonus và lộ trình chinh phục cột mốc thu nhập lớn.",
          },
          {
            id: "les-sn-2-4",
            title: "[Tập 4/6] Quyền Lợi Chia Cổ Tức, Tặng 136.800 Cổ Phần & Quy Tắc Cân Bằng 40% | Ohana Career",
            duration: "14:48",
            videoUrl: "https://www.youtube.com/watch?v=AG3GngsNsHA&list=PLBciTYuHnthY",
            summary: "Chi tiết chính sách chia cổ tức, quyền lợi cổ phần thưởng và quy tắc cân bằng nhánh 40%.",
          },
          {
            id: "les-sn-2-5",
            title: "[Tập 5/6] Chứng Minh Khả Thi Hệ Thống 10.000 Thành Viên & Quỹ 1% Cổ Phần Đồng Cấp | Ohana Career",
            duration: "13:24",
            videoUrl: "https://www.youtube.com/watch?v=gY_i8lPxRjA&list=PLBciTYuHnthY",
            summary: "Bài toán thực chứng khả năng mở rộng hệ thống 10.000 thành viên và cơ chế Quỹ 1% cổ phần đồng cấp.",
          },
          {
            id: "les-sn-2-6",
            title: "[Tập 6/6] Chiến Dịch RP 30.000$, Công Thức 1 Ra 6 & Bảng Thang Giá Trị Ohana | Ohana Career",
            duration: "19:03",
            videoUrl: "https://www.youtube.com/watch?v=cWixRdLa4Ro&list=PLBciTYuHnthY",
            summary: "Lộ trình chinh phục chiến dịch RP 30.000$, công thức nhân bản 1 ra 6 và bảng thang giá trị Ohana.",
            quiz: [
              {
                id: "q-sn-2-1",
                question:
                  "Chính sách trả thưởng Astronixa Ohana trong Bài 2 & 3 nổi bật với hệ thống quyền lợi nào?",
                options: [
                  "Chỉ có duy nhất 1 khoản thưởng bán lẻ nhỏ",
                  "6 quyền lợi vàng gồm Hoa hồng Affiliate trực tiếp, Leadership Bonus theo chênh lệch nhánh, quyền lợi cổ phần/cổ tức và chiến dịch thưởng RP",
                  "Không có chính sách phát triển lãnh đạo hay cổ phần",
                  "Phụ thuộc hoàn toàn vào may mắn không có sơ đồ minh bạch",
                ],
                correctIndex: 1,
                explanation:
                  "Sơ đồ trả thưởng Astronixa minh bạch với 6 quyền lợi vàng kết hợp thu nhập ngắn hạn (Affiliate) và tài sản dài hạn (Leadership, cổ tức, cổ phần).",
              },
              {
                id: "q-sn-2-2",
                question:
                  "Ý nghĩa của Công thức \"1 ra 6\" và Quy tắc cân bằng 40% khi xây dựng hệ thống Ohana là gì?",
                options: [
                  "Chỉ dồn toàn bộ thành viên vào một nhánh duy nhất",
                  "Xây dựng cơ cấu nhánh cân đối, nhân bản chuẩn mực giúp hệ thống tăng trưởng bền vững và tối ưu quyền lợi lãnh đạo",
                  "Ngừng hỗ trợ đội ngũ sau khi tuyển xong",
                  "Không cần theo dõi cơ cấu các nhánh phát triển",
                ],
                correctIndex: 1,
                explanation:
                  "Áp dụng quy tắc cân bằng 40% và công thức nhân bản 1 ra 6 giúp đội ngũ phát triển đồng đều, bền vững và đạt các mốc thưởng lớn.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-sn-3",
        title: "Bài 4: Đào Tạo Sale Ohana Career Khóa 1 — Mục Đích, Mục Tiêu & Kế Hoạch (Trọn Bộ 6 Tập)",
        subtitle: "Bánh xe cuộc đời, mô hình SMART, hoạch định mục tiêu 5 năm và 14 đầu việc lịch ngày Leader",
        lessons: [
          {
            id: "les-sn-3-1",
            title: "[Tập 1/6] Phân Biệt Mục Đích – Mục Tiêu – Kế Hoạch & 6 Ý Nghĩa Cốt Lõi | Ohana Career Bài 4 P1",
            duration: "13:22",
            videoUrl: "https://www.youtube.com/watch?v=vzsgjcg-ghk&list=PLWmog_beKivk",
            summary: "Làm rõ bản chất giữa Mục đích, Mục tiêu và Kế hoạch cùng 6 ý nghĩa cốt lõi dẫn dắt hành động mỗi ngày.",
          },
          {
            id: "les-sn-3-2",
            title: "[Tập 2/6] Bánh Xe Cuộc Đời 8 Lĩnh Vực: Tự Chấm Điểm & Cân Bằng Tài Chính | Ohana Career K01",
            duration: "15:19",
            videoUrl: "https://www.youtube.com/watch?v=ikhjyxgumLQ&list=PLWmog_beKivk",
            summary: "Thực hành chấm điểm Bánh Xe Cuộc Đời 8 lĩnh vực để nhìn rõ điểm đòn bẩy tài chính và phát triển cá nhân.",
          },
          {
            id: "les-sn-3-3",
            title: "[Tập 3/6] Mô Hình SMART 5 Tiêu Chí & 5 Bước Thực Hiện Mục Tiêu 2026 Hiệu Quả | Ohana Career K01",
            duration: "23:16",
            videoUrl: "https://www.youtube.com/watch?v=0ECs4KtR7lA&list=PLWmog_beKivk",
            summary: "Ứng dụng 5 tiêu chí SMART và quy trình 5 bước thiết lập mục tiêu 2026 đo lường được và bám sát thực thi.",
          },
          {
            id: "les-sn-3-4",
            title: "[Tập 4/6] Bộ Sưu Tập Của Cải (Tôi 2026) & Bí Quyết Hiện Thực Hóa Mục Tiêu Tony Robbins | Ohana",
            duration: "17:06",
            videoUrl: "https://www.youtube.com/watch?v=vsLZ7gRCKDc&list=PLWmog_beKivk",
            summary: "Xây dựng bảng tầm nhìn Bộ Sưu Tập Của Cải và phương pháp cài đặt tiềm thức hiện thực hóa mục tiêu.",
          },
          {
            id: "les-sn-3-5",
            title: "[Tập 5/6] Hoạch Định Mục Tiêu 5 Năm (2026–2030) & 8 Bước Lập Kế Hoạch Hiệu Quả | Ohana Career",
            duration: "19:25",
            videoUrl: "https://www.youtube.com/watch?v=PmVzSwOXd78&list=PLWmog_beKivk",
            summary: "Thiết kế lộ trình mục tiêu 5 năm 2026–2030 và chia nhỏ thành kế hoạch năm, quý, tháng theo 8 bước chuẩn.",
          },
          {
            id: "les-sn-3-6",
            title: "[Tập 6/6] Kỷ Luật Là Thành Công: 14 Đầu Việc Lịch Ngày Leader Ohana & Mẫu Kế Hoạch 2026 | Ohana",
            duration: "11:01",
            videoUrl: "https://www.youtube.com/watch?v=YZQe_8KkAa0&list=PLWmog_beKivk",
            summary: "14 đầu việc kỷ luật hằng ngày của Leader Ohana giúp duy trì nhịp tăng trưởng đều đặn cho cả đội nhóm.",
            quiz: [
              {
                id: "q-sn-3-1",
                question:
                  "Theo Bài 4, mô hình SMART để thiết lập mục tiêu 2026 hiệu quả bao gồm 5 tiêu chí nào?",
                options: [
                  "Chung chung, Không đo lường, Bất khả thi, Xa thực tế, Không hạn chót",
                  "Cụ thể (Specific), Đo lường được (Measurable), Khả thi (Achievable), Thực tế (Relevant) và Có thời hạn (Time-bound)",
                  "Chỉ cần viết ra giấy một lần rồi cất đi",
                  "Chỉ đặt mục tiêu ngắn hạn 1 ngày không cần tầm nhìn 5 năm",
                ],
                correctIndex: 1,
                explanation:
                  "Mục tiêu SMART giúp biến mong muốn mơ hồ thành con số cụ thể, có hạn chót rõ ràng để đo lường tiến độ từng tuần, từng tháng.",
              },
              {
                id: "q-sn-3-2",
                question:
                  "Chìa khóa biến mục tiêu 5 năm (2026–2030) thành kết quả thực tế theo Tập 6/6 là gì?",
                options: [
                  "Chỉ đợi đến khi có cảm hứng mới hành động",
                  "Chia nhỏ thành kế hoạch năm – quý – tháng và duy trì kỷ luật hoàn thành đều đặn 14 đầu việc lịch ngày của Leader Ohana",
                  "Đổi mục tiêu liên tục mỗi tuần",
                  "Không cần đánh giá Bánh Xe Cuộc Đời 8 lĩnh vực",
                ],
                correctIndex: 1,
                explanation:
                  "Kỷ luật thực thi đều đặn 14 đầu việc mỗi ngày giúp duy trì nhịp độ tăng trưởng bền bỉ cho bản thân và toàn đội nhóm.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-sn-4",
        title: "Bài 5: Đào Tạo Sale Ohana Career Khóa 1 — Xây Dựng Danh Sách Khách Hàng Tiềm Năng & Form HD (Trọn Bộ 6 Tập)",
        subtitle: "Phân loại thị trường nóng – ấm – lạnh, 4 tầm khách hàng, thực hành điền & sửa Form HD",
        lessons: [
          {
            id: "les-sn-4-1",
            title: "[Tập 1/6] Khách Hàng Là Vốn Doanh Nghiệp: 3 Bước Người Mới & 3 Thị Trường Nóng – Ấm – Lạnh",
            duration: "09:35",
            videoUrl: "https://www.youtube.com/watch?v=9zhJ0_Kt8x0&list=PLS3VcuBRTYgM",
            summary: "Tư duy coi danh sách khách hàng là nguồn vốn doanh nghiệp cùng 3 bước khởi động cho thành viên mới.",
          },
          {
            id: "les-sn-4-2",
            title: "[Tập 2/6] Phân Loại 3 Tầm Khách Hàng & 3 Nhóm Thái Độ Giúp Chốt Sale Nhanh | Ohana Career K01",
            duration: "14:41",
            videoUrl: "https://www.youtube.com/watch?v=KjWpRzMfMMs&list=PLS3VcuBRTYgM",
            summary: "Phương pháp phân loại đúng tầm khách hàng và đọc vị 3 nhóm thái độ để tiếp cận trúng nhu cầu.",
          },
          {
            id: "les-sn-4-3",
            title: "[Tập 3/6] 3 Quy Tắc Vàng Lập 100–200 Khách Hàng Tiềm Năng & Quy Luật 80/20 | Ohana Career K01",
            duration: "13:32",
            videoUrl: "https://www.youtube.com/watch?v=s0IgyBoG6oc&list=PLS3VcuBRTYgM",
            summary: "3 quy tắc vàng xây dựng danh sách 100–200 khách hàng tiềm năng chất lượng cao và tối ưu theo quy luật 80/20.",
          },
          {
            id: "les-sn-4-4",
            title: "[Tập 4/6] Cầm Tay Chỉ Việc File Danh Sách 4 Tầm Khách Hàng & Điền Form HD Chuẩn | Ohana Career",
            duration: "16:03",
            videoUrl: "https://www.youtube.com/watch?v=Yspm-VtURo0&list=PLS3VcuBRTYgM",
            summary: "Hướng dẫn chi tiết từng cột trong file danh sách 4 tầm khách hàng và quy chuẩn điền Form HD trước khi tham vấn.",
          },
          {
            id: "les-sn-4-5",
            title: "[Tập 5/6] Thực Chiến Sửa Form HD Group Tham Vấn, Soi Profile Zalo/FB & Quản Trị Tuyến Dưới",
            duration: "25:51",
            videoUrl: "https://www.youtube.com/watch?v=a1O0p_-KJA4&list=PLS3VcuBRTYgM",
            summary: "Thực hành sửa trực tiếp Form HD trên Group tham vấn, phân tích Profile Zalo/Facebook và kèm cặp tuyến dưới.",
          },
          {
            id: "les-sn-4-6",
            title: "[Tập 6/6] Thiết Lập Cuộc Hẹn, Pháp Lý Minh Bạch Ohana AI & Mốc 30.000$ Du Lịch Hàn Quốc | Ohana",
            duration: "22:53",
            videoUrl: "https://www.youtube.com/watch?v=xkAOtka823M&list=PLS3VcuBRTYgM",
            summary: "Kỹ năng thiết lập cuộc hẹn tỷ lệ cao, nắm chắc nền tảng pháp lý minh bạch và mục tiêu chiến dịch thi đua.",
            quiz: [
              {
                id: "q-sn-4-1",
                question:
                  "Trong Bài 5, vì sao danh sách 100–200 khách hàng tiềm năng được ví như \"nguồn vốn của doanh nghiệp\"?",
                options: [
                  "Chỉ để lưu cho đẹp mắt không cần phân loại",
                  "Là nguyên liệu đầu vào để phân loại thị trường Nóng – Ấm – Lạnh, xác định 4 tầm khách hàng và lên lịch tiếp cận chủ động theo quy luật 80/20",
                  "Chỉ nên ghi nhớ trong đầu không cần viết ra file",
                  "Chỉ liên hệ người thân trong gia đình rồi dừng lại",
                ],
                correctIndex: 1,
                explanation:
                  "Danh sách khách hàng được phân loại rõ thị trường Nóng – Ấm – Lạnh và 4 tầm khách hàng giúp bạn luôn chủ động nguồn đầu vào và ưu tiên đúng đối tượng.",
              },
              {
                id: "q-sn-4-2",
                question:
                  "Mục đích của việc điền chuẩn Form HD và gửi vào Group Tham Vấn trước khi thiết lập cuộc hẹn là gì?",
                options: [
                  "Làm mất thêm thời gian không cần thiết",
                  "Giúp Leader/tuyến trên nắm rõ chân dung, nhu cầu và phân tích Profile Zalo/FB để tham vấn chiến lược tiếp cận chốt hẹn hiệu quả nhất",
                  "Thay thế hoàn toàn việc trò chuyện với khách hàng",
                  "Chỉ áp dụng cho người đã làm lâu năm",
                ],
                correctIndex: 1,
                explanation:
                  "Điền Form HD chuẩn giúp đội ngũ tham vấn đánh giá đúng nhu cầu và đưa ra kịch bản tiếp cận sắc bén ngay trước buổi hẹn.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-sn-5",
        title: "Bài 6: Đào Tạo Sale & Network Ohana Career — Kỹ Năng Sử Dụng Sự Kiện (Trọn Bộ 6 Tập)",
        subtitle: "5 loại sự kiện cốt lõi, quy trình trước – trong – sau sự kiện và công thức mượn lực nhân bản",
        lessons: [
          {
            id: "les-sn-5-1",
            title: "[Tập 1/6] Vai Trò Sống Còn Của Sự Kiện & 5 Loại Sự Kiện Cốt Lõi Nhân Bản Hệ Thống | Ohana K01",
            duration: "14:11",
            videoUrl: "https://www.youtube.com/watch?v=WQFqrHQ-IOM&list=PLLhuZqkrm-2g",
            summary: "Hiểu rõ vì sao sự kiện là đòn bẩy sống còn và 5 loại sự kiện cốt lõi giúp nhân bản hệ thống nhanh.",
          },
          {
            id: "les-sn-5-2",
            title: "[Tập 2/6] Lịch Nhịp Sự Kiện Hàng Tuần & Tư Duy Ưu Tiên Học Tập Tạo Hệ Thống 1.000 TV | Ohana",
            duration: "15:50",
            videoUrl: "https://www.youtube.com/watch?v=QXLV3cbeYZs&list=PLLhuZqkrm-2g",
            summary: "Cách bám sát nhịp sự kiện hàng tuần và xây dựng văn hóa ưu tiên học tập để đạt quy mô 1.000 thành viên.",
          },
          {
            id: "les-sn-5-3",
            title: "[Tập 3/6] Bí Quyết Mượn Lực Sự Kiện Business Meeting & Workshop AI: 1 Lần Bằng Nói 100 Lần!",
            duration: "06:58",
            videoUrl: "https://www.youtube.com/watch?v=yDsyBjNLT1s&list=PLLhuZqkrm-2g",
            summary: "Nghệ thuật quảng bá và mượn lực từ Business Meeting và Workshop AI giúp khách hàng tự ra quyết định.",
          },
          {
            id: "les-sn-5-4",
            title: "[Tập 4/6] Kỹ Năng Trước & Trong Sự Kiện: Đến Sớm 30 Phút, Giao Lưu Chéo & Không Spoil | Ohana",
            duration: "09:09",
            videoUrl: "https://www.youtube.com/watch?v=hZqHWOKCoks&list=PLLhuZqkrm-2g",
            summary: "Bộ checklist chuyên nghiệp trước và trong sự kiện: đón khách, kết nối chéo tuyến trên và giữ trọn năng lượng.",
          },
          {
            id: "les-sn-5-5",
            title: "[Tập 5/6] Kỹ Năng Sau Sự Kiện: \"Cuốn Sổ Triệu Đô\", Tự After Mỗi Đêm & Câu Thần Chú Triệu Đô!",
            duration: "10:53",
            videoUrl: "https://www.youtube.com/watch?v=a23P0tVjaTs&list=PLLhuZqkrm-2g",
            summary: "Quy trình chăm sóc sau sự kiện trong 24–48 giờ vàng, ghi chép Cuốn Sổ Triệu Đô và tự đúc kết mỗi đêm.",
          },
          {
            id: "les-sn-5-6",
            title: "[Tập 6/6] Mục Tiêu Tháng, Demo Zalo OA Tích Vàng – Landing Page & Công Thức 5–10 Khách/Sự Kiện",
            duration: "17:21",
            videoUrl: "https://www.youtube.com/watch?v=4uSVkkyhz0A&list=PLLhuZqkrm-2g",
            summary: "Ứng dụng công cụ Zalo OA Tích Vàng, Landing Page và công thức đưa đều đặn 5–10 khách chất lượng mỗi sự kiện.",
            quiz: [
              {
                id: "q-sn-5-1",
                question:
                  "Trong Bài 6, vì sao kỹ năng \"Mượn lực sự kiện\" (Business Meeting, Workshop AI...) được ví như \"1 lần bằng nói 100 lần\"?",
                options: [
                  "Vì không cần mời khách hàng tham dự",
                  "Môi trường chuyên nghiệp, năng lượng cộng đồng và phần chia sẻ chuẩn hóa từ diễn giả giúp khách hàng cảm nhận trọn vẹn giá trị và dễ ra quyết định",
                  "Vì sự kiện chỉ tổ chức một lần mỗi năm",
                  "Vì người mời có thể về sớm ngay khi sự kiện vừa bắt đầu",
                ],
                correctIndex: 1,
                explanation:
                  "Sự kiện hội tụ đầy đủ năng lượng đội ngũ, minh chứng thực tế và chuyên gia chia sẻ, giúp khuếch đại niềm tin gấp nhiều lần so với tự nói đơn lẻ.",
              },
              {
                id: "q-sn-5-2",
                question:
                  "Checklist chuẩn mực TRƯỚC – TRONG – SAU sự kiện của Leader Ohana là gì?",
                options: [
                  "Đến muộn, kể hết nội dung trước và không cần liên hệ lại sau sự kiện",
                  "Đến sớm 30 phút đón khách, giao lưu chéo tuyến trên không spoil nội dung trước, ghi chép \"Cuốn Sổ Triệu Đô\" và họp After ngay sau sự kiện",
                  "Ngồi xem điện thoại riêng suốt buổi sự kiện",
                  "Chờ 2 tuần sau sự kiện mới nhắn tin hỏi thăm khách",
                ],
                correctIndex: 1,
                explanation:
                  "Tuân thủ đầy đủ quy trình Trước – Trong – Sau sự kiện và chăm sóc trong 24–48 giờ vàng giúp tối đa tỷ lệ chuyển đổi từ 5–10 khách mỗi sự kiện.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-sn-6",
        title: "Bài 7: Đào Tạo Sale & Network Ohana Career — Quy Trình Tuyển Dụng: Sưởi Ấm & Mở Nắp Chai (Trọn Bộ 6 Tập)",
        subtitle: "Nghệ thuật sưởi ấm, tâm thế tò mò yêu thương, kỹ thuật mở nắp chai và ứng dụng AI Agent Zalo OA",
        lessons: [
          {
            id: "les-sn-6-1",
            title: "[Tập 1/6] Quy Trình Tuyển Dụng: Nghệ Thuật Sưởi Ấm Khách Hàng, 4 Bước Setup & 6 Quy Tắc Vàng",
            duration: "22:04",
            videoUrl: "https://www.youtube.com/watch?v=YTzKwGdyJwM&list=PLFFu0RaHp_c8",
            summary: "Quy trình tuyển dụng chuẩn mực bắt đầu từ nghệ thuật sưởi ấm chân thành, 4 bước setup và 6 quy tắc vàng.",
          },
          {
            id: "les-sn-6-2",
            title: "[Tập 2/6] Công Thức Form HD & Nhập Vai Thực Chiến Sưởi Ấm Khách Hàng Lớn (18 Chi Nhánh) | Ohana",
            duration: "25:04",
            videoUrl: "https://www.youtube.com/watch?v=5xNpwHeUBUc&list=PLFFu0RaHp_c8",
            summary: "Nhập vai thực chiến tình huống sưởi ấm chủ doanh nghiệp lớn 18 chi nhánh theo đúng công thức Form HD.",
          },
          {
            id: "les-sn-6-3",
            title: "[Tập 3/6] Tâm Thế \"Tò Mò Yêu Thương\" & 4 Bước Kỹ Thuật \"Mở Nắp Chai\" Để Khách Tự Hỏi Cơ Hội",
            duration: "15:39",
            videoUrl: "https://www.youtube.com/watch?v=crKgZTD87h0&list=PLFFu0RaHp_c8",
            summary: "Xây dựng tâm thế tò mò yêu thương và 4 bước mở nắp chai tự nhiên khiến khách hàng chủ động hỏi về cơ hội.",
          },
          {
            id: "les-sn-6-4",
            title: "[Tập 4/6] Case Study Bắt Sóng Nỗi Đau & \"Chiếc Búa\" Phá Vỡ Vỏ Bọc Vùng An Toàn | Ohana K01",
            duration: "18:53",
            videoUrl: "https://www.youtube.com/watch?v=Sui-9K26jB4&list=PLFFu0RaHp_c8",
            summary: "Phân tích tình huống thực tế bắt sóng đúng nỗi đau và giúp khách hàng nhận ra lý do phải thay đổi ngay.",
          },
          {
            id: "les-sn-6-5",
            title: "[Tập 5/6] Bộ Câu Hỏi Mở Nắp Chai 3 Tầm Khách, Đòn Bẩy 3–5 Năm vs 40 Năm & Tư Duy Làm Thông Minh",
            duration: "17:04",
            videoUrl: "https://www.youtube.com/watch?v=mKVMKXNlHZ4&list=PLFFu0RaHp_c8",
            summary: "Bộ câu hỏi mở nắp chai theo 3 tầm khách hàng và góc nhìn đòn bẩy 3–5 năm xây hệ thống thông minh.",
          },
          {
            id: "les-sn-6-6",
            title: "[Tập 6/6] Công Văn Token Blockchain & Demo Trực Tiếp AI Agent Zalo OA Trên Ohana Super App!",
            duration: "21:49",
            videoUrl: "https://www.youtube.com/watch?v=2sCYLCY6ySI&list=PLFFu0RaHp_c8",
            summary: "Cập nhật thông tin công nghệ hệ sinh thái Astronixa và demo trực tiếp AI Agent Zalo OA trên Ohana Super App.",
            quiz: [
              {
                id: "q-sn-6-1",
                question:
                  "Trong Bài 7, tâm thế chuẩn xác nhất khi thực hiện quy trình \"Sưởi ấm & Mở nắp chai\" tuyển dụng là gì?",
                options: [
                  "Ép buộc khách hàng nghe cơ hội ngay khi chưa hỏi thăm nhu cầu",
                  "Tâm thế \"Tò mò yêu thương\" — lắng nghe chân thành, bắt sóng đúng nỗi đau/khao khát để khách hàng chủ động hỏi về cơ hội",
                  "Gửi hàng loạt tin nhắn quảng cáo rập khuôn cho người lạ",
                  "Tranh luận gay gắt khi khách hàng chưa sẵn sàng",
                ],
                correctIndex: 1,
                explanation:
                  "Tâm thế Tò mò yêu thương kết hợp 4 bước Mở nắp chai giúp cuộc trò chuyện tự nhiên, tạo thiện cảm và khơi gợi nhu cầu thật từ khách hàng.",
              },
              {
                id: "q-sn-6-2",
                question:
                  "Kết hợp kỹ thuật \"Mở nắp chai\" với công cụ công nghệ (AI Agent Zalo OA trên Ohana Super App) mang lại đòn bẩy gì?",
                options: [
                  "Thay thế hoàn toàn tình cảm và sự chân thành với đối tác",
                  "Vừa giữ sự kết nối ấm áp của con người vừa tận dụng tự động hóa để chăm sóc, quản trị và nhân bản hệ thống nhanh trong 3–5 năm",
                  "Chỉ dùng được cho lập trình viên chuyên nghiệp",
                  "Không áp dụng được cho đội ngũ phát triển thị trường",
                ],
                correctIndex: 1,
                explanation:
                  "Kết hợp kỹ năng kết nối con người với đòn bẩy công nghệ Ohana Super App & AI Agent Zalo OA giúp rút ngắn hành trình xây dựng sự nghiệp bền vững.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-free-ai-starter",
    slug: "nhap-mon-ai-ung-dung-cho-nguoi-moi",
    title: "KHÓA HỌC AI ỨNG DỤNG - THỰC CHIẾN CÔNG VIỆC & ĐỜI SỐNG",
    subtitle:
      "Khóa học cộng đồng MIỄN PHÍ 100% từ Ohana Academy giúp người mới bắt đầu tự tay làm chủ các công cụ AI phổ biến nhất để phục vụ công việc hiện tại của học viên.\n\nNgoài ra với kiến thức này bạn có thể ứng dụng xu thế công nghệ để tạo ra nguồn thu nhập thứ 2 và có một cộng đồng chất lượng để giao lưu hợp tác kinh doanh cùng cộng đồng Ohana.\n\nTuy là khóa miễn phí nhưng bạn sẽ nhận được rất nhiều giá trị, những kiến thức thực chiến và sẽ ứng dụng được nhiều kiến thức trong lĩnh vực công nghệ và trong kinh doanh.\n\nChào mừng bạn đến với khóa học dành cho Cộng Đồng lần đầu tiên biết đến Ohana Career và hãy tận hưởng các khóa học của chúng tôi bên dưới nhé.",
    category: "Cộng Đồng Miễn Phí",
    accessType: "free",
    price: 0,
    thumbnail: "/ohana/banner_khoa_hoc_ai_ung_dung.jpg",
    introVideoUrl:
      "https://www.youtube.com/watch?v=Rt0-a5nXVw8&list=PLRdJ-g96H2DE",
    scheduleInfo:
      "Miễn phí 100% cho cộng đồng • Đã cập nhật trọn bộ 2 Chuyên đề lớn (12 Tập Video HD • 3 giờ 16 phút)",
    instructor: {
      name: "Brian Võ (Võ Quốc Trí)",
      role: "Founder & Market Director — Ohana AI Academy",
      avatar: "/ohana/astronixa_logo.jpg",
    },
    level: "Người mới bắt đầu",
    totalDuration: "3 giờ 16 phút",
    studentsCount: 1850,
    rating: 4.9,
    badge: "Miễn phí 100%",
    highlights: [
      "Mở khóa học miễn phí 100% trong 1 chạm — trọn bộ 2 chuyên đề thực chiến (12 tập Video HD chuẩn)",
      "Thay đổi tư duy Hành Động & Kết Quả (X = Y), nắm bắt xu thế công nghệ Big Data & bài toán quản trị giá trị thời gian",
      "Làm chủ Traffic AI Agent & Funnel Marketing 0đ: Quy tắc 20 điểm chạm, chuẩn hóa Profile Zalo và Phễu 4 tầng 3-7-30-30-30",
      "Thực chiến Antigravity, 3 AI Agent tự tạo Content/Banner/Video đa kênh, kiến trúc Skill/Workflow & kết nối cộng đồng Ohana Career",
    ],
    certificateIssuer: "Cộng Đồng Học Tập Ohana Academy",
    createdAt: "2026-11-12T00:00:00.000Z",
    chapters: [
      {
        id: "ch-free-1",
        title:
          "Bài 1: Tư Duy Hành Động & Kết Quả, Xu Thế Công Nghệ & Giá Trị Thời Gian — Võ Quốc Trí (Trọn Bộ 6 Tập)",
        subtitle:
          "Công thức X = Y, kinh doanh hệ thống công nghệ, giải mã dòng tiền Big Data và bài toán 80 năm tỷ phú thời gian",
        lessons: [
          {
            id: "les-free-1-1",
            title:
              "[Tập 1/6] Công Thức X = Y (Hành Động & Kết Quả): Đi Làm Kiếm Tiền Khác Tạo Dựng Tài Sản Thế Nào?",
            duration: "17:57",
            videoUrl:
              "https://www.youtube.com/watch?v=Rt0-a5nXVw8&list=PLRdJ-g96H2DE",
            isFreePreview: true,
            summary:
              "Phân tích rõ công thức X = Y giữa hành động và kết quả, sự khác biệt cốt lõi giữa đi làm kiếm thu nhập tuyến tính và xây dựng tài sản bền vững.",
          },
          {
            id: "les-free-1-2",
            title:
              "[Tập 2/6] Muốn Kết Quả Mới Phải Bỏ Hành Động Cũ: Xác Lập Mục Tiêu & Đánh Thức Khao Khát Lớn",
            duration: "18:55",
            videoUrl:
              "https://www.youtube.com/watch?v=ZHSp596-j8I&list=PLRdJ-g96H2DE",
            isFreePreview: true,
            summary:
              "Cách phá vỡ thói quen cũ để tạo đột phá mới, thiết lập mục tiêu rõ ràng và đánh thức động lực hành động mạnh mẽ.",
          },
          {
            id: "les-free-1-3",
            title:
              "[Tập 3/6] So Sánh Kinh Doanh Truyền Thống vs Hệ Thống Công Nghệ: Bí Mật Nhân Bản Cấp Số Nhân",
            duration: "08:55",
            videoUrl:
              "https://www.youtube.com/watch?v=42oGBNOSHDI&list=PLRdJ-g96H2DE",
            isFreePreview: false,
            summary:
              "So sánh trực diện mô hình kinh doanh truyền thống với mô hình hệ thống công nghệ và cơ chế đòn bẩy nhân bản cấp số nhân.",
          },
          {
            id: "les-free-1-4",
            title:
              "[Tập 4/6] Dòng Tiền Đang Đổ Về Đâu? Giải Mã Định Giá Tỷ Đô Của Facebook, Zalo & MoMo Big Data",
            duration: "09:09",
            videoUrl:
              "https://www.youtube.com/watch?v=WeWinEZqTfY&list=PLRdJ-g96H2DE",
            isFreePreview: false,
            summary:
              "Nhận diện xu hướng dịch chuyển dòng tiền toàn cầu và bí mật sức mạnh dữ liệu lớn (Big Data) phía sau các nền tảng tỷ đô.",
          },
          {
            id: "les-free-1-5",
            title:
              "[Tập 5/6] Bạn Thuộc Vai Trò Nào Trong Kỷ Nguyên App? Tư Duy Lựa Chọn Quan Trọng Hơn Nỗ Lực!",
            duration: "06:38",
            videoUrl:
              "https://www.youtube.com/watch?v=ZwwCL9IAMfc&list=PLRdJ-g96H2DE",
            isFreePreview: false,
            summary:
              "Định vị vai trò của bản thân trong kỷ nguyên ứng dụng số & AI: lựa chọn đúng nền tảng và xu thế quan trọng hơn nỗ lực đơn lẻ.",
          },
          {
            id: "les-free-1-6",
            title:
              "[Tập 6/6] Chúng Ta Sinh Ra Đều Là Tỷ Phú Thời Gian: Bài Toán 80 Năm Cuộc Đời Khiến Bạn Thức Tỉnh",
            duration: "17:45",
            videoUrl:
              "https://www.youtube.com/watch?v=E5DmG7lEUi8&list=PLRdJ-g96H2DE",
            isFreePreview: false,
            summary:
              "Góc nhìn sâu sắc về giá trị quỹ thời gian 80 năm cuộc đời và chiến lược đầu tư thời gian thông minh để kiến tạo tự do tài chính.",
            quiz: [
              {
                id: "q-free-1-1",
                question:
                  "Theo công thức X = Y (Hành Động & Kết Quả) trong Bài 1, điều kiện tiên quyết để tạo ra kết quả mới khác biệt là gì?",
                options: [
                  "Giữ nguyên hành động cũ và chờ may mắn thay đổi",
                  "Thay đổi hành động cũ (X), xác lập mục tiêu rõ ràng và ứng dụng đòn bẩy hệ thống công nghệ để tạo dựng tài sản bền vững",
                  "Chỉ tập trung làm công việc thủ công lặp lại mỗi ngày",
                  "Không cần xác lập mục tiêu hay kế hoạch dài hạn",
                ],
                correctIndex: 1,
                explanation:
                  "Muốn có kết quả Y mới thì bắt buộc phải thay đổi hành động X cũ, chuyển từ tư duy kiếm tiền tuyến tính sang xây dựng hệ thống tài sản.",
              },
              {
                id: "q-free-1-2",
                question:
                  "Bài học về dòng tiền Big Data và \"Tỷ Phú Thời Gian 80 Năm\" trong Bài 1 nhấn mạnh thông điệp cốt lõi nào?",
                options: [
                  "Quỹ thời gian là vô hạn nên có thể trì hoãn tùy ý",
                  "Lựa chọn đúng xu thế công nghệ & nền tảng quan trọng hơn nỗ lực đơn lẻ; cần đầu tư quỹ thời gian thông minh vào xây dựng tài sản",
                  "Chỉ có các tập đoàn lớn mới tận dụng được xu thế ứng dụng số",
                  "Nỗ lực mù quáng không cần quan tâm hướng dịch chuyển dòng tiền",
                ],
                correctIndex: 1,
                explanation:
                  "Mỗi người đều có quỹ thời gian hữu hạn 80 năm — lựa chọn đúng xu thế công nghệ & đòn bẩy hệ thống quyết định chất lượng cuộc sống.",
              },
            ],
          },
        ],
      },
      {
        id: "ch-free-2",
        title:
          "Bài 2: Xây Nguồn Khách Hàng Vô Tận Với Traffic AI Agent & Funnel Marketing 0đ — Võ Quốc Trí (Trọn Bộ 6 Tập)",
        subtitle:
          "Inbound Marketing 0đ, chuẩn hóa Profile Zalo, Phễu 4 tầng 3-7-30-30-30, Antigravity & 3 AI Agent đa kênh",
        lessons: [
          {
            id: "les-free-2-1",
            title:
              "[Tập 1/6] Cách Xây Nguồn Khách Hàng Tự Tìm Đến 0đ: Outbound vs Inbound & Quy Tắc 20 Điểm Chạm",
            duration: "09:46",
            videoUrl:
              "https://www.youtube.com/watch?v=7D4bmOtybrY&list=PLHhoCPIawago",
            isFreePreview: false,
            summary:
              "Phân biệt Outbound và Inbound Marketing 0đ cùng Quy tắc 20 điểm chạm giúp xây dựng nguồn khách hàng chủ động tìm đến mỗi ngày.",
          },
          {
            id: "les-free-2-2",
            title:
              "[Tập 2/6] Cách Chuẩn Hóa Profile Zalo Uy Tín & Gom 3 Tệp Data Khách Hàng Vàng Dùng AI",
            duration: "15:14",
            videoUrl:
              "https://www.youtube.com/watch?v=cvp8ByV908A&list=PLHhoCPIawago",
            isFreePreview: false,
            summary:
              "Quy trình chuẩn hóa Profile Zalo cá nhân tạo niềm tin ngay lập tức và chiến lược thu gom 3 tệp dữ liệu khách hàng chất lượng bằng AI.",
          },
          {
            id: "les-free-2-3",
            title:
              "[Tập 3/6] Bí Mật Phễu Marketing 4 Tầng & Công Thức 3-7-30-30-30 Biến Khách Lạ Thành VIP",
            duration: "28:24",
            videoUrl:
              "https://www.youtube.com/watch?v=l3mwlrkxBDM&list=PLHhoCPIawago",
            isFreePreview: false,
            summary:
              "Giải mã cấu trúc Phễu Marketing 4 tầng và công thức nuôi dưỡng 3-7-30-30-30 chuyển hóa khách hàng lạnh thành khách hàng VIP trung thành.",
          },
          {
            id: "les-free-2-4",
            title:
              "[Tập 4/6] Đóng Gói Bộ Quà 0đ Thu Data Tự Động & Demo Simple Zalo Kết Bạn Tiềm Năng",
            duration: "21:51",
            videoUrl:
              "https://www.youtube.com/watch?v=Wq0q0CDhkgw&list=PLHhoCPIawago",
            isFreePreview: false,
            summary:
              "Hướng dẫn đóng gói Lead Magnet (Bộ quà tặng 0đ) hút data tự động và thực hành demo kết nối tệp khách hàng tiềm năng trên Zalo.",
          },
          {
            id: "les-free-2-5",
            title:
              "[Tập 5/6] Thực Chiến Antigravity & 3 AI Agent Tự Tạo Content, Banner, Video Đa Kênh",
            duration: "21:44",
            videoUrl:
              "https://www.youtube.com/watch?v=9OwZ849UnTw&list=PLHhoCPIawago",
            isFreePreview: false,
            summary:
              "Thực hành trực tiếp với Antigravity và mô hình 3 AI Agent phối hợp tự động sản xuất nội dung, thiết kế banner và dựng video đa nền tảng.",
          },
          {
            id: "les-free-2-6",
            title:
              "[Tập 6/6] Kiến Trúc Skill, Workflow Tự Động & Hệ Sinh Thái SaaS Ohana AI (Tập Cuối)",
            duration: "19:41",
            videoUrl:
              "https://www.youtube.com/watch?v=huyctzehhEk&list=PLHhoCPIawago",
            isFreePreview: false,
            summary:
              "Tổng hợp kiến trúc Skill & Workflow vận hành tự động và bức tranh ứng dụng hệ sinh thái SaaS Ohana AI để mở rộng thu nhập bền vững.",
            quiz: [
              {
                id: "q-free-1",
                question:
                  "Trong Bài 2 (Traffic AI Agent & Funnel Marketing 0đ), công thức nào giúp chuyển hóa khách lạ thành khách hàng VIP bền vững?",
                options: [
                  "Gửi tin nhắn spam liên tục một lần duy nhất",
                  "Chuẩn hóa Profile Zalo uy tín, đóng gói bộ quà 0đ hút data, áp dụng Phễu 4 tầng (3-7-30-30-30) & Quy tắc 20 điểm chạm",
                  "Không cần chuẩn hóa thương hiệu cá nhân",
                  "Chỉ bán hàng ngay ở lần chạm đầu tiên không chăm sóc",
                ],
                correctIndex: 1,
                explanation:
                  "Kết hợp Inbound 0đ, Profile uy tín, bộ quà tặng Lead Magnet và Phễu 4 tầng (3-7-30-30-30) giúp nuôi dưỡng niềm tin và chuyển đổi tự nhiên.",
              },
              {
                id: "q-free-2",
                question:
                  "Mô hình Antigravity kết hợp 3 AI Agent và kiến trúc Skill/Workflow trong Tập 5–6 Bài 2 giải quyết bài toán nào?",
                options: [
                  "Chỉ tạo ra 1 ảnh đơn lẻ rồi phải làm thủ công phần còn lại",
                  "Tự động hóa trọn quy trình tạo Content, thiết kế Banner, dựng Video đa kênh và vận hành bền vững trên Hệ sinh thái SaaS Ohana AI",
                  "Làm tăng chi phí quảng cáo và nhân sự mỗi tháng",
                  "Không thể áp dụng cho người mới bắt đầu kinh doanh",
                ],
                correctIndex: 1,
                explanation:
                  "Đóng gói Skill & Workflow trên Antigravity giúp 3 AI Agent tự động sản xuất nội dung, banner và video đa kênh liên tục 0đ quảng cáo.",
              },
            ],
          },
        ],
      },
    ],
  },
];

export function createInitialDatabase(): LMSDatabase {
  return {
    users: [],
    courses: INITIAL_COURSES,
    orders: [
      {
        orderCode: "OHANA882910",
        courseId: "course-ohana-ai-academy",
        courseSlug: "ohana-ai-academy-thuc-chien",
        courseTitle: "OHANA AI EXPERT — Làm Chủ AI Kinh Doanh Tạo Doanh Số Thực Chiến",
        userId: "user-demo-paid",
        customerName: "Nguyễn Minh Hoàng",
        customerEmail: "hoang.nguyen@gmail.com",
        customerPhone: "0909123456",
        originalAmount: 6600000,
        discountAmount: 0,
        finalAmount: 6600000,
        status: "paid",
        paymentMethod: "vietqr",
        transactionRef: "FT2632988120 - ACB VietQR",
        createdAt: "2026-11-24T09:15:00.000Z",
        paidAt: "2026-11-24T09:16:12.000Z",
      },
    ],
    coupons: [],
    activationCodes: INITIAL_ACTIVATION_CODES,
    certificates: [],
    membershipPlans: DEFAULT_MEMBERSHIP_PLANS.map((p) => ({ ...p })),
    subscriptions: {},
    affiliateCommissions: [],
    enrollments: {
      "user-student": ["course-free-ai-starter"],
      "user-internal": [
        "course-free-ai-starter",
        "course-ohana-career-partner",
      ],
      "user-admin": INITIAL_COURSES.map((c) => c.id),
    },
    progress: {},
    quizScores: {},
  };
}
