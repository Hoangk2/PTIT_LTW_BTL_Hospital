import CreateButtonBase from "@shared/base/buttons/CreateButtonBase";
import ResetIconButtonBase from "@shared/base/buttons/ResetIconButtonBase";
import SearchButtonBase from "@shared/base/buttons/SearchButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute, EVietnameseExamStatus } from "@shared/base/enum-constant/CommonEnumBase";
import { useListTableLayoutFacadeBase } from "@shared/base/facades/useListTableLayoutFacadeBase";
import FlexRowCenterEndGap16px16pxBase from "@shared/base/flex/FlexRowCenterEndGap16px16pxBase";
import { FormRowDefaultGapX20pxBase } from "@shared/base/grid/form-row/form-row-default-gap-x-20.base";
import ListTableActions from "@shared/base/layouts/list-table-layout/ListTableActions";
import ListTableLayoutBase from "@shared/base/layouts/list-table-layout/ListTableLayoutBase";
import { ListTableTitleBase } from "@shared/base/texts/ListTableTitleBase";
import { ITableClickRowEvent } from "@shared/core/types/common.core.interface";
import { useCallback } from "react";
import { FormProvider } from "react-hook-form";
import MedicalExamTable from "./MedicalExamTable";

const FORM_CONFIG = {
  timKiemNhanh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ quickSearch: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maPhieuKham: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBenhNhan: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ patientCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maCoSo: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ facilityCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBacSi: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ doctorCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayKham: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ examDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function MedicalExamList() {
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
  } = useListTableLayoutFacadeBase(
    FORM_CONFIG,
    "postMedicalExamList",
    "deleteMedicalExam",
    EVietnameseExamStatus,
  );

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.medical_exam_view);
  }, []);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh sách phiếu khám</ListTableTitleBase>

      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.medical_exam_create)}
        />
      </ListTableActions>

      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã phiếu khám"
            name="maPhieuKham"
            label="Mã phiếu khám"
            placeholder="Nhập mã phiếu khám"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã BN"
            name="maBenhNhan"
            label="Mã BN"
            placeholder="Nhập mã bệnh nhân"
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
            data-mark="⛔ Mã bác sĩ"
            name="maBacSi"
            label="Mã bác sĩ"
            placeholder="Nhập mã bác sĩ"
            isDisabled={false}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày khám"
            name="ngayKham"
            label="Ngày khám"
            placeholder="Chọn ngày khám"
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
            onClick={() => {
              methods.reset();
              methods.handleSubmit(onValid, onInvalid)();
            }}
          />
        </FlexRowCenterEndGap16px16pxBase>
      </FormProvider>

      <MedicalExamTable
        data-mark="⛔ Bảng danh sách phiếu khám"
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
