"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Lock,
  LogIn,
  MessageCircle,
  QrCode,
  Users,
} from "lucide-react";

export const FREE_COMMUNITY_ZALO_URL = "https://zalo.me/g/l49uuqc2ppr8kylolffy";
export const FREE_COMMUNITY_ZALO_QR =
  "/ohana/qr_zalo_ai_ohana_academy_free.jpg";

export function FreeCommunityZaloCard({
  variant = "full",
  locked = false,
  loginHref = "/login",
  onZoomQr,
}: {
  variant?: "full" | "sidebar";
  locked?: boolean;
  loginHref?: string;
  onZoomQr?: (src: string, title: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(FREE_COMMUNITY_ZALO_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (locked) {
    if (variant === "sidebar") {
      return (
        <div className="p-4 border-t border-emerald-500/30 bg-emerald-950/30 space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-300">
            <Lock className="w-4 h-4 shrink-0 text-amber-300" />
            Group Zalo AI OHANA ACADEMY
          </div>
          <p className="text-[11px] text-slate-300 leading-snug">
            Mã QR &amp; link tham gia nhóm Zalo Cộng Đồng sẽ mở khóa ngay sau khi bạn đăng ký / đăng nhập tài khoản học viên miễn phí.
          </p>
          <Link
            href={loginHref}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl btn-gradient text-white text-[11px] font-extrabold shadow"
          >
            <LogIn className="w-3.5 h-3.5" />
            Đăng Ký / Đăng Nhập Để Mở QR
          </Link>
        </div>
      );
    }

    return (
      <div className="rounded-3xl bg-gradient-to-br from-emerald-950/45 via-slate-900/90 to-cyan-950/40 border border-emerald-400/35 p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="relative bg-slate-950/90 p-4 rounded-2xl border-2 border-dashed border-emerald-400/45 shadow-lg shrink-0 w-40 sm:w-44 h-40 sm:h-44 flex flex-col items-center justify-center text-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <QrCode className="w-6 h-6 opacity-60" />
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-extrabold">
              <Lock className="w-3 h-3" /> Đang khóa
            </div>
            <span className="text-[10px] text-slate-400 leading-tight">
              Đăng nhập để hiện mã QR Zalo
            </span>
          </div>

          <div className="flex-1 space-y-3 text-center sm:text-left min-w-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              Dành Riêng Cho Học Viên Đã Đăng Ký
            </div>

            <div>
              <h3 className="font-display font-extrabold text-white text-lg sm:text-xl">
                Mở Khóa Nhóm Zalo &ldquo;AI OHANA ACADEMY&rdquo; &amp; Trọn Bộ 12 Tập
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                Để bảo vệ chất lượng cộng đồng và lưu hồ sơ học tập, mã QR &amp; link vào Group Zalo Cộng Đồng Ohana AI cùng toàn bộ 12 tập bài giảng sẽ tự động mở khóa ngay khi bạn đăng ký / đăng nhập tài khoản miễn phí.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-0.5">
              <Link
                href={loginHref}
                className="px-5 py-2.5 rounded-xl btn-gradient text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg transition-all"
              >
                <LogIn className="w-4 h-4" />
                Đăng Ký / Đăng Nhập Để Mở Khóa Miễn Phí
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="p-4 border-t border-emerald-500/30 bg-emerald-950/30 space-y-3">
        <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-300">
          <Users className="w-4 h-4 shrink-0" />
          Group Zalo AI OHANA ACADEMY (Miễn Phí)
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white p-1.5 rounded-xl w-20 shrink-0 border border-emerald-400/60">
            <img
              src={FREE_COMMUNITY_ZALO_QR}
              alt="Mã QR Group Zalo Cộng Đồng AI OHANA ACADEMY"
              className="w-full h-auto rounded-lg"
            />
          </div>
          <div className="space-y-2 min-w-0">
            <p className="text-[11px] text-slate-300 leading-snug">
              Quét mã QR hoặc bấm nút để tham gia cộng đồng thành viên miễn phí trên Zalo.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <a
                href={FREE_COMMUNITY_ZALO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-extrabold"
              >
                Vào Nhóm Zalo <ExternalLink className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-200 border border-slate-700 text-[11px] font-bold cursor-pointer"
              >
                {copied ? "Đã chép" : "Copy link"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-gradient-to-br from-emerald-950/55 via-slate-900/90 to-cyan-950/45 border border-emerald-400/40 p-5 sm:p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <button
          type="button"
          onClick={() =>
            onZoomQr?.(
              FREE_COMMUNITY_ZALO_QR,
              "Mã QR Tham Gia Cộng Đồng AI OHANA ACADEMY (Zalo)"
            )
          }
          className={`bg-white p-2 rounded-2xl border-2 border-emerald-400/70 shadow-lg shrink-0 w-40 sm:w-44 overflow-hidden ${
            onZoomQr ? "cursor-zoom-in hover:border-cyan-300 transition-colors" : ""
          }`}
          aria-label="Phóng to mã QR Group Zalo AI OHANA ACADEMY"
        >
          <img
            src={FREE_COMMUNITY_ZALO_QR}
            alt="Mã QR Group Zalo Cộng Đồng AI OHANA ACADEMY"
            className="w-full h-auto rounded-xl object-contain block"
          />
        </button>

        <div className="flex-1 space-y-3 text-center sm:text-left min-w-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
            <MessageCircle className="w-3.5 h-3.5" />
            Cộng Đồng Miễn Phí • Group Zalo Chính Thức
          </div>

          <div>
            <h3 className="font-display font-extrabold text-white text-lg sm:text-xl">
              Tham Gia Nhóm Zalo &ldquo;AI OHANA ACADEMY&rdquo;
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
              Quét mã QR bằng Zalo hoặc bấm nút bên dưới để vào nhóm cộng đồng thành viên miễn phí — giao lưu học tập AI ứng dụng thực chiến, nhận tài liệu và thông báo các buổi chia sẻ mới nhất.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-0.5">
            <a
              href={FREE_COMMUNITY_ZALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Tham Gia Nhóm Zalo Miễn Phí
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-emerald-200 border border-slate-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Đã chép link nhóm
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Sao chép link Zalo
                </>
              )}
            </button>
          </div>

          <div className="text-[11px] text-emerald-300/90 font-mono break-all">
            Link nhóm:{" "}
            <a
              href={FREE_COMMUNITY_ZALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-emerald-200"
            >
              {FREE_COMMUNITY_ZALO_URL}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
