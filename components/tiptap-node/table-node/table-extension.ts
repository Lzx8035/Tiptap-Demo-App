import { Table as TiptapTable } from "@tiptap/extension-table";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableRow } from "@tiptap/extension-table-row";

export interface TableOptions {
  HTMLAttributes: Record<string, unknown>;
  resizable: boolean;
  handleWidth?: number;
  cellMinWidth?: number;
  lastColumnResizable: boolean;
  allowTableNodeSelection: boolean;
}

export const EnhancedTable = TiptapTable.extend<TableOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      HTMLAttributes: {},
      resizable: true,
      lastColumnResizable: true,
      allowTableNodeSelection: false,
    };
  },
});

export const EnhancedTableRow = TableRow.extend({
  addOptions() {
    return {
      ...this.parent?.(),
      HTMLAttributes: {},
    };
  },
});

export const EnhancedTableCell = TableCell.extend({
  addOptions() {
    return {
      ...this.parent?.(),
      HTMLAttributes: {},
    };
  },
});

export const EnhancedTableHeader = TableHeader.extend({
  addOptions() {
    return {
      ...this.parent?.(),
      HTMLAttributes: {},
    };
  },
});
