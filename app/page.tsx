"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

export default function Home() {
  const router = useRouter();
  const [showHtml, setShowHtml] = React.useState(true);
  const [showMarkdown, setShowMarkdown] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="flex justify-center items-center gap-4 mb-8">
        <span className="text-2xl font-bold">Tiptap Editor Demo</span>
        <button
          type="button"
          className="text-blue-500 text-sm underline"
          onClick={() => router.push("/full-screen-sample")}
        >
          Full Screen Sample
        </button>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showHtml}
            onChange={(e) => setShowHtml(e.target.checked)}
            className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
          />
          <span className="text-sm font-medium">Show HTML Output</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showMarkdown}
            onChange={(e) => setShowMarkdown(e.target.checked)}
            className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
          />
          <span className="text-sm font-medium">Show Markdown Output</span>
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
