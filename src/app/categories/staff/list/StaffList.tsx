import { useCallback } from "react";

import CreateButtonBase from "@shared/base/buttons/CreateButtonBase";
import ResetIconButtonBase from "@shared/base/buttons/ResetIconButtonBase";
import SearchButtonBase from "@shared/base/buttons/SearchButtonBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { useListTableLayoutFacadeBase } from "@shared/base/facades/useListTableLayoutFacadeBase";
import FlexRowCenterEndGap16px16pxBase from "@shared/base/flex/FlexRowCenterEndGap16px16pxBase";
import { FormRowDefaultGapX20pxBase } from "@shared/base/grid/form-row/form-row-default-gap-x-20.base";
import ListTableActions from "@shared/base/layouts/list-table-layout/ListTableActions";
import ListTableLayoutBase from "@shared/base/layouts/list-table-layout/ListTableLayoutBase";
import { ListTableTitleBase } from "@shared/base/texts/ListTableTitleBase";
import { ITableClickRowEvent } from "@shared/core/types/common.core.interface";
import { FormProvider } from "react-hook-form";
import StaffTable from "./StaffTable";

const FORM_CONFIG = {
  timKiemNhanh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ quickSearch: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  maNV: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  maCoSo: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ facilityCode: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  hoTenNV: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ fullName: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  chucVu: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ position: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  soDienThoai: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ phoneNumber: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  email: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ email: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  trangThaiLamViec: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ workStatus: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
};

export default function StaffList() {
  const {
    methods,
    pagination,
    onNavigateToUpdate,
    onNavigateToCreate,
    onPaginationChange,
    tableData,
    totalElements,
    onDelete,
    onNavigateToView,
    onInvalid,
    onValid,
    handleSelectionChange,
  } = useListTableLayoutFacadeBase(FORM_CONFIG, "postStaffList", "deleteStaff");

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.staff_view);
  }, []);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh sách nhân viên</ListTableTitleBase>

      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.staff_create)}
        />
      </ListTableActions>

      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã NV"
            name="maNV"
            label="Mã NV"
            placeholder="Nhập mã NV"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Mã cơ sở"
            name="maCoSo"
            label="Mã cơ sở"
            placeholder="Nhập mã cơ sở"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Họ tên NV"
            name="hoTenNV"
            label="Họ tên NV"
            placeholder="Nhập họ tên NV"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Chức vụ"
            name="chucVu"
            label="Chức vụ"
            placeholder="Nhập chức vụ"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Số điện thoại"
            name="soDienThoai"
            label="Số điện thoại"
            placeholder="Nhập số điện thoại"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Email"
            name="email"
            label="Email"
            placeholder="Nhập email"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Trạng thái làm việc"
            name="trangThaiLamViec"
            label="Trạng thái làm việc"
            placeholder="Nhập trạng thái làm việc"
            isDisabled={false}
            rules={{}}
          />
        </FormRowDefaultGapX20pxBase>

        <FlexRowCenterEndGap16px16pxBase>
          <SearchButtonBase
            data-mark="⛔ Tìm kiếm"
            tooltipText="Tìm kiếm"
            isDisabled={false}
            onClick={methods.handleSubmit(onValid, onInvalid)}
          />

          <ResetIconButtonBase
            data-mark="⛔ Đặt lại"
            tooltipText="Đặt lại"
            isDisabled={false}
            onClick={() => {
              methods.reset();
              methods.handleSubmit(onValid, onInvalid)();
            }}
          />
        </FlexRowCenterEndGap16px16pxBase>
      </FormProvider>

      <StaffTable
        data-mark="⛔ Bảng danh sách nhân viên"
        tableData={tableData}
        totalElements={totalElements}
        pagination={pagination}
        onNavigateToUpdate={onNavigateToUpdate}
        onClickRow={onRowClicked}
        onDelete={onDelete}
        onPaginationChange={onPaginationChange}
        onSelectionChange={handleSelectionChange}
      />
    </ListTableLayoutBase>
  );
}
