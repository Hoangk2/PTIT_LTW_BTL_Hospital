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
  maPhongKham: {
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
  tenPhongKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.name,
    mapToApi: (value: string) => ({
      name: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  loaiPhong: {
    defaultValue: null,
    mapFromApi: (res: any) => res.roomType,
    mapToApi: (value: string) => ({
      roomType: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  tang: {
    defaultValue: null,
    mapFromApi: (res: any) => res.floor,
    mapToApi: (value: string) => ({
      floor: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.status,
    mapToApi: (value: string) => ({
      status: value,
    }),
    syncValue: [
      {
        sourceKey: null,
        transform: (value: any) => null,
      },
    ],
  },
};

export default function ClinicForm() {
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
    "getClinicById",
    "postClinic",
    "putClinic",
    EAppRoute.clinic_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form phòng khám"
        onBack={() => onBack(EAppRoute.clinic_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới phòng khám"
            : isUpdate
              ? "Chỉnh sửa phòng khám"
              : "Xem chi tiết phòng khám"}
        </FormTitleBase>

        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Các hành động ở chế độ xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.clinic_update)}
            />
          </ActionsInViewModeBase>
        )}

        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã phòng khám"
            name={KEY.maPhongKham}
            label="Mã phòng khám"
            placeholder="Nhập mã phòng khám"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập mã phòng khám",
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
            data-mark="⛔ Tên phòng khám"
            name={KEY.tenPhongKham}
            label="Tên phòng khám"
            placeholder="Nhập tên phòng khám"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập tên phòng khám",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Loại phòng"
            name={KEY.loaiPhong}
            label="Loại phòng"
            placeholder="Nhập loại phòng"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập loại phòng",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Tầng"
            name={KEY.tang}
            label="Tầng"
            placeholder="Nhập tầng"
            isDisabled={isView}
            rules={{
              required: "Vui lòng nhập tầng",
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
              onClick={() => onBack(EAppRoute.clinic_list)}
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
