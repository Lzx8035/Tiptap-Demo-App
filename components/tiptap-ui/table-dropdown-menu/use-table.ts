"use client";

import * as React from "react";
import type { Editor } from "@tiptap/react";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";

export interface UseTableConfig {
  editor?: Editor | null;
  hideWhenUnavailable?: boolean;
}

export function canInsertTable(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().insertTable({ rows: 3, cols: 3, withHeaderRow: true });
}

export function canAddColumnBefore(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().addColumnBefore();
}

export function canAddColumnAfter(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().addColumnAfter();
}

export function canDeleteColumn(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().deleteColumn();
}

export function canAddRowBefore(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().addRowBefore();
}

export function canAddRowAfter(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().addRowAfter();
}

export function canDeleteRow(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().deleteRow();
}

export function canDeleteTable(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().deleteTable();
}

export function canMergeCells(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().mergeCells();
}

export function canSplitCell(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().splitCell();
}

export function canToggleHeaderColumn(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().toggleHeaderColumn();
}

export function canToggleHeaderRow(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().toggleHeaderRow();
}

export function canToggleHeaderCell(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.can().toggleHeaderCell();
}

export function isTableActive(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;
  return editor.isActive("table");
}

export function useTable(config?: UseTableConfig) {
  const { editor: providedEditor, hideWhenUnavailable = false } = config || {};
  const { editor } = useTiptapEditor(providedEditor);
  const [isVisible, setIsVisible] = React.useState(true);

  const isActive = isTableActive(editor);

  React.useEffect(() => {
    if (!editor) return;

    const handleUpdate = () => {
      const shouldShow = hideWhenUnavailable
        ? canInsertTable(editor) || isTableActive(editor)
        : true;
      setIsVisible(shouldShow);
    };

    handleUpdate();

    editor.on("selectionUpdate", handleUpdate);
    editor.on("transaction", handleUpdate);

    return () => {
      editor.off("selectionUpdate", handleUpdate);
      editor.off("transaction", handleUpdate);
    };
  }, [editor, hideWhenUnavailable]);

  return {
    isVisible,
    isActive,
    canInsertTable: canInsertTable(editor),
    canAddColumnBefore: canAddColumnBefore(editor),
    canAddColumnAfter: canAddColumnAfter(editor),
    canDeleteColumn: canDeleteColumn(editor),
    canAddRowBefore: canAddRowBefore(editor),
    canAddRowAfter: canAddRowAfter(editor),
    canDeleteRow: canDeleteRow(editor),
    canDeleteTable: canDeleteTable(editor),
    canMergeCells: canMergeCells(editor),
    canSplitCell: canSplitCell(editor),
    canToggleHeaderColumn: canToggleHeaderColumn(editor),
    canToggleHeaderRow: canToggleHeaderRow(editor),
    canToggleHeaderCell: canToggleHeaderCell(editor),
  };
}
