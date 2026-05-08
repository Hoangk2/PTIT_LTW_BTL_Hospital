import DeleteButtonBase from "@shared/base/buttons/DeleteButtonBase";
import DeleteIconButtonBase from "@shared/base/buttons/DeleteIconButtonBase";
import UpdateIconButtonBase from "@shared/base/buttons/UpdateIconButtonBase";
import { ListTableBase } from "@shared/base/components/list-table/ListTableBase";
import ListTableColumnCore from "@shared/base/components/list-table/ListTableColumnBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import ListTableBatchActions from "@shared/base/layouts/list-table-layout/ListTableBatchActions";
import RowCellCore, { IRowCellCoreChildrenProps } from "@shared/core/components/table/RowCellCore";
import { IPagination, ITableClickRowEvent } from "@shared/core/types/common.core.interface";
import { memo } from "react";

const PrescriptionTable = ({
  "data-mark": dataMark,
  tableData,
  totalElements,
  pagination,
  onClickRow,
  onPaginationChange,
  onNavigateToUpdate,
  onDelete,
}: {
  "data-mark": string;
  pagination: IPagination;
  tableData: any[];
  totalElements: number;
  onClickRow: (event: ITableClickRowEvent) => void;
  onPaginationChange: (pagination: IPagination) => void;
  onNavigateToUpdate: (rowData: any, route: string) => void;
  onDelete: (rowData: any[]) => void;
}) => {
  return (
    <ListTableBase
      data-mark={dataMark}
      tabConfigs={null}
      tableData={tableData}
      totalElements={totalElements}
      selectedTabIndex={0}
      rowKey="id"
      pagination={pagination}
      hasCheckbox
      hasColumnVisibility
      isShowCheckBox={true}
      onClickRow={onClickRow}
      onTabChange={() => {}}
      onPaginationChange={onPaginationChange}
    >
      <ListTableBatchActions data-mark="⛔ Thao tác hàng loạt">
        <DeleteButtonBase
          data-mark="⛔ Xóa"
          onClick={() => onDelete([])}
        />
      </ListTableBatchActions>
      <ListTableColumnCore
        data-mark="⛔ Thao tác"
        header="Thao tác"
        apiKey="__actions__"
        width="120px"
        minWidth="120px"
        widthRatio={0}
        sticky="left"
        align="center"
        isAllowHide={false}
        isVisible={true}
      >
        <RowCellCore>
          {(props: IRowCellCoreChildrenProps) => (
            <>
              <UpdateIconButtonBase
                data-mark="⛔ Chỉnh sửa"
                tooltipText="Chỉnh sửa"
                onClick={() => onNavigateToUpdate(props.rowData, EAppRoute.prescription_update)}
              />
              <DeleteIconButtonBase
                data-mark="⛔ Xóa"
                tooltipText="Xóa"
                onClick={() => onDelete([props.rowData])}
              />
            </>
          )}
        </RowCellCore>
      </ListTableColumnCore>
      <ListTableColumnCore
        data-mark="⛔ Mã đơn thuốc"
        header="Mã đơn thuốc"
        apiKey="prescriptionCode"
        width={null}
        minWidth="150px"
        widthRatio={1}
        sticky="left"
        align="left"
        isAllowHide={false}
        isVisible={true}
      >
        <RowCellCore>
          {(props: IRowCellCoreChildrenProps) => <div>{props.cellValue}</div>}
        </RowCellCore>
      </ListTableColumnCore>
      <ListTableColumnCore
        data-mark="⛔ Mã hồ sơ khám"
        header="Mã hồ sơ khám"
        apiKey="code"
        width={null}
        minWidth="150px"
        widthRatio={1}
        sticky={null}
        align="left"
        isAllowHide={true}
        isVisible={true}
      />
      <ListTableColumnCore
        data-mark="⛔ Ngày kê đơn"
        header="Ngày kê đơn"
        apiKey="prescriptionDate"
        width={null}
        minWidth="150px"
        widthRatio={1}
        sticky={null}
        align="left"
        isAllowHide={true}
        isVisible={true}
      />
      <ListTableColumnCore
        data-mark="⛔ Lời dặn"
        header="Lời dặn"
        apiKey="advice"
        width={null}
        minWidth="300px"
        widthRatio={1}
        sticky={null}
        align="left"
        isAllowHide={true}
        isVisible={true}
      />
    </ListTableBase>
  );
};

export default memo(PrescriptionTable);
