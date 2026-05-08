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
import { FormProvider } from "react-hook-form";

const FORM_CONFIG = {
  id: {
    defaultValue: null,
    mapFromApi: (res: any) => res.id,
    mapToApi: (id: string) => ({ id }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maChiTietDonThuoc: {
    defaultValue: null,
    mapFromApi: (res: any) => res.detailCode,
    mapToApi: (value: string) => ({ detailCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maDonThuoc: {
    defaultValue: null,
    mapFromApi: (res: any) => res.prescriptionCode,
    mapToApi: (value: string) => ({ prescriptionCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maThuoc: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soLuong: {
    defaultValue: null,
    mapFromApi: (res: any) => res.quantity,
    mapToApi: (value: string) => ({ quantity: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  lieuDung: {
    defaultValue: null,
    mapFromApi: (res: any) => res.dosageInfo,
    mapToApi: (value: string) => ({ dosageInfo: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  cachDung: {
    defaultValue: null,
    mapFromApi: (res: any) => res.usage,
    mapToApi: (value: string) => ({ usage: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soNgayDung: {
    defaultValue: null,
    mapFromApi: (res: any) => res.daysOfUse,
    mapToApi: (value: string) => ({ daysOfUse: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function PrescriptionDetailForm() {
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
    "getPrescriptionDetailById",
    "postPrescriptionDetail",
    "putPrescriptionDetail",
    EAppRoute.prescription_detail_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form chi tiết đơn thuốc"
        onBack={() => onBack(EAppRoute.prescription_detail_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới chi tiết đơn thuốc"
            : isUpdate
              ? "Chỉnh sửa chi tiết đơn thuốc"
              : "Xem chi tiết đơn thuốc"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.prescription_detail_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã chi tiết đơn thuốc"
            name={KEY.maChiTietDonThuoc}
            label="Mã chi tiết"
            placeholder="Nhập mã chi tiết"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã chi tiết" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã đơn thuốc"
            name={KEY.maDonThuoc}
            label="Mã đơn thuốc"
            placeholder="Nhập mã đơn thuốc"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã đơn thuốc" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã thuốc"
            name={KEY.maThuoc}
            label="Mã thuốc"
            placeholder="Nhập mã thuốc"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã thuốc" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Số lượng"
            name={KEY.soLuong}
            label="Số lượng"
            placeholder="Nhập số lượng"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập số lượng" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Liều dùng"
            name={KEY.lieuDung}
            label="Liều dùng"
            placeholder="Nhập liều dùng"
            isDisabled={isView}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Cách dùng"
            name={KEY.cachDung}
            label="Cách dùng"
            placeholder="Nhập cách dùng"
            isDisabled={isView}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Số ngày dùng"
            name={KEY.soNgayDung}
            label="Số ngày dùng"
            placeholder="Nhập số ngày dùng"
            isDisabled={isView}
            rules={{}}
          />
        </FormRowDefaultGapX20pxBase>
        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.prescription_detail_list)}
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
