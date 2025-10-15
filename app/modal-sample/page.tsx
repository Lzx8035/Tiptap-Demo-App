"use client";

import * as React from "react";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { useRouter } from "next/navigation";

export default function ModalSample() {
  const router = useRouter();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);

  // Detect dark mode
  React.useEffect(() => {
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    checkDarkMode();

    // Watch for theme changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  return (
    <div
      className="min-h-screen flex items-center justify-center flex-col gap-4"
      style={{ backgroundColor: "var(--tt-sidebar-bg-color)" }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="px-6 py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90"
        style={{ backgroundColor: "var(--tt-brand-color-600)" }}
      >
        Open Editor Modal
      </button>

      <button
        type="button"
        onClick={() => router.push("/")}
        className="px-6 py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90"
        style={{ backgroundColor: "var(--tt-brand-color-800)" }}
      >
        Return to Home
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            backgroundColor: isDark
              ? "rgba(255, 255, 255, 0.15)"
              : "rgba(0, 0, 0, 0.5)",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-[90%] h-[90vh] rounded-lg overflow-hidden"
            style={{ backgroundColor: "var(--tt-bg-color)" }}
          >
            {/* Editor */}
            <div className="w-full h-full">
              <SimpleEditor
                showHtmlDisplay={false}
                showMarkdownDisplay={false}
                modal={true}
                onClose={() => setIsOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
