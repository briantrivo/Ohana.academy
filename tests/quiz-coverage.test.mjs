import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function extractCourseById(src, courseId) {
  const idx = src.indexOf(`id: "${courseId}"`);
  assert.ok(idx !== -1, `Course ${courseId} must exist in seed-data.ts`);
  const start = src.lastIndexOf("{", idx);
  let depth = 0;
  let inStr = null;
  let esc = false;
  let end = -1;
  for (let i = start; i < src.length; i++) {
    const ch = src[i];
    if (esc) {
      esc = false;
      continue;
    }
    if (inStr) {
      if (ch === "\\") esc = true;
      else if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = ch;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  assert.ok(end !== -1, `Balanced object literal expected for ${courseId}`);
  return new Function(`return (${src.slice(start, end)});`)();
}

test("every chapter across all seeded courses has a valid end-of-chapter review quiz", () => {
  const seedPath = path.resolve(process.cwd(), "src/lib/seed-data.ts");
  const src = fs.readFileSync(seedPath, "utf8");
  const courseIds = [
    "course-ohana-ai-membership-hub",
    "course-coaching-chuyen-doi-so",
    "course-ohana-ai-academy",
    "course-ai-agent-automation",
    "course-gemini-pro-ai-account",
    "course-ohana-career-partner",
    "course-free-ai-starter",
  ];

  const seenQuestionIds = new Set();
  let chapterCount = 0;

  for (const courseId of courseIds) {
    const course = extractCourseById(src, courseId);
    assert.ok(
      Array.isArray(course.chapters) && course.chapters.length > 0,
      `${courseId} must have at least one chapter`
    );

    for (const chapter of course.chapters) {
      chapterCount++;
      assert.ok(
        Array.isArray(chapter.lessons) && chapter.lessons.length > 0,
        `${courseId}/${chapter.id} must have at least one lesson`
      );
      const lastLesson = chapter.lessons[chapter.lessons.length - 1];
      assert.ok(
        Array.isArray(lastLesson.quiz) && lastLesson.quiz.length >= 1,
        `Last lesson ${lastLesson.id} of ${courseId}/${chapter.id} must include a review quiz`
      );

      for (const lesson of chapter.lessons) {
        if (!lesson.quiz) continue;
        for (const q of lesson.quiz) {
          assert.ok(q.id && !seenQuestionIds.has(q.id), `Duplicate or empty quiz question id: ${q.id}`);
          seenQuestionIds.add(q.id);
          assert.ok(q.question && q.question.trim().length > 10, `Question text too short: ${q.id}`);
          assert.ok(Array.isArray(q.options) && q.options.length === 4, `Expected 4 options for ${q.id}`);
          assert.ok(
            Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length,
            `Invalid correctIndex for ${q.id}`
          );
          assert.ok(q.explanation && q.explanation.trim().length > 10, `Missing explanation for ${q.id}`);
        }
      }
    }
  }

  assert.equal(chapterCount, 18);
  assert.ok(seenQuestionIds.size >= 40);
});
