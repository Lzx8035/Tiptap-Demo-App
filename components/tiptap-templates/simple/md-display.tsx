"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */

import * as React from "react";
import type { Editor } from "@tiptap/react";
import { CopyIcon } from "@/components/tiptap-icons/copy-icon";
import { CheckIcon } from "@/components/tiptap-icons/check-icon";
import { Button } from "@/components/tiptap-ui-primitive/button";
import "./md-display.scss";

interface MdDisplayProps {
  editor: Editor | null;
}

export function MdDisplay({ editor }: MdDisplayProps) {
  const [mdContent, setMdContent] = React.useState("");
  const [isCopied, setIsCopied] = React.useState(false);

  React.useEffect(() => {
    if (editor) {
      // Get markdown content from editor
      const getMarkdown = () => {
        const json = editor.getJSON();
        return jsonToMarkdown(json);
      };

      setMdContent(getMarkdown());

      const updateMd = () => {
        setMdContent(getMarkdown());
      };

      editor.on("update", updateMd);

      return () => {
        editor.off("update", updateMd);
      };
    }
  }, [editor]);

  const handleCopy = () => {
    navigator.clipboard.writeText(mdContent);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 1500);
  };

  return (
    <div className="md-output-container">
      <div className="md-output-header">
        <span className="md-output-title">Markdown Output</span>
        <Button
          type="button"
          data-style="ghost"
          onClick={handleCopy}
          tooltip={isCopied ? "Copied!" : "Copy Markdown code"}
          data-active-state={isCopied ? "on" : "off"}
        >
          {isCopied ? (
            <CheckIcon className="tiptap-button-icon" />
          ) : (
            <CopyIcon className="tiptap-button-icon" />
          )}
        </Button>
      </div>
      <pre className="md-output-code">
        <code>{mdContent}</code>
      </pre>
    </div>
  );
}

// Simple JSON to Markdown converter
function jsonToMarkdown(node: any, indent = ""): string {
  if (!node) return "";

  if (node.type === "doc") {
    return (
      node.content?.map((child: any) => jsonToMarkdown(child)).join("\n\n") ||
      ""
    );
  }

  if (node.type === "heading") {
    const level = node.attrs?.level || 1;
    const align = node.attrs?.textAlign;
    const text =
      node.content
        ?.map((child: any) => jsonToMarkdown(child, indent))
        .join("") || "";

    // Debug: log alignment value
    if (align) {
      console.log(`Heading alignment detected: "${align}" for text: "${text}"`);
    }

    // If heading has alignment other than default/left, wrap in HTML
    if (align && align !== "left" && align !== "") {
      return `<h${level} style="text-align: ${align}">${text}</h${level}>`;
    }
    return `${"#".repeat(level)} ${text}`;
  }

  if (node.type === "paragraph") {
    const align = node.attrs?.textAlign;
    let text =
      node.content
        ?.map((child: any) => jsonToMarkdown(child, indent))
        .join("") || "";

    // If paragraph has alignment other than left, wrap in HTML
    if (align && align !== "left") {
      text = `<p style="text-align: ${align}">${text}</p>`;
    }
    return text;
  }

  if (node.type === "text") {
    let text = node.text || "";

    if (node.marks) {
      for (const mark of node.marks) {
        if (mark.type === "bold") text = `**${text}**`;
        else if (mark.type === "italic") text = `*${text}*`;
        else if (mark.type === "strike") text = `~~${text}~~`;
        else if (mark.type === "code") text = `\`${text}\``;
        else if (mark.type === "underline") text = `<u>${text}</u>`;
        else if (mark.type === "link")
          text = `[${text}](${mark.attrs?.href || ""})`;
        else if (mark.type === "highlight") {
          const color = mark.attrs?.color || "yellow";
          text = `<mark style="background-color: ${color}">${text}</mark>`;
        } else if (mark.type === "superscript") text = `<sup>${text}</sup>`;
        else if (mark.type === "subscript") text = `<sub>${text}</sub>`;
      }
    }

    return text;
  }

  if (node.type === "bulletList") {
    return (
      node.content
        ?.map((child: any) => jsonToMarkdown(child, indent))
        .join("\n") || ""
    );
  }

  if (node.type === "orderedList") {
    return (
      node.content
        ?.map((child: any, index: number) => {
          const listItem = jsonToMarkdown(child, indent);
          return listItem.replace(/^- /, `${index + 1}. `);
        })
        .join("\n") || ""
    );
  }

  if (node.type === "listItem") {
    const content =
      node.content
        ?.map((child: any) => {
          if (child.type === "paragraph") {
            return (
              child.content
                ?.map((c: any) => jsonToMarkdown(c, indent))
                .join("") || ""
            );
          }
          return jsonToMarkdown(child, indent + "  ");
        })
        .join("\n" + indent) || "";
    return `${indent}- ${content}`;
  }

  if (node.type === "taskList") {
    return (
      node.content
        ?.map((child: any) => jsonToMarkdown(child, indent))
        .join("\n") || ""
    );
  }

  if (node.type === "taskItem") {
    const checked = node.attrs?.checked ? "x" : " ";
    const content =
      node.content
        ?.map((child: any) => {
          if (child.type === "paragraph") {
            return (
              child.content
                ?.map((c: any) => jsonToMarkdown(c, indent))
                .join("") || ""
            );
          }
          return jsonToMarkdown(child, indent + "  ");
        })
        .join("\n" + indent) || "";
    return `${indent}- [${checked}] ${content}`;
  }

  if (node.type === "blockquote") {
    const content =
      node.content
        ?.map((child: any) => jsonToMarkdown(child, indent))
        .join("\n") || "";
    return content
      .split("\n")
      .map((line: string) => `> ${line}`)
      .join("\n");
  }

  if (node.type === "codeBlock") {
    const language = node.attrs?.language || "";
    const code =
      node.content?.map((child: any) => child.text || "").join("\n") || "";
    return `\`\`\`${language}\n${code}\n\`\`\``;
  }

  if (node.type === "horizontalRule") {
    return "---";
  }

  if (node.type === "image") {
    const src = node.attrs?.src || "";
    const alt = node.attrs?.alt || "";
    const title = node.attrs?.title || "";
    return title ? `![${alt}](${src} "${title}")` : `![${alt}](${src})`;
  }

  if (node.type === "hardBreak") {
    return "  \n";
  }

  if (node.type === "table") {
    if (!node.content || node.content.length === 0) return "";

    const rows = node.content;
    let markdown = "\n";

    // Process each row
    rows.forEach((row: any, rowIndex: number) => {
      if (row.type === "tableRow" && row.content) {
        const cells = row.content.map((cell: any) => {
          if (cell.type === "tableCell" || cell.type === "tableHeader") {
            const cellContent =
              cell.content
                ?.map((child: any) => {
                  if (child.type === "paragraph") {
                    return (
                      child.content
                        ?.map((c: any) => jsonToMarkdown(c))
                        .join("") || ""
                    );
                  }
                  return jsonToMarkdown(child);
                })
                .join(" ") || "";
            return cellContent.trim();
          }
          return "";
        });

        markdown += "| " + cells.join(" | ") + " |\n";

        // Add separator after first row (header)
        if (rowIndex === 0) {
          markdown += "| " + cells.map(() => "---").join(" | ") + " |\n";
        }
      }
    });

    return markdown;
  }

  if (node.type === "tableRow") {
    // Handled by table
    return "";
  }

  if (node.type === "tableCell" || node.type === "tableHeader") {
    // Handled by table
    return "";
  }

  // Handle other types
  if (node.content) {
    return (
      node.content
        .map((child: any) => jsonToMarkdown(child, indent))
        .join("") || ""
    );
  }

  return "";
}
