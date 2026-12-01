import test from "node:test";
import assert from "node:assert/strict";
import {
  computeExtendedExpiry,
  isSubscriptionActive,
  getRemainingDays,
  canAccessCourseWithMembership,
  collectRecentMembershipLessons,
  getBonusMembershipDaysForCourse,
  applySubscriptionGrant,
  fulfillPaidOrderBenefits,
} from "../src/lib/membership.ts";

const FIXED_NOW = Date.parse("2026-11-28T10:00:00.000Z");

test("computeExtendedExpiry starts from now for new subscriber", () => {
  const res = computeExtendedExpiry(undefined, 30, FIXED_NOW);
  assert.equal(res.startedAt, "2026-11-28T10:00:00.000Z");
  assert.equal(res.expiresAt, "2026-12-28T10:00:00.000Z");
});

test("computeExtendedExpiry stacks days onto active future expiry without losing remaining days", () => {
  const activeUntil = "2026-12-10T10:00:00.000Z";
  const res = computeExtendedExpiry(activeUntil, 30, FIXED_NOW);
  assert.equal(res.expiresAt, "2027-01-09T10:00:00.000Z");
});

test("computeExtendedExpiry restarts from now when previous subscription already expired", () => {
  const pastExpiry = "2026-11-01T10:00:00.000Z";
  const res = computeExtendedExpiry(pastExpiry, 30, FIXED_NOW);
  assert.equal(res.expiresAt, "2026-12-28T10:00:00.000Z");
});

test("isSubscriptionActive and getRemainingDays handle active vs expired accurately", () => {
  const activeSub = {
    userId: "u1",
    planId: "plan-1m",
    planName: "Gói 1 Tháng",
    startedAt: "2026-11-28T10:00:00.000Z",
    expiresAt: "2026-12-08T10:00:00.000Z",
    updatedAt: "2026-11-28T10:00:00.000Z",
  };
  const expiredSub = {
    ...activeSub,
    expiresAt: "2026-11-27T10:00:00.000Z",
  };

  assert.equal(isSubscriptionActive(activeSub, FIXED_NOW), true);
  assert.equal(getRemainingDays(activeSub, FIXED_NOW), 10);
  assert.equal(isSubscriptionActive(expiredSub, FIXED_NOW), false);
  assert.equal(getRemainingDays(expiredSub, FIXED_NOW), 0);
});

test("canAccessCourseWithMembership isolates standalone commercial courses from membership", () => {
  const student = { id: "u1", role: "student" };
  const activeSub = {
    userId: "u1",
    planId: "plan-1m",
    planName: "Gói 1 Tháng",
    startedAt: "2026-11-28T10:00:00.000Z",
    expiresAt: "2026-12-28T10:00:00.000Z",
    updatedAt: "2026-11-28T10:00:00.000Z",
  };
  const expiredSub = {
    ...activeSub,
    expiresAt: "2026-11-20T10:00:00.000Z",
  };

  const membershipCourse = { id: "c-mem", accessType: "membership" };
  const flagship66m = { id: "c-66", accessType: "commercial", includedInMembership: false };
  const bonusCommercial = { id: "c-bonus", accessType: "commercial", includedInMembership: true };

  // Active member accesses membership courses and opted-in commercial courses, NOT standalone 6.6M course
  assert.equal(canAccessCourseWithMembership(membershipCourse, student, [], activeSub, FIXED_NOW), true);
  assert.equal(canAccessCourseWithMembership(bonusCommercial, student, [], activeSub, FIXED_NOW), true);
  assert.equal(canAccessCourseWithMembership(flagship66m, student, [], activeSub, FIXED_NOW), false);

  // Expired member loses membership access, but keeps lifetime purchased commercial course
  assert.equal(canAccessCourseWithMembership(membershipCourse, student, [], expiredSub, FIXED_NOW), false);
  assert.equal(canAccessCourseWithMembership(flagship66m, student, ["c-66"], expiredSub, FIXED_NOW), true);
});

test("collectRecentMembershipLessons returns newest updated lessons first", () => {
  const courses = [
    {
      id: "c-mem",
      slug: "kho-membership",
      title: "Kho Bài Học AI Cập Nhật",
      accessType: "membership",
      chapters: [
        {
          id: "ch1",
          title: "Tháng 11/2026",
          lessons: [
            { id: "l1", title: "Bài cũ", duration: "10:00", videoUrl: "u1", summary: "s1", publishedAt: "2026-11-10T08:00:00.000Z" },
            { id: "l2", title: "Bài mới nhất", duration: "15:00", videoUrl: "u2", summary: "s2", publishedAt: "2026-11-28T09:00:00.000Z" },
          ],
        },
      ],
    },
    {
      id: "c-66",
      slug: "khoa-le",
      title: "Khóa Lẻ 6.6tr",
      accessType: "commercial",
      includedInMembership: false,
      chapters: [
        {
          id: "ch2",
          title: "Buổi 1",
          lessons: [
            { id: "l3", title: "Không thuộc membership", duration: "20:00", videoUrl: "u3", summary: "s3", publishedAt: "2026-11-29T09:00:00.000Z" },
          ],
        },
      ],
    },
  ];

  const feed = collectRecentMembershipLessons(courses, 10);
  assert.equal(feed.length, 2);
  assert.equal(feed[0].lesson.id, "l2");
  assert.equal(feed[1].lesson.id, "l1");
});

test("course-ai-agent-automation grants 30 days bonus Membership idempotently and stacks onto active VIP", () => {
  assert.equal(getBonusMembershipDaysForCourse("course-ai-agent-automation"), 30);
  assert.equal(getBonusMembershipDaysForCourse("xay-dung-doi-quan-ai-agent-da-kenh"), 30);
  assert.equal(getBonusMembershipDaysForCourse("course-gemini-pro-ai-account"), 30);
  assert.equal(getBonusMembershipDaysForCourse("tai-khoan-su-dung-va-van-hanh-ai-agent"), 30);
  assert.equal(getBonusMembershipDaysForCourse("course-ohana-ai-academy"), 0);

  // 1. New buyer with no prior subscription -> gets 30 days Membership
  const subs = {};
  const granted = applySubscriptionGrant({
    subscriptions: subs,
    userId: "u-new",
    durationDays: 30,
    planId: "plan-monthly",
    planName: "Gói Hội Viên 1 Tháng (Tặng kèm khóa 5 AI Agent)",
    orderCode: "OHANA900001",
    preserveActivePlan: true,
    nowMs: FIXED_NOW,
  });
  assert.equal(granted.expiresAt, "2026-12-28T10:00:00.000Z");
  assert.equal(subs["u-new"].lastOrderCode, "OHANA900001");

  // Re-running with the same orderCode is idempotent (must NOT add another 30 days)
  const dupGrant = applySubscriptionGrant({
    subscriptions: subs,
    userId: "u-new",
    durationDays: 30,
    planId: "plan-monthly",
    planName: "Gói Hội Viên 1 Tháng (Tặng kèm khóa 5 AI Agent)",
    orderCode: "OHANA900001",
    preserveActivePlan: true,
    nowMs: FIXED_NOW + 60_000,
  });
  assert.equal(dupGrant.expiresAt, "2026-12-28T10:00:00.000Z");

  // 2. Existing active VIP member -> stacks +30 days while keeping existing VIP plan name
  const subsVip = {
    "u-vip": {
      userId: "u-vip",
      planId: "plan-yearly",
      planName: "Gói Hội Viên VIP 12 Tháng",
      startedAt: "2026-11-01T10:00:00.000Z",
      expiresAt: "2027-01-10T10:00:00.000Z",
      lastOrderCode: "OHANA800001",
      updatedAt: "2026-11-01T10:00:00.000Z",
    },
  };
  const stacked = applySubscriptionGrant({
    subscriptions: subsVip,
    userId: "u-vip",
    durationDays: 30,
    planId: "plan-monthly",
    planName: "Gói Hội Viên 1 Tháng (Tặng kèm khóa 5 AI Agent)",
    orderCode: "OHANA900002",
    preserveActivePlan: true,
    nowMs: FIXED_NOW,
  });
  assert.equal(stacked.expiresAt, "2027-02-09T10:00:00.000Z");
  assert.equal(stacked.planName, "Gói Hội Viên VIP 12 Tháng");
  assert.equal(stacked.planId, "plan-yearly");
});

test("fulfillPaidOrderBenefits unlocks course AND activates 30-day VIP only for course-ai-agent-automation", () => {
  const courses = [
    { id: "course-ai-agent-automation", studentsCount: 10 },
    { id: "course-ohana-ai-academy", studentsCount: 20 },
  ];
  const enrollments = {};
  const subscriptions = {};

  // Paying regular course only enrolls course (no free VIP)
  const rRegular = fulfillPaidOrderBenefits({
    order: {
      orderCode: "OHANA910001",
      orderType: "course",
      courseId: "course-ohana-ai-academy",
      courseSlug: "ohana-ai-academy-thuc-chien",
      courseTitle: "OHANA AI ACADEMY",
      userId: "u-1",
    },
    courses,
    enrollments,
    subscriptions,
    nowMs: FIXED_NOW,
  });
  assert.equal(rRegular.bonusMembershipGranted, false);
  assert.deepEqual(enrollments["u-1"], ["course-ohana-ai-academy"]);
  assert.equal(subscriptions["u-1"], undefined);

  // Paying 5 AI Agent unlocks course AND activates 30-day VIP immediately
  const rBonus = fulfillPaidOrderBenefits({
    order: {
      orderCode: "OHANA910002",
      orderType: "course",
      courseId: "course-ai-agent-automation",
      courseSlug: "xay-dung-doi-quan-ai-agent-da-kenh",
      courseTitle: "XÂY DỰNG 5 AI AGENT",
      userId: "u-2",
    },
    courses,
    enrollments,
    subscriptions,
    nowMs: FIXED_NOW,
  });
  assert.equal(rBonus.bonusMembershipGranted, true);
  assert.deepEqual(enrollments["u-2"], ["course-ai-agent-automation"]);
  assert.equal(courses[0].studentsCount, 11);
  assert.equal(isSubscriptionActive(subscriptions["u-2"], FIXED_NOW), true);
  assert.equal(getRemainingDays(subscriptions["u-2"], FIXED_NOW), 30);
});

test("25M annual Coaching package is isolated from ordinary 299k membership and grants 365-day VIP on purchase", () => {
  const ordinaryMember = { id: "u-299k", role: "student" };
  const ordinarySub = {
    userId: "u-299k",
    planId: "plan-monthly",
    planName: "Gói Hội Viên 1 Tháng",
    startedAt: "2026-11-28T10:00:00.000Z",
    expiresAt: "2026-12-28T10:00:00.000Z",
    updatedAt: "2026-11-28T10:00:00.000Z",
  };
  const coachingCourse = {
    id: "course-coaching-chuyen-doi-so",
    accessType: "membership",
    includedInMembership: false,
    price: 25_000_000,
    studentsCount: 12,
  };
  const regularMembershipCourse = {
    id: "course-ohana-ai-membership-hub",
    accessType: "membership",
    includedInMembership: true,
    price: 0,
    studentsCount: 128,
  };

  // Ordinary 299k/month member accesses regular hub, NOT 25M Coaching
  assert.equal(
    canAccessCourseWithMembership(regularMembershipCourse, ordinaryMember, [], ordinarySub, FIXED_NOW),
    true
  );
  assert.equal(
    canAccessCourseWithMembership(coachingCourse, ordinaryMember, [], ordinarySub, FIXED_NOW),
    false
  );

  // Buying 25M Coaching grants BOTH Coaching enrollment AND 365 days VIP Membership
  assert.equal(getBonusMembershipDaysForCourse("course-coaching-chuyen-doi-so"), 365);
  const enrollments = {};
  const subscriptions = {};
  const res = fulfillPaidOrderBenefits({
    order: {
      orderCode: "OHANA925000",
      orderType: "course",
      courseId: "course-coaching-chuyen-doi-so",
      courseSlug: "coaching-chuyen-doi-so-ai",
      courseTitle: "COACHING CHUYỂN ĐỔI SỐ",
      userId: "u-coach",
    },
    courses: [coachingCourse],
    enrollments,
    subscriptions,
    nowMs: FIXED_NOW,
  });

  assert.equal(res.bonusMembershipGranted, true);
  assert.deepEqual(enrollments["u-coach"], ["course-coaching-chuyen-doi-so"]);
  assert.equal(getRemainingDays(subscriptions["u-coach"], FIXED_NOW), 365);
  assert.equal(
    canAccessCourseWithMembership(
      coachingCourse,
      { id: "u-coach", role: "student" },
      enrollments["u-coach"],
      subscriptions["u-coach"],
      FIXED_NOW
    ),
    true
  );
  assert.equal(
    canAccessCourseWithMembership(
      regularMembershipCourse,
      { id: "u-coach", role: "student" },
      enrollments["u-coach"],
      subscriptions["u-coach"],
      FIXED_NOW
    ),
    true
  );
});
