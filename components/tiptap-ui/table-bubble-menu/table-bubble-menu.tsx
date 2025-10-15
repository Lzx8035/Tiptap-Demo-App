"use client";

import * as React from "react";
import type { Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";

// --- UI Primitives ---
import { Button, ButtonGroup } from "@/components/tiptap-ui-primitive/button";
import { Separator } from "@/components/tiptap-ui-primitive/separator";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/tiptap-ui-primitive/popover";

// --- Icons ---
import { BetweenHorizontalStartIcon } from "@/components/tiptap-icons/between-horizontal-start-icon";
import { BetweenHorizontalEndIcon } from "@/components/tiptap-icons/between-horizontal-end-icon";
import { BetweenVerticalStartIcon } from "@/components/tiptap-icons/between-vertical-start-icon";
import { BetweenVerticalEndIcon } from "@/components/tiptap-icons/between-vertical-end-icon";
import { DeleteColumnIcon } from "@/components/tiptap-icons/delete-column-icon";
import { DeleteRowIcon } from "@/components/tiptap-icons/delete-row-icon";
import { TableCellsMergeIcon } from "@/components/tiptap-icons/table-cells-merge-icon";
import { TableCellsSplitIcon } from "@/components/tiptap-icons/table-cells-split-icon";
import { HighlighterIcon } from "@/components/tiptap-icons/highlighter-icon";
import { TrashIcon } from "@/components/tiptap-icons/trash-icon";

import "./table-bubble-menu.scss";

export interface TableBubbleMenuProps {
  editor: Editor;
  disabled?: boolean;
}

export function TableBubbleMenu({ editor, disabled }: TableBubbleMenuProps) {
  const [isColorPickerOpen, setIsColorPickerOpen] = React.useState(false);

  const shouldShow = React.useCallback(
    ({
      state,
    }: {
      state: {
        selection: {
          $from: {
            depth: number;
            node: (d: number) => { type: { name: string } };
          };
        };
      };
    }) => {
      if (!state) return false;

      // Check if we're inside a table
      const $from = state.selection.$from;
      for (let d = $from.depth; d > 0; d--) {
        const node = $from.node(d);
        if (node.type.name === "table") {
          return true;
        }
      }
      return false;
    },
    []
  );

  const handleAddColumnBefore = React.useCallback(() => {
    editor.chain().focus().addColumnBefore().run();
  }, [editor]);

  const handleAddColumnAfter = React.useCallback(() => {
    editor.chain().focus().addColumnAfter().run();
  }, [editor]);

  const handleDeleteColumn = React.useCallback(() => {
    editor.chain().focus().deleteColumn().run();
  }, [editor]);

  const handleAddRowAbove = React.useCallback(() => {
    editor.chain().focus().addRowBefore().run();
  }, [editor]);

  const handleAddRowBelow = React.useCallback(() => {
    editor.chain().focus().addRowAfter().run();
  }, [editor]);

  const handleDeleteRow = React.useCallback(() => {
    editor.chain().focus().deleteRow().run();
  }, [editor]);

  const handleMergeCells = React.useCallback(() => {
    editor.chain().focus().mergeCells().run();
  }, [editor]);

  const handleSplitCell = React.useCallback(() => {
    editor.chain().focus().splitCell().run();
  }, [editor]);

  const handleDeleteTable = React.useCallback(() => {
    editor.chain().focus().deleteTable().run();
  }, [editor]);

  const cellBackgroundColors = [
    { label: "Default", value: "" },
    { label: "Gray", value: "#f3f4f6" },
    { label: "Red", value: "#fee2e2" },
    { label: "Orange", value: "#fed7aa" },
    { label: "Yellow", value: "#fef3c7" },
    { label: "Green", value: "#d1fae5" },
    { label: "Blue", value: "#dbeafe" },
    { label: "Purple", value: "#ede9fe" },
    { label: "Pink", value: "#fce7f3" },
  ];

  const handleSetCellBackground = React.useCallback(
    (color: string) => {
      editor.chain().focus().setTableCellBackground?.(color).run();
      setIsColorPickerOpen(false);
    },
    [editor]
  );

  if (disabled) {
    return null;
  }

  return (
    <BubbleMenu
      editor={editor}
      pluginKey="table-bubble-menu"
      shouldShow={shouldShow}
      updateDelay={0}
      className="table-bubble-menu-wrapper"
    >
      <div className="table-bubble-menu">
        <ButtonGroup orientation="horizontal">
          <Button
            data-style="ghost"
            onClick={handleAddColumnBefore}
            disabled={!editor?.can()?.addColumnBefore?.()}
            tooltip="Insert column before"
          >
            <BetweenHorizontalEndIcon className="tiptap-button-icon" />
          </Button>

          <Button
            data-style="ghost"
            onClick={handleAddColumnAfter}
            disabled={!editor?.can()?.addColumnAfter?.()}
            tooltip="Insert column after"
          >
            <BetweenHorizontalStartIcon className="tiptap-button-icon" />
          </Button>

          <Button
            data-style="ghost"
            onClick={handleDeleteColumn}
            disabled={!editor?.can().deleteColumn?.()}
            tooltip="Delete column"
          >
            <DeleteColumnIcon className="tiptap-button-icon" />
          </Button>
        </ButtonGroup>

        <Separator orientation="vertical" />

        <ButtonGroup orientation="horizontal">
          <Button
            data-style="ghost"
            onClick={handleAddRowAbove}
            disabled={!editor?.can().addRowBefore?.()}
            tooltip="Insert row above"
          >
            <BetweenVerticalEndIcon className="tiptap-button-icon" />
          </Button>

          <Button
            data-style="ghost"
            onClick={handleAddRowBelow}
            disabled={!editor?.can()?.addRowAfter?.()}
            tooltip="Insert row below"
          >
            <BetweenVerticalStartIcon className="tiptap-button-icon" />
          </Button>

          <Button
            data-style="ghost"
            onClick={handleDeleteRow}
            disabled={!editor?.can()?.deleteRow?.()}
            tooltip="Delete row"
          >
            <DeleteRowIcon className="tiptap-button-icon" />
          </Button>
        </ButtonGroup>

        <Separator orientation="vertical" />

        <ButtonGroup orientation="horizontal">
          <Button
            data-style="ghost"
            onClick={handleMergeCells}
            disabled={!editor?.can()?.mergeCells?.()}
            tooltip="Merge cells"
          >
            <TableCellsMergeIcon className="tiptap-button-icon" />
          </Button>

          <Button
            data-style="ghost"
            onClick={handleSplitCell}
            disabled={!editor?.can()?.splitCell?.()}
            tooltip="Split cell"
          >
            <TableCellsSplitIcon className="tiptap-button-icon" />
          </Button>
        </ButtonGroup>

        <Separator orientation="vertical" />

        <ButtonGroup orientation="horizontal">
          <Popover open={isColorPickerOpen} onOpenChange={setIsColorPickerOpen}>
            <PopoverTrigger asChild>
              <Button data-style="ghost" tooltip="Cell background color">
                <HighlighterIcon className="tiptap-button-icon" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" side="bottom">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "4px",
                  padding: "8px",
                }}
              >
                {cellBackgroundColors.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => handleSetCellBackground(color.value)}
                    style={{
                      width: "32px",
                      height: "32px",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      backgroundColor: color.value || "#fff",
                      cursor: "pointer",
                    }}
                    title={color.label}
                  />
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <Button
            data-style="ghost"
            onClick={handleDeleteTable}
            disabled={!editor?.can()?.deleteTable?.()}
            tooltip="Delete table"
          >
            <TrashIcon className="tiptap-button-icon" />
          </Button>
        </ButtonGroup>
      </div>
    </BubbleMenu>
  );
}
