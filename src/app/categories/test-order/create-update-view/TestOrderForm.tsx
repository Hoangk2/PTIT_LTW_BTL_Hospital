import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { useLayoutVer01FacadeBase } from "@shared/base/facades/useLayoutVer01FacadeBase";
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
  maChiDinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.orderCode,
    mapToApi: (value: string) => ({ orderCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maHoSoKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maXetNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => res.testCode,
    mapToApi: (value: string) => ({ testCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBacSiChiDinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.doctorCode,
    mapToApi: (value: string) => ({ doctorCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayChiDinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.orderDate,
    mapToApi: (value: string) => ({ orderDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function TestOrderForm() {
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
    "getTestOrderById",
    "postTestOrder",
    "putTestOrder",
    EAppRoute.test_order_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form chỉ định xét nghiệm"
        onBack={() => onBack(EAppRoute.test_order_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới chỉ định xét nghiệm"
            : isUpdate
              ? "Chỉnh sửa chỉ định xét nghiệm"
              : "Xem chi tiết chỉ định xét nghiệm"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.test_order_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã chỉ định"
            name={KEY.maChiDinh}
            label="Mã chỉ định"
            placeholder="Nhập mã chỉ định"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã chỉ định" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã hồ sơ khám"
            name={KEY.maHoSoKham}
            label="Mã hồ sơ khám"
            placeholder="Nhập mã hồ sơ khám"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã hồ sơ khám" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã xét nghiệm"
            name={KEY.maXetNghiem}
            label="Mã xét nghiệm"
            placeholder="Nhập mã xét nghiệm"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã xét nghiệm" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã bác sĩ chỉ định"
            name={KEY.maBacSiChiDinh}
            label="Mã bác sĩ chỉ định"
            placeholder="Nhập mã bác sĩ"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã bác sĩ" }}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày chỉ định"
            name={KEY.ngayChiDinh}
            label="Ngày chỉ định"
            placeholder="Chọn ngày chỉ định"
            isDisabled={isView}
            rules={{ required: "Vui lòng chọn ngày chỉ định" }}
          />
        </FormRowDefaultGapX20pxBase>
        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.test_order_list)}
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
