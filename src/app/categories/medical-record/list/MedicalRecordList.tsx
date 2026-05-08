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
import MedicalRecordTable from "./MedicalRecordTable";

const FORM_CONFIG = {
  timKiemNhanh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ quickSearch: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maHoSoKham: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maPhieuKham: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ examCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBacSi: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ doctorCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayLap: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ issueDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function MedicalRecordList() {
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
    handleSelectionChange,
  } = useListTableLayoutFacadeBase(FORM_CONFIG, "postMedicalRecordList", "deleteMedicalRecord");

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.medical_record_view);
  }, []);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh sách bệnh án</ListTableTitleBase>
      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.medical_record_create)}
        />
      </ListTableActions>
      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã hồ sơ khám"
            name="maHoSoKham"
            label="Mã hồ sơ khám"
            placeholder="Nhập mã hồ sơ khám"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã phiếu khám"
            name="maPhieuKham"
            label="Mã phiếu khám"
            placeholder="Nhập mã phiếu khám"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã bác sĩ"
            name="maBacSi"
            label="Mã bác sĩ"
            placeholder="Nhập mã bác sĩ"
            isDisabled={false}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày lập"
            name="ngayLap"
            label="Ngày lập"
            placeholder="Chọn ngày lập"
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
      <MedicalRecordTable
        data-mark="⛔ Bảng danh sách bệnh án"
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
