/** Tên route của toàn bộ module */
export enum EAppRoute {
  dashboard = "dashboard",
  category = "category",
  list = "list",
  create = "create",
  update = "update",
  view = "view",

  // 🡫🡫🡫🡫🡫 START REGION : Cơ sở : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  facility = "facility",
  facility_list = `${category}/${facility}/${list}`,
  facility_create = `${category}/${facility}/${update}`,
  facility_update = `${category}/${facility}/${update}`,
  facility_view = `${category}/${facility}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Cơ sở : START REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Phòng khám : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  clinic = "clinic",
  clinic_list = `${category}/${clinic}/${list}`,
  clinic_create = `${category}/${clinic}/${create}`,
  clinic_update = `${category}/${clinic}/${update}`,
  clinic_view = `${category}/${clinic}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Phòng khám : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Nhân viên : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  staff = "staff",
  staff_list = `${category}/${staff}/${list}`,
  staff_create = `${category}/${staff}/${create}`,
  staff_update = `${category}/${staff}/${update}`,
  staff_view = `${category}/${staff}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Nhân viên : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Bác sĩ : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  doctor = "doctor",
  doctor_list = `${category}/${doctor}/${list}`,
  doctor_create = `${category}/${doctor}/${create}`,
  doctor_update = `${category}/${doctor}/${update}`,
  doctor_view = `${category}/${doctor}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Bác sĩ : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Bệnh nhân : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  patient = "patient",
  patient_list = `${category}/${patient}/${list}`,
  patient_create = `${category}/${patient}/${create}`,
  patient_update = `${category}/${patient}/${update}`,
  patient_view = `${category}/${patient}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Bệnh nhân : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Phiếu khám : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  medical_exam = "medical-exam",
  medical_exam_list = `${category}/${medical_exam}/${list}`,
  medical_exam_create = `${category}/${medical_exam}/${create}`,
  medical_exam_update = `${category}/${medical_exam}/${update}`,
  medical_exam_view = `${category}/${medical_exam}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Phiếu khám : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Hóa đơn : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  invoice = "invoice",
  invoice_list = `${category}/${invoice}/${list}`,
  invoice_create = `${category}/${invoice}/${create}`,
  invoice_update = `${category}/${invoice}/${update}`,
  invoice_view = `${category}/${invoice}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Hóa đơn : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Thanh toán : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  payment = "payment",
  payment_list = `${category}/${payment}/${list}`,
  payment_create = `${category}/${payment}/${create}`,
  payment_update = `${category}/${payment}/${update}`,
  payment_view = `${category}/${payment}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Thanh toán : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Bệnh án : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  medical_record = "medical-record",
  medical_record_list = `${category}/${medical_record}/${list}`,
  medical_record_create = `${category}/${medical_record}/${create}`,
  medical_record_update = `${category}/${medical_record}/${update}`,
  medical_record_view = `${category}/${medical_record}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Bệnh án : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Danh mục xét nghiệm : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  test_category = "test-category",
  test_category_list = `${category}/${test_category}/${list}`,
  test_category_create = `${category}/${test_category}/${create}`,
  test_category_update = `${category}/${test_category}/${update}`,
  test_category_view = `${category}/${test_category}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Danh mục xét nghiệm : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Chỉ định xét nghiệm : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  test_order = "test-order",
  test_order_list = `${category}/${test_order}/${list}`,
  test_order_create = `${category}/${test_order}/${create}`,
  test_order_update = `${category}/${test_order}/${update}`,
  test_order_view = `${category}/${test_order}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Chỉ định xét nghiệm : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Kết quả xét nghiệm : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  test_result = "test-result",
  test_result_list = `${category}/${test_result}/${list}`,
  test_result_create = `${category}/${test_result}/${create}`,
  test_result_update = `${category}/${test_result}/${update}`,
  test_result_view = `${category}/${test_result}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Kết quả xét nghiệm : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Thuốc : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  medicine = "medicine",
  medicine_list = `${category}/${medicine}/${list}`,
  medicine_create = `${category}/${medicine}/${create}`,
  medicine_update = `${category}/${medicine}/${update}`,
  medicine_view = `${category}/${medicine}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Thuốc : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Đơn thuốc : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  prescription = "prescription",
  prescription_list = `${category}/${prescription}/${list}`,
  prescription_create = `${category}/${prescription}/${create}`,
  prescription_update = `${category}/${prescription}/${update}`,
  prescription_view = `${category}/${prescription}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Đơn thuốc : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Chi tiết đơn thuốc : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  prescription_detail = "prescription-detail",
  prescription_detail_list = `${category}/${prescription_detail}/${list}`,
  prescription_detail_create = `${category}/${prescription_detail}/${create}`,
  prescription_detail_update = `${category}/${prescription_detail}/${update}`,
  prescription_detail_view = `${category}/${prescription_detail}/${view}`,
  // 🡩🡩🡩🡩🡩 END REGION : Chi tiết đơn thuốc : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩
}

export enum ETabIndex {
  ALL = 0,
  NOT_STARTED = 1,
  IN_PROGRESS = 2,
  COMPLETED = 3,
  DRAFT = 1,
  ISSUED = 2,
}

export enum EVietnameseStatus {
  ACTIVE = "Hoạt động",
  INACTIVE = "Không hoạt động",
}

export enum EVietnameseExamStatus {
  WAITING = "Chờ khám",
  EXAMINING = "Đang khám",
  DONE = "Đã khám",
  CANCELLED = "Đã hủy",
}

export enum EVietnameseInvoiceStatus {
  UNPAID = "Chưa thanh toán",
  PAID = "Đã thanh toán",
  CANCELLED = "Đã hủy",
}

export enum EVietnamesePaymentStatus {
  PENDING = "Chờ xử lý",
  SUCCESS = "Thành công",
  FAILED = "Thất bại",
}

export enum EVietnameseGender {
  MALE = "Nam",
  FEMALE = "Nữ",
}

export enum ELocalStorageKey {
  USER_LOGIN = "USER_LOGIN",
}
