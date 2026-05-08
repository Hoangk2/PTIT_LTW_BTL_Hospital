import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute, EVietnamesePaymentStatus } from "@shared/base/enum-constant/CommonEnumBase";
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
  maThanhToan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.paymentCode,
    mapToApi: (value: string) => ({ paymentCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maHoaDon: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayThanhToan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.paymentDate,
    mapToApi: (value: string) => ({ paymentDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  phuongThucThanhToan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.paymentMethod,
    mapToApi: (value: string) => ({ paymentMethod: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.status,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maNVThuNgan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.cashierCode,
    mapToApi: (value: string) => ({ cashierCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function PaymentForm() {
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
    "getPaymentById",
    "postPayment",
    "putPayment",
    EAppRoute.payment_list,
    EVietnamesePaymentStatus,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form thanh toán"
        onBack={() => onBack(EAppRoute.payment_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới thanh toán"
            : isUpdate
              ? "Chỉnh sửa thanh toán"
              : "Xem chi tiết thanh toán"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.payment_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã thanh toán"
            name={KEY.maThanhToan}
            label="Mã thanh toán"
            placeholder="Nhập mã thanh toán"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã thanh toán" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã hóa đơn"
            name={KEY.maHoaDon}
            label="Mã hóa đơn"
            placeholder="Nhập mã hóa đơn"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã hóa đơn" }}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày thanh toán"
            name={KEY.ngayThanhToan}
            label="Ngày thanh toán"
            placeholder="Chọn ngày thanh toán"
            isDisabled={isView}
            rules={{ required: "Vui lòng chọn ngày thanh toán" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Phương thức"
            name={KEY.phuongThucThanhToan}
            label="Phương thức thanh toán"
            placeholder="Nhập phương thức"
            isDisabled={isView}
            rules={{}}
          />
          <ComboboxDefaultBase
            data-mark="⛔ Trạng thái"
            name={KEY.trangThai}
            label="Trạng thái thanh toán"
            placeholder="Chọn trạng thái"
            options={STATUS_OPTIONS}
            isDisabled={isView}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã NV thu ngân"
            name={KEY.maNVThuNgan}
            label="Mã NV thu ngân"
            placeholder="Nhập mã NV thu ngân"
            isDisabled={isView}
            rules={{}}
          />
        </FormRowDefaultGapX20pxBase>
        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.payment_list)}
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
