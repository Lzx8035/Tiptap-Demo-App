"use client";

import * as React from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/tiptap-ui-primitive/popover";
import "./table-grid-selector.scss";

const TABLE_DEFAULT_SELECTED_GRID_SIZE = 3;
const TABLE_INIT_GRID_SIZE = 5;
const TABLE_MAX_GRID_SIZE = 10;

const createArray = (length: number) =>
  Array.from({ length }).map((_, index) => index + 1);

export interface GridSize {
  rows: number;
  cols: number;
}

export interface TableGridSelectorProps {
  children: React.ReactNode;
  onSelect: (gridSize: GridSize) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function TableGridSelector({
  children,
  onSelect,
  open,
  onOpenChange,
}: TableGridSelectorProps) {
  const [tableGridSize, setTableGridSize] = React.useState<GridSize>({
    rows: TABLE_INIT_GRID_SIZE,
    cols: TABLE_INIT_GRID_SIZE,
  });

  const [selectedTableGridSize, setSelectedTableGridSize] =
    React.useState<GridSize>({
      rows: TABLE_DEFAULT_SELECTED_GRID_SIZE,
      cols: TABLE_DEFAULT_SELECTED_GRID_SIZE,
    });

  function selectTableGridSize(rows: number, cols: number): void {
    if (rows === tableGridSize.rows) {
      setTableGridSize((prev) => {
        return {
          ...prev,
          rows: Math.min(rows + 1, TABLE_MAX_GRID_SIZE),
        };
      });
    }

    if (cols === tableGridSize.cols) {
      setTableGridSize((prev) => {
        return {
          ...prev,
          cols: Math.min(cols + 1, TABLE_MAX_GRID_SIZE),
        };
      });
    }

    setSelectedTableGridSize({
      rows,
      cols,
    });
  }

  function onMouseDown(rows: number, cols: number) {
    onSelect({ rows, cols });
    resetTableGridSize();
    onOpenChange?.(false);
  }

  function resetTableGridSize(): void {
    setTableGridSize({
      rows: TABLE_INIT_GRID_SIZE,
      cols: TABLE_INIT_GRID_SIZE,
    });

    setSelectedTableGridSize({
      rows: TABLE_DEFAULT_SELECTED_GRID_SIZE,
      cols: TABLE_DEFAULT_SELECTED_GRID_SIZE,
    });
  }

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>

      <PopoverContent
        align="start"
        side="bottom"
        className="table-grid-selector-popover"
      >
        <div className="table-grid-selector">
          <div className="table-grid-container">
            {createArray(tableGridSize?.rows)?.map((row: number) => {
              return (
                <div className="table-grid-row" key={`r-${row}`}>
                  {createArray(tableGridSize?.cols)?.map((col: number) => {
                    return (
                      <button
                        key={`c-${col}`}
                        type="button"
                        onMouseDown={() => onMouseDown(row, col)}
                        onMouseOver={() => selectTableGridSize(row, col)}
                        onFocus={() => selectTableGridSize(row, col)}
                        className={`table-grid-cell ${
                          col <= selectedTableGridSize.cols &&
                          row <= selectedTableGridSize.rows
                            ? "table-grid-cell-active"
                            : ""
                        }`}
                      >
                        <div className="table-grid-cell-inner"></div>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div className="table-grid-size-text">
            {selectedTableGridSize.rows} x {selectedTableGridSize.cols}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
