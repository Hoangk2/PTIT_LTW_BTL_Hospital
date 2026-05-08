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
import PatientTable from "./PatientTable";

const FORM_CONFIG = {
  timKiemNhanh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ quickSearch: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBenhNhan: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  hoTen: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ fullName: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soDienThoai: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ phoneNumber: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soCanCuoc: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ identityNumber: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soBaoHiemYTe: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ healthInsuranceNumber: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  gioiTinh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ gender: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayTao: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ createdDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function PatientList() {
  const {
    STATUS_OPTIONS,
    GENDER_OPTIONS,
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
  } = useListTableLayoutFacadeBase(FORM_CONFIG, "postPatientList", "deletePatient");

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.patient_view);
  }, []);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh sách bệnh nhân</ListTableTitleBase>

      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.patient_create)}
        />
      </ListTableActions>

      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã BN"
            name="maBenhNhan"
            label="Mã BN"
            placeholder="Nhập mã bệnh nhân"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Họ tên BN"
            name="hoTen"
            label="Họ tên BN"
            placeholder="Nhập họ tên bệnh nhân"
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
            data-mark="⛔ Số căn cước"
            name="soCanCuoc"
            label="Số căn cước"
            placeholder="Nhập số căn cước"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Số BHYT"
            name="soBaoHiemYTe"
            label="Số bảo hiểm y tế"
            placeholder="Nhập số BHYT"
            isDisabled={false}
            rules={{}}
          />
          <ComboboxDefaultBase
            data-mark="⛔ Giới tính"
            name="gioiTinh"
            label="Giới tính"
            placeholder="Chọn giới tính"
            isDisabled={false}
            options={GENDER_OPTIONS}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày tạo"
            name="ngayTao"
            label="Ngày tạo"
            placeholder="Chọn ngày tạo"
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

      <PatientTable
        data-mark="⛔ Bảng danh sách bệnh nhân"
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
