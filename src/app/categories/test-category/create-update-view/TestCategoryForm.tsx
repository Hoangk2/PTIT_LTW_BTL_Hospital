import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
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
  maXetNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  tenXetNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => res.name,
    mapToApi: (value: string) => ({ name: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  donViTinh: {
    defaultValue: null,
    mapFromApi: (res: any) => res.unit,
    mapToApi: (value: string) => ({ unit: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  giaTien: {
    defaultValue: null,
    mapFromApi: (res: any) => res.price,
    mapToApi: (value: string) => ({ price: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  moTa: {
    defaultValue: null,
    mapFromApi: (res: any) => res.description,
    mapToApi: (value: string) => ({ description: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.status,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function TestCategoryForm() {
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
    "getTestCategoryById",
    "postTestCategory",
    "putTestCategory",
    EAppRoute.test_category_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form danh mục xét nghiệm"
        onBack={() => onBack(EAppRoute.test_category_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới xét nghiệm"
            : isUpdate
              ? "Chỉnh sửa xét nghiệm"
              : "Xem chi tiết xét nghiệm"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.test_category_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã xét nghiệm"
            name={KEY.maXetNghiem}
            label="Mã xét nghiệm"
            placeholder="Nhập mã xét nghiệm"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã xét nghiệm" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Tên xét nghiệm"
            name={KEY.tenXetNghiem}
            label="Tên xét nghiệm"
            placeholder="Nhập tên xét nghiệm"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập tên xét nghiệm" }}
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
            data-mark="⛔ Giá tiền"
            name={KEY.giaTien}
            label="Giá tiền"
            placeholder="Nhập giá tiền"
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

        <FormRow_01_01_01_20px_0_0_Base>
          <TextAreaDefaultBase
            data-mark="⛔ Mô tả"
            name={KEY.moTa}
            label="Mô tả"
            placeholder="Nhập mô tả"
            isDisabled={isView}
            rules={{}}
          />
        </FormRow_01_01_01_20px_0_0_Base>

        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.test_category_list)}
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
