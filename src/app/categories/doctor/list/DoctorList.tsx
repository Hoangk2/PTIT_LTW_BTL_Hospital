import { useCallback } from "react";

import CreateButtonBase from "@shared/base/buttons/CreateButtonBase";
import ResetIconButtonBase from "@shared/base/buttons/ResetIconButtonBase";
import SearchButtonBase from "@shared/base/buttons/SearchButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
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
import DoctorTable from "./DoctorTable";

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
  maBacSi: {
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
  tenBacSi: {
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
  chuyenKhoa: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ specialty: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  hocVi: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ degree: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
};

export default function DoctorList() {
  const {
    STATUS_OPTIONS,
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
    handleSelectionChange,
  } = useListTableLayoutFacadeBase(FORM_CONFIG, "postDoctorList", "deleteDoctor");

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.doctor_view);
  }, [onNavigateToView]);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh sách bác sĩ</ListTableTitleBase>

      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.doctor_create)}
        />
      </ListTableActions>

      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã bác sĩ"
            name="maBacSi"
            label="Mã bác sĩ"
            placeholder="Nhập mã bác sĩ"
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
            data-mark="⛔ Tên bác sĩ"
            name="tenBacSi"
            label="Tên bác sĩ"
            placeholder="Nhập tên bác sĩ"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Chuyên khoa"
            name="chuyenKhoa"
            label="Chuyên khoa"
            placeholder="Nhập chuyên khoa"
            isDisabled={false}
            rules={{}}
          />

          <InputTextDefaultBase
            data-mark="⛔ Học vị"
            name="hocVi"
            label="Học vị"
            placeholder="Nhập học vị"
            isDisabled={false}
            rules={{}}
          />

          <ComboboxDefaultBase
            data-mark="⛔ Trạng thái"
            name="trangThai"
            label="Trạng thái"
            placeholder="Nhập trạng thái"
            isDisabled={false}
            options={STATUS_OPTIONS}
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

      <DoctorTable
        data-mark="⛔ Bảng danh sách bác sĩ"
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
