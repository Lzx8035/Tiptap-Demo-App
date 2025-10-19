"use client";

import * as React from "react";
import type { Editor } from "@tiptap/react";

// --- Icons ---
import { TableAddColumnIcon } from "@/components/tiptap-icons/table-add-column-icon";
import { TableAddRowIcon } from "@/components/tiptap-icons/table-add-row-icon";
import { TableCellsMergeIcon } from "@/components/tiptap-icons/table-cells-merge-icon";
import { TableCellsSplitIcon } from "@/components/tiptap-icons/table-cells-split-icon";
import { TrashIcon } from "@/components/tiptap-icons/trash-icon";

// --- Hooks ---
import { useTable } from "@/components/tiptap-ui/table-dropdown-menu/use-table";

// --- UI Primitives ---
import { Button } from "@/components/tiptap-ui-primitive/button";
import { Separator } from "@/components/tiptap-ui-primitive/separator";

// --- Styles ---
import "./table-floating-toolbar.scss";

export interface TableFloatingToolbarProps {
  editor: Editor | null;
}

export const TableFloatingToolbar = React.memo(
  ({ editor }: TableFloatingToolbarProps) => {
    const [position, setPosition] = React.useState<{
      top: number;
      left: number;
      width: number;
    } | null>(null);
    const toolbarRef = React.useRef<HTMLDivElement>(null);

    const {
      isActive,
      canAddColumnBefore,
      canAddColumnAfter,
      canDeleteColumn,
      canAddRowBefore,
      canAddRowAfter,
      canDeleteRow,
      canDeleteTable,
      canMergeCells,
      canSplitCell,
    } = useTable({ editor });

    // Calculate table position and show toolbar
    React.useEffect(() => {
      if (!editor || !isActive) {
        setPosition(null);
        return;
      }

      const updatePosition = () => {
        // Find the table element in the DOM
        const { view } = editor;
        const { state } = view;
        const { selection } = state;

        // Find the table node in the current selection
        let tableNode: HTMLElement | null = null;
        try {
          const domAtPos = view.domAtPos(selection.from);
          let node = domAtPos.node as Node;

          // Traverse up to find the table element
          while (node && node !== view.dom) {
            if (
              node instanceof HTMLElement &&
              node.tagName?.toLowerCase() === "table"
            ) {
              tableNode = node;
              break;
            }
            node = node.parentNode as Node;
          }
        } catch (error) {
          console.error("Error finding table node:", error);
        }

        if (tableNode) {
          const rect = tableNode.getBoundingClientRect();
          // Get the parent container (with position: relative)
          const container = view.dom.parentElement;
          if (!container) {
            setPosition(null);
            return;
          }
          const containerRect = container.getBoundingClientRect();

          setPosition({
            top: rect.top - containerRect.top + container.scrollTop,
            left: rect.left - containerRect.left + container.scrollLeft,
            width: rect.width,
          });
        } else {
          setPosition(null);
        }
      };

      // Initial update with a small delay to ensure DOM is ready
      const timeoutId = setTimeout(updatePosition, 0);

      // Update position on selection change or transaction
      editor.on("selectionUpdate", updatePosition);
      editor.on("transaction", updatePosition);

      // Update position on scroll
      const editorContainer = editor.view.dom.parentElement;
      editorContainer?.addEventListener("scroll", updatePosition);
      window.addEventListener("resize", updatePosition);

      return () => {
        clearTimeout(timeoutId);
        editor.off("selectionUpdate", updatePosition);
        editor.off("transaction", updatePosition);
        editorContainer?.removeEventListener("scroll", updatePosition);
        window.removeEventListener("resize", updatePosition);
      };
    }, [editor, isActive]);

    const handleAddColumnBefore = React.useCallback(() => {
      editor?.chain().focus().addColumnBefore().run();
    }, [editor]);

    const handleAddColumnAfter = React.useCallback(() => {
      editor?.chain().focus().addColumnAfter().run();
    }, [editor]);

    const handleDeleteColumn = React.useCallback(() => {
      editor?.chain().focus().deleteColumn().run();
    }, [editor]);

    const handleAddRowBefore = React.useCallback(() => {
      editor?.chain().focus().addRowBefore().run();
    }, [editor]);

    const handleAddRowAfter = React.useCallback(() => {
      editor?.chain().focus().addRowAfter().run();
    }, [editor]);

    const handleDeleteRow = React.useCallback(() => {
      editor?.chain().focus().deleteRow().run();
    }, [editor]);

    const handleMergeCells = React.useCallback(() => {
      editor?.chain().focus().mergeCells().run();
    }, [editor]);

    const handleSplitCell = React.useCallback(() => {
      editor?.chain().focus().splitCell().run();
    }, [editor]);

    const handleDeleteTable = React.useCallback(() => {
      editor?.chain().focus().deleteTable().run();
    }, [editor]);

    if (!isActive || !position) {
      return null;
    }

    return (
      <div
        ref={toolbarRef}
        className="table-floating-toolbar"
        style={{
          position: "absolute",
          top: `${position.top - 48}px`, // 48px above the table
          left: `${position.left + position.width / 2}px`,
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <div className="table-floating-toolbar-content">
          {/* Column Operations */}
          {(canAddColumnBefore || canAddColumnAfter) && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleAddColumnBefore}
              tooltip="Add Column Before"
              tabIndex={-1}
              disabled={!canAddColumnBefore}
            >
              <TableAddColumnIcon className="tiptap-button-icon" />
            </Button>
          )}
          {(canAddColumnBefore || canAddColumnAfter) && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleAddColumnAfter}
              tooltip="Add Column After"
              tabIndex={-1}
              disabled={!canAddColumnAfter}
            >
              <TableAddColumnIcon className="tiptap-button-icon" />
            </Button>
          )}
          {canDeleteColumn && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleDeleteColumn}
              tooltip="Delete Column"
              tabIndex={-1}
            >
              <TrashIcon className="tiptap-button-icon" />
            </Button>
          )}

          {(canAddRowBefore || canAddRowAfter || canDeleteRow) && (
            <Separator orientation="vertical" />
          )}

          {/* Row Operations */}
          {(canAddRowBefore || canAddRowAfter) && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleAddRowBefore}
              tooltip="Add Row Before"
              tabIndex={-1}
              disabled={!canAddRowBefore}
            >
              <TableAddRowIcon className="tiptap-button-icon" />
            </Button>
          )}
          {(canAddRowBefore || canAddRowAfter) && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleAddRowAfter}
              tooltip="Add Row After"
              tabIndex={-1}
              disabled={!canAddRowAfter}
            >
              <TableAddRowIcon className="tiptap-button-icon" />
            </Button>
          )}
          {canDeleteRow && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleDeleteRow}
              tooltip="Delete Row"
              tabIndex={-1}
            >
              <TrashIcon className="tiptap-button-icon" />
            </Button>
          )}

          {(canMergeCells || canSplitCell) && (
            <Separator orientation="vertical" />
          )}

          {/* Cell Operations */}
          {canMergeCells && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleMergeCells}
              tooltip="Merge Cells"
              tabIndex={-1}
            >
              <TableCellsMergeIcon className="tiptap-button-icon" />
            </Button>
          )}
          {canSplitCell && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleSplitCell}
              tooltip="Split Cell"
              tabIndex={-1}
            >
              <TableCellsSplitIcon className="tiptap-button-icon" />
            </Button>
          )}

          {canDeleteTable && <Separator orientation="vertical" />}

          {/* Table Operations */}
          {canDeleteTable && (
            <Button
              data-style="ghost"
              data-size="sm"
              onClick={handleDeleteTable}
              tooltip="Delete Table"
              tabIndex={-1}
            >
              <TrashIcon className="tiptap-button-icon" />
            </Button>
          )}
        </div>
      </div>
    );
  }
);

TableFloatingToolbar.displayName = "TableFloatingToolbar";

export default TableFloatingToolbar;
