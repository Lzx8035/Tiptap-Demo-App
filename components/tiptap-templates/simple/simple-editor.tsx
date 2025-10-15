"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  EditorContent,
  EditorContext,
  useEditor,
  type Editor,
} from "@tiptap/react";

// --- Tiptap Core Extensions ---
import { StarterKit } from "@tiptap/starter-kit";
import { Image } from "@tiptap/extension-image";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TextAlign } from "@tiptap/extension-text-align";
import { Typography } from "@tiptap/extension-typography";
import { Highlight } from "@tiptap/extension-highlight";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { Selection } from "@tiptap/extensions";
import {
  EnhancedTable,
  EnhancedTableRow,
  EnhancedTableCell,
  EnhancedTableHeader,
} from "@/components/tiptap-node/table-node/table-extension";
import { TableCellBackground } from "@/components/tiptap-node/table-node/table-cell-background-extension";

// --- UI Primitives ---
import { Button } from "@/components/tiptap-ui-primitive/button";
import { Spacer } from "@/components/tiptap-ui-primitive/spacer";
import {
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/components/tiptap-ui-primitive/toolbar";

// --- Tiptap Node ---
import { ImageUploadNode } from "@/components/tiptap-node/image-upload-node/image-upload-node-extension";
import { HorizontalRule } from "@/components/tiptap-node/horizontal-rule-node/horizontal-rule-node-extension";
import "@/components/tiptap-node/blockquote-node/blockquote-node.scss";
import "@/components/tiptap-node/code-block-node/code-block-node.scss";
import "@/components/tiptap-node/horizontal-rule-node/horizontal-rule-node.scss";
import "@/components/tiptap-node/list-node/list-node.scss";
import "@/components/tiptap-node/image-node/image-node.scss";
import "@/components/tiptap-node/heading-node/heading-node.scss";
import "@/components/tiptap-node/paragraph-node/paragraph-node.scss";
import "@/components/tiptap-node/table-node/table-node.scss";

// --- Tiptap UI ---
import { HeadingDropdownMenu } from "@/components/tiptap-ui/heading-dropdown-menu";
import { ImageUploadButton } from "@/components/tiptap-ui/image-upload-button";
import { ListDropdownMenu } from "@/components/tiptap-ui/list-dropdown-menu";
import { BlockquoteButton } from "@/components/tiptap-ui/blockquote-button";
import { CodeBlockButton } from "@/components/tiptap-ui/code-block-button";
import { TableDropdownMenu } from "@/components/tiptap-ui/table-dropdown-menu";
import { TableBubbleMenu } from "@/components/tiptap-ui/table-bubble-menu";
import {
  ColorHighlightPopover,
  ColorHighlightPopoverContent,
  ColorHighlightPopoverButton,
} from "@/components/tiptap-ui/color-highlight-popover";
import {
  LinkPopover,
  LinkContent,
  LinkButton,
} from "@/components/tiptap-ui/link-popover";
import { MarkButton } from "@/components/tiptap-ui/mark-button";
import { TextAlignButton } from "@/components/tiptap-ui/text-align-button";
import { UndoRedoButton } from "@/components/tiptap-ui/undo-redo-button";

// --- Icons ---
import { ArrowLeftIcon } from "@/components/tiptap-icons/arrow-left-icon";
import { CloseIcon } from "@/components/tiptap-icons/close-icon";
import { HighlighterIcon } from "@/components/tiptap-icons/highlighter-icon";
import { LinkIcon } from "@/components/tiptap-icons/link-icon";
import { CheckIcon } from "@/components/tiptap-icons/check-icon";

// --- Hooks ---
import { useIsMobile } from "@/hooks/use-mobile";
import { useWindowSize } from "@/hooks/use-window-size";
import { useCursorVisibility } from "@/hooks/use-cursor-visibility";

// --- Components ---
import { ThemeToggle } from "@/components/tiptap-templates/simple/theme-toggle";
import { HtmlDisplay } from "@/components/tiptap-templates/simple/html-display";
import { MdDisplay } from "@/components/tiptap-templates/simple/md-display";

// --- Lib ---
import { handleImageUpload, MAX_FILE_SIZE } from "@/lib/tiptap-utils";

// --- Styles ---
import "@/components/tiptap-templates/simple/simple-editor.scss";

import content from "@/components/tiptap-templates/simple/data/content.json";

// localStorage key for saving editor content
const EDITOR_STORAGE_KEY = "tiptap-editor-content";
const AUTO_SAVE_INTERVAL = 10000; // 10 seconds

/**
 * Load editor content from localStorage, fallback to default content
 */
const loadEditorContent = () => {
  try {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(EDITOR_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    }
  } catch (error) {
    console.error("Failed to load content from localStorage:", error);
  }
  return content;
};

/**
 * Save editor content to localStorage
 */
const saveEditorContent = (editor: Editor | null) => {
  try {
    if (editor && typeof window !== "undefined") {
      const json = editor.getJSON();
      localStorage.setItem(EDITOR_STORAGE_KEY, JSON.stringify(json));
    }
  } catch (error) {
    console.error("Failed to save content to localStorage:", error);
  }
};

const MainToolbarContent = ({
  onHighlighterClick,
  onLinkClick,
  isMobile,
  fullScreen,
  modal,
  onBack,
  onClose,
  saveStatus,
}: {
  onHighlighterClick: () => void;
  onLinkClick: () => void;
  isMobile: boolean;
  fullScreen?: boolean;
  modal?: boolean;
  onBack?: () => void;
  onClose?: () => void;
  saveStatus: "idle" | "saving" | "saved";
}) => {
  return (
    <>
      {fullScreen && onBack && (
        <>
          <ToolbarGroup>
            <Button data-style="ghost" onClick={onBack}>
              <ArrowLeftIcon className="tiptap-button-icon" />
            </Button>
          </ToolbarGroup>
          <ToolbarSeparator />
        </>
      )}

      {modal && onClose && (
        <>
          <ToolbarGroup>
            <Button data-style="ghost" onClick={onClose}>
              <CloseIcon className="tiptap-button-icon" />
            </Button>
          </ToolbarGroup>
          <ToolbarSeparator />
        </>
      )}

      <Spacer />

      <ToolbarGroup>
        <UndoRedoButton action="undo" />
        <UndoRedoButton action="redo" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <HeadingDropdownMenu levels={[1, 2, 3, 4]} portal={isMobile} />
        <ListDropdownMenu
          types={["bulletList", "orderedList", "taskList"]}
          portal={isMobile}
        />
        <TableDropdownMenu portal={isMobile} />
        <BlockquoteButton />
        <CodeBlockButton />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <MarkButton type="bold" />
        <MarkButton type="italic" />
        <MarkButton type="strike" />
        <MarkButton type="code" />
        <MarkButton type="underline" />
        {!isMobile ? (
          <ColorHighlightPopover />
        ) : (
          <ColorHighlightPopoverButton onClick={onHighlighterClick} />
        )}
        {!isMobile ? <LinkPopover /> : <LinkButton onClick={onLinkClick} />}
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <TextAlignButton align="left" />
        <TextAlignButton align="center" />
        <TextAlignButton align="right" />
        <TextAlignButton align="justify" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <ImageUploadButton text="Add" />
      </ToolbarGroup>

      <Spacer />

      {isMobile && <ToolbarSeparator />}

      {!isMobile && (
        <>
          <ToolbarGroup>
            <div className="save-status-indicator">
              {saveStatus === "idle" && (
                <div className="save-status-placeholder" />
              )}
              {saveStatus === "saving" && (
                <>
                  <span className="save-status-dot saving" />
                  <span className="save-status-text">Saving...</span>
                </>
              )}
              {saveStatus === "saved" && (
                <>
                  <CheckIcon className="save-status-icon" />
                  <span className="save-status-text">Saved</span>
                </>
              )}
            </div>
          </ToolbarGroup>
          <ToolbarSeparator />
        </>
      )}

      <ToolbarGroup>
        <ThemeToggle />
      </ToolbarGroup>
    </>
  );
};

const MobileToolbarContent = ({
  type,
  onBack,
}: {
  type: "highlighter" | "link";
  onBack: () => void;
}) => (
  <>
    <ToolbarGroup>
      <Button data-style="ghost" onClick={onBack}>
        <ArrowLeftIcon className="tiptap-button-icon" />
        {type === "highlighter" ? (
          <HighlighterIcon className="tiptap-button-icon" />
        ) : (
          <LinkIcon className="tiptap-button-icon" />
        )}
      </Button>
    </ToolbarGroup>

    <ToolbarSeparator />

    {type === "highlighter" ? (
      <ColorHighlightPopoverContent />
    ) : (
      <LinkContent />
    )}
  </>
);

interface SimpleEditorProps {
  showHtmlDisplay?: boolean;
  showMarkdownDisplay?: boolean;
  fullScreen?: boolean;
  modal?: boolean;
  onClose?: () => void;
}

export function SimpleEditor({
  showHtmlDisplay = true,
  showMarkdownDisplay = false,
  fullScreen = false,
  modal = false,
  onClose,
}: SimpleEditorProps) {
  const router = useRouter();
  const isMobile = useIsMobile();
  const { height } = useWindowSize();
  const [mobileView, setMobileView] = React.useState<
    "main" | "highlighter" | "link"
  >("main");
  const [saveStatus, setSaveStatus] = React.useState<
    "idle" | "saving" | "saved"
  >("idle");
  const toolbarRef = React.useRef<HTMLDivElement>(null);
  const saveTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: false,
    editorProps: {
      attributes: {
        autocomplete: "off",
        autocorrect: "off",
        autocapitalize: "off",
        "aria-label": "Main content area, start typing to enter text.",
        class: "simple-editor",
      },
    },
    extensions: [
      StarterKit.configure({
        horizontalRule: false,
        link: {
          openOnClick: false,
          enableClickSelection: true,
        },
      }),
      HorizontalRule,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Highlight.configure({ multicolor: true }),
      Image,
      Typography,
      Superscript,
      Subscript,
      Selection,
      EnhancedTable.configure({
        resizable: true,
      }),
      EnhancedTableRow,
      EnhancedTableHeader,
      EnhancedTableCell,
      TableCellBackground,
      ImageUploadNode.configure({
        accept: "image/*",
        maxSize: MAX_FILE_SIZE,
        limit: 3,
        upload: handleImageUpload,
        onError: (error) => console.error("Upload failed:", error),
      }),
    ],
    content: loadEditorContent(),
  });

  // Manual save function with animation
  const handleSave = React.useCallback(() => {
    if (!editor) return;

    setSaveStatus("saving");
    saveEditorContent(editor);

    // Clear any existing timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    // Show "Saved" after a short delay, then hide after 2 seconds
    saveTimeoutRef.current = setTimeout(() => {
      setSaveStatus("saved");
      saveTimeoutRef.current = setTimeout(() => {
        setSaveStatus("idle");
      }, 2000);
    }, 500);
  }, [editor]);

  // Auto-save editor content every 10 seconds
  React.useEffect(() => {
    if (!editor) return;

    const intervalId = setInterval(() => {
      handleSave();
    }, AUTO_SAVE_INTERVAL);

    return () => {
      clearInterval(intervalId);
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [editor, handleSave]);

  // Save content when user leaves the page
  React.useEffect(() => {
    const handleBeforeUnload = () => {
      if (editor) {
        saveEditorContent(editor);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [editor]);

  // Handle Ctrl+S / Cmd+S to manually save
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for Ctrl+S (Windows/Linux) or Cmd+S (Mac)
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault(); // Prevent browser's default save dialog
        handleSave();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSave]);

  const rect = useCursorVisibility({
    editor,
    overlayHeight: toolbarRef.current?.getBoundingClientRect().height ?? 0,
  });

  React.useEffect(() => {
    if (!isMobile && mobileView !== "main") {
      setMobileView("main");
    }
  }, [isMobile, mobileView]);

  return (
    <>
      <div
        className={`simple-editor-wrapper${
          fullScreen ? " simple-editor-fullscreen" : ""
        }`}
      >
        <EditorContext.Provider value={{ editor }}>
          {editor && <TableBubbleMenu editor={editor} />}
          <div
            style={{ display: "flex", flexDirection: "column", height: "100%" }}
          >
            <Toolbar
              ref={toolbarRef}
              style={{
                flexShrink: 0,
                ...(isMobile
                  ? {
                      bottom: `calc(100% - ${height - rect.y}px)`,
                    }
                  : {}),
              }}
            >
              {mobileView === "main" ? (
                <MainToolbarContent
                  onHighlighterClick={() => setMobileView("highlighter")}
                  onLinkClick={() => setMobileView("link")}
                  isMobile={isMobile}
                  fullScreen={fullScreen}
                  modal={modal}
                  onBack={() => router.back()}
                  onClose={onClose}
                  saveStatus={saveStatus}
                />
              ) : (
                <MobileToolbarContent
                  type={mobileView === "highlighter" ? "highlighter" : "link"}
                  onBack={() => setMobileView("main")}
                />
              )}
            </Toolbar>

            <EditorContent
              editor={editor}
              role="presentation"
              className="simple-editor-content"
              style={{ flex: 1, overflow: "auto" }}
            />
          </div>
        </EditorContext.Provider>
      </div>

      {showHtmlDisplay && <HtmlDisplay editor={editor} />}
      {showMarkdownDisplay && <MdDisplay editor={editor} />}
    </>
  );
}
