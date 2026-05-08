import { Modal, ModalFuncProps } from "antd";
import React from "react";

export interface IPopupConfig {
  title?: string;
  content?: React.ReactNode;
  width?: string | number;
  centered?: boolean;
  closable?: boolean;
  maskClosable?: boolean;
  footer?: React.ReactNode | null;
  className?: string;
  onOk?: () => void;
  onCancel?: () => void;
}

export const popupCore = {
  /**
   * Mở modal có header, width max 90vw
   */
  hasHeaderMaxWidth(config: IPopupConfig) {
    return Modal.confirm({
      title: config.title,
      content: config.content,
      width: config.width ?? "90vw",
      centered: config.centered ?? true,
      closable: config.closable ?? false,
      maskClosable: config.maskClosable ?? true,
      footer: config.footer ?? null,
      className: config.className ?? "custom-modal-container",
      onOk: config.onOk,
      onCancel: config.onCancel,
    });
  },

  /**
   * Mở modal headless (không có header), width max 90vw
   */
  headlessMaxWidth(config: IPopupConfig) {
    return Modal.confirm({
      title: null,
      icon: null,
      content: config.content,
      width: config.width ?? "90vw",
      centered: config.centered ?? true,
      closable: config.closable ?? false,
      maskClosable: config.maskClosable ?? true,
      footer: config.footer ?? null,
      className: config.className ?? "custom-modal-container",
      onOk: config.onOk,
      onCancel: config.onCancel,
    });
  },
};

/**
 * Hook usePopup - dùng Ant Design Modal API dạng hook
 * Cho các trường hợp cần context-based modal
 */
export function usePopup() {
  const [modal, contextHolder] = Modal.useModal();

  return {
    contextHolder,
    confirm: (config: ModalFuncProps) => modal.confirm(config),
    info: (config: ModalFuncProps) => modal.info(config),
    warning: (config: ModalFuncProps) => modal.warning(config),
    error: (config: ModalFuncProps) => modal.error(config),
    success: (config: ModalFuncProps) => modal.success(config),
  };
}
