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
import { FormProvider } from "react-hook-form";

const FORM_CONFIG = {
  id: {
    defaultValue: null,
    mapFromApi: (res: any) => res.id,
    mapToApi: (id: string) => ({ id }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maThuoc: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  tenThuoc: {
    defaultValue: null,
    mapFromApi: (res: any) => res.medicineName,
    mapToApi: (value: string) => ({ medicineName: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  donViTinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.unit,
    mapToApi: (value: string) => ({ unit: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  hamLuong: {
    defaultValue: null,
    mapFromApi: (res: any) => res.dosage,
    mapToApi: (value: string) => ({ dosage: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  giaBan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.price,
    mapToApi: (value: string) => ({ price: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.status,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function MedicineForm() {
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
    "getMedicineById",
    "postMedicine",
    "putMedicine",
    EAppRoute.medicine_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form thuốc"
        onBack={() => onBack(EAppRoute.medicine_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate ? "Thêm mới thuốc" : isUpdate ? "Chỉnh sửa thuốc" : "Xem chi tiết thuốc"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.medicine_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã thuốc"
            name={KEY.maThuoc}
            label="Mã thuốc"
            placeholder="Nhập mã thuốc"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã thuốc" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Tên thuốc"
            name={KEY.tenThuoc}
            label="Tên thuốc"
            placeholder="Nhập tên thuốc"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập tên thuốc" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Đơn vị tính"
            name={KEY.donViTinh}
            label="Đơn vị tính"
            placeholder="Nhập đơn vị tính"
            isDisabled={isView}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Hàm lượng"
            name={KEY.hamLuong}
            label="Hàm lượng"
            placeholder="Nhập hàm lượng"
            isDisabled={isView}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Giá bán"
            name={KEY.giaBan}
            label="Giá bán"
            placeholder="Nhập giá bán"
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
              onClick={() => onBack(EAppRoute.medicine_list)}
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
