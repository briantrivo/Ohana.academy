"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgePercent,
  CheckCircle2,
  Clock,
  Copy,
  Crown,
  Gift,
  Landmark,
  Link2,
  LogIn,
  Mail,
  MessageCircle,
  Phone,
  Save,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useLMS } from "@/context/LMSContext";
import {
  AFFILIATE_TIERS,
  AffiliateTierConfig,
  AffiliateTierProgress,
  VIETQR_BANKS,
  getAffiliateTierProgress,
} from "@/lib/affiliate";
import { formatCurrencyVND } from "@/lib/video";
import {
  AffiliateCommission,
  AffiliatePayoutInfo,
  ReferredLeadItem,
  ReferredLeadStatus,
} from "@/types/lms";

interface AffiliateResponse {
  eligible: boolean;
  referralCode: string | null;
  payout: AffiliatePayoutInfo | null;
  tierProgress?: AffiliateTierProgress;
  tiers?: AffiliateTierConfig[];
  summary: {
    totalLeads?: number;
    totalOrders: number;
    pendingAmount: number;
    paidAmount: number;
    totalEarned: number;
  };
  referredLeads?: ReferredLeadItem[];
  commissions: AffiliateCommission[];
}

function formatZaloLink(phone: string): string | null {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length < 9) return null;
  const local = digits.startsWith("84") ? `0${digits.slice(2)}` : digits;
  return `https://zalo.me/${local}`;
}

function getTierAccent(level: 1 | 2 | 3) {
  if (level === 3) {
    return {
      badge: "bg-emerald-500/20 border-emerald-400/50 text-emerald-200",
      cardActive: "border-emerald-400/70 bg-emerald-950/35 shadow-[0_0_24px_rgba(16,185,129,0.18)]",
      starColor: "text-emerald-300",
      rateColor: "text-emerald-300",
    };
  }
  if (level === 2) {
    return {
      badge: "bg-amber-500/20 border-amber-400/50 text-amber-200",
      cardActive: "border-amber-400/70 bg-amber-950/35 shadow-[0_0_24px_rgba(245,158,11,0.18)]",
      starColor: "text-amber-300",
      rateColor: "text-amber-300",
    };
  }
  return {
    badge: "bg-cyan-500/15 border-cyan-400/45 text-cyan-200",
    cardActive: "border-cyan-400/60 bg-cyan-950/30 shadow-[0_0_20px_rgba(6,182,212,0.14)]",
    starColor: "text-cyan-300",
    rateColor: "text-cyan-300",
  };
}

function StarIcons({ level, className = "w-3.5 h-3.5" }: { level: 1 | 2 | 3; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: level }).map((_, idx) => (
        <Star key={idx} className={`${className} fill-current`} />
      ))}
    </span>
  );
}

function AffiliateTiersShowcase({
  tiers,
  currentLevel,
  tierProgress,
}: {
  tiers: readonly AffiliateTierConfig[];
  currentLevel?: 1 | 2 | 3;
  tierProgress?: AffiliateTierProgress;
}) {
  return (
    <div className="space-y-4">
      {tierProgress && (
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-white">
                {tierProgress.nextTier
                  ? `Tiến độ thăng hạng ${tierProgress.nextTier.name} (${Math.round(tierProgress.nextTier.courseRate * 100)}% Khóa • ${Math.round(tierProgress.nextTier.membershipRate * 100)}% Membership)`
                  : "Chúc mừng! Bạn đang ở hạng cao nhất Affiliate 3 Sao (16% Khóa • 30% Membership)"}
              </span>
              {tierProgress.isManualOverride && (
                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 text-[10px] font-bold">
                  Đặc cách từ Admin
                </span>
              )}
            </div>
            <span className="text-xs font-mono font-bold text-cyan-300">
              {tierProgress.progressPercent}%
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-amber-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${Math.max(4, tierProgress.progressPercent)}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>
              Hoa hồng tích lũy hợp lệ (chờ trả + đã trả):{" "}
              <strong className="text-white">
                {formatCurrencyVND(tierProgress.cumulativeEarned)}
              </strong>
            </span>
            {tierProgress.nextTier ? (
              <span>
                Mục tiêu {formatCurrencyVND(tierProgress.nextTier.minCumulativeEarned)} •{" "}
                <strong className="text-amber-300">
                  Còn thiếu {formatCurrencyVND(tierProgress.amountToNextTier)}
                </strong>
              </span>
            ) : (
              <span className="text-emerald-300 font-semibold">
                Đã mở khóa tối đa quyền lợi hoa hồng toàn hệ thống
              </span>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
        {tiers.map((t) => {
          const accent = getTierAccent(t.level);
          const isActive = currentLevel === t.level;
          const coursePct = Math.round(t.courseRate * 100);
          const membershipPct = Math.round(t.membershipRate * 100);
          return (
            <div
              key={t.level}
              className={`rounded-2xl p-4 sm:p-5 border transition-all ${
                isActive
                  ? accent.cardActive
                  : "bg-slate-900/80 border-slate-800/90 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className={`inline-flex items-center gap-1.5 font-display font-extrabold text-sm ${accent.starColor}`}>
                  <StarIcons level={t.level} />
                  <span>{t.name}</span>
                </div>
                {isActive && (
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${accent.badge}`}>
                    Hạng hiện tại
                  </span>
                )}
              </div>

              <div className="text-[11px] text-slate-400 mt-1.5">
                {t.minCumulativeEarned === 0
                  ? "Mặc định khi kích hoạt Affiliate (tích lũy < 2.000.000đ)"
                  : `Hoa hồng tích lũy chạm mốc ≥ ${formatCurrencyVND(t.minCumulativeEarned)}`}
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-3.5">
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className={`font-display text-xl font-extrabold ${accent.rateColor}`}>
                    {coursePct}%
                  </div>
                  <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                    Khóa Thương Mại
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="font-display text-xl font-extrabold text-amber-300">
                    {membershipPct}%
                  </div>
                  <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                    Hội Viên VIP
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AffiliatePage() {
  const { db, user, googleEnabled, isLoading, refreshState } = useLMS();

  const [loadingAff, setLoadingAff] = useState(true);
  const [affData, setAffData] = useState<AffiliateResponse | null>(null);
  const [origin, setOrigin] = useState("https://ohanaai-academy.vercel.app");

  // Payout & custom ref code form
  const [refCodeInput, setRefCodeInput] = useState("");
  const [bankId, setBankId] = useState("ACB");
  const [accountNo, setAccountNo] = useState("");
  const [accountName, setAccountName] = useState("");
  const [zaloPhone, setZaloPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [copiedKey, setCopiedKey] = useState("");
  const [leadFilter, setLeadFilter] = useState<"all" | ReferredLeadStatus>("all");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const loadAffiliate = useCallback(async () => {
    if (!user) {
      setLoadingAff(false);
      return;
    }
    setLoadingAff(true);
    try {
      const res = await fetch("/api/affiliate", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as AffiliateResponse;
        setAffData(data);
        setRefCodeInput(data.referralCode || "");
        if (data.payout) {
          setBankId(data.payout.bankId || "ACB");
          setAccountNo(data.payout.accountNo || "");
          setAccountName(data.payout.accountName || "");
          setZaloPhone(data.payout.zaloPhone || user.phone || "");
        } else {
          setZaloPhone(user.phone || "");
        }
      }
    } finally {
      setLoadingAff(false);
    }
  }, [user]);

  useEffect(() => {
    loadAffiliate();
  }, [loadAffiliate]);

  const commercialCourses = useMemo(
    () => db.courses.filter((c) => c.accessType === "commercial"),
    [db.courses]
  );

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2000);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await fetch("/api/affiliate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referralCode: refCodeInput,
          bankId,
          accountNo,
          accountName,
          zaloPhone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSaveMsg({ ok: false, text: data.error || "Không thể lưu thông tin." });
        return;
      }
      setSaveMsg({
        ok: true,
        text: "Đã lưu mã giới thiệu & thông tin tài khoản nhận hoa hồng lên Supabase!",
      });
      await loadAffiliate();
      await refreshState();
    } finally {
      setSaving(false);
    }
  };

  if (!isLoading && !user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 pb-24">
        <div className="glow-card rounded-3xl p-8 sm:p-10 text-center space-y-6 border border-cyan-500/35">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center mx-auto">
            <Share2 className="w-8 h-8 text-emerald-300" />
          </div>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold">
              <Gift className="w-3.5 h-3.5" /> Quyền Lợi Affiliate Dành Cho Học Viên Ohana
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              Chia Sẻ Tri Thức — Nhận Hoa Hồng 10% Đến 30%
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Đăng nhập để nhận link giới thiệu cá nhân. Hệ thống thăng hạng{" "}
              <strong className="text-cyan-300">Affiliate 1 → 2 → 3 Sao</strong>: nhận tới{" "}
              <strong className="text-cyan-300">16%</strong> mỗi đơn Khóa Thương Mại và tới{" "}
              <strong className="text-amber-300">30% trọn đời</strong> cho Gói Hội Viên Membership!
            </p>
          </div>

          <AffiliateTiersShowcase tiers={AFFILIATE_TIERS} />

          <div className="space-y-3 max-w-sm mx-auto pt-2">
            {googleEnabled && (
              <a
                href="/api/auth/google?next=%2Faffiliate"
                className="w-full py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm flex items-center justify-center shadow-lg"
              >
                Đăng nhập nhanh với Google
              </a>
            )}
            <Link
              href="/login?next=%2Faffiliate"
              className="w-full py-3.5 rounded-xl btn-gradient text-white font-extrabold text-sm flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" /> Đăng Nhập / Đăng Ký Tài Khoản
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loadingAff || !user || !affData) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center text-sm text-slate-400">
        Đang tải cổng Affiliate của bạn...
      </div>
    );
  }

  if (!affData.eligible) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14 pb-24">
        <div className="glow-card rounded-3xl p-8 sm:p-10 text-center space-y-6 border border-amber-500/35">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center mx-auto">
            <BadgePercent className="w-8 h-8 text-amber-300" />
          </div>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold">
              Quyền Lợi Dành Riêng Cho Học Viên Đã Mua Khóa / Hội Viên VIP
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Mở Khóa Quyền Lợi Affiliate Nhận Hoa Hồng 10% – 30%
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              Chức năng <strong>Affiliate (Giới thiệu nhận hoa hồng)</strong> sẽ tự động mở ngay sau
              khi tài khoản <strong>{user.email}</strong> sở hữu ít nhất 1 Khóa học Thương mại hoặc
              đăng ký Gói Hội Viên Membership (chỉ từ 299.000đ/tháng). Tích lũy từ 2 triệu và 10 triệu
              sẽ tự động lên cấp 2 Sao &amp; 3 Sao!
            </p>
          </div>

          <AffiliateTiersShowcase tiers={affData.tiers || AFFILIATE_TIERS} />

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/membership"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold text-sm inline-flex items-center gap-2 shadow-lg"
            >
              <Crown className="w-4 h-4" /> Đăng Ký Hội Viên (Từ 299k/tháng)
            </Link>
            <Link
              href="/"
              className="px-6 py-3.5 rounded-xl btn-gradient text-white font-bold text-sm inline-flex items-center gap-2"
            >
              Xem Khóa Học Thương Mại <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const refCode = affData.referralCode || "";
  const unifiedRefUrl = `${origin}/?ref=${encodeURIComponent(refCode)}`;
  const tiersList = affData.tiers || AFFILIATE_TIERS;
  const tierProgress =
    affData.tierProgress ||
    getAffiliateTierProgress(
      affData.summary.totalEarned,
      user.affiliateTierOverride
    );
  const currentTier = tierProgress.currentTier;
  const coursePct = Math.round(currentTier.courseRate * 100);
  const membershipPct = Math.round(currentTier.membershipRate * 100);
  const tierAccent = getTierAccent(currentTier.level);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-8">
      {/* Header */}
      <div className="glow-card rounded-3xl p-6 sm:p-8 border border-emerald-500/35 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              ĐỐI TÁC AFFILIATE OHANA ACADEMY • ĐÃ KÍCH HOẠT
            </div>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-extrabold ${tierAccent.badge}`}>
              <StarIcons level={currentTier.level} />
              <span>{currentTier.name}</span>
              {tierProgress.isManualOverride && <span>• Đặc cách</span>}
            </div>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Xin chào, {user.name} — Mã Giới Thiệu:{" "}
            <span className="text-cyan-300 font-mono">{refCode}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Chỉ cần chia sẻ <strong>1 link duy nhất</strong> bên dưới: khi khách truy cập qua link,
            hệ thống lưu cookie <strong>30 ngày</strong> &amp; gắn mã trọn đời khi đăng ký. Với hạng{" "}
            <strong className={tierAccent.starColor}>{currentTier.name}</strong>, bạn đang được hưởng{" "}
            <strong className="text-cyan-300">{coursePct}% Gói/Khóa Thương Mại</strong> và{" "}
            <strong className="text-amber-300">{membershipPct}% Gói Hội Viên Membership</strong>{" "}
            (bao gồm cả các kỳ gia hạn sau).
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleCopy(unifiedRefUrl, "hero")}
          className="px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 shrink-0 shadow-lg cursor-pointer"
        >
          {copiedKey === "hero" ? (
            <>
              <CheckCircle2 className="w-4 h-4" /> Đã Sao Chép Link!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" /> Copy Link Affiliate Của Bạn
            </>
          )}
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glow-card rounded-2xl p-5">
          <div className="text-xs text-slate-400">Tổng hoa hồng tích lũy</div>
          <div className="font-display text-2xl font-extrabold text-white mt-1">
            {formatCurrencyVND(tierProgress.cumulativeEarned)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {affData.summary.totalLeads ?? (affData.referredLeads?.length || 0)} khách đăng ký •{" "}
            {affData.summary.totalOrders} đơn thành công
          </div>
        </div>
        <div className="glow-card rounded-2xl p-5 border border-amber-500/30">
          <div className="text-xs text-amber-300">Chờ Admin chuyển khoản</div>
          <div className="font-display text-2xl font-extrabold text-amber-300 mt-1">
            {formatCurrencyVND(affData.summary.pendingAmount)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Admin đối soát &amp; chuyển về STK bên dưới
          </div>
        </div>
        <div className="glow-card rounded-2xl p-5 border border-emerald-500/30">
          <div className="text-xs text-emerald-300">Đã nhận về tài khoản</div>
          <div className="font-display text-2xl font-extrabold text-emerald-400 mt-1">
            {formatCurrencyVND(affData.summary.paidAmount)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Đã hoàn tất chi trả</div>
        </div>
        <div className={`glow-card rounded-2xl p-5 border ${tierAccent.badge.split(" ")[1] || "border-cyan-500/30"}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-400">Hạng &amp; Tỷ lệ của bạn</span>
            <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${tierAccent.starColor}`}>
              <StarIcons level={currentTier.level} className="w-3 h-3" /> {currentTier.shortLabel}
            </span>
          </div>
          <div className={`font-display text-xl font-extrabold mt-1 ${tierAccent.rateColor}`}>
            {coursePct}% • {membershipPct}%
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {coursePct}% Khóa lẻ / {membershipPct}% Membership
          </div>
        </div>
      </div>

      {/* Star Rank Progress & 3-Tier Matrix */}
      <div className="glow-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            Lộ Trình Thăng Hạng Affiliate (1 Sao → 2 Sao → 3 Sao)
          </h2>
          <span className="text-[11px] text-slate-400">
            Chạm mốc tích lũy là lên hạng ngay • Đơn kế tiếp tự động nhận tỷ lệ mới
          </span>
        </div>
        <AffiliateTiersShowcase
          tiers={tiersList}
          currentLevel={currentTier.level}
          tierProgress={tierProgress}
        />
      </div>

      {/* Main Grid: Unified Share Link + Payout Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Single Unified Share Link */}
        <div className="lg:col-span-7 glow-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Link2 className="w-5 h-5 text-cyan-400" />
              Link Chia Sẻ Giới Thiệu Duy Nhất (Toàn Hệ Thống)
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
              1 Link • Ghi nhận mọi đơn hàng
            </span>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/35 space-y-3">
            <div className="text-xs text-slate-300 leading-relaxed">
              Chỉ cần copy <strong>1 đường link duy nhất</strong> này gửi cho khách. Khách mua bất
              kỳ khóa học, tài khoản AI hoặc gói Hội Viên Membership nào trên Ohana Academy đều tự
              động ghi nhận hoa hồng cho mã <strong className="text-cyan-300 font-mono">{refCode}</strong>.
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                aria-label="Link Affiliate duy nhất của bạn"
                value={unifiedRefUrl}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm font-mono text-cyan-300"
              />
              <button
                type="button"
                onClick={() => handleCopy(unifiedRefUrl, "unified")}
                className="px-4 py-2.5 rounded-xl btn-gradient text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copiedKey === "unified" ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Đã chép
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy Link
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Automatic Commission Rules across all products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-900/75 border border-cyan-500/30 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-cyan-300 uppercase tracking-wide">
                  Gói / Khóa Thương Mại
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 font-display text-sm font-extrabold">
                  {coursePct}%
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Tự động tính {coursePct}% giá trị thanh toán ở hạng {currentTier.name} khi khách
                mua bất kỳ sản phẩm thương mại nào:
              </p>
              <ul className="space-y-1.5 text-[11px]">
                {commercialCourses.map((c) => (
                  <li
                    key={c.id}
                    className="flex items-center justify-between gap-2 text-slate-200 bg-slate-950/60 px-2.5 py-1.5 rounded-lg border border-slate-800/80"
                  >
                    <span className="truncate">{c.title}</span>
                    <span className="font-bold text-emerald-300 shrink-0">
                      +{formatCurrencyVND(Math.round(c.price * currentTier.courseRate))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/75 border border-amber-500/30 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-amber-300 uppercase tracking-wide flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5" /> Hội Viên Membership
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-200 font-display text-sm font-extrabold">
                  {membershipPct}%
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Tự động tính {membershipPct}% ở hạng {currentTier.name} cho cả lần đăng ký đầu tiên
                và <strong className="text-amber-200">trọn đời mọi kỳ gia hạn</strong> sau này:
              </p>
              <ul className="space-y-1.5 text-[11px]">
                {(db.membershipPlans || [])
                  .filter((p) => p.active)
                  .map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center justify-between gap-2 text-slate-200 bg-slate-950/60 px-2.5 py-1.5 rounded-lg border border-slate-800/80"
                    >
                      <span className="truncate">{p.name}</span>
                      <span className="font-bold text-amber-300 shrink-0">
                        +{formatCurrencyVND(Math.round(p.price * currentTier.membershipRate))}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-900/50 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
            💡 <strong className="text-slate-200">Cơ chế ghi nhận tự động:</strong> Dù khách bấm
            vào link trang chủ rồi tự tìm mua khóa học hay gói Membership bất kỳ (ngay lập tức hoặc
            trong vòng 30 ngày), đơn hàng vẫn tự động gắn mã <span className="text-cyan-300 font-mono">{refCode}</span>{" "}
            và báo ngay cho Admin chuyển khoản hoa hồng về tài khoản ngân hàng bên cạnh.
          </div>
        </div>

        {/* Right: Bank Payout Settings */}
        <form
          onSubmit={handleSaveSettings}
          className="lg:col-span-5 glow-card rounded-3xl p-6 space-y-4 border border-cyan-500/30"
        >
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Landmark className="w-5 h-5 text-amber-400" />
            Tài Khoản Ngân Hàng Nhận Hoa Hồng
          </h2>
          <p className="text-xs text-slate-400">
            Nhập chính xác thông tin ngân hàng &amp; SĐT Zalo để Ban Quản Trị Ohana liên hệ và
            chuyển khoản hoa hồng cho bạn ngay khi phát sinh đơn thành công.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Mã giới thiệu cá nhân (4–20 ký tự không dấu)
            </label>
            <input
              type="text"
              required
              value={refCodeInput}
              onChange={(e) => setRefCodeInput(e.target.value.toUpperCase())}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 uppercase"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Ngân hàng nhận tiền *
            </label>
            <select
              value={bankId}
              onChange={(e) => setBankId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
            >
              {VIETQR_BANKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Số tài khoản *
              </label>
              <input
                type="text"
                required
                value={accountNo}
                onChange={(e) => setAccountNo(e.target.value)}
                placeholder="VD: 123456789"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Số điện thoại Zalo *
              </label>
              <input
                type="tel"
                required
                value={zaloPhone}
                onChange={(e) => setZaloPhone(e.target.value)}
                placeholder="090x xxx xxx"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Tên chủ tài khoản (IN HOA KHÔNG DẤU) *
            </label>
            <input
              type="text"
              required
              value={accountName}
              onChange={(e) => setAccountName(e.target.value.toUpperCase())}
              placeholder="VD: NGUYEN VAN A"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white uppercase"
            />
          </div>

          {saveMsg && (
            <div
              className={`p-3 rounded-xl text-xs font-semibold ${
                saveMsg.ok
                  ? "bg-emerald-500/15 border border-emerald-500/35 text-emerald-300"
                  : "bg-rose-500/15 border border-rose-500/35 text-rose-300"
              }`}
            >
              {saveMsg.text}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 rounded-xl btn-gradient text-white font-extrabold text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {saving ? "Đang lưu..." : "Lưu Thông Tin Nhận Hoa Hồng"}
          </button>
        </form>
      </div>

      {/* Referred Leads Table (F1 Customers) */}
      {(() => {
        const allLeads = affData.referredLeads || [];
        const regCount = allLeads.filter((l) => l.status === "registered").length;
        const pendingCount = allLeads.filter((l) => l.status === "pending_order").length;
        const boughtCount = allLeads.filter((l) => l.status === "purchased").length;
        const filteredLeads =
          leadFilter === "all"
            ? allLeads
            : allLeads.filter((l) => l.status === leadFilter);

        return (
          <div className="glow-card rounded-3xl overflow-hidden border border-cyan-500/25">
            <div className="p-5 sm:p-6 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-cyan-400" />
                  Khách Hàng Đã Đăng Ký Qua Link Của Bạn ({allLeads.length})
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Danh sách học viên tạo tài khoản hoặc lên đơn từ link giới thiệu của bạn — hiển thị đầy đủ Email &amp; SĐT để bạn chủ động nhắn Zalo chăm sóc và chốt đơn.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", label: `Tất cả (${allLeads.length})` },
                    { id: "registered", label: `Mới đăng ký (${regCount})` },
                    { id: "pending_order", label: `Chờ thanh toán (${pendingCount})` },
                    { id: "purchased", label: `Đã mua (${boughtCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLeadFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      leadFilter === tab.id
                        ? "bg-cyan-500 text-slate-950"
                        : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="p-10 text-center text-xs sm:text-sm text-slate-400">
                {allLeads.length === 0
                  ? "Chưa có ai đăng ký tài khoản qua link của bạn. Khi khách bấm vào link ?ref= và đăng nhập Google / đăng ký Email, thông tin liên hệ của họ sẽ tự động hiện tại đây!"
                  : "Không có khách hàng nào ở trạng thái lọc này."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900/90 text-slate-400 uppercase text-[11px]">
                    <tr>
                      <th className="px-4 py-3">Khách Hàng &amp; Ngày ĐK</th>
                      <th className="px-4 py-3">Email &amp; Số Điện Thoại Chăm Sóc</th>
                      <th className="px-4 py-3">Trạng Thái Chuyển Đổi</th>
                      <th className="px-4 py-3">Đơn Hàng &amp; Hoa Hồng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredLeads.map((lead) => {
                      const zaloUrl = formatZaloLink(lead.phone);
                      return (
                        <tr key={lead.id} className="hover:bg-slate-900/40 align-top">
                          <td className="px-4 py-3">
                            <div className="font-bold text-white">{lead.name}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              ĐK:{" "}
                              {lead.registeredAt
                                ? new Date(lead.registeredAt).toLocaleDateString("vi-VN")
                                : "—"}
                            </div>
                          </td>
                          <td className="px-4 py-3 space-y-1.5">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                              <a
                                href={`mailto:${lead.email}`}
                                className="text-cyan-300 hover:underline font-mono text-[11px] break-all"
                              >
                                {lead.email}
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopy(lead.email, `lead-email-${lead.id}`)}
                                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 cursor-pointer"
                              >
                                {copiedKey === `lead-email-${lead.id}` ? "Đã chép" : "Copy"}
                              </button>
                            </div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              {lead.phone ? (
                                <>
                                  <a
                                    href={`tel:${lead.phone}`}
                                    className="font-mono font-bold text-white hover:text-emerald-300 text-[11px]"
                                  >
                                    {lead.phone}
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => handleCopy(lead.phone, `lead-phone-${lead.id}`)}
                                    className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 cursor-pointer"
                                  >
                                    {copiedKey === `lead-phone-${lead.id}` ? "Đã chép" : "Copy"}
                                  </button>
                                  {zaloUrl && (
                                    <a
                                      href={zaloUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/40 text-blue-300 text-[10px] font-bold"
                                    >
                                      <MessageCircle className="w-3 h-3" /> Nhắn Zalo
                                    </a>
                                  )}
                                </>
                              ) : (
                                <span className="text-[11px] text-slate-500 italic">
                                  Chưa cập nhật SĐT (đăng nhập Google)
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 space-y-1">
                            {lead.status === "purchased" ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                                <CheckCircle2 className="w-3 h-3" /> Đã mua hàng
                              </span>
                            ) : lead.status === "pending_order" ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                                <Clock className="w-3 h-3" /> Chờ thanh toán VietQR
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[11px] font-bold">
                                Mới đăng ký • Học thử
                              </span>
                            )}
                            {lead.hasActiveMembership && (
                              <div className="text-[10px] text-amber-300 font-semibold">
                                ★ Đang là Hội Viên VIP
                              </div>
                            )}
                            {lead.lastItemTitle && (
                              <div className="text-[11px] text-slate-400 max-w-[220px] truncate">
                                {lead.lastItemTitle}
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {lead.ordersCount > 0 ? (
                              <div>
                                <div className="font-bold text-slate-200">
                                  {lead.ordersCount} đơn • {formatCurrencyVND(lead.totalSpent)}
                                </div>
                                <div className="font-display font-extrabold text-emerald-400 mt-0.5">
                                  +{formatCurrencyVND(lead.totalCommissionGenerated)}
                                </div>
                              </div>
                            ) : lead.pendingOrdersCount > 0 ? (
                              <span className="text-[11px] text-amber-300 font-semibold">
                                {lead.pendingOrdersCount} đơn đang chờ chuyển khoản
                              </span>
                            ) : (
                              <span className="text-[11px] text-slate-500">Chưa phát sinh đơn</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })()}

      {/* Commission History Table */}
      <div className="glow-card rounded-3xl overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Wallet className="w-5 h-5 text-emerald-400" />
            Lịch Sử Hoa Hồng Giới Thiệu ({affData.commissions.length})
          </h2>
        </div>

        {affData.commissions.length === 0 ? (
          <div className="p-10 text-center text-xs sm:text-sm text-slate-400">
            Chưa có đơn hàng giới thiệu nào thành công. Hãy copy link ở trên gửi cho bạn bè, đồng
            nghiệp hoặc đăng lên Facebook/Zalo để bắt đầu nhận hoa hồng {coursePct}% –{" "}
            {membershipPct}%!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/90 text-slate-400 uppercase text-[11px]">
                <tr>
                  <th className="px-4 py-3">Mã Đơn</th>
                  <th className="px-4 py-3">Khách Hàng</th>
                  <th className="px-4 py-3">Khóa Học / Gói</th>
                  <th className="px-4 py-3">Giá Trị Đơn</th>
                  <th className="px-4 py-3">Hoa Hồng</th>
                  <th className="px-4 py-3">Trạng Thái Chi Trả</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {affData.commissions.map((c) => {
                  const appliedPct = Math.round(Number(c.commissionRate || 0) * 100);
                  return (
                  <tr key={c.id} className="hover:bg-slate-900/40">
                    <td className="px-4 py-3 font-mono font-bold text-cyan-300">
                      {c.orderCode}
                      <div className="text-[10px] text-slate-500 font-sans">
                        {new Date(c.createdAt).toLocaleDateString("vi-VN")}
                      </div>
                    </td>
                    <td className="px-4 py-3 space-y-0.5">
                      <div className="font-bold text-white">{c.buyerName}</div>
                      <div className="text-[11px] text-cyan-300 font-mono">{c.buyerEmail}</div>
                      {c.buyerPhone && (
                        <div className="text-[11px] text-emerald-300 font-mono">
                          SĐT: {c.buyerPhone}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-200 max-w-xs">
                      <div className="truncate">{c.itemTitle}</div>
                      <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                            c.orderType === "membership"
                              ? "bg-amber-500/15 text-amber-300"
                              : "bg-cyan-500/15 text-cyan-300"
                          }`}
                        >
                          {c.orderType === "membership"
                            ? `Membership (${appliedPct}%)`
                            : `Khóa Thương Mại (${appliedPct}%)`}
                        </span>
                        {c.referrerTier && (
                          <span className="inline-block px-2 py-0.5 rounded bg-slate-800 text-amber-300 text-[10px] font-bold">
                            ★ {c.referrerTier} Sao
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {formatCurrencyVND(c.orderAmount)}
                    </td>
                    <td className="px-4 py-3 font-display font-extrabold text-sm text-emerald-400">
                      +{formatCurrencyVND(c.commissionAmount)}
                    </td>
                    <td className="px-4 py-3">
                      {c.status === "paid" ? (
                        <div>
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                            <CheckCircle2 className="w-3 h-3" /> Đã nhận tiền
                          </span>
                          {c.paidAt && (
                            <div className="text-[10px] text-slate-500 mt-0.5">
                              {new Date(c.paidAt).toLocaleDateString("vi-VN")}
                              {c.payoutNote ? ` • ${c.payoutNote}` : ""}
                            </div>
                          )}
                        </div>
                      ) : c.status === "cancelled" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 text-[11px] font-bold">
                          Đã hủy
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                          <Clock className="w-3 h-3" /> Chờ Admin chuyển khoản
                        </span>
                      )}
                    </td>
                  </tr>
                );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
