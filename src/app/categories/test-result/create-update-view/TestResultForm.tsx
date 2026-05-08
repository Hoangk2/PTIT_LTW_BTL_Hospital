import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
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
  maKetQua: {
    defaultValue: null,
    mapFromApi: (res: any) => res.resultCode,
    mapToApi: (value: string) => ({ resultCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maChiDinhXetNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => res.orderCode,
    mapToApi: (value: string) => ({ orderCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  giaTriKetQua: {
    defaultValue: null,
    mapFromApi: (res: any) => res.resultValue,
    mapToApi: (value: string) => ({ resultValue: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ketLuan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.conclusion,
    mapToApi: (value: string) => ({ conclusion: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayThucHien: {
    defaultValue: null,
    mapFromApi: (res: any) => res.performDate,
    mapToApi: (value: string) => ({ performDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maNVThucHien: {
    defaultValue: null,
    mapFromApi: (res: any) => res.performerCode,
    mapToApi: (value: string) => ({ performerCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.status,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function TestResultForm() {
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
    "getTestResultById",
    "postTestResult",
    "putTestResult",
    EAppRoute.test_result_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form kết quả xét nghiệm"
        onBack={() => onBack(EAppRoute.test_result_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới kết quả xét nghiệm"
            : isUpdate
              ? "Chỉnh sửa kết quả xét nghiệm"
              : "Xem chi tiết kết quả xét nghiệm"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.test_result_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã kết quả"
            name={KEY.maKetQua}
            label="Mã kết quả"
            placeholder="Nhập mã kết quả"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã kết quả" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã chỉ định xét nghiệm"
            name={KEY.maChiDinhXetNghiem}
            label="Mã chỉ định XN"
            placeholder="Nhập mã chỉ định"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã chỉ định" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Giá trị kết quả"
            name={KEY.giaTriKetQua}
            label="Giá trị kết quả"
            placeholder="Nhập giá trị kết quả"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập giá trị kết quả" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Kết luận"
            name={KEY.ketLuan}
            label="Kết luận"
            placeholder="Nhập kết luận"
            isDisabled={isView}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày thực hiện"
            name={KEY.ngayThucHien}
            label="Ngày thực hiện"
            placeholder="Chọn ngày thực hiện"
            isDisabled={isView}
            rules={{ required: "Vui lòng chọn ngày thực hiện" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã NV thực hiện"
            name={KEY.maNVThucHien}
            label="Mã NV thực hiện"
            placeholder="Nhập mã nhân viên"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã nhân viên" }}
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
              onClick={() => onBack(EAppRoute.test_result_list)}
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
