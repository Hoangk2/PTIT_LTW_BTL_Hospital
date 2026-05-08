import { AxiosResponse } from "axios";
import api from "../interceptors/authorization";
import { IDetailResponse, IListTableResponse } from "../interfaces/interface.base.ts";

interface IToastService {
  success: (description: string) => void;
  error: (description: string) => void;
  info: (description: string) => void;
  warning: (description: string) => void;
}

export const API_URL = {
  FACILITY: `/facility`,
  CLINIC: `/clinic`,
  DOCTOR: `/doctor`,
  STAFF: `/staff`,
  PATIENT: `/patient`,
  MEDICAL_EXAM: `/medical-exam`,
  INVOICE: `/invoice`,
  PAYMENT: `/payment`,
  MEDICAL_RECORD: `/medical-record`,
  TEST_CATEGORY: `/test-category`,
  TEST_ORDER: `/test-order`,
  TEST_RESULT: `/test-result`,
  MEDICINE: `/medicine`,
  PRESCRIPTION: `/prescription`,
  PRESCRIPTION_DETAIL: `/prescription-detail`,
};

export class ApiServiceBase {
  private toastBase: IToastService | null = null;

  constructor(toast?: IToastService) {
    this.toastBase = toast || null;
  }

  setToast(toast: IToastService) {
    this.toastBase = toast;
  }

  // 🡫🡫🡫🡫🡫 START REGION : HÀM CHUNG : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫
  /** Danh sách - Trích xuất dữ liệu */
  private extractDataList(res: IListTableResponse) {
    return res.data
      ? {
          data: res.data.list || [],
          totalElements: res.data.totalElements,
        }
      : null;
  }

  /** Danh sách - Lỗi */
  private extractDataListError(error: any, message: string) {
    this.toastBase?.error(
      error?.response?.data?.message || message || "Lỗi khi tải dữ liệu. Vui lòng thử lại sau.",
    );
    return null;
  }

  /** Xem chi tiết - Trích xuất dữ liệu */
  private extractDetail(res: IDetailResponse) {
    return res.data ? res.data : null;
  }

  /** Xem chi tiết - Lỗi */
  private extractDetailError(error: any, message: string) {
    this.toastBase?.error(
      error?.response?.data?.message || message || "Lỗi khi tải chi tiết. Vui lòng thử lại sau.",
    );
    return null;
  }

  /** Thêm mới - Trích xuất dữ liệu */
  private extractCreate(res: any) {
    this.toastBase?.success(`Đồng chí đã thêm mới bản ghi thành công`);
    return res || "OK";
  }

  /** Thêm mới - Lỗi */
  private extractCreateError(error: any, message: string) {
    this.toastBase?.error(
      error?.response?.data?.message || message || "Lỗi khi thêm mới. Vui lòng thử lại sau.",
    );
    return null;
  }

  /** Chỉnh sửa - Trích xuất dữ liệu */
  private extractUpdate(res: any) {
    this.toastBase?.success(`Cập nhật bản ghi thành công`);
    return res || "OK";
  }

  /** Thêm mới - Lỗi */
  private extractUpdateError(error: any, message: string) {
    this.toastBase?.error(
      error?.response?.data?.message || message || "Lỗi khi cập nhật. Vui lòng thử lại sau.",
    );
    return null;
  }

  // 🡩🡩🡩🡩🡩 END REGION : HÀM CHUNG : START REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  /** Danh sách cơ sở */
  async postFacilityList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.FACILITY}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách cơ sở thất bại");
    }
  }

  /** Chi tiết cơ sở */
  async getFacilityById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.FACILITY + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết cơ sở thất bại");
    }
  }

  /** Thêm mới cơ sở */
  async postFacility(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.FACILITY}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới cơ sở thất bại");
    }
  }

  /** Cập nhật cơ sở */
  async putFacility(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.FACILITY}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật cơ sở thất bại");
    }
  }

  /** Xóa cơ sở */
  async deleteFacility(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.FACILITY}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa cơ sở thất bại");
    }
  }

  // 🡫🡫🡫🡫🡫 START REGION : Bác sĩ : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  /** Danh sách bác sĩ */
  async postDoctorList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.DOCTOR}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách bác sĩ thất bại");
    }
  }

  /** Chi tiết bác sĩ */
  async getDoctorById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.DOCTOR + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết bác sĩ thất bại");
    }
  }

  /** Thêm mới bác sĩ */
  async postDoctor(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.DOCTOR}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới bác sĩ thất bại");
    }
  }

  /** Cập nhật bác sĩ */
  async putDoctor(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.DOCTOR}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật bác sĩ thất bại");
    }
  }

  /** Xóa bác sĩ */
  async deleteDoctor(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(`${API_URL.DOCTOR}/delete`, {
        data: { ids },
      });
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa bác sĩ thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Bác sĩ : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Nhân viên : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  /** Danh sách nhân viên */
  async postStaffList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.STAFF}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách nhân viên thất bại");
    }
  }

  /** Chi tiết nhân viên */
  async getStaffById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.STAFF + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết nhân viên thất bại");
    }
  }

  /** Thêm mới nhân viên */
  async postStaff(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.STAFF}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới nhân viên thất bại");
    }
  }

  /** Cập nhật nhân viên */
  async putStaff(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.STAFF}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật nhân viên thất bại");
    }
  }

  /** Xóa nhân viên */
  async deleteStaff(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(`${API_URL.STAFF}/delete`, {
        data: { ids },
      });
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa nhân viên thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Nhân viên : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Bệnh nhân : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  /** Danh sách bệnh nhân */
  async postPatientList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.PATIENT}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách bệnh nhân thất bại");
    }
  }

  /** Chi tiết bệnh nhân */
  async getPatientById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.PATIENT + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết bệnh nhân thất bại");
    }
  }

  /** Thêm mới bệnh nhân */
  async postPatient(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.PATIENT}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới bệnh nhân thất bại");
    }
  }

  /** Cập nhật bệnh nhân */
  async putPatient(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.PATIENT}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật bệnh nhân thất bại");
    }
  }

  /** Xóa bệnh nhân */
  async deletePatient(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(`${API_URL.PATIENT}/delete`, {
        data: { ids },
      });
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa bệnh nhân thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Bệnh nhân : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Phiếu khám : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postMedicalExamList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.MEDICAL_EXAM}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách phiếu khám thất bại");
    }
  }

  async getMedicalExamById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.MEDICAL_EXAM + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết phiếu khám thất bại");
    }
  }

  async postMedicalExam(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.MEDICAL_EXAM}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới phiếu khám thất bại");
    }
  }

  async putMedicalExam(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.MEDICAL_EXAM}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật phiếu khám thất bại");
    }
  }

  async deleteMedicalExam(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.MEDICAL_EXAM}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa phiếu khám thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Phiếu khám : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Hóa đơn : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postInvoiceList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.INVOICE}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách hóa đơn thất bại");
    }
  }

  async getInvoiceById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.INVOICE + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết hóa đơn thất bại");
    }
  }

  async postInvoice(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.INVOICE}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới hóa đơn thất bại");
    }
  }

  async putInvoice(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.INVOICE}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật hóa đơn thất bại");
    }
  }

  async deleteInvoice(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(`${API_URL.INVOICE}/delete`, {
        data: { ids },
      });
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa hóa đơn thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Hóa đơn : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Thanh toán : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postPaymentList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.PAYMENT}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách thanh toán thất bại");
    }
  }

  async getPaymentById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.PAYMENT + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết thanh toán thất bại");
    }
  }

  async postPayment(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.PAYMENT}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới thanh toán thất bại");
    }
  }

  async putPayment(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.PAYMENT}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật thanh toán thất bại");
    }
  }

  async deletePayment(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(`${API_URL.PAYMENT}/delete`, {
        data: { ids },
      });
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa thanh toán thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Thanh toán : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Bệnh án : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postMedicalRecordList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.MEDICAL_RECORD}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách bệnh án thất bại");
    }
  }

  async getMedicalRecordById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.MEDICAL_RECORD + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết bệnh án thất bại");
    }
  }

  async postMedicalRecord(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.MEDICAL_RECORD}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới bệnh án thất bại");
    }
  }

  async putMedicalRecord(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.MEDICAL_RECORD}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật bệnh án thất bại");
    }
  }

  async deleteMedicalRecord(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.MEDICAL_RECORD}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa bệnh án thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Bệnh án : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Danh mục xét nghiệm : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postTestCategoryList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.TEST_CATEGORY}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh mục xét nghiệm thất bại");
    }
  }

  async getTestCategoryById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.TEST_CATEGORY + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết xét nghiệm thất bại");
    }
  }

  async postTestCategory(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.TEST_CATEGORY}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới xét nghiệm thất bại");
    }
  }

  async putTestCategory(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.TEST_CATEGORY}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật xét nghiệm thất bại");
    }
  }

  async deleteTestCategory(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.TEST_CATEGORY}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa xét nghiệm thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Danh mục xét nghiệm : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Chỉ định xét nghiệm : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postTestOrderList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.TEST_ORDER}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách chỉ định xét nghiệm thất bại");
    }
  }

  async getTestOrderById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.TEST_ORDER + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết chỉ định xét nghiệm thất bại");
    }
  }

  async postTestOrder(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.TEST_ORDER}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới chỉ định xét nghiệm thất bại");
    }
  }

  async putTestOrder(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.TEST_ORDER}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật chỉ định xét nghiệm thất bại");
    }
  }

  async deleteTestOrder(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.TEST_ORDER}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa chỉ định xét nghiệm thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Chỉ định xét nghiệm : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Kết quả xét nghiệm : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postTestResultList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.TEST_RESULT}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách kết quả xét nghiệm thất bại");
    }
  }

  async getTestResultById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.TEST_RESULT + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết kết quả xét nghiệm thất bại");
    }
  }

  async postTestResult(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.TEST_RESULT}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới kết quả xét nghiệm thất bại");
    }
  }

  async putTestResult(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.TEST_RESULT}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật kết quả xét nghiệm thất bại");
    }
  }

  async deleteTestResult(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.TEST_RESULT}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa kết quả xét nghiệm thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Kết quả xét nghiệm : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Thuốc : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postMedicineList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.MEDICINE}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách thuốc thất bại");
    }
  }

  async getMedicineById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.MEDICINE + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết thuốc thất bại");
    }
  }

  async postMedicine(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.MEDICINE}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới thuốc thất bại");
    }
  }

  async putMedicine(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.MEDICINE}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật thuốc thất bại");
    }
  }

  async deleteMedicine(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.MEDICINE}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa thuốc thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Thuốc : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Đơn thuốc : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postPrescriptionList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.PRESCRIPTION}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách đơn thuốc thất bại");
    }
  }

  async getPrescriptionById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.PRESCRIPTION + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết đơn thuốc thất bại");
    }
  }

  async postPrescription(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.PRESCRIPTION}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới đơn thuốc thất bại");
    }
  }

  async putPrescription(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.PRESCRIPTION}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật đơn thuốc thất bại");
    }
  }

  async deletePrescription(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.PRESCRIPTION}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa đơn thuốc thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Đơn thuốc : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Chi tiết đơn thuốc : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postPrescriptionDetailList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.PRESCRIPTION_DETAIL}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách chi tiết đơn thuốc thất bại");
    }
  }

  async getPrescriptionDetailById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(
        API_URL.PRESCRIPTION_DETAIL + "/" + id,
      );
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết đơn thuốc thất bại");
    }
  }

  async postPrescriptionDetail(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.PRESCRIPTION_DETAIL}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới chi tiết đơn thuốc thất bại");
    }
  }

  async putPrescriptionDetail(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.PRESCRIPTION_DETAIL}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật chi tiết đơn thuốc thất bại");
    }
  }

  async deletePrescriptionDetail(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(
        `${API_URL.PRESCRIPTION_DETAIL}/delete`,
        { data: { ids } },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa chi tiết đơn thuốc thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Chi tiết đơn thuốc : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

  // 🡫🡫🡫🡫🡫 START REGION : Phòng khám : START REGION 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

  async postClinicList(params: any, payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.CLINIC}/list`,
        payload,
        { params },
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Tải danh sách phòng khám thất bại");
    }
  }

  async getClinicById(id: string) {
    try {
      const res: AxiosResponse<IDetailResponse> = await api.get(API_URL.CLINIC + "/" + id);
      return this.extractDetail(res.data);
    } catch (error: any) {
      this.extractDetailError(error, "Tải chi tiết phòng khám thất bại");
    }
  }

  async postClinic(payload: any = null) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.post(
        `${API_URL.CLINIC}/post`,
        payload,
      );
      return this.extractCreate(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Thêm mới phòng khám thất bại");
    }
  }

  async putClinic(id: number, payload: any) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.put(
        `${API_URL.CLINIC}/put/${id}`,
        payload,
      );
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Cập nhật phòng khám thất bại");
    }
  }

  async deleteClinic(ids: number[]) {
    try {
      const res: AxiosResponse<IListTableResponse> = await api.delete(`${API_URL.CLINIC}/delete`, {
        data: { ids },
      });
      return this.extractDataList(res.data);
    } catch (error: any) {
      this.extractDataListError(error, "Xóa phòng khám thất bại");
    }
  }

  // 🡩🡩🡩🡩🡩 END REGION : Phòng khám : END REGION 🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩
}
