import { FormProvider } from "react-hook-form";

import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { useLayoutVer01FacadeBase } from "@shared/base/facades/useLayoutVer01FacadeBase";
import { FormRowDefaultGapX20pxBase } from "@shared/base/grid/form-row/form-row-default-gap-x-20.base";
import ActionsInViewModeBase from "@shared/base/layouts/form-layout-ver-01/ActionsInViewModeBase";
import FormFooterActionsBase from "@shared/base/layouts/form-layout-ver-01/FormFooterActionsBase";
import FormLayoutVer01Base from "@shared/base/layouts/form-layout-ver-01/FormLayoutVer01Base";
import FormTitleBase from "@shared/base/layouts/form-layout-ver-01/FormTitleBase";

const FORM_CONFIG = {
  id: {
    defaultValue: null,
    mapFromApi: (res: any) => res.id,
    mapToApi: (id: string) => ({ id: id }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBenhNhan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  hoTen: {
    defaultValue: null,
    mapFromApi: (res: any) => res.fullName,
    mapToApi: (value: string) => ({ fullName: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngaySinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.dateOfBirth,
    mapToApi: (value: string) => ({ dateOfBirth: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  gioiTinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.gender,
    mapToApi: (value: string) => ({ gender: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soDienThoai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.phoneNumber,
    mapToApi: (value: string) => ({ phoneNumber: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soCanCuoc: {
    defaultValue: null,
    mapFromApi: (res: any) => res.identityNumber,
    mapToApi: (value: string) => ({ identityNumber: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  diaChi: {
    defaultValue: null,
    mapFromApi: (res: any) => res.address,
    mapToApi: (value: string) => ({ address: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soBaoHiemYTe: {
    defaultValue: null,
    mapFromApi: (res: any) => res.healthInsuranceNumber,
    mapToApi: (value: string) => ({ healthInsuranceNumber: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayTao: {
    defaultValue: null,
    mapFromApi: (res: any) => res.createdDate,
    mapToApi: (value: string) => ({ createdDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function PatientForm() {
  const {
    KEY,
    GENDER_OPTIONS,
    onBack,
    methods,
    isCreate,
    isUpdate,
    isView,
    onNavigateToUpdate,
    handleSubmit,
    onValid,
    onInvalid,
  } = useLayoutVer01FacadeBase(
    FORM_CONFIG,
    "getPatientById",
    "postPatient",
    "putPatient",
    EAppRoute.patient_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form bệnh nhân"
        onBack={() => onBack(EAppRoute.patient_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới bệnh nhân"
            : isUpdate
              ? "Chỉnh sửa bệnh nhân"
              : "Xem chi tiết bệnh nhân"}
        </FormTitleBase>

        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Các hành động ở chế độ xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.patient_update)}
            />
          </ActionsInViewModeBase>
        )}

        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã BN"
            name={KEY.maBenhNhan}
            label="Mã BN"
            placeholder="Nhập mã bệnh nhân"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã bệnh nhân" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Họ tên BN"
            name={KEY.hoTen}
            label="Họ tên BN"
            placeholder="Nhập họ tên bệnh nhân"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập họ tên" }}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày sinh"
            name={KEY.ngaySinh}
            label="Ngày sinh"
            placeholder="Chọn ngày sinh"
            isDisabled={isView}
            rules={{ required: "Vui lòng chọn ngày sinh" }}
          />
          <ComboboxDefaultBase
            data-mark="⛔ Giới tính"
            name={KEY.gioiTinh}
            label="Giới tính"
            placeholder="Chọn giới tính"
            options={GENDER_OPTIONS}
            isDisabled={isView}
            rules={{ required: "Vui lòng chọn giới tính" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Số điện thoại"
            name={KEY.soDienThoai}
            label="Số điện thoại"
            placeholder="Nhập số điện thoại"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập số điện thoại" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Số căn cước"
            name={KEY.soCanCuoc}
            label="Số căn cước"
            placeholder="Nhập số căn cước"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập số căn cước" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Địa chỉ"
            name={KEY.diaChi}
            label="Địa chỉ"
            placeholder="Nhập địa chỉ"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập địa chỉ" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Số BHYT"
            name={KEY.soBaoHiemYTe}
            label="Số bảo hiểm y tế"
            placeholder="Nhập số BHYT"
            isDisabled={isView}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày tạo"
            name={KEY.ngayTao}
            label="Ngày tạo"
            placeholder="Chọn ngày tạo"
            isDisabled={isView}
            rules={{}}
          />
        </FormRowDefaultGapX20pxBase>

        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.patient_list)}
            />
            <SaveButtonBase
              data-mark="⛔ Lưu lại"
              onClick={handleSubmit(onValid, onInvalid)}
            />
          </FormFooterActionsBase>
        )}
      </FormLayoutVer01Base>
    </FormProvider>
  );
}
