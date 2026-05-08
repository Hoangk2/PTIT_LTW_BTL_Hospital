import { FormProvider } from "react-hook-form";

import CancelButtonBase from "@shared/base/buttons/CancelButtonBase";
import SaveButtonBase from "@shared/base/buttons/SaveButtonBase";
import UpdateButtonBase from "@shared/base/buttons/UpdateButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
import DatePickerDefaultBase from "@shared/base/commons/date-picker/DatePickerDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import TextAreaDefaultBase from "@shared/base/commons/text-area/TextAreaDefaultBase";
import { EAppRoute, EVietnameseExamStatus } from "@shared/base/enum-constant/CommonEnumBase";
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
    mapToApi: (id: string) => ({ id }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maPhieuKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.code,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBenhNhan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.patientCode,
    mapToApi: (value: string) => ({ patientCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maCoSo: {
    defaultValue: null,
    mapFromApi: (res: any) => res.facilityCode,
    mapToApi: (value: string) => ({ facilityCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maNVTiepNhan: {
    defaultValue: null,
    mapFromApi: (res: any) => res.receptionStaffCode,
    mapToApi: (value: string) => ({ receptionStaffCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maPhongKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.clinicCode,
    mapToApi: (value: string) => ({ clinicCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maBacSi: {
    defaultValue: null,
    mapFromApi: (res: any) => res.doctorCode,
    mapToApi: (value: string) => ({ doctorCode: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  soThuTuKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.queueNumber,
    mapToApi: (value: string) => ({ queueNumber: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ngayKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.examDate,
    mapToApi: (value: string) => ({ examDate: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  loaiKham: {
    defaultValue: null,
    mapFromApi: (res: any) => res.examType,
    mapToApi: (value: string) => ({ examType: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => res.status,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  ghiChu: {
    defaultValue: null,
    mapFromApi: (res: any) => res.note,
    mapToApi: (value: string) => ({ note: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function MedicalExamForm() {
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
    "getMedicalExamById",
    "postMedicalExam",
    "putMedicalExam",
    EAppRoute.medical_exam_list,
    EVietnameseExamStatus,
  );

  return (
    <FormProvider {...methods}>
      <FormLayoutVer01Base
        data-mark="⛔ Layout Form phiếu khám"
        onBack={() => onBack(EAppRoute.medical_exam_list)}
      >
        <FormTitleBase data-mark="⛔ Tiêu đề Form">
          {isCreate
            ? "Thêm mới phiếu khám"
            : isUpdate
              ? "Chỉnh sửa phiếu khám"
              : "Xem chi tiết phiếu khám"}
        </FormTitleBase>

        {isView && (
          <ActionsInViewModeBase data-mark="⛔ Các hành động ở chế độ xem chi tiết">
            <UpdateButtonBase
              data-mark="⛔ Chỉnh sửa"
              onClick={() => onNavigateToUpdate(EAppRoute.medical_exam_update)}
            />
          </ActionsInViewModeBase>
        )}

        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã phiếu khám"
            name={KEY.maPhieuKham}
            label="Mã phiếu khám"
            placeholder="Nhập mã phiếu khám"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã phiếu khám" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã BN"
            name={KEY.maBenhNhan}
            label="Mã BN"
            placeholder="Nhập mã bệnh nhân"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã bệnh nhân" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã cơ sở"
            name={KEY.maCoSo}
            label="Mã cơ sở"
            placeholder="Nhập mã cơ sở"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã cơ sở" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã NV tiếp nhận"
            name={KEY.maNVTiepNhan}
            label="Mã NV tiếp nhận"
            placeholder="Nhập mã NV tiếp nhận"
            isDisabled={isView}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã phòng khám"
            name={KEY.maPhongKham}
            label="Mã phòng khám"
            placeholder="Nhập mã phòng khám"
            isDisabled={isView}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Mã bác sĩ"
            name={KEY.maBacSi}
            label="Mã bác sĩ"
            placeholder="Nhập mã bác sĩ"
            isDisabled={isView}
            rules={{ required: "Vui lòng nhập mã bác sĩ" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Số thứ tự khám"
            name={KEY.soThuTuKham}
            label="Số thứ tự khám"
            placeholder="Nhập số thứ tự"
            isDisabled={isView}
            rules={{}}
          />
          <DatePickerDefaultBase
            data-mark="⛔ Ngày khám"
            name={KEY.ngayKham}
            label="Ngày khám"
            placeholder="Chọn ngày khám"
            isDisabled={isView}
            rules={{ required: "Vui lòng chọn ngày khám" }}
          />
          <InputTextDefaultBase
            data-mark="⛔ Loại khám"
            name={KEY.loaiKham}
            label="Loại khám"
            placeholder="Nhập loại khám"
            isDisabled={isView}
            rules={{}}
          />
          <ComboboxDefaultBase
            data-mark="⛔ Trạng thái"
            name={KEY.trangThai}
            label="Trạng thái phiếu khám"
            placeholder="Chọn trạng thái"
            options={STATUS_OPTIONS}
            isDisabled={isView}
            rules={{}}
          />
          <TextAreaDefaultBase
            data-mark="⛔ Ghi chú"
            name={KEY.ghiChu}
            label="Ghi chú"
            placeholder="Nhập ghi chú"
            isDisabled={isView}
            rules={{}}
          />
        </FormRowDefaultGapX20pxBase>

        {!isView && (
          <FormFooterActionsBase>
            <CancelButtonBase
              data-mark="⛔ Hủy bỏ"
              onClick={() => onBack(EAppRoute.medical_exam_list)}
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
