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
  maCoSo: {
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
  tenCoSo: {
    defaultValue: null,
    mapFromApi: (res: any) => res.name,
    mapToApi: (value: string) => ({
      name: value,
    }),
    syncValue: [
      {
        defaultValue: null,
        transform: (value: any) => null,
      },
    ],
  },
  diaChi: {
    defaultValue: null,
    mapFromApi: (res: any) => res.address,
    mapToApi: (value: string) => ({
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
};

export default function FacilityForm() {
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
    "getFacilityById",
    "postFacility",
    "putFacility",
    EAppRoute.facility_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form cơ sở"
        onBack={() => onBack(EAppRoute.facility_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate ? "Thêm mới cơ sở" : isUpdate ? "Chỉnh sửa cơ sở" : "Xem chi tiết cơ sở"}
        </FormTitleBase>

        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Các hành động ở chế độ xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.facility_update)}
            />
          </ActionsInViewModeBase>
        )}

        <FormRowDefaultGapX20pxBase>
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
            data-mark="⛔ Tên cơ sở"
            name={KEY.tenCoSo}
            label="Tên cơ sở"
            placeholder="Nhập tên cơ sở"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập tên cơ sở",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Địa chỉ"
            name={KEY.diaChi}
            label="Địa chỉ"
            placeholder="Nhập địa chỉ"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập địa chỉ",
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
        </FormRowDefaultGapX20pxBase>

        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.facility_list)}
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
