/**
 * Inline Error Message Utility - ReactJS
 * Chuyển đổi từ Angular InlineErrorMessagePipe
 *
 * Angular Pipe → React utility function
 * Sử dụng kết hợp với Ant Design Form.Item
 */

import { IErrorMessageHandler } from "../types/common.core.interface.ts";

export interface CustomMessage {
  typeError: string;
  message?: string;
}

/**
 * Lấy thông báo lỗi inline cho form field
 * Tương đương InlineErrorMessagePipe.transform()
 *
 * @param errors - Object chứa validation errors (kiểu Ant Design)
 * @param label - Label của trường
 * @param customMessages - Danh sách message tùy chỉnh
 * @param typeInput - Loại input ('input' | 'select' | 'textarea' | 'date')
 * @param errorHandler - Handler xử lý error message (inject từ context)
 */
export function getInlineErrorMessage(
  errors: any[] | undefined,
  label: string | null = "",
  customMessages: CustomMessage[] = [],
  typeInput: string = "input",
  errorHandler?: IErrorMessageHandler | null,
): string {
  if (!errors || errors.length === 0) return "";
  if (typeof label !== "string") return "";

  if (!errorHandler) {
    // Fallback: trả về message đầu tiên từ errors
    return errors[0]?.message ?? "";
  }

  const action = errorHandler.getAction(typeInput);
  const labelLower = label?.toLowerCase() ?? "";
  const messages: string[] = [];

  for (const error of errors) {
    const errorKey = error.type ?? error.validatorKey ?? "unknown";

    const custom = customMessages.find((c) => c.typeError === errorKey);
    if (custom?.message) {
      const msg = custom.message.replace("{{action}}", action).replace("{{label}}", labelLower);
      messages.push(msg);
      continue;
    }

    messages.push(errorHandler.getMessage(errorKey, { [errorKey]: true }, label ?? "", action));
  }

  let result = messages.join("\n");

  if (errorHandler.postProcess) {
    result = errorHandler.postProcess(result);
  }

  return result;
}
