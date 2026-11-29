"use client";

import React from "react";
import { BadgeCheck, Mail, Mic, Phone, Sparkles } from "lucide-react";

const INSTRUCTOR_HIGHLIGHTS = [
  {
    lead: "Giám Đốc Phát Triển Thị Trường",
    rest: " Astronixa Việt Nam",
  },
  {
    lead: "Chuyên gia cố vấn chiến lược",
    rest: " kinh doanh AI & Công nghệ số",
  },
  {
    lead: "Trưởng Ban điều hành phát triển thị trường",
    rest: " Super App Ohana",
  },
  {
    lead: "Đào tạo & dẫn dắt",
    rest: " hệ sinh thái Affiliate toàn cầu",
  },
  {
    lead: "Kinh nghiệm hơn 5 năm:",
    rest: " Đào Tạo Sale, Marketing & AI chuyển đổi số cho doanh nghiệp",
  },
  {
    lead: "Hơn 15 năm kinh nghiệm",
    rest: " bán hàng & Phát triển thị trường ở vị trí Quản lý Cấp Cao",
  },
  {
    lead: "Thành tích xây dựng và phát triển",
    rest: " hệ thống User hơn 13.000 thành viên trong 6 tháng.",
  },
];

export function InstructorShowcaseSection() {
  return (
    <section
      id="giang-vien"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-16"
    >
      {/* Centered Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-8 sm:mb-10">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/35 text-purple-200 text-xs font-bold uppercase tracking-wider">
          <Mic className="w-3.5 h-3.5 text-cyan-400" />
          Giảng Viên &amp; Nhà Đào Tạo Ohana Academy
        </span>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          CHUYÊN GIA &amp; NHÀ ĐÀO TẠO{" "}
          <span className="gradient-text">VÕ QUỐC TRÍ</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Chuyên gia và lãnh đạo cấp cao trực tiếp giảng dạy, định hướng chiến
          lược AI thực chiến và đồng hành giúp học viên xây dựng dòng thu nhập
          bền vững cùng hệ sinh thái Ohana.
        </p>
      </div>

      {/* Main Profile Card */}
      <div className="glow-card rounded-3xl p-6 sm:p-9 border border-purple-500/35 bg-gradient-to-br from-[#0F1226]/95 via-[#0B0F1E]/95 to-[#150E2A]/95 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left: Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[380px] aspect-[4/4.3] rounded-2xl overflow-hidden border-2 border-cyan-400/35 shadow-[0_18px_48px_rgba(121,40,202,0.32)] bg-slate-950">
            <img
              src="/ohana/vo_quoc_tri_profile.jpg"
              alt="Giảng viên Võ Quốc Trí — Giám Đốc Phát Triển Thị Trường Astronixa Việt Nam"
              className="w-full h-full object-cover object-[center_12%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07090E] via-[#07090E]/55 to-transparent" />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <div className="px-3 py-1.5 rounded-xl bg-slate-950/85 backdrop-blur-md border border-cyan-400/30">
                <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Brian Võ (Võ Quốc Trí)
                </div>
                <div className="text-[10px] text-cyan-300 font-semibold">
                  Founder &amp; Master Trainer — Ohana Career
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Bio, Milestones & Contact Channels */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Võ Quốc Trí
            </h3>
            <BadgeCheck
              className="w-6 h-6 text-sky-400 fill-sky-500/20 shrink-0"
              aria-label="Giảng viên chính thức"
            />
          </div>

          <div className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wide leading-relaxed hero-tagline-accent">
            GIÁM ĐỐC PHÁT TRIỂN THỊ TRƯỜNG ASTRONIXA VIỆT NAM · CHUYÊN GIA
            CHIẾN LƯỢC AI VÀ XÂY DỰNG CỘNG ĐỒNG
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Chuyên gia hàng đầu trong phát triển thị trường công nghệ, tiên phong
            ứng dụng AI &amp; xây dựng hệ thống vào vận hành doanh nghiệp và phát
            triển hệ sinh thái Affiliate toàn cầu — đồng hành giúp hàng nghìn
            đối tác bứt phá tài chính.
          </p>

          <ul className="space-y-2 pt-1">
            {INSTRUCTOR_HIGHLIGHTS.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200 leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="text-amber-400 font-bold shrink-0 mt-0.5"
                >
                  ✦
                </span>
                <span>
                  <strong className="text-white font-bold">{item.lead}</strong>
                  {item.rest}
                </span>
              </li>
            ))}
          </ul>

          {/* Primary Actions */}
          <div className="pt-2 flex flex-col gap-3">
            <div>
              <a
                href="tel:0931332671"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs sm:text-sm font-extrabold shadow-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                Hotline / Zalo: 0931332671
              </a>
            </div>

            <a
              href="https://zalo.me/0931332671"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:opacity-95 text-white font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-[0_6px_24px_rgba(121,40,202,0.35)] transition-all"
            >
              <Mail className="w-4 h-4" />
              Liên hệ đồng hành cùng Chuyên Gia Võ Quốc Trí
            </a>
          </div>

          {/* Channels Row */}
          <div className="pt-2 space-y-2.5 border-t border-slate-800/80">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              📢 KÊNH CỦA CHUYÊN GIA VÕ QUỐC TRÍ
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://zalo.me/0931332671"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-all"
              >
                <span className="px-1.5 py-0.5 rounded bg-[#0068FF] text-white text-[10px] font-black leading-none">
                  Z
                </span>
                Zalo Trực Tiếp
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61584529341665"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-all"
              >
                <svg
                  className="w-4 h-4 fill-[#1877F2]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>

              <a
                href="https://www.youtube.com/@AstronixaGlobal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-all"
              >
                <svg
                  className="w-4 h-4 fill-[#FF0000]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                YouTube
              </a>

              <a
                href="tel:0931332671"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                Hotline 0931332671
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
