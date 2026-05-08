import {
  ITableColumnCoreProps,
  TABLE_COLUMN_CORE_SYMBOL,
} from "@shared/core/components/table/TableColumnCore";

ListTableColumnCore.$$type = TABLE_COLUMN_CORE_SYMBOL;

export interface IListTableColumnCoreProps extends ITableColumnCoreProps {
  /** Cho phép ẩn hiện cột hay không */
  isAllowHide: boolean;
  /** Hiển thị cột */
  isVisible: boolean;
}

export default function ListTableColumnCore(props: IListTableColumnCoreProps) {
  return null;
}
