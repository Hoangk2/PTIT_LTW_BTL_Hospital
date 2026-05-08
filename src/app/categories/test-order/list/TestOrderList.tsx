import CreateButtonBase from "@shared/base/buttons/CreateButtonBase";
import ResetIconButtonBase from "@shared/base/buttons/ResetIconButtonBase";
import SearchButtonBase from "@shared/base/buttons/SearchButtonBase";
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
import TestOrderTable from "./TestOrderTable";

const FORM_CONFIG = {
  timKiemNhanh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ quickSearch: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maChiDinh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maHoSoKham: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ recordCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maXetNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ testCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBacSiChiDinh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ doctorCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayChiDinh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ orderDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function TestOrderList() {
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
  } = useListTableLayoutFacadeBase(FORM_CONFIG, "postTestOrderList", "deleteTestOrder");

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.test_order_view);
  }, []);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh sách chỉ định xét nghiệm</ListTableTitleBase>
      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.test_order_create)}
        />
      </ListTableActions>
      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã chỉ định"
            name="maChiDinh"
            label="Mã chỉ định"
            placeholder="Nhập mã chỉ định"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã hồ sơ khám"
            name="maHoSoKham"
            label="Mã hồ sơ khám"
            placeholder="Nhập mã hồ sơ khám"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã xét nghiệm"
            name="maXetNghiem"
            label="Mã xét nghiệm"
            placeholder="Nhập mã xét nghiệm"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã bác sĩ chỉ định"
            name="maBacSiChiDinh"
            label="Mã bác sĩ chỉ định"
            placeholder="Nhập mã bác sĩ"
            isDisabled={false}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày chỉ định"
            name="ngayChiDinh"
            label="Ngày chỉ định"
            placeholder="Chọn ngày chỉ định"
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

      <TestOrderTable
        data-mark="⛔ Bảng danh sách chỉ định xét nghiệm"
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
