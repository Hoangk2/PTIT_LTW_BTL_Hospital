import React from "react";
import { HEADER_CELL_CORE_SYMBOL, IHeaderCellCoreProps, isCellElement } from "./HeaderCellCore";

export const ROW_CELL_CORE_SYMBOL = Symbol("ROW_CELL_CORE");

RowCellCore.$$type = ROW_CELL_CORE_SYMBOL;

export interface IRowCellCoreChildrenProps {
  cellValue: any;
  rowData: any;
  index: number;
}

export interface IRowCellCoreProps extends Partial<IRowCellCoreChildrenProps> {
  children?: React.ReactNode | ((props: IRowCellCoreChildrenProps) => React.ReactNode);
}

export default function RowCellCore(props: IRowCellCoreProps) {
  if (typeof props.children === "function") {
    return (
      <>
        {props.children({
          cellValue: props.cellValue,
          rowData: props.rowData,
          index: props.index ?? 0,
        })}
      </>
    );
  }
  return <>{props.children}</>;
}

export const getElementBySymbol = (
  children: React.ReactNode,
  symbol: symbol = HEADER_CELL_CORE_SYMBOL,
): React.ReactNode | null => {
  const elements = React.Children.toArray(children).filter(
    (child): child is React.ReactElement<IHeaderCellCoreProps> => isCellElement(child, symbol),
  ) as React.ReactElement<IHeaderCellCoreProps>[];

  if (elements.length > 0) {
    const firstElement = elements[0];
    const childContent = firstElement.props.children;

    // Return as-is for any React content: string, number, ReactElement, Component
    if (typeof childContent === "function") return null;
    return childContent;
  }

  return null;
};

export const getElementRenderFunctionBySymbol = (
  children: React.ReactNode,
  symbol: symbol = HEADER_CELL_CORE_SYMBOL,
): ((value: any, record: any, index: number) => React.ReactNode) | null => {
  const elements = React.Children.toArray(children).filter(
    (child): child is React.ReactElement<IHeaderCellCoreProps> => isCellElement(child, symbol),
  ) as React.ReactElement<IHeaderCellCoreProps>[];

  if (elements.length > 0) {
    const firstElement = elements[0];

    return (value: any, record: any, index: number) => {
      return React.cloneElement(firstElement, {
        ...firstElement.props,
        cellValue: value,
        rowData: record,
        index: index,
      } as IHeaderCellCoreProps);
    };
  }

  return null;
};
