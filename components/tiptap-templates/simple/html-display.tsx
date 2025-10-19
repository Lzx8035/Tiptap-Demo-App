"use client";

import * as React from "react";
import type { Editor } from "@tiptap/react";
import { CopyIcon } from "@/components/tiptap-icons/copy-icon";
import { CheckIcon } from "@/components/tiptap-icons/check-icon";
import { Button } from "@/components/tiptap-ui-primitive/button";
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
        <Button
          type="button"
          data-style="ghost"
          onClick={handleCopy}
          tooltip={isCopied ? "Copied!" : "Copy HTML code"}
          data-active-state={isCopied ? "on" : "off"}
        >
          {isCopied ? (
            <CheckIcon className="tiptap-button-icon" />
          ) : (
            <CopyIcon className="tiptap-button-icon" />
          )}
        </Button>
      </div>
      <pre className="html-output-code">
        <code>{htmlContent}</code>
      </pre>
    </div>
  );
}
