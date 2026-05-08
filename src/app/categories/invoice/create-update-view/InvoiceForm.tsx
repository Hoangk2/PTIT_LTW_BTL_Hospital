import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute, EVietnameseInvoiceStatus } from "@shared/base/enum-constant/CommonEnumBase";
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
  maHoaDon: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maPhieuKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maCoSo: {
    defaultValue: null,
    mapFromApi: (res: any) => res.facilityCode,
    mapToApi: (value: string) => ({ facilityCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayLap: {
    defaultValue: null,
    mapFromApi: (res: any) => res.issueDate,
    mapToApi: (value: string) => ({ issueDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  tongTien: {
    defaultValue: null,
    mapFromApi: (res: any) => res.totalAmount,
    mapToApi: (value: string) => ({ totalAmount: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.status,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function InvoiceForm() {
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
    "getInvoiceById",
    "postInvoice",
    "putInvoice",
    EAppRoute.invoice_list,
    EVietnameseInvoiceStatus,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form hóa đơn"
        onBack={() => onBack(EAppRoute.invoice_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate ? "Thêm mới hóa đơn" : isUpdate ? "Chỉnh sửa hóa đơn" : "Xem chi tiết hóa đơn"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.invoice_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã hóa đơn"
            name={KEY.maHoaDon}
            label="Mã hóa đơn"
            placeholder="Nhập mã hóa đơn"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã hóa đơn" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã phiếu khám"
            name={KEY.maPhieuKham}
            label="Mã phiếu khám"
            placeholder="Nhập mã phiếu khám"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã phiếu khám" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã cơ sở"
            name={KEY.maCoSo}
            label="Mã cơ sở"
            placeholder="Nhập mã cơ sở"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã cơ sở" }}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày lập"
            name={KEY.ngayLap}
            label="Ngày lập"
            placeholder="Chọn ngày lập"
            isDisabled={isView}
            rules={{ required: "Vui lòng chọn ngày lập" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Tổng tiền"
            name={KEY.tongTien}
            label="Tổng tiền"
            placeholder="Nhập tổng tiền"
            isDisabled={isView}
            rules={{}}
          />
          <ComboboxDefaultBase
            data-mark="⛔ Trạng thái"
            name={KEY.trangThai}
            label="Trạng thái"
            placeholder="Chọn trạng thái"
            options={STATUS_OPTIONS}
            isDisabled={isView}
            rules={{}}
          />
        </FormRowDefaultGapX20pxBase>
        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.invoice_list)}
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
