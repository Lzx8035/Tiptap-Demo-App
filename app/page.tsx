"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

export default function Home() {
  const router = useRouter();
  const [showHtml, setShowHtml] = React.useState(true);
  const [showMarkdown, setShowMarkdown] = React.useState(true);

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{ backgroundColor: "var(--tt-sidebar-bg-color)" }}
    >
      <div className="flex justify-center items-center gap-4 mb-8 flex-wrap">
        <span
          className="text-2xl font-bold"
          style={{ color: "var(--tt-theme-text)" }}
        >
          Tiptap Editor Demo
        </span>
        <button
          type="button"
          className="text-sm underline hover:opacity-80 transition-opacity"
          style={{ color: "var(--tt-brand-color-600)" }}
          onClick={() => router.push("/full-screen-sample")}
        >
          Full Screen Sample
        </button>
        <button
          type="button"
          className="text-sm underline hover:opacity-80 transition-opacity"
          style={{ color: "var(--tt-brand-color-600)" }}
          onClick={() => router.push("/modal-sample")}
        >
          Modal Sample
        </button>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showHtml}
            onChange={(e) => setShowHtml(e.target.checked)}
            className="w-4 h-4 rounded cursor-pointer accent-[var(--tt-brand-color-500)]"
            style={{ accentColor: "var(--tt-brand-color-500)" }}
          />
          <span
            className="text-sm font-medium"
            style={{ color: "var(--tt-theme-text)" }}
          >
            Show HTML Output
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showMarkdown}
            onChange={(e) => setShowMarkdown(e.target.checked)}
            className="w-4 h-4 rounded cursor-pointer accent-[var(--tt-brand-color-500)]"
            style={{ accentColor: "var(--tt-brand-color-500)" }}
          />
          <span
            className="text-sm font-medium"
            style={{ color: "var(--tt-theme-text)" }}
          >
            Show Markdown Output
          </span>
        </label>
      </div>

      {/* Editor box */}
      <div className="max-w-4xl mx-auto">
        <SimpleEditor
          showHtmlDisplay={showHtml}
          showMarkdownDisplay={showMarkdown}
        />
      </div>
    </div>
  );
}
