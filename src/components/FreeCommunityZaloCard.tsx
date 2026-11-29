"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Users,
} from "lucide-react";

export const FREE_COMMUNITY_ZALO_URL = "https://zalo.me/g/l49uuqc2ppr8kylolffy";
export const FREE_COMMUNITY_ZALO_QR =
  "/ohana/qr_zalo_ai_ohana_academy_free.jpg";

export function FreeCommunityZaloCard({
  variant = "full",
  onZoomQr,
}: {
  variant?: "full" | "sidebar";
  onZoomQr?: (src: string, title: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(FREE_COMMUNITY_ZALO_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
