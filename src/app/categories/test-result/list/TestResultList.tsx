import CreateButtonBase from "@shared/base/buttons/CreateButtonBase";
import ResetIconButtonBase from "@shared/base/buttons/ResetIconButtonBase";
import SearchButtonBase from "@shared/base/buttons/SearchButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { useListTableLayoutFacadeBase } from "@shared/base/facades/useListTableLayoutFacadeBase";
import FlexRowCenterEndGap16px16pxBase from "@shared/base/flex/FlexRowCenterEndGap16px16pxBase";
import { FormRowDefaultGapX20pxBase } from "@shared/base/grid/form-row/form-row-default-gap-x-20.base";
import ListTableActions from "@shared/base/layouts/list-table-layout/ListTableActions";
import ListTableLayoutBase from "@shared/base/layouts/list-table-layout/ListTableLayoutBase";
import { ListTableTitleBase } from "@shared/base/texts/ListTableTitleBase";
import { ITableClickRowEvent } from "@shared/core/types/common.core.interface";
import { useCallback } from "react";
import { FormProvider } from "react-hook-form";
import TestResultTable from "./TestResultTable";

const FORM_CONFIG = {
  timKiemNhanh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ quickSearch: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maKetQua: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maChiDinhXetNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ orderCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maNVThucHien: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ performerCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayThucHien: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ performDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function TestResultList() {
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
  } = useListTableLayoutFacadeBase(FORM_CONFIG, "postTestResultList", "deleteTestResult");

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.test_result_view);
  }, []);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh sách kết quả xét nghiệm</ListTableTitleBase>
      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.test_result_create)}
        />
      </ListTableActions>
      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã kết quả"
            name="maKetQua"
            label="Mã kết quả"
            placeholder="Nhập mã kết quả"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã chỉ định xét nghiệm"
            name="maChiDinhXetNghiem"
            label="Mã chỉ định XN"
            placeholder="Nhập mã chỉ định"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã NV thực hiện"
            name="maNVThucHien"
            label="Mã NV thực hiện"
            placeholder="Nhập mã nhân viên"
            isDisabled={false}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày thực hiện"
            name="ngayThucHien"
            label="Ngày thực hiện"
            placeholder="Chọn ngày thực hiện"
            isDisabled={false}
            rules={{}}
          />
          <ComboboxDefaultBase
            data-mark="⛔ Trạng thái"
            name="trangThai"
            label="Trạng thái"
            placeholder="Chọn trạng thái"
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
            onClick={methods.handleSubmit(onValid, onInvalid)}
          />
        </FlexRowCenterEndGap16px16pxBase>
      </FormProvider>
      <TestResultTable
        data-mark="⛔ Bảng danh sách kết quả xét nghiệm"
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
