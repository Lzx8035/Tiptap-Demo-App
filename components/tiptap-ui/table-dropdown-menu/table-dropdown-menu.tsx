"use client";

import * as React from "react";
import type { Editor } from "@tiptap/react";

// --- Icons ---
import { TableIcon } from "@/components/tiptap-icons/table-icon";
import { ChevronDownIcon } from "@/components/tiptap-icons/chevron-down-icon";
import { TableAddColumnIcon } from "@/components/tiptap-icons/table-add-column-icon";
import { TableAddRowIcon } from "@/components/tiptap-icons/table-add-row-icon";
import { TableCellsMergeIcon } from "@/components/tiptap-icons/table-cells-merge-icon";
import { TableCellsSplitIcon } from "@/components/tiptap-icons/table-cells-split-icon";
import { TrashIcon } from "@/components/tiptap-icons/trash-icon";

// --- Hooks ---
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import { useTable } from "./use-table";

// --- UI Primitives ---
import type { ButtonProps } from "@/components/tiptap-ui-primitive/button";
import { Button, ButtonGroup } from "@/components/tiptap-ui-primitive/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/tiptap-ui-primitive/dropdown-menu";
import { Card, CardBody } from "@/components/tiptap-ui-primitive/card";
import {
  TableGridSelector,
  type GridSize,
} from "@/components/tiptap-ui/table-grid-selector";

export interface TableDropdownMenuProps extends Omit<ButtonProps, "type"> {
  editor?: Editor | null;
  hideWhenUnavailable?: boolean;
  portal?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

export const TableDropdownMenu = React.forwardRef<
  HTMLButtonElement,
  TableDropdownMenuProps
>(
  (
    {
      editor: providedEditor,
      hideWhenUnavailable = false,
      portal = false,
      onOpenChange,
      ...buttonProps
    },
    ref
  ) => {
    const { editor } = useTiptapEditor(providedEditor);
    const [isOpen, setIsOpen] = React.useState(false);
    const [isGridSelectorOpen, setIsGridSelectorOpen] = React.useState(false);
    const {
      isVisible,
      isActive,
      canInsertTable,
      canAddColumnBefore,
      canAddColumnAfter,
      canDeleteColumn,
      canAddRowBefore,
      canAddRowAfter,
      canDeleteRow,
      canDeleteTable,
      canMergeCells,
      canSplitCell,
      canToggleHeaderColumn,
      canToggleHeaderRow,
      canToggleHeaderCell,
    } = useTable({ editor, hideWhenUnavailable });

    const handleOpenChange = React.useCallback(
      (open: boolean) => {
        setIsOpen(open);
        onOpenChange?.(open);
      },
      [onOpenChange]
    );

    const handleInsertTable = React.useCallback(
      (gridSize: GridSize) => {
        if (!editor) return;
        editor
          .chain()
          .focus()
          .insertTable({
            rows: gridSize.rows,
            cols: gridSize.cols,
            withHeaderRow: true,
          })
          .run();
        setIsOpen(false);
        setIsGridSelectorOpen(false);
      },
      [editor]
    );

    const handleAddColumnBefore = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().addColumnBefore().run();
      setIsOpen(false);
    }, [editor]);

    const handleAddColumnAfter = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().addColumnAfter().run();
      setIsOpen(false);
    }, [editor]);

    const handleDeleteColumn = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().deleteColumn().run();
      setIsOpen(false);
    }, [editor]);

    const handleAddRowBefore = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().addRowBefore().run();
      setIsOpen(false);
    }, [editor]);

    const handleAddRowAfter = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().addRowAfter().run();
      setIsOpen(false);
    }, [editor]);

    const handleDeleteRow = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().deleteRow().run();
      setIsOpen(false);
    }, [editor]);

    const handleDeleteTable = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().deleteTable().run();
      setIsOpen(false);
    }, [editor]);

    const handleMergeCells = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().mergeCells().run();
      setIsOpen(false);
    }, [editor]);

    const handleSplitCell = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().splitCell().run();
      setIsOpen(false);
    }, [editor]);

    const handleToggleHeaderColumn = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().toggleHeaderColumn().run();
      setIsOpen(false);
    }, [editor]);

    const handleToggleHeaderRow = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().toggleHeaderRow().run();
      setIsOpen(false);
    }, [editor]);

    const handleToggleHeaderCell = React.useCallback(() => {
      if (!editor) return;
      editor.chain().focus().toggleHeaderCell().run();
      setIsOpen(false);
    }, [editor]);

    if (!isVisible) {
      return null;
    }

    return (
      <DropdownMenu modal open={isOpen} onOpenChange={handleOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            data-style="ghost"
            data-active-state={isActive ? "on" : "off"}
            tabIndex={-1}
            disabled={!canInsertTable && !isActive}
            aria-label="Table options"
            aria-pressed={isActive}
            tooltip="Table"
            {...buttonProps}
            ref={ref}
          >
            <TableIcon className="tiptap-button-icon" />
            <ChevronDownIcon className="tiptap-button-dropdown-small" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" portal={portal}>
          <Card>
            <CardBody>
              <ButtonGroup>
                {canInsertTable && !isActive && (
                  <DropdownMenuItem
                    asChild
                    onSelect={(e) => {
                      e.preventDefault();
                      setIsGridSelectorOpen(true);
                    }}
                  >
                    <TableGridSelector
                      onSelect={handleInsertTable}
                      open={isGridSelectorOpen}
                      onOpenChange={setIsGridSelectorOpen}
                    >
                      <Button data-style="ghost" tooltip="">
                        <TableIcon className="tiptap-button-icon" />
                        <span className="tiptap-button-text">Insert Table</span>
                      </Button>
                    </TableGridSelector>
                  </DropdownMenuItem>
                )}

                {isActive && (
                  <>
                    {canAddColumnBefore && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleAddColumnBefore}
                          tooltip=""
                        >
                          <TableAddColumnIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Add Column Before
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canAddColumnAfter && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleAddColumnAfter}
                          tooltip=""
                        >
                          <TableAddColumnIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Add Column After
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canDeleteColumn && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleDeleteColumn}
                          tooltip=""
                        >
                          <TrashIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Delete Column
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canAddRowBefore && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleAddRowBefore}
                          tooltip=""
                        >
                          <TableAddRowIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Add Row Before
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canAddRowAfter && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleAddRowAfter}
                          tooltip=""
                        >
                          <TableAddRowIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Add Row After
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canDeleteRow && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleDeleteRow}
                          tooltip=""
                        >
                          <TrashIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">Delete Row</span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canMergeCells && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleMergeCells}
                          tooltip=""
                        >
                          <TableCellsMergeIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Merge Cells
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canSplitCell && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleSplitCell}
                          tooltip=""
                        >
                          <TableCellsSplitIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">Split Cell</span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canToggleHeaderColumn && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleToggleHeaderColumn}
                          tooltip=""
                        >
                          <TableIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Toggle Header Column
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canToggleHeaderRow && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleToggleHeaderRow}
                          tooltip=""
                        >
                          <TableIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Toggle Header Row
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canToggleHeaderCell && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleToggleHeaderCell}
                          tooltip=""
                        >
                          <TableIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Toggle Header Cell
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                    {canDeleteTable && (
                      <DropdownMenuItem asChild>
                        <Button
                          data-style="ghost"
                          onClick={handleDeleteTable}
                          tooltip=""
                        >
                          <TrashIcon className="tiptap-button-icon" />
                          <span className="tiptap-button-text">
                            Delete Table
                          </span>
                        </Button>
                      </DropdownMenuItem>
                    )}
                  </>
                )}
              </ButtonGroup>
            </CardBody>
          </Card>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
);

TableDropdownMenu.displayName = "TableDropdownMenu";

export default TableDropdownMenu;
