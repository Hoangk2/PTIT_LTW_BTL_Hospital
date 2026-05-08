import { notification } from "antd";

export interface IToastOptionsCore {
  title: string;
  description: string;
  icon: React.ReactNode;
  style: React.CSSProperties;
}

export function useToastCore() {
  const [api, contextHolder] = notification.useNotification();

  const open = (type: "success" | "error" | "info" | "warning", options: IToastOptionsCore) => {
    api[type]({
      message: options.title,
      description: options.description,
      icon: options.icon,
      key: `key-${type}`,
      placement: "topRight",
      duration: 4.5,
      showProgress: true,
      pauseOnHover: true,
      style: options.style,
    });
  };

  return {
    contextHolder,

    success: (options: IToastOptionsCore) => open("success", options),
    error: (options: IToastOptionsCore) => open("error", options),
    info: (options: IToastOptionsCore) => open("info", options),
    warning: (options: IToastOptionsCore) => open("warning", options),
  };
}
