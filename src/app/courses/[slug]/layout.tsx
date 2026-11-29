import type { Metadata } from "next";
import { readServerDb } from "@/lib/server-db";
import { INITIAL_COURSES } from "@/lib/seed-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let course = INITIAL_COURSES.find((c) => c.slug === slug);
  try {
    const db = await readServerDb();
    course = db.courses.find((c) => c.slug === slug) || course;
  } catch {}

  if (!course) {
    return {
      title: "Chi Tiết Chương Trình Đào Tạo",
    };
  }

  const rawDesc =
    course.tagline ||
    course.subtitle
      .split(/\r?\n/)
      .map((s) => s.replace(/^[-+•\s]+/, "").trim())
      .filter(Boolean)
      .slice(0, 2)
      .join(" • ");
  const description =
    rawDesc.length > 180 ? `${rawDesc.slice(0, 177).trim()}...` : rawDesc;
  const image = course.thumbnail || "/ohana/banner_ohana_ai_academy_cyber.jpg";

  return {
    title: course.title,
    description,
    openGraph: {
      type: "article",
      locale: "vi_VN",
      url: `/courses/${course.slug}`,
      title: course.title,
      description,
      images: [
        {
          url: image,
          width: 1024,
          height: 576,
          alt: course.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: course.title,
      description,
      images: [image],
    },
  };
}

export default function CourseDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
