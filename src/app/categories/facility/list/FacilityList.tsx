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
import FacilityTable from "./FacilityTable";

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
  maCoSo: {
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
  tenCoSo: {
    defaultValue: null,
    mapFromApi: (value: any) => ({}),
    mapToApi: (value: any) => ({
      name: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  diaChi: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: any) => ({
      address: value,
    }),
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
    mapToApi: (value: any) => ({
      phoneNumber: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
};

export default function FacilityList() {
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
    onValid,
    onInvalid,
  } = useListTableLayoutFacadeBase(FORM_CONFIG, "postFacilityList", "deleteFacility");

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.facility_view);
  }, []);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh sách cơ sở</ListTableTitleBase>

      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.facility_create)}
        />
      </ListTableActions>

      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã cơ sở"
            name="maCoSo"
            label="Mã cơ sở"
            placeholder="Nhập mã cơ sở"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Tên cơ sở"
            name="tenCoSo"
            label="Tên cơ sở"
            placeholder="Nhập tên cơ sở"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Địa chỉ"
            name="diaChi"
            label="Địa chỉ"
            placeholder="Nhập địa chỉ"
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
            onClick={methods.handleSubmit(onValid, onInvalid)}
          />
        </FlexRowCenterEndGap16px16pxBase>
      </FormProvider>

      <FacilityTable
        data-mark="⛔ Bảng danh sách cơ sở"
        tableData={tableData}
        totalElements={totalElements}
        pagination={pagination}
        onNavigateToUpdate={onNavigateToUpdate}
        onClickRow={onRowClicked}
        onDelete={onDelete}
        onPaginationChange={onPaginationChange}
      />
    </ListTableLayoutBase>
  );
}
