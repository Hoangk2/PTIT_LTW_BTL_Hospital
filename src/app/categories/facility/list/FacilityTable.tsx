import DeleteButtonBase from "@shared/base/buttons/DeleteButtonBase";
import DeleteIconButtonBase from "@shared/base/buttons/DeleteIconButtonBase";
import UpdateIconButtonBase from "@shared/base/buttons/UpdateIconButtonBase";
import { ListTableBase } from "@shared/base/components/list-table/ListTableBase";
import ListTableColumnCore from "@shared/base/components/list-table/ListTableColumnBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import ListTableBatchActions from "@shared/base/layouts/list-table-layout/ListTableBatchActions";
import HeaderCellCore, {
  IHeaderCellCoreChildrenProps,
} from "@shared/core/components/table/HeaderCellCore";
import RowCellCore, { IRowCellCoreChildrenProps } from "@shared/core/components/table/RowCellCore";
import { IPagination, ITableClickRowEvent } from "@shared/core/types/common.core.interface";
import { memo } from "react";

const FacilityTable = ({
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
                onClick={() => onNavigateToUpdate(props.rowData, EAppRoute.facility_update)}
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
        data-mark="⛔ Mã cơ sở"
        header="Mã cơ sở"
        apiKey="code"
        width={null}
        minWidth="200px"
        widthRatio={1}
        sticky="left"
        align="left"
        isAllowHide={false}
        isVisible={true}
      >
        <HeaderCellCore>{(props: IHeaderCellCoreChildrenProps) => "Nhiệm vụ 2222"}</HeaderCellCore>

        <RowCellCore>
          {(props: IRowCellCoreChildrenProps) => <div>{props.cellValue}</div>}
        </RowCellCore>
      </ListTableColumnCore>

      <ListTableColumnCore
        data-mark="⛔ Tên cơ sở"
        header="Tên cơ sở"
        apiKey="name"
        width={null}
        minWidth="200px"
        widthRatio={1}
        sticky={null}
        align="left"
        isAllowHide={true}
        isVisible={true}
      />

      <ListTableColumnCore
        data-mark="⛔ Địa chỉ"
        header="Địa chỉ"
        apiKey="address"
        width={null}
        minWidth="200px"
        widthRatio={1}
        sticky={null}
        align="left"
        isAllowHide={true}
        isVisible={true}
      />

      <ListTableColumnCore
        data-mark="⛔ Số điện thoại"
        header="Số điện thoại"
        apiKey="phoneNumber"
        width={null}
        minWidth="200px"
        widthRatio={1}
        sticky={null}
        align="left"
        isAllowHide={true}
        isVisible={true}
      />
    </ListTableBase>
  );
};

export default memo(FacilityTable);
