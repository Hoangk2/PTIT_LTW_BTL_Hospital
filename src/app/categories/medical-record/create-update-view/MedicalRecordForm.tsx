import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import TextAreaDefaultBase from "@shared/base/commons/text-area/TextAreaDefaultBase";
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
  maHoSoKham: {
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
  maBacSi: {
    defaultValue: null,
    mapFromApi: (res: any) => res.doctorCode,
    mapToApi: (value: string) => ({ doctorCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  lyDoKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.reason,
    mapToApi: (value: string) => ({ reason: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  chanDoanSoBo: {
    defaultValue: null,
    mapFromApi: (res: any) => res.preliminaryDiagnosis,
    mapToApi: (value: string) => ({ preliminaryDiagnosis: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  chanDoanCuoiCung: {
    defaultValue: null,
    mapFromApi: (res: any) => res.finalDiagnosis,
    mapToApi: (value: string) => ({ finalDiagnosis: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ketLuan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.conclusion,
    mapToApi: (value: string) => ({ conclusion: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  huongDieuTri: {
    defaultValue: null,
    mapFromApi: (res: any) => res.treatmentDirection,
    mapToApi: (value: string) => ({ treatmentDirection: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayLap: {
    defaultValue: null,
    mapFromApi: (res: any) => res.issueDate,
    mapToApi: (value: string) => ({ issueDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function MedicalRecordForm() {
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
    "getMedicalRecordById",
    "postMedicalRecord",
    "putMedicalRecord",
    EAppRoute.medical_record_list,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form bệnh án"
        onBack={() => onBack(EAppRoute.medical_record_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate ? "Thêm mới bệnh án" : isUpdate ? "Chỉnh sửa bệnh án" : "Xem chi tiết bệnh án"}
        </FormTitleBase>
        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Hành động xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.medical_record_update)}
            />
          </ActionsInViewModeBase>
        )}
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã hồ sơ khám"
            name={KEY.maHoSoKham}
            label="Mã hồ sơ khám"
            placeholder="Nhập mã hồ sơ khám"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã hồ sơ khám" }}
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
            data-mark="⛔ Mã bác sĩ"
            name={KEY.maBacSi}
            label="Mã bác sĩ"
            placeholder="Nhập mã bác sĩ"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã bác sĩ" }}
          />
          <TextAreaDefaultBase
            data-mark="⛔ Lý do khám"
            name={KEY.lyDoKham}
            label="Lý do khám"
            placeholder="Nhập lý do khám"
            isDisabled={isView}
            rules={{}}
          />
          <TextAreaDefaultBase
            data-mark="⛔ Chẩn đoán sơ bộ"
            name={KEY.chanDoanSoBo}
            label="Chẩn đoán sơ bộ"
            placeholder="Nhập chẩn đoán sơ bộ"
            isDisabled={isView}
            rules={{}}
          />
          <TextAreaDefaultBase
            data-mark="⛔ Chẩn đoán cuối cùng"
            name={KEY.chanDoanCuoiCung}
            label="Chẩn đoán cuối cùng"
            placeholder="Nhập chẩn đoán cuối cùng"
            isDisabled={isView}
            rules={{}}
          />
          <TextAreaDefaultBase
            data-mark="⛔ Kết luận"
            name={KEY.ketLuan}
            label="Kết luận"
            placeholder="Nhập kết luận"
            isDisabled={isView}
            rules={{}}
          />
          <TextAreaDefaultBase
            data-mark="⛔ Hướng điều trị"
            name={KEY.huongDieuTri}
            label="Hướng điều trị"
            placeholder="Nhập hướng điều trị"
            isDisabled={isView}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày lập"
            name={KEY.ngayLap}
            label="Ngày lập"
            placeholder="Chọn ngày lập"
            isDisabled={isView}
            rules={{}}
          />
        </FormRowDefaultGapX20pxBase>
        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.medical_record_list)}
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
