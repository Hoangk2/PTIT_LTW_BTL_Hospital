import { useToastCore } from "@shared/core/services/toast.core";

export function useToastBase() {
  const toastCore = useToastCore();

  return {
    contextHolder: toastCore.contextHolder,

    success: (description: string) =>
      toastCore.success({
        title: "Thành công",
        description: description,
        icon: null,
        style: { width: 400 },
      }),

    error: (description: string) =>
      toastCore.error({
        title: "Lỗi",
        description: description,
        icon: null,
        style: { width: 400 },
      }),

    info: (description: string) =>
      toastCore.info({
        title: "Thông báo",
        description: description,
        icon: null,
        style: { width: 400 },
      }),

    warning: (description: string) =>
      toastCore.warning({
        title: "Cảnh báo",
        description: description,
        icon: null,
        style: { width: 400 },
      }),
  };
}
