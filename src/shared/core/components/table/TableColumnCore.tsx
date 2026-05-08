export const TABLE_COLUMN_CORE_SYMBOL = Symbol("TABLE_COLUMN_CORE");

TableColumnCore.$$type = TABLE_COLUMN_CORE_SYMBOL;

export interface ITableColumnCoreProps {
  "data-mark": string;
  header: string;
  apiKey: string;
  width: string | null;
  minWidth: string;
  widthRatio: number | null;
  align: "left" | "center" | "right";
  sticky: "left" | "right" | null;
  children?: React.ReactNode;
}

export default function TableColumnCore(props: ITableColumnCoreProps) {
  return null;
}
