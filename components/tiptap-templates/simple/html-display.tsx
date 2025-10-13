"use client";

import * as React from "react";
import type { Editor } from "@tiptap/react";
import { CopyIcon } from "@/components/tiptap-icons/copy-icon";
import { CheckIcon } from "@/components/tiptap-icons/check-icon";
import "./html-display.scss";

interface HtmlDisplayProps {
  editor: Editor | null;
}

export function HtmlDisplay({ editor }: HtmlDisplayProps) {
  const [htmlContent, setHtmlContent] = React.useState("");
  const [isCopied, setIsCopied] = React.useState(false);

  React.useEffect(() => {
    if (editor) {
      setHtmlContent(editor.getHTML());

      const updateHtml = () => {
        setHtmlContent(editor.getHTML());
      };

      editor.on("update", updateHtml);

      return () => {
        editor.off("update", updateHtml);
      };
    }
  }, [editor]);

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlContent);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 1500);
  };

  return (
    <div className="html-output-container">
      <div className="html-output-header">
        <span className="html-output-title">HTML Output</span>
        <button
          type="button"
          className={`html-copy-button ${isCopied ? "copied" : ""}`}
          onClick={handleCopy}
          title={isCopied ? "Copied!" : "Copy HTML code"}
        >
          {isCopied ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>
      <pre className="html-output-code">
        <code>{htmlContent}</code>
      </pre>
    </div>
  );
}
