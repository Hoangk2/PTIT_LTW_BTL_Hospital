import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import TextAreaDefaultBase from "@shared/base/commons/text-area/TextAreaDefaultBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { useLayoutVer01FacadeBase } from "@shared/base/facades/useLayoutVer01FacadeBase";
import { FormRow_01_01_01_20px_0_0_Base } from "@shared/base/grid/form-row/form-row-01-01-01-20-0-0.base";
import { FormRowDefaultGapX20pxBase } from "@shared/base/grid/form-row/form-row-default-gap-x-20.base";
import ActionsInViewModeBase from "@shared/base/layouts/form-layout-ver-01/ActionsInViewModeBase";
import FormFooterActionsBase from "@shared/base/layouts/form-layout-ver-01/FormFooterActionsBase";
import FormLayoutVer01Base from "@shared/base/layouts/form-layout-ver-01/FormLayoutVer01Base";
import FormTitleBase from "@shared/base/layouts/form-layout-ver-01/FormTitleBase";
import { FormProvider } from "react-hook-form";

const FORM_CONFIG = {
  id: {
    defaultValue: null,
    mapFromApi: (res: any) => res.id,
    mapToApi: (id: string) => ({ id }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maDonThuoc: {
    defaultValue: null,
    mapFromApi: (res: any) => res.prescriptionCode,
    mapToApi: (value: string) => ({ prescriptionCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maHoSoKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayKeDon: {
    defaultValue: null,
    mapFromApi: (res: any) => res.prescriptionDate,
    mapToApi: (value: string) => ({ prescriptionDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  loiDan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.advice,
    mapToApi: (value: string) => ({ advice: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function PrescriptionForm() {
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
    "getPrescriptionById",
    "postPrescription",
    "putPrescription",
    EAppRoute.prescription_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form đơn thuốc"
        onBack={() => onBack(EAppRoute.prescription_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới đơn thuốc"
            : isUpdate
              ? "Chỉnh sửa đơn thuốc"
              : "Xem chi tiết đơn thuốc"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.prescription_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã đơn thuốc"
            name={KEY.maDonThuoc}
            label="Mã đơn thuốc"
            placeholder="Nhập mã đơn thuốc"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã đơn thuốc" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã hồ sơ khám"
            name={KEY.maHoSoKham}
            label="Mã hồ sơ khám"
            placeholder="Nhập mã hồ sơ khám"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã hồ sơ khám" }}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày kê đơn"
            name={KEY.ngayKeDon}
            label="Ngày kê đơn"
            placeholder="Chọn ngày kê đơn"
            isDisabled={isView}
            rules={{ required: "Vui lòng chọn ngày kê đơn" }}
          />
        </FormRowDefaultGapX20pxBase>

        <FormRow_01_01_01_20px_0_0_Base>
          <TextAreaDefaultBase
            data-mark="⛔ Lời dặn"
            name={KEY.loiDan}
            label="Lời dặn"
            placeholder="Nhập lời dặn"
            isDisabled={isView}
            rules={{}}
          />
        </FormRow_01_01_01_20px_0_0_Base>

        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.prescription_list)}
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
