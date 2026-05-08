import { ITableClickRowEvent } from "@shared/core/types/common.core.interface";
import { Table, Tooltip } from "antd";
import Column from "antd/es/table/Column";
import { TableProps } from "antd/lib";
import React, { isValidElement, memo, useCallback, useMemo, useRef } from "react";
import { HEADER_CELL_CORE_SYMBOL } from "./HeaderCellCore";
import {
  getElementBySymbol,
  getElementRenderFunctionBySymbol,
  ROW_CELL_CORE_SYMBOL,
} from "./RowCellCore";
import { TABLE_COLUMN_CORE_SYMBOL } from "./TableColumnCore";
import styles from "./TableCore.module.scss";

const TableCoreInner = ({
  "data-mark": dataMark,
  children,
  dataSource,
  rowKey,
  onClickRow,
}: {
  "data-mark": string;
  children: React.ReactNode;
  dataSource: any[];
  rowKey: string;
  onClickRow: (event: ITableClickRowEvent) => void;
}) => {
  const childrenArray = React.Children.toArray(children) || [];
  const columns = childrenArray
    .filter(isValidElement)
    .map((child: any) => {
      if (child.type.$$type === TABLE_COLUMN_CORE_SYMBOL) {
        return {
          ...child.props,
          children: child.props.children,
        };
      }
      return null;
    })
    .filter(Boolean);

  const onRowMouseDown = useCallback((event: React.MouseEvent): void => {
    selectionTracker.current.isDragging = false;
    selectionTracker.current.startX = event.clientX;
    selectionTracker.current.startY = event.clientY;
  }, []);

  const onRowMouseUp = useCallback((event: React.MouseEvent): void => {
    const dx = Math.abs(event.clientX - selectionTracker.current.startX);
    const dy = Math.abs(event.clientY - selectionTracker.current.startY);
    const hasSelection = window.getSelection()?.toString().length;

    // If user selected text or moved mouse significantly, treat as drag
    selectionTracker.current.isDragging = (hasSelection ?? 0) > 0 || dx > 5 || dy > 5;
  }, []);

  /** Row events */
  const CORE_TABLE_onSafeRowClick = useMemo(
    (): TableProps<any>["onRow"] => (record, index) => ({
      onClick: () => {
        // Prevent row click if user was selecting text
        if (selectionTracker.current.isDragging) {
          return;
        }
        onClickRow?.({ data: record, index: index ?? 0 });
      },
      onMouseDown: onRowMouseDown as any,
      onMouseUp: onRowMouseUp as any,
      style: { cursor: "pointer" },
    }),
    [onClickRow, onRowMouseDown, onRowMouseUp],
  );

  // Track text selection to prevent row click when selecting text
  const selectionTracker = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
  });

  return (
    <Table
      data-mark={dataMark}
      className={styles.coreTable}
      dataSource={dataSource}
      rowKey={rowKey}
      pagination={false}
      onRow={CORE_TABLE_onSafeRowClick}
      components={{
        header: {
          cell: (props: any) => {
            return (
              <th
                {...props}
                style={{
                  ...props.style,
                  background: "rgb(243, 244, 245)",
                  color: "#000",
                  borderBottom: "2px solid rgb(209, 209, 209)",
                }}
              >
                {props.children}
              </th>
            );
          },
        },

        body: {
          cell: (props: any) => {
            return (
              <td
                {...props}
                style={{
                  ...props.style,
                  background: "#FFF",
                  color: "#000",
                }}
                onMouseDown={onRowMouseDown}
                onMouseUp={onRowMouseUp}
              >
                <div className="cell-data line-clamp-2">
                  <Tooltip title={props.children}>{props.children}</Tooltip>
                </div>
              </td>
            );
          },
        },
      }}
    >
      {columns.map((col) => {
        const customHeaderCell = getElementBySymbol(col.children, HEADER_CELL_CORE_SYMBOL);
        const customRowCellRenderFn = getElementRenderFunctionBySymbol(
          col.children,
          ROW_CELL_CORE_SYMBOL,
        );

        return (
          <Column
            key={col.apiKey}
            title={customHeaderCell ? customHeaderCell : col.header}
            dataIndex={col.apiKey}
            align={col.align}
            fixed={col.sticky}
            width={col.minWidth}
            onHeaderCell={() => ({
              style: col.headerStyle,
              className: "HEADER-CELL",
            })}
            onCell={() => ({
              style: col.cellStyle,
              className: "DATA-CELL",
            })}
            render={(value, record, index) => {
              if (customRowCellRenderFn) {
                return customRowCellRenderFn(value, record, index);
              }
              // Handle object values
              if (value && typeof value === "object") {
                return JSON.stringify(value);
              }
              return value;
            }}
          />
        );
      })}
    </Table>
  );
};

export const TableCore = memo(TableCoreInner);
