"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Download,
  ExternalLink,
  FileText,
  FolderDown,
  Link2,
  Lock,
  Trash2,
  Upload,
} from "lucide-react";
import { useLMS } from "@/context/LMSContext";
import { Course, CourseResource } from "@/types/lms";

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileBadge(res: CourseResource): { label: string; cls: string } {
  const name = (res.fileName || res.title || "").toLowerCase();
  if (name.endsWith(".docx") || name.endsWith(".doc") || name.includes("word")) {
    return {
      label: "WORD",
      cls: "bg-blue-500/20 text-blue-300 border-blue-400/40",
    };
  }
  if (name.endsWith(".pdf")) {
    return {
      label: "PDF",
      cls: "bg-rose-500/20 text-rose-300 border-rose-400/40",
    };
  }
  if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
    return {
      label: "EXCEL",
      cls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
    };
  }
  if (name.endsWith(".zip") || name.endsWith(".rar")) {
    return {
      label: "ZIP",
      cls: "bg-amber-500/20 text-amber-300 border-amber-400/40",
    };
  }
  if (res.url?.startsWith("http")) {
    return {
      label: "LINK",
      cls: "bg-purple-500/20 text-purple-300 border-purple-400/40",
    };
  }
  return {
    label: "FILE",
    cls: "bg-cyan-500/20 text-cyan-300 border-cyan-400/40",
  };
}

export function CourseResourcesSection({
  course,
  unlocked,
  showWhenEmpty = false,
}: {
  course: Course;
  unlocked: boolean;
  showWhenEmpty?: boolean;
}) {
  const { user, setDbState } = useLMS();
  const isAdmin = user?.role === "admin";
  const canDownload = unlocked || course.accessType === "free" || isAdmin;
  const resources = course.resources || [];

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [attachMode, setAttachMode] = useState<"file" | "link">("file");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [docTitle, setDocTitle] = useState("");
  const [docUrl, setDocUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  if (!isAdmin && resources.length === 0 && !showWhenEmpty) {
    return null;
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    setFeedback(null);

    try {
      let res: Response;
      if (attachMode === "file") {
        if (!selectedFile) {
          setFeedback({
            ok: false,
            text: "Vui lòng chọn File Word (.docx/.doc) hoặc tài liệu từ máy tính.",
          });
          setUploading(false);
          return;
        }
        const fd = new FormData();
        fd.append("file", selectedFile);
        fd.append("courseId", course.id);
        fd.append("lessonId", "__course__");
        fd.append("title", docTitle.trim() || selectedFile.name);
        res = await fetch("/api/resources/upload", {
          method: "POST",
          body: fd,
        });
      } else {
        if (!docTitle.trim() || !docUrl.trim()) {
          setFeedback({
            ok: false,
            text: "Vui lòng nhập đầy đủ Tên tài liệu và Đường dẫn.",
          });
          setUploading(false);
          return;
        }
        res = await fetch("/api/resources/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            courseId: course.id,
            lessonId: "__course__",
            title: docTitle.trim(),
            url: docUrl.trim(),
          }),
        });
      }

      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          ok: false,
          text: data.error || "Không thể tải tài liệu lên hệ thống.",
        });
      } else {
        if (data.db) setDbState(data.db);
        setSelectedFile(null);
        setDocTitle("");
        setDocUrl("");
        if (fileInputRef.current) fileInputRef.current.value = "";
        setFeedback({
          ok: true,
          text: "✓ Đã tải lên tài liệu thành công! Học viên đã mở khóa có thể tải xuống ngay.",
        });
      }
    } catch (err) {
      setFeedback({ ok: false, text: "Lỗi kết nối: " + String(err) });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (index: number) => {
    setFeedback(null);
    const res = await fetch(
      `/api/resources/upload?courseId=${encodeURIComponent(
        course.id
      )}&lessonId=__course__&index=${index}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (res.ok && data.db) {
      setDbState(data.db);
      setFeedback({ ok: true, text: "Đã xóa tài liệu khỏi khóa học." });
    } else {
      setFeedback({ ok: false, text: data.error || "Không thể xóa tài liệu." });
    }
  };

  return (
    <section
      id="course-resources"
      className="glow-card rounded-2xl p-6 space-y-4 border border-cyan-500/25"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <FolderDown className="w-5 h-5 text-cyan-400" />
          Tài Liệu Khóa Học &amp; File Tải Xuống (Word / PDF)
        </h2>
        <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold">
          {resources.length > 0
            ? `${resources.length} tệp đính kèm`
            : "Sẵn sàng tải xuống"}
        </span>
      </div>

      {resources.length > 0 ? (
        <div className="space-y-2.5">
          {resources.map((item, idx) => {
            const badge = getFileBadge(item);
            const isStored = item.url?.startsWith("/api/resources/file/");
            const isExternal = item.url?.startsWith("http");
            return (
              <div
                key={`${item.title}-${idx}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/75 border border-slate-800 hover:border-cyan-500/35 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-blue-500/15 border border-blue-400/30 shrink-0">
                    <FileText className="w-4 h-4 text-blue-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-1.5 py-0.5 rounded border text-[10px] font-extrabold tracking-wide ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-white break-words">
                        {item.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap items-center gap-2">
                      {item.fileName && <span>{item.fileName}</span>}
                      {item.fileSize ? (
                        <span>• {formatBytes(item.fileSize)}</span>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {canDownload ? (
                    isStored ? (
                      <a
                        href={item.url}
                        download={item.fileName || true}
                        className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Tải Xuống
                      </a>
                    ) : isExternal ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/35 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Mở Tài Liệu
                      </a>
                    ) : null
                  ) : (
                    <Link
                      href={
                        course.accessType === "commercial"
                          ? `/checkout/${course.slug}`
                          : `/login?next=${encodeURIComponent(
                              `/courses/${course.slug}`
                            )}`
                      }
                      className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/35 text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      Mở khóa để tải
                    </Link>
                  )}

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => handleDelete(idx)}
                      aria-label={`Xóa tài liệu ${item.title}`}
                      className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-slate-900/60 border border-dashed border-slate-700/80 flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-300 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <div className="font-semibold text-white">
              Kho Tài Liệu Word (.docx) &amp; Quà Tặng Thực Hành Khóa Học
            </div>
            <p className="text-slate-400 text-xs mt-1">
              {isAdmin
                ? "Quản trị viên chọn File Word (.docx / .doc) ngay khung bên dưới để đính kèm cho học viên đã mở khóa tải xuống trực tiếp."
                : "File tài liệu Word hướng dẫn chi tiết và bộ công cụ thực hành sẽ hiển thị ngay tại đây để học viên đã mở khóa tải xuống trực tiếp."}
            </p>
          </div>
        </div>
      )}

      {isAdmin && (
        <form
          onSubmit={handleUpload}
          className="pt-4 border-t border-slate-800 space-y-3"
        >
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" />
              Quản trị viên: Tải File Word (.docx/.doc), PDF hoặc gắn link tài liệu
            </span>

            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setAttachMode("file")}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  attachMode === "file"
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Tải File từ máy
              </button>
              <button
                type="button"
                onClick={() => setAttachMode("link")}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                  attachMode === "link"
                    ? "bg-purple-500/20 text-purple-300"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Dán link ngoài
              </button>
            </div>
          </div>

          {attachMode === "file" ? (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <div className="sm:col-span-5">
                <input
                  ref={fileInputRef}
                  type="file"
                  aria-label="Chọn file tài liệu Word hoặc PDF"
                  accept=".doc,.docx,.pdf,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.rar,.png,.jpg,.jpeg"
                  onChange={(e) => {
                    const f = e.target.files?.[0] || null;
                    setSelectedFile(f);
                    if (f && !docTitle.trim()) {
                      setDocTitle(f.name.replace(/\.[^/.]+$/, ""));
                    }
                  }}
                  className="w-full text-xs text-slate-300 file:mr-2.5 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-blue-500/20 file:text-blue-300 hover:file:bg-blue-500/30 bg-slate-950 border border-slate-700 rounded-xl p-1 cursor-pointer"
                />
              </div>
              <div className="sm:col-span-4">
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="Tên hiển thị (VD: Tài liệu 5 AI Agent .docx)"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full py-2.5 px-3 rounded-xl btn-gradient text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {uploading ? "Đang tải..." : "Tải Lên File"}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <div className="sm:col-span-4">
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="Tên tài liệu (VD: Bộ Prompt 5 AI Agent)"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div className="sm:col-span-5">
                <input
                  type="url"
                  value={docUrl}
                  onChange={(e) => setDocUrl(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-cyan-300 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  {uploading ? "Đang lưu..." : "Gắn Link"}
                </button>
              </div>
            </div>
          )}

          {feedback && (
            <div
              role="status"
              className={`text-xs font-semibold ${
                feedback.ok ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {feedback.text}
            </div>
          )}
        </form>
      )}
    </section>
  );
}
