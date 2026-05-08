/**
 * PopupConfirmCore - ReactJS + Ant Design
 * Chuyển đổi từ Angular PopupConfirmCoreComponent
 *
 * Angular VtsModal component → Ant Design Modal
 */

import React from "react";
import { Modal, Button } from "antd";
import { ExclamationCircleFilled, CheckCircleFilled, CloseCircleFilled, InfoCircleFilled } from "@ant-design/icons";

export interface PopupConfirmCoreProps {
    /** Tiêu đề */
    title?: string;
    /** Nội dung */
    content?: string;
    /** Text nút hủy */
    cancelBtn?: string;
    /** Text nút xác nhận */
    okBtn?: string;
    /** Loại trạng thái icon */
    status?: "warning" | "success" | "error" | "info";
    /** Visible */
    open?: boolean;
    /** Callback OK */
    onOk?: () => void;
    /** Callback Cancel */
    onCancel?: () => void;
}

const STATUS_ICONS: Record<string, React.ReactNode> = {
    warning: <ExclamationCircleFilled style={{ color: "#faad14", fontSize: 48 }} />,
    success: <CheckCircleFilled style={{ color: "#52c41a", fontSize: 48 }} />,
    error: <CloseCircleFilled style={{ color: "#ff4d4f", fontSize: 48 }} />,
    info: <InfoCircleFilled style={{ color: "#1890ff", fontSize: 48 }} />,
};

export function PopupConfirmCore({
    title = "Xác nhận",
    content = "",
    cancelBtn = "Hủy bỏ",
    okBtn = "Xác nhận",
    status = "warning",
    open = true,
    onOk,
    onCancel,
}: PopupConfirmCoreProps) {
    return (
        <Modal open={open} centered closable maskClosable={false} width={420} footer={null} onCancel={onCancel}>
            <div style={{ textAlign: "center", padding: "16px 0" }}>
                <div style={{ marginBottom: 16 }}>{STATUS_ICONS[status]}</div>
                <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{title}</div>
                <div style={{ fontSize: 14, color: "#666", marginBottom: 24 }}>{content}</div>
                <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
                    <Button onClick={onCancel}>{cancelBtn}</Button>
                    <Button type="primary" onClick={onOk}>
                        {okBtn}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}

/**
 * Hàm tiện ích mở PopupConfirm bằng Modal.confirm (imperative API)
 * Tương đương vtsModalService.create({ vtsContent: PopupConfirmCoreComponent })
 */
export function openPopupConfirm(config: Omit<PopupConfirmCoreProps, "open">): Promise<boolean> {
    return new Promise((resolve) => {
        Modal.confirm({
            title: config.title ?? "Xác nhận",
            content: config.content,
            icon: STATUS_ICONS[config.status ?? "warning"],
            okText: config.okBtn ?? "Xác nhận",
            cancelText: config.cancelBtn ?? "Hủy bỏ",
            centered: true,
            maskClosable: false,
            width: 420,
            onOk: () => {
                config.onOk?.();
                resolve(true);
            },
            onCancel: () => {
                config.onCancel?.();
                resolve(false);
            },
        });
    });
}

export default PopupConfirmCore;
