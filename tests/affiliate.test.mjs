import test from "node:test";
import assert from "node:assert/strict";
import {
  AFFILIATE_RATE_COURSE,
  AFFILIATE_RATE_MEMBERSHIP,
  AFFILIATE_TIERS,
  calculateAffiliateCommission,
  calculateCumulativeCommissionEarned,
  resolveAffiliateTier,
  getAffiliateTierProgress,
  isUserAffiliateEligible,
  generateReferralCode,
  resolveReferrerForOrder,
  createCommissionForPaidOrder,
  collectReferredLeadsForUser,
} from "../src/lib/affiliate.ts";

const FIXED_NOW = Date.parse("2026-11-28T17:30:00.000Z");

test("calculateAffiliateCommission applies 10% for commercial courses and 20% for membership", () => {
  assert.equal(AFFILIATE_RATE_COURSE, 0.1);
  assert.equal(AFFILIATE_RATE_MEMBERSHIP, 0.2);

  assert.deepEqual(calculateAffiliateCommission("course", 6600000), {
    rate: 0.1,
    amount: 660000,
  });
  assert.deepEqual(calculateAffiliateCommission("course", 6100000), {
    rate: 0.1,
    amount: 610000,
  });
  assert.deepEqual(calculateAffiliateCommission("membership", 299000), {
    rate: 0.2,
    amount: 59800,
  });
  assert.deepEqual(calculateAffiliateCommission("membership", 790000), {
    rate: 0.2,
    amount: 158000,
  });
  assert.deepEqual(calculateAffiliateCommission("membership", 2490000), {
    rate: 0.2,
    amount: 498000,
  });
  assert.deepEqual(calculateAffiliateCommission("course", 0), {
    rate: 0.1,
    amount: 0,
  });
  assert.deepEqual(calculateAffiliateCommission("course", 499000), {
    rate: 0.1,
    amount: 49900,
  });
  assert.deepEqual(calculateAffiliateCommission("course", 500000), {
    rate: 0.1,
    amount: 50000,
  });
});

test("isUserAffiliateEligible unlocks only for buyers, members, internal/admin, or admin-granted CTV", () => {
  const freeStudent = { id: "u-free", role: "student", email: "free@gmail.com" };
  const paidBuyer = { id: "u-buyer", role: "student", email: "buyer@gmail.com" };
  const memberUser = { id: "u-mem", role: "student", email: "mem@gmail.com" };
  const grantedCtv = { id: "u-ctv", role: "student", email: "ctv@gmail.com", affiliateEnabled: true };
  const internalStaff = { id: "u-in", role: "internal", email: "in@ohana.vn" };
  const admin = { id: "u-adm", role: "admin", email: "admin@ohana.vn" };

  const orders = [
    { userId: "u-buyer", status: "paid", finalAmount: 6600000 },
    { userId: "u-free", status: "pending", finalAmount: 6600000 },
  ];
  const subscriptions = {
    "u-mem": { userId: "u-mem", expiresAt: "2026-12-28T00:00:00.000Z" },
  };

  assert.equal(isUserAffiliateEligible(freeStudent, orders, subscriptions), false);
  assert.equal(isUserAffiliateEligible(paidBuyer, orders, subscriptions), true);
  assert.equal(isUserAffiliateEligible(memberUser, orders, subscriptions), true);
  assert.equal(isUserAffiliateEligible(grantedCtv, orders, subscriptions), true);
  assert.equal(isUserAffiliateEligible(internalStaff, orders, subscriptions), true);
  assert.equal(isUserAffiliateEligible(admin, orders, subscriptions), true);
});

test("generateReferralCode creates clean ASCII uppercase code without Vietnamese accents", () => {
  const code = generateReferralCode("Võ Quốc Trí", "user-123456789");
  assert.match(code, /^OHA-[A-Z0-9]{4,14}$/);
});

test("resolveReferrerForOrder supports lifetime attribution and blocks self-referral", () => {
  const referrer = {
    id: "u-ref",
    name: "Nguyễn Đối Tác",
    email: "partner@gmail.com",
    role: "student",
    referralCode: "OHA-PARTNER1",
    affiliateEnabled: true,
  };
  const buyerNew = {
    id: "u-buyer-1",
    name: "Khách Mới",
    email: "buyer1@gmail.com",
    role: "student",
  };
  const buyerReturning = {
    id: "u-buyer-2",
    name: "Khách Gia Hạn",
    email: "buyer2@gmail.com",
    role: "student",
    referredByUserId: "u-ref",
  };
  const users = [referrer, buyerNew, buyerReturning];

  // First purchase via cookie code
  const r1 = resolveReferrerForOrder({
    buyer: buyerNew,
    explicitRefCode: "oha-partner1",
    users,
    orders: [],
    subscriptions: {},
  });
  assert.equal(r1?.id, "u-ref");

  // Recurring renewal without cookie still credits original referrer (lifetime)
  const r2 = resolveReferrerForOrder({
    buyer: buyerReturning,
    explicitRefCode: "",
    users,
    orders: [],
    subscriptions: {},
  });
  assert.equal(r2?.id, "u-ref");

  // Self-referral strictly blocked
  const rSelf = resolveReferrerForOrder({
    buyer: referrer,
    explicitRefCode: "OHA-PARTNER1",
    users,
    orders: [],
    subscriptions: {},
  });
  assert.equal(rSelf, null);
});

test("createCommissionForPaidOrder calculates accurately and is idempotent per orderCode", () => {
  const referrer = {
    id: "u-ref",
    name: "Nguyễn Đối Tác",
    email: "partner@gmail.com",
    phone: "0909111222",
    role: "student",
    referralCode: "OHA-PARTNER1",
    affiliateEnabled: true,
  };
  const memOrder = {
    orderCode: "OHANA555111",
    orderType: "membership",
    courseTitle: "Gói Hội Viên 3 Tháng (90 ngày)",
    userId: "u-buyer",
    customerName: "Trần Khách Hàng",
    customerEmail: "khach@gmail.com",
    finalAmount: 790000,
    status: "paid",
    referrerUserId: "u-ref",
    referralCode: "OHA-PARTNER1",
  };

  const c1 = createCommissionForPaidOrder({
    order: memOrder,
    referrer,
    existingCommissions: [],
    nowMs: FIXED_NOW,
  });
  assert.ok(c1);
  assert.equal(c1.commissionRate, 0.2);
  assert.equal(c1.commissionAmount, 158000);
  assert.equal(c1.status, "pending");

  // Duplicate webhook call for same orderCode must NOT duplicate commission
  const cDup = createCommissionForPaidOrder({
    order: memOrder,
    referrer,
    existingCommissions: [c1],
    nowMs: FIXED_NOW,
  });
  assert.equal(cDup, null);

  // Unpaid order creates no commission
  const cUnpaid = createCommissionForPaidOrder({
    order: { ...memOrder, orderCode: "OHANA555112", status: "pending" },
    referrer,
    existingCommissions: [],
    nowMs: FIXED_NOW,
  });
  assert.equal(cUnpaid, null);
});

test("resolveAffiliateTier promotes immediately at exact 2M and 10M thresholds (1 -> 2 -> 3 Sao)", () => {
  assert.equal(AFFILIATE_TIERS.length, 3);

  // Under 2M -> 1 Sao (10% / 20%)
  const t1Zero = resolveAffiliateTier(0);
  assert.equal(t1Zero.level, 1);
  assert.equal(t1Zero.courseRate, 0.1);
  assert.equal(t1Zero.membershipRate, 0.2);

  const t1Max = resolveAffiliateTier(1_999_999);
  assert.equal(t1Max.level, 1);

  // Exact 2.000.000đ -> 2 Sao (13% / 25%) immediately
  const t2Exact = resolveAffiliateTier(2_000_000);
  assert.equal(t2Exact.level, 2);
  assert.equal(t2Exact.courseRate, 0.13);
  assert.equal(t2Exact.membershipRate, 0.25);

  const t2Mid = resolveAffiliateTier(9_999_999);
  assert.equal(t2Mid.level, 2);

  // Exact 10.000.000đ -> 3 Sao (16% / 30%) immediately
  const t3Exact = resolveAffiliateTier(10_000_000);
  assert.equal(t3Exact.level, 3);
  assert.equal(t3Exact.courseRate, 0.16);
  assert.equal(t3Exact.membershipRate, 0.3);

  assert.deepEqual(calculateAffiliateCommission("course", 500000, t2Exact), {
    rate: 0.13,
    amount: 65000,
  });
  assert.deepEqual(calculateAffiliateCommission("membership", 299000, t2Exact), {
    rate: 0.25,
    amount: 74750,
  });
  assert.deepEqual(calculateAffiliateCommission("course", 6600000, t3Exact), {
    rate: 0.16,
    amount: 1056000,
  });
  assert.deepEqual(calculateAffiliateCommission("membership", 2490000, t3Exact), {
    rate: 0.3,
    amount: 747000,
  });
});

test("calculateCumulativeCommissionEarned counts pending + paid and excludes cancelled & other users", () => {
  const commissions = [
    { referrerUserId: "u-ref", commissionAmount: 1_200_000, status: "paid" },
    { referrerUserId: "u-ref", commissionAmount: 800_000, status: "pending" },
    { referrerUserId: "u-ref", commissionAmount: 5_000_000, status: "cancelled" },
    { referrerUserId: "u-other", commissionAmount: 9_000_000, status: "paid" },
  ];
  // 1.2M + 800k = 2.0M exactly -> hits 2 Sao immediately without waiting for admin payout
  const earned = calculateCumulativeCommissionEarned("u-ref", commissions);
  assert.equal(earned, 2_000_000);
  assert.equal(resolveAffiliateTier(earned).level, 2);

  // If pending 800k gets cancelled, earned drops back below 2M -> reverts to 1 Sao
  const afterCancel = [
    { referrerUserId: "u-ref", commissionAmount: 1_200_000, status: "paid" },
    { referrerUserId: "u-ref", commissionAmount: 800_000, status: "cancelled" },
  ];
  assert.equal(calculateCumulativeCommissionEarned("u-ref", afterCancel), 1_200_000);
  assert.equal(resolveAffiliateTier(1_200_000).level, 1);
});

test("createCommissionForPaidOrder applies prospective tier rates on subsequent orders (no retroactive mutation)", () => {
  const referrer = {
    id: "u-ref",
    name: "Leader Toàn Quốc",
    email: "leader@ohana.vn",
    phone: "0909888777",
    role: "student",
    referralCode: "OHA-LEADER",
    affiliateEnabled: true,
  };

  // Previous commissions total 1.900.000đ -> currently 1 Sao
  const history = [
    {
      id: "aff-prev-1",
      orderCode: "OHANA100001",
      orderType: "course",
      itemTitle: "Khóa 1",
      orderAmount: 6600000,
      commissionRate: 0.1,
      commissionAmount: 660000,
      referrerUserId: "u-ref",
      referrerName: referrer.name,
      referrerEmail: referrer.email,
      referrerPhone: referrer.phone,
      referralCode: referrer.referralCode,
      buyerUserId: "u-b1",
      buyerName: "B1",
      buyerEmail: "b1@gmail.com",
      status: "paid",
      createdAt: "2026-11-28T00:00:00.000Z",
    },
    {
      id: "aff-prev-2",
      orderCode: "OHANA100002",
      orderType: "course",
      itemTitle: "Khóa 2",
      orderAmount: 12400000,
      commissionRate: 0.1,
      commissionAmount: 1240000,
      referrerUserId: "u-ref",
      referrerName: referrer.name,
      referrerEmail: referrer.email,
      referrerPhone: referrer.phone,
      referralCode: referrer.referralCode,
      buyerUserId: "u-b2",
      buyerName: "B2",
      buyerEmail: "b2@gmail.com",
      status: "pending",
      createdAt: "2026-11-28T01:00:00.000Z",
    },
  ];

  // Order crossing 2M: before order cumulative = 1.9M (1 Sao) -> still calculates 10% (50.000đ? no use 6.6M -> 660k, pushing cumulative to 2.56M)
  const crossingOrder = {
    orderCode: "OHANA100003",
    orderType: "course",
    courseTitle: "OHANA AI ACADEMY",
    userId: "u-b3",
    customerName: "Khách 3",
    customerEmail: "b3@gmail.com",
    finalAmount: 6600000,
    status: "paid",
  };
  const commCrossing = createCommissionForPaidOrder({
    order: crossingOrder,
    referrer,
    existingCommissions: history,
    nowMs: FIXED_NOW,
  });
  assert.ok(commCrossing);
  assert.equal(commCrossing.referrerTier, 1);
  assert.equal(commCrossing.commissionRate, 0.1);
  assert.equal(commCrossing.commissionAmount, 660000);

  // Subsequent order now sees cumulative = 2.560.000đ -> auto upgraded to 2 Sao (13% / 25%)!
  const updatedHistory = [commCrossing, ...history];
  const nextMembershipOrder = {
    orderCode: "OHANA100004",
    orderType: "membership",
    courseTitle: "Hội Viên 1 Năm",
    userId: "u-b4",
    customerName: "Khách 4",
    customerEmail: "b4@gmail.com",
    finalAmount: 2490000,
    status: "paid",
  };
  const commTier2 = createCommissionForPaidOrder({
    order: nextMembershipOrder,
    referrer,
    existingCommissions: updatedHistory,
    nowMs: FIXED_NOW + 1000,
  });
  assert.ok(commTier2);
  assert.equal(commTier2.referrerTier, 2);
  assert.equal(commTier2.commissionRate, 0.25);
  assert.equal(commTier2.commissionAmount, 622500);

  // Admin manual override to 3 Sao accelerates even before 10M cumulative
  const boostedReferrer = { ...referrer, affiliateTierOverride: 3 };
  const nextCourseOrder = {
    orderCode: "OHANA100005",
    orderType: "course",
    courseTitle: "TÀI KHOẢN GEMINI PRO",
    userId: "u-b5",
    customerName: "Khách 5",
    customerEmail: "b5@gmail.com",
    finalAmount: 500000,
    status: "paid",
  };
  const commTier3Override = createCommissionForPaidOrder({
    order: nextCourseOrder,
    referrer: boostedReferrer,
    existingCommissions: updatedHistory,
    nowMs: FIXED_NOW + 2000,
  });
  assert.ok(commTier3Override);
  assert.equal(commTier3Override.referrerTier, 3);
  assert.equal(commTier3Override.commissionRate, 0.16);
  assert.equal(commTier3Override.commissionAmount, 80000);
});

test("getAffiliateTierProgress reports accurate milestones, overrides, and natural upgrade above override", () => {
  const p1 = getAffiliateTierProgress(1_000_000, null);
  assert.equal(p1.currentTier.level, 1);
  assert.equal(p1.nextTier?.level, 2);
  assert.equal(p1.amountToNextTier, 1_000_000);
  assert.equal(p1.progressPercent, 50);
  assert.equal(p1.isManualOverride, false);

  // Admin overrides user with 500k earned to 2 Sao -> still shows 9.5M away from natural 3 Sao
  const pOverride2 = getAffiliateTierProgress(500_000, 2);
  assert.equal(pOverride2.currentTier.level, 2);
  assert.equal(pOverride2.autoTier.level, 1);
  assert.equal(pOverride2.isManualOverride, true);
  assert.equal(pOverride2.nextTier?.level, 3);
  assert.equal(pOverride2.amountToNextTier, 9_500_000);

  // If user with override=2 reaches 10.5M earned, natural 3 Sao supersedes override=2
  const pNatural3 = getAffiliateTierProgress(10_500_000, 2);
  assert.equal(pNatural3.currentTier.level, 3);
  assert.equal(pNatural3.autoTier.level, 3);
  assert.equal(pNatural3.isManualOverride, false);
  assert.equal(pNatural3.nextTier, null);
  assert.equal(pNatural3.amountToNextTier, 0);
  assert.equal(pNatural3.progressPercent, 100);
});

test("collectReferredLeadsForUser returns F1 leads with full email/phone, fallback order phone, and conversion status", () => {
  const users = [
    {
      id: "u-ref",
      name: "CTV Chính",
      email: "ctv@ohana.vn",
      phone: "0909000111",
      role: "student",
      referredByUserId: "u-ref", // self must not appear
      createdAt: "2026-11-20T00:00:00.000Z",
    },
    {
      id: "u-lead-reg",
      name: "Nguyễn Mới Đăng Ký",
      email: "lead1@gmail.com",
      phone: "0912345678",
      role: "student",
      referredByUserId: "u-ref",
      createdAt: "2026-11-29T10:00:00.000Z",
    },
    {
      id: "u-lead-pending",
      name: "Trần Chờ Thanh Toán",
      email: "lead2@gmail.com",
      phone: "", // missing on profile, should fallback from pending order customerPhone
      role: "student",
      referredByUserId: "u-ref",
      createdAt: "2026-11-28T10:00:00.000Z",
    },
    {
      id: "u-lead-buyer",
      name: "Lê Đã Mua Khóa",
      email: "buyer3@gmail.com",
      phone: "0988777666",
      role: "student",
      referredByUserId: "u-ref",
      createdAt: "2026-11-27T10:00:00.000Z",
    },
    {
      id: "u-other-ctv-lead",
      name: "Khách Người Khác",
      email: "other@gmail.com",
      phone: "0977111222",
      role: "student",
      referredByUserId: "u-someone-else",
      createdAt: "2026-11-29T12:00:00.000Z",
    },
  ];

  const orders = [
    {
      orderCode: "OHANA700001",
      orderType: "course",
      courseTitle: "XÂY DỰNG 5 AI AGENT 24/7",
      userId: "u-lead-pending",
      customerPhone: "0933444555",
      finalAmount: 499000,
      status: "pending",
      createdAt: "2026-11-28T11:00:00.000Z",
    },
    {
      orderCode: "OHANA700002",
      orderType: "membership",
      courseTitle: "Gói Hội Viên 1 Năm",
      userId: "u-lead-buyer",
      customerPhone: "0988777666",
      finalAmount: 2490000,
      status: "paid",
      createdAt: "2026-11-27T12:00:00.000Z",
    },
  ];

  const subscriptions = {
    "u-lead-buyer": {
      userId: "u-lead-buyer",
      expiresAt: "2027-11-27T00:00:00.000Z",
    },
  };

  const commissions = [
    {
      id: "aff-1",
      orderCode: "OHANA700002",
      orderType: "membership",
      itemTitle: "Gói Hội Viên 1 Năm",
      orderAmount: 2490000,
      commissionRate: 0.2,
      commissionAmount: 498000,
      referrerUserId: "u-ref",
      buyerUserId: "u-lead-buyer",
      status: "paid",
      createdAt: "2026-11-27T12:05:00.000Z",
    },
    {
      id: "aff-cancelled",
      orderCode: "OHANA700003",
      orderType: "course",
      itemTitle: "Hủy",
      orderAmount: 500000,
      commissionRate: 0.1,
      commissionAmount: 50000,
      referrerUserId: "u-ref",
      buyerUserId: "u-lead-buyer",
      status: "cancelled",
      createdAt: "2026-11-27T13:00:00.000Z",
    },
  ];

  const leads = collectReferredLeadsForUser({
    referrerUserId: "u-ref",
    users,
    orders,
    subscriptions,
    commissions,
    nowMs: FIXED_NOW,
  });

  // Should contain exactly 3 leads belonging to u-ref, sorted newest registered first
  assert.equal(leads.length, 3);
  assert.deepEqual(
    leads.map((l) => l.id),
    ["u-lead-reg", "u-lead-pending", "u-lead-buyer"]
  );

  // Registered only
  assert.equal(leads[0].email, "lead1@gmail.com");
  assert.equal(leads[0].phone, "0912345678");
  assert.equal(leads[0].status, "registered");
  assert.equal(leads[0].ordersCount, 0);

  // Pending order with phone fallback from order
  assert.equal(leads[1].email, "lead2@gmail.com");
  assert.equal(leads[1].phone, "0933444555");
  assert.equal(leads[1].status, "pending_order");
  assert.equal(leads[1].pendingOrdersCount, 1);
  assert.equal(leads[1].lastItemTitle, "XÂY DỰNG 5 AI AGENT 24/7");

  // Purchased buyer with active membership and valid commission total (cancelled excluded)
  assert.equal(leads[2].email, "buyer3@gmail.com");
  assert.equal(leads[2].phone, "0988777666");
  assert.equal(leads[2].status, "purchased");
  assert.equal(leads[2].hasActiveMembership, true);
  assert.equal(leads[2].ordersCount, 1);
  assert.equal(leads[2].totalSpent, 2490000);
  assert.equal(leads[2].totalCommissionGenerated, 498000);
});
