import { FormProvider } from "react-hook-form";

import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { useLayoutVer01FacadeBase } from "@shared/base/facades/useLayoutVer01FacadeBase";
import { FormRowDefaultGapX20pxBase } from "@shared/base/grid/form-row/form-row-default-gap-x-20.base";
import ActionsInViewModeBase from "@shared/base/layouts/form-layout-ver-01/ActionsInViewModeBase";
import FormFooterActionsBase from "@shared/base/layouts/form-layout-ver-01/FormFooterActionsBase";
import FormLayoutVer01Base from "@shared/base/layouts/form-layout-ver-01/FormLayoutVer01Base";
import FormTitleBase from "@shared/base/layouts/form-layout-ver-01/FormTitleBase";

const GENDER_OPTIONS = [
  { label: "Nam", value: "Nam" },
  { label: "Nữ", value: "Nữ" },
  { label: "Khác", value: "Khác" },
];

const FORM_CONFIG = {
  id: {
    defaultValue: null,
    mapFromApi: (res: any) => res.id,
    mapToApi: (id: string) => ({ id: id }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  maBacSi: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({
      code: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  hoTen: {
    defaultValue: null,
    mapFromApi: (res: any) => res.fullName,
    mapToApi: (value: string) => ({
      fullName: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  chuyenKhoa: {
    defaultValue: null,
    mapFromApi: (res: any) => res.specialty,
    mapToApi: (value: string) => ({
      specialty: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  hocVi: {
    defaultValue: null,
    mapFromApi: (res: any) => res.degree,
    mapToApi: (value: string) => ({
      degree: value,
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
    mapFromApi: (res: any) => res.phoneNumber,
    mapToApi: (value: string) => ({
      phoneNumber: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  email: {
    defaultValue: null,
    mapFromApi: (res: any) => res.email,
    mapToApi: (value: string) => ({
      email: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  maCoSo: {
    defaultValue: null,
    mapFromApi: (res: any) => res.facilityCode,
    mapToApi: (value: string) => ({
      facilityCode: value,
    }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  gioiTinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.gender,
    mapToApi: (value: string) => ({
      gender: value,
    }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngaySinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.dateOfBirth,
    mapToApi: (value: string) => ({
      dateOfBirth: value,
    }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  diaChi: {
    defaultValue: null,
    mapFromApi: (res: any) => res.address,
    mapToApi: (value: string) => ({
      address: value,
    }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soNamKinhNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => res.experienceYears,
    mapToApi: (value: any) => ({
      experienceYears: value ? parseInt(String(value)) : 0,
    }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.status,
    mapToApi: (value: string) => ({
      status: value,
    }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function DoctorForm() {
  const {
    KEY,
    onBack,
    methods,
    isCreate,
    isUpdate,
    isView,
    onNavigateToUpdate,
    handleSubmit,
    onValid,
    onInvalid,
    STATUS_OPTIONS,
  } = useLayoutVer01FacadeBase(
    FORM_CONFIG,
    "getDoctorById",
    "postDoctor",
    "putDoctor",
    EAppRoute.doctor_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form bác sĩ"
        onBack={() => onBack(EAppRoute.doctor_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate ? "Thêm mới bác sĩ" : isUpdate ? "Chỉnh sửa bác sĩ" : "Xem chi tiết bác sĩ"}
        </FormTitleBase>

        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Các hành động ở chế độ xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.doctor_update)}
            />
          </ActionsInViewModeBase>
        )}

        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã bác sĩ"
            name={KEY.maBacSi}
            label="Mã bác sĩ"
            placeholder="Nhập mã bác sĩ"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập mã bác sĩ",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Họ và tên"
            name={KEY.hoTen}
            label="Họ và tên"
            placeholder="Nhập họ và tên"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập họ và tên",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Chuyên khoa"
            name={KEY.chuyenKhoa}
            label="Chuyên khoa"
            placeholder="Nhập chuyên khoa"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập chuyên khoa",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Học vị"
            name={KEY.hocVi}
            label="Học vị"
            placeholder="Nhập học vị (BS, ThS, TS...)"
            isDisabled={isView}
          />

          <InputTextDefaultBase
            data-mark="⛔ Số điện thoại"
            name={KEY.soDienThoai}
            label="Số điện thoại"
            placeholder="Nhập số điện thoại"
            isDisabled={isView}
          />

          <InputTextDefaultBase
            data-mark="⛔ Email"
            name={KEY.email}
            label="Email"
            placeholder="Nhập email"
            isDisabled={isView}
          />

          <ComboboxDefaultBase
            data-mark="⛔ Giới tính"
            name={KEY.gioiTinh}
            label="Giới tính"
            placeholder="Chọn giới tính"
            options={GENDER_OPTIONS}
            isDisabled={isView}
          />

          <InputTextDefaultBase
            data-mark="⛔ Ngày sinh"
            name={KEY.ngaySinh}
            label="Ngày sinh"
            placeholder="YYYY-MM-DD"
            isDisabled={isView}
          />

          <InputTextDefaultBase
            data-mark="⛔ Địa chỉ"
            name={KEY.diaChi}
            label="Địa chỉ"
            placeholder="Nhập địa chỉ"
            isDisabled={isView}
          />

          <InputTextDefaultBase
            data-mark="⛔ Số năm kinh nghiệm"
            name={KEY.soNamKinhNghiem}
            label="Số năm kinh nghiệm"
            placeholder="Nhập số năm kinh nghiệm"
            isDisabled={isView}
            type="number"
          />

          <InputTextDefaultBase
            data-mark="⛔ Mã cơ sở"
            name={KEY.maCoSo}
            label="Mã cơ sở"
            placeholder="Nhập mã cơ sở"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập mã cơ sở",
            }}
          />

          <ComboboxDefaultBase
            data-mark="⛔ Trạng thái"
            name={KEY.trangThai}
            label="Trạng thái"
            placeholder="Nhập trạng thái"
            options={STATUS_OPTIONS}
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập trạng thái",
            }}
          />
        </FormRowDefaultGapX20pxBase>

        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.doctor_list)}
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
