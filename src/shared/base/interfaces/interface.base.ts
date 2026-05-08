export interface IPartyOdFilesDownloadZipRequest {
  fileName: string;
  path: string;
}

export interface IExportListFileResponse {
  blob: Blob;
  fileName: string;
}

export interface IUploadFileResponse {
  fileName: string;
  path: string;
  size: number;
  message: string;
  success: boolean;
}

export interface IComboboxSelectOptionChange {
  prev: any;
  current: any;
  currentRawData: any;
}

export interface IInputSelectValue {
  name: string | null;
  id: string | null;
  parentId: string | null;
  rawData: any;
}

/** Loại file gửi lên BE */
export interface IListTableTabConfig {
  title: string;
  key: any;
  data: any[];
  total: number;
  totalElements: number;
}

// 🡫🡫🡫🡫🡫 START REGION : HÀM CHUNG : BỔ SUNG THÊM CHO API 🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫🡫

export interface ResponseModel<T> {
  code: string;
  message: string;
  detail: T;
}

export interface PagingBaseModel {
  page?: number;
  size?: number;
  sort?: string[];
}

export interface IResultResponse<Entity = any> {
  code?: string;
  message?: string;
  data: Entity;
}

export interface ResponseGsKtModel<T> extends IResultResponse<T> {
  totalElements: number;
}
// 🡩🡩🡩🡩🡩 END REGION : HÀM CHUNG : BỔ SUNG THÊM CHO API🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩🡩

export interface IToastContextCore {
  success: (description: string) => void;
  error: (description: string) => void;
  info: (description: string) => void;
  warning: (description: string) => void;
}

export interface IListTableResponse<T = any> {
  code: number;
  message: string;
  data: {
    list: T[];
    totalElements: number;
  };
}

export interface IDetailResponse {
  code: number;
  message: string;
  data: any;
}

export interface IPagination {
  page: number;
  size: number;
}
