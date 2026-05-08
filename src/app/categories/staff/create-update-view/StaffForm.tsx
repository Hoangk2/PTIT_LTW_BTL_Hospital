import { FormProvider } from "react-hook-form";

import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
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
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  maNV: {
    defaultValue: null,
    mapFromApi: (res: any) => res.staffCode,
    mapToApi: (value: string) => ({
      staffCode: value,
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
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  hoTenNV: {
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
  chucVu: {
    defaultValue: null,
    mapFromApi: (res: any) => res.position,
    mapToApi: (value: string) => ({
      position: value,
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
  trangThaiLamViec: {
    defaultValue: null,
    mapFromApi: (res: any) => res.workStatus,
    mapToApi: (value: string) => ({
      workStatus: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
};

export default function StaffForm() {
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
  } = useLayoutVer01FacadeBase(
    FORM_CONFIG,
    "getStaffById",
    "postStaff",
    "putStaff",
    EAppRoute.staff_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form nhân viên"
        onBack={() => onBack(EAppRoute.staff_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới nhân viên"
            : isUpdate
              ? "Chỉnh sửa nhân viên"
              : "Xem chi tiết nhân viên"}
        </FormTitleBase>

        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Các hành động ở chế độ xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.staff_update)}
            />
          </ActionsInViewModeBase>
        )}

        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã NV"
            name={KEY.maNV}
            label="Mã NV"
            placeholder="Nhập mã NV"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập mã NV",
            }}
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

          <InputTextDefaultBase
            data-mark="⛔ Họ tên NV"
            name={KEY.hoTenNV}
            label="Họ tên NV"
            placeholder="Nhập họ tên NV"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập họ tên NV",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Chức vụ"
            name={KEY.chucVu}
            label="Chức vụ"
            placeholder="Nhập chức vụ"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập chức vụ",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Số điện thoại"
            name={KEY.soDienThoai}
            label="Số điện thoại"
            placeholder="Nhập số điện thoại"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập số điện thoại",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Email"
            name={KEY.email}
            label="Email"
            placeholder="Nhập email"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập email",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Trạng thái làm việc"
            name={KEY.trangThaiLamViec}
            label="Trạng thái làm việc"
            placeholder="Nhập trạng thái làm việc"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập trạng thái làm việc",
            }}
          />
        </FormRowDefaultGapX20pxBase>

        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.staff_list)}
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
