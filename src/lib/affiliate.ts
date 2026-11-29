export const AFFILIATE_COOKIE_NAME = "ohana_ref";
export const AFFILIATE_COOKIE_DAYS = 30;
export const AFFILIATE_RATE_COURSE = 0.1; // 10% Khóa Thương Mại (1 Sao mặc định)
export const AFFILIATE_RATE_MEMBERSHIP = 0.2; // 20% Gói Hội Viên Membership (1 Sao mặc định)

export type AffiliateTierLevel = 1 | 2 | 3;

export interface AffiliateTierConfig {
  level: AffiliateTierLevel;
  name: string;
  shortLabel: string;
  minCumulativeEarned: number;
  courseRate: number;
  membershipRate: number;
}

export interface AffiliateTierProgress {
  currentTier: AffiliateTierConfig;
  autoTier: AffiliateTierConfig;
  nextTier: AffiliateTierConfig | null;
  cumulativeEarned: number;
  amountToNextTier: number;
  progressPercent: number;
  manualOverrideLevel: AffiliateTierLevel | null;
  isManualOverride: boolean;
}

export const AFFILIATE_TIERS: readonly AffiliateTierConfig[] = [
  {
    level: 1,
    name: "Affiliate 1 Sao",
    shortLabel: "1 Sao",
    minCumulativeEarned: 0,
    courseRate: 0.1,
    membershipRate: 0.2,
  },
  {
    level: 2,
    name: "Affiliate 2 Sao",
    shortLabel: "2 Sao",
    minCumulativeEarned: 2_000_000,
    courseRate: 0.13,
    membershipRate: 0.25,
  },
  {
    level: 3,
    name: "Affiliate 3 Sao",
    shortLabel: "3 Sao",
    minCumulativeEarned: 10_000_000,
    courseRate: 0.16,
    membershipRate: 0.3,
  },
];

export const VIETQR_BANKS: { id: string; name: string }[] = [
  { id: "ACB", name: "ACB — Ngân hàng Á Châu" },
  { id: "TCB", name: "Techcombank — Kỹ Thương Việt Nam" },
  { id: "VCB", name: "Vietcombank — Ngoại Thương Việt Nam" },
  { id: "MB", name: "MB Bank — Quân Đội" },
  { id: "BIDV", name: "BIDV — Đầu Tư và Phát Triển" },
  { id: "VPB", name: "VPBank — Việt Nam Thịnh Vượng" },
  { id: "CTG", name: "VietinBank — Công Thương Việt Nam" },
  { id: "TPB", name: "TPBank — Tiên Phong" },
  { id: "VIB", name: "VIB — Quốc Tế Việt Nam" },
  { id: "STB", name: "Sacombank — Sài Gòn Thương Tín" },
  { id: "SHB", name: "SHB — Sài Gòn Hà Nội" },
  { id: "HDB", name: "HDBank — Phát Triển TP.HCM" },
  { id: "MSB", name: "MSB — Hàng Hải Việt Nam" },
  { id: "OCB", name: "OCB — Phương Đông" },
  { id: "LPB", name: "LPBank — Lộc Phát Việt Nam" },
  { id: "EIB", name: "Eximbank — Xuất Nhập Khẩu" },
  { id: "CAKE", name: "CAKE by VPBank" },
  { id: "TIMO", name: "Timo by BVBank" },
];

export interface AffiliateUserLike {
  id: string;
  name?: string;
  email: string;
  phone?: string;
  role: string;
  referralCode?: string;
  referredByUserId?: string;
  affiliateEnabled?: boolean;
  affiliateTierOverride?: AffiliateTierLevel | null;
  createdAt?: string;
}

export interface AffiliateOrderLike {
  orderCode?: string;
  orderType?: "course" | "membership";
  courseTitle?: string;
  userId: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  finalAmount: number;
  status: string;
  referrerUserId?: string;
  referralCode?: string;
  createdAt?: string;
}

export type ReferredLeadStatus = "registered" | "pending_order" | "purchased";

export interface ReferredLeadItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  registeredAt: string;
  status: ReferredLeadStatus;
  ordersCount: number;
  pendingOrdersCount: number;
  totalSpent: number;
  totalCommissionGenerated: number;
  hasActiveMembership: boolean;
  lastItemTitle?: string;
}

export interface AffiliateSubscriptionLike {
  userId: string;
  expiresAt?: string;
}

export interface AffiliateCommissionLike {
  id: string;
  orderCode: string;
  orderType: "course" | "membership";
  itemTitle: string;
  orderAmount: number;
  commissionRate: number;
  commissionAmount: number;
  referrerUserId: string;
  referrerName: string;
  referrerEmail: string;
  referrerPhone: string;
  referralCode: string;
  buyerUserId: string;
  buyerName: string;
  buyerEmail: string;
  status: "pending" | "paid" | "cancelled";
  referrerTier?: AffiliateTierLevel;
  payoutNote?: string;
  createdAt: string;
  paidAt?: string;
}

export function normalizeAffiliateTierOverride(
  value: unknown
): AffiliateTierLevel | null {
  const num = Number(value);
  if (num === 2 || num === 3) return num;
  return null;
}

/** Tổng hoa hồng tích lũy hợp lệ (pending + paid, loại trừ đơn hủy cancelled). */
export function calculateCumulativeCommissionEarned(
  referrerUserId: string,
  commissions: Pick<
    AffiliateCommissionLike,
    "referrerUserId" | "commissionAmount" | "status"
  >[] = []
): number {
  if (!referrerUserId) return 0;
  let total = 0;
  for (const item of commissions || []) {
    if (item.referrerUserId !== referrerUserId) continue;
    if (item.status === "cancelled") continue;
    total += Math.max(0, Math.round(Number(item.commissionAmount) || 0));
  }
  return total;
}

function getAutoTierFromEarned(safeEarned: number): AffiliateTierConfig {
  if (safeEarned >= AFFILIATE_TIERS[2].minCumulativeEarned) {
    return AFFILIATE_TIERS[2];
  }
  if (safeEarned >= AFFILIATE_TIERS[1].minCumulativeEarned) {
    return AFFILIATE_TIERS[1];
  }
  return AFFILIATE_TIERS[0];
}

export function resolveAffiliateTier(
  cumulativeEarned: number,
  manualOverrideLevel?: AffiliateTierLevel | null
): AffiliateTierConfig {
  const safeEarned = Math.max(0, Math.round(Number(cumulativeEarned) || 0));
  const autoTier = getAutoTierFromEarned(safeEarned);
  const overrideLevel = normalizeAffiliateTierOverride(manualOverrideLevel);
  if (!overrideLevel) return autoTier;
  const overrideTier = AFFILIATE_TIERS.find((t) => t.level === overrideLevel);
  if (!overrideTier) return autoTier;
  return overrideTier.level > autoTier.level ? overrideTier : autoTier;
}

export function getAffiliateTierProgress(
  cumulativeEarned: number,
  manualOverrideLevel?: AffiliateTierLevel | null
): AffiliateTierProgress {
  const safeEarned = Math.max(0, Math.round(Number(cumulativeEarned) || 0));
  const autoTier = getAutoTierFromEarned(safeEarned);
  const normalizedOverride = normalizeAffiliateTierOverride(manualOverrideLevel);
  const currentTier = resolveAffiliateTier(safeEarned, normalizedOverride);
  const isManualOverride = currentTier.level > autoTier.level;
  const nextTier =
    AFFILIATE_TIERS.find((t) => t.level === currentTier.level + 1) || null;
  const amountToNextTier = nextTier
    ? Math.max(0, nextTier.minCumulativeEarned - safeEarned)
    : 0;
  const progressPercent = nextTier
    ? Math.min(
        100,
        Math.max(0, Math.round((safeEarned / nextTier.minCumulativeEarned) * 100))
      )
    : 100;

  return {
    currentTier,
    autoTier,
    nextTier,
    cumulativeEarned: safeEarned,
    amountToNextTier,
    progressPercent,
    manualOverrideLevel: normalizedOverride,
    isManualOverride,
  };
}

export function getUserAffiliateTierProgress(
  user: AffiliateUserLike | null | undefined,
  commissions: Pick<
    AffiliateCommissionLike,
    "referrerUserId" | "commissionAmount" | "status"
  >[] = []
): AffiliateTierProgress {
  if (!user) {
    return getAffiliateTierProgress(0, null);
  }
  const cumulativeEarned = calculateCumulativeCommissionEarned(
    user.id,
    commissions
  );
  return getAffiliateTierProgress(cumulativeEarned, user.affiliateTierOverride);
}

export function calculateAffiliateCommission(
  orderType: "course" | "membership" | undefined,
  finalAmount: number,
  tierOrLevel?: AffiliateTierConfig | AffiliateTierLevel
): { rate: number; amount: number } {
  const safeAmount = Math.max(0, Math.round(Number(finalAmount) || 0));
  const resolvedTier =
    typeof tierOrLevel === "number"
      ? AFFILIATE_TIERS.find((t) => t.level === tierOrLevel) ||
        AFFILIATE_TIERS[0]
      : tierOrLevel || AFFILIATE_TIERS[0];
  const rate =
    orderType === "membership"
      ? resolvedTier.membershipRate
      : resolvedTier.courseRate;
  return {
    rate,
    amount: Math.round(safeAmount * rate),
  };
}

export function isUserAffiliateEligible(
  user: AffiliateUserLike | null | undefined,
  orders: AffiliateOrderLike[] = [],
  subscriptions: Record<string, AffiliateSubscriptionLike> = {}
): boolean {
  if (!user) return false;
  if (user.role === "admin" || user.role === "internal") return true;
  if (user.affiliateEnabled) return true;
  if (subscriptions && subscriptions[user.id]) return true;
  return (orders || []).some(
    (o) =>
      o.userId === user.id &&
      o.status === "paid" &&
      Number(o.finalAmount || 0) > 0
  );
}

export function generateReferralCode(name: string, userId: string): string {
  const ascii = String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  const prefix = (ascii.slice(0, 6) || "MEMBER").padEnd(3, "X");
  const idClean = String(userId || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  const suffix = (idClean.slice(-4) || "2026").padStart(4, "0");
  return `OHA-${prefix}${suffix}`;
}

export function maskEmail(email: string): string {
  const raw = String(email || "").trim();
  const at = raw.indexOf("@");
  if (at <= 1) return "***";
  const local = raw.slice(0, at);
  const domain = raw.slice(at);
  const shown = local.slice(0, Math.min(2, local.length));
  return `${shown}***${domain}`;
}

export function resolveReferrerForOrder<TUser extends AffiliateUserLike>(params: {
  buyer: TUser;
  explicitRefCode?: string;
  users: TUser[];
  orders: AffiliateOrderLike[];
  subscriptions: Record<string, AffiliateSubscriptionLike>;
}): TUser | null {
  const { buyer, explicitRefCode, users, orders, subscriptions } = params;
  if (!buyer) return null;

  let candidate: TUser | undefined;

  // 1. Ưu tiên người giới thiệu đã gắn trọn đời trên hồ sơ khách hàng (Recurring Membership)
  if (buyer.referredByUserId) {
    candidate = users.find((u) => u.id === buyer.referredByUserId);
  }

  // 2. Nếu chưa gắn trọn đời, tra theo mã ref từ cookie/link (?ref=CODE)
  if (!candidate && explicitRefCode) {
    const cleanCode = String(explicitRefCode).trim().toUpperCase();
    if (cleanCode) {
      candidate = users.find(
        (u) => (u.referralCode || "").trim().toUpperCase() === cleanCode
      );
    }
  }

  if (!candidate) return null;

  // 3. Chống tự giới thiệu bản thân (cùng userId hoặc cùng email)
  if (
    candidate.id === buyer.id ||
    candidate.email.trim().toLowerCase() === buyer.email.trim().toLowerCase()
  ) {
    return null;
  }

  // 4. Người giới thiệu phải đủ điều kiện Affiliate
  if (!isUserAffiliateEligible(candidate, orders, subscriptions)) {
    return null;
  }

  return candidate;
}

export function createCommissionForPaidOrder(params: {
  order: AffiliateOrderLike;
  referrer: AffiliateUserLike | null | undefined;
  existingCommissions: AffiliateCommissionLike[];
  nowMs?: number;
}): AffiliateCommissionLike | null {
  const { order, referrer, existingCommissions, nowMs = Date.now() } = params;
  if (!order || !referrer) return null;
  if (order.status !== "paid") return null;
  if (!order.orderCode) return null;

  const orderAmount = Math.max(0, Math.round(Number(order.finalAmount) || 0));
  if (orderAmount <= 0) return null;

  // Chống tự giới thiệu
  if (
    referrer.id === order.userId ||
    (order.customerEmail &&
      referrer.email.trim().toLowerCase() ===
        order.customerEmail.trim().toLowerCase())
  ) {
    return null;
  }

  // Idempotent theo orderCode
  const alreadyExists = (existingCommissions || []).some(
    (c) => c.orderCode.toUpperCase() === order.orderCode!.toUpperCase()
  );
  if (alreadyExists) return null;

  const orderType = order.orderType === "membership" ? "membership" : "course";
  const cumulativeBeforeOrder = calculateCumulativeCommissionEarned(
    referrer.id,
    existingCommissions
  );
  const referrerTier = resolveAffiliateTier(
    cumulativeBeforeOrder,
    referrer.affiliateTierOverride
  );
  const { rate, amount } = calculateAffiliateCommission(
    orderType,
    orderAmount,
    referrerTier
  );
  if (amount <= 0) return null;

  return {
    id: `aff-${order.orderCode}-${nowMs}`,
    orderCode: order.orderCode,
    orderType,
    itemTitle: order.courseTitle || "Sản phẩm Ohana Academy",
    orderAmount,
    commissionRate: rate,
    commissionAmount: amount,
    referrerTier: referrerTier.level,
    referrerUserId: referrer.id,
    referrerName: referrer.name || referrer.email,
    referrerEmail: referrer.email,
    referrerPhone: referrer.phone || "",
    referralCode:
      order.referralCode ||
      referrer.referralCode ||
      generateReferralCode(referrer.name || referrer.email, referrer.id),
    buyerUserId: order.userId,
    buyerName: order.customerName || "Học viên Ohana",
    buyerEmail: order.customerEmail || "",
    status: "pending",
    createdAt: new Date(nowMs).toISOString(),
  };
}

/**
 * Tổng hợp danh sách khách hàng F1 đã đăng ký qua link giới thiệu (?ref=...)
 * của một đối tác Affiliate, gồm đầy đủ email, SĐT (fallback từ đơn hàng) & trạng thái mua.
 */
export function collectReferredLeadsForUser(params: {
  referrerUserId: string;
  users: AffiliateUserLike[];
  orders?: AffiliateOrderLike[];
  subscriptions?: Record<string, AffiliateSubscriptionLike>;
  commissions?: Pick<
    AffiliateCommissionLike,
    "referrerUserId" | "buyerUserId" | "commissionAmount" | "status"
  >[];
  nowMs?: number;
}): ReferredLeadItem[] {
  const {
    referrerUserId,
    users = [],
    orders = [],
    subscriptions = {},
    commissions = [],
    nowMs = Date.now(),
  } = params;
  if (!referrerUserId) return [];

  const referredUsers = (users || []).filter(
    (u) => u.referredByUserId === referrerUserId && u.id !== referrerUserId
  );

  const items: ReferredLeadItem[] = referredUsers.map((u) => {
    const userOrders = (orders || [])
      .filter((o) => o.userId === u.id)
      .slice()
      .sort((a, b) => {
        const ta = a.createdAt ? Date.parse(a.createdAt) : 0;
        const tb = b.createdAt ? Date.parse(b.createdAt) : 0;
        return tb - ta;
      });

    const paidOrders = userOrders.filter(
      (o) => o.status === "paid" && Number(o.finalAmount || 0) > 0
    );
    const pendingOrders = userOrders.filter(
      (o) => o.status === "pending" && Number(o.finalAmount || 0) > 0
    );
    const totalSpent = paidOrders.reduce(
      (sum, o) => sum + Math.max(0, Math.round(Number(o.finalAmount) || 0)),
      0
    );
    const totalCommissionGenerated = (commissions || [])
      .filter(
        (c) =>
          c.referrerUserId === referrerUserId &&
          c.buyerUserId === u.id &&
          c.status !== "cancelled"
      )
      .reduce(
        (sum, c) =>
          sum + Math.max(0, Math.round(Number(c.commissionAmount) || 0)),
        0
      );

    const sub = subscriptions?.[u.id];
    const hasActiveMembership = Boolean(
      sub?.expiresAt && Date.parse(sub.expiresAt) > nowMs
    );

    const status: ReferredLeadStatus =
      paidOrders.length > 0 || hasActiveMembership
        ? "purchased"
        : pendingOrders.length > 0
          ? "pending_order"
          : "registered";

    const profilePhone = String(u.phone || "").trim();
    const orderPhone =
      userOrders
        .map((o) => String(o.customerPhone || "").trim())
        .find(Boolean) || "";
    const phone = profilePhone || orderPhone;

    const lastItemTitle =
      paidOrders[0]?.courseTitle || pendingOrders[0]?.courseTitle || undefined;

    return {
      id: u.id,
      name: String(u.name || "").trim() || u.email,
      email: u.email,
      phone,
      registeredAt: u.createdAt || "",
      status,
      ordersCount: paidOrders.length,
      pendingOrdersCount: pendingOrders.length,
      totalSpent,
      totalCommissionGenerated,
      hasActiveMembership,
      lastItemTitle,
    };
  });

  return items.sort((a, b) => {
    const ta = a.registeredAt ? Date.parse(a.registeredAt) : 0;
    const tb = b.registeredAt ? Date.parse(b.registeredAt) : 0;
    return tb - ta;
  });
}
