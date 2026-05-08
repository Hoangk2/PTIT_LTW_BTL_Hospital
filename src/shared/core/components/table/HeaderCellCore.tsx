import { IPropsCore } from "@shared/core/types/common.core.interface";
import React from "react";

export const HEADER_CELL_CORE_SYMBOL = Symbol("HEADER_CELL_CORE");

HeaderCellCore.$$type = HEADER_CELL_CORE_SYMBOL;

export interface IHeaderCellCoreChildrenProps {
  cellValue: any;
  rowData: any;
  index: number;
}

export interface IHeaderCellCoreProps
  extends Partial<IHeaderCellCoreChildrenProps>, Omit<IPropsCore, "children"> {
  children?: React.ReactNode | ((props: IHeaderCellCoreChildrenProps) => React.ReactNode);
}

export default function HeaderCellCore(props: IHeaderCellCoreProps) {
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

export function isCellElement(
  element: React.ReactNode,
  symbol: symbol = HEADER_CELL_CORE_SYMBOL,
): element is React.ReactElement<IHeaderCellCoreProps> {
  return React.isValidElement(element) && (element.type as any).$$type === symbol;
}
