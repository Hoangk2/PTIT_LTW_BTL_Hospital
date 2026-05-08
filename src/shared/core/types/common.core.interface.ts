/**
 * Core Interfaces - ReactJS + Ant Design
 * Chuyển đổi từ Angular interface.core.ts
 */

import { FieldValues, RegisterOptions } from "react-hook-form";
import { EEventName, EFormAction } from "../enum-constants/enum-constant.core.ts";

export interface IQueryParams {
  id: string;
  formAction: EFormAction;
}

export interface IOption {
  label: string;
  value: any;
  disabled: boolean;
  rawData?: any;
  [key: string]: any;
}

export interface IComboboxSelectOptionChange {
  prev: any;
  current: any;
  currentRawData: any;
}

/**
 * IFormConfig - Cấu hình cho từng field trong Form
 * Thay vì dùng FormGroup/FormControl của Angular, ta dùng khái niệm tương đương
 * với Ant Design Form + custom logic
 */
export interface IFormConfig<T = any> {
  controlType: "control" | "array" | "group";
  /** Nếu controlType = "array" hoặc "group" thì bắt buộc phải có FORM_CONFIG của group con */
  subFormConfig: Record<any, IFormConfig> | null;
  defaultValue: T;
  /** Điều khiển disabled (mặc định là () => false) */
  disabled: (res: any, formValues: Record<string, any>) => boolean;
  /** Danh sách rule validate dạng Ant Design Rule */
  rules: FormRule[];
  mapFromApi: (res: any) => T;
  /** Đồng bộ dữ liệu từ field khác */
  syncValue: {
    sourceFormValues: Record<string, any> | null;
    sourceKey: string | null;
    transform: (sourceValue: any, oldTargetValue?: any) => any;
  }[];
  mapToApi: (value: T, formValues: any) => Record<string, any>;
}

/**
 * FormRule tương đương ValidatorFn trong Angular
 * Sử dụng Ant Design Form Rules
 */
export interface FormRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  len?: number;
  pattern?: RegExp;
  validator?: (rule: any, value: any) => Promise<void>;
  type?: string;
  whitespace?: boolean;
  [key: string]: any;
}

export type FormGroupConfigType = Record<string, IFormConfig>;

export type VtsAlignType = "left" | "center" | "right" | null;

export interface IListTableColumnConfig {
  header: string;
  apiKey: string;
  minWidth: string;
  /** Tỉ lệ độ rộng của các cột theo số */
  widthRatio: number;
  sticky: "left" | "right" | null;
  align: "center" | "left" | "right" | null;
  isDisabled: boolean;
  isVisible: boolean;
  /** Tỉ lệ độ rộng theo phần trăm */
  widthPercent: number;
  /** Có cho phép ẩn (toggle) không */
  isAllowHide: boolean;
}

/**
 * Interface để xử lý thông báo lỗi trong form.
 * Mỗi dự án có thể implement logic thông báo lỗi riêng.
 */
export interface IErrorMessageHandler {
  getMessage(errorKey: string, errors: Record<string, any>, label: string, action: string): string;
  getAction(inputType: string): string;
  postProcess?(message: string): string;
}

export type TFontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

/** Loại file gửi lên BE */
export interface IListTableTabConfig {
  title: string;
  key: any;
  data: any[];
  total: number;
  totalElements: number;
}

export interface IActionInput {
  event: EEventName;
  name: string | null;
  onClick: (rowData?: any) => any;
  isShow: (rowData?: any) => boolean;
  type: any | null;
}

export interface IPagination {
  page: number;
  size: number;
}

export interface ITableClickRowEvent {
  data: any;
  index: number;
}

export interface IFormLabelStyle {
  color: string;
  fontWeight: TFontWeight;
  fontSize: string;
  lineHeight: number;
}

export interface IPropsCore {
  dataMark?: string;
  children?: React.ReactNode;
}

export interface IButtonBaseProps extends IPropsCore {
  /** Event khi click button */
  onClick: () => void;
}

export interface ITextButtonBaseProps extends IPropsCore {
  /** Trạng thái disabled */
  isDisabled: boolean;
  /** Event khi click button */
  onClick: () => void;
}

export interface IIconButtonBaseProps extends IPropsCore {
  /** Text hiển thị khi hover (nếu có) */
  tooltipText: string | null;
  /** Trạng thái disabled */
  isDisabled: boolean;
  /** Event khi click button */
  onClick: () => void;
}

export type TRules = Omit<
  RegisterOptions<FieldValues, string>,
  "setValue" | "getValues" | "trigger"
>;
