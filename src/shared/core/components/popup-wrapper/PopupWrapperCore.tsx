/**
 * PopupWrapperCore - ReactJS + Ant Design
 * Chuyển đổi từ Angular PopupWrapperCore
 *
 * Component wrapper cho modal content, cung cấp header + scroll area
 */

import React, { CSSProperties } from "react";
import { Modal } from "antd";

export interface PopupWrapperCoreProps {
    /** Hiển thị header hay không */
    hasHeader?: boolean;
    /** Title */
    title?: string;
    /** Chiều cao tối thiểu */
    minHeight?: string;
    /** Width */
    width?: string | number;
    /** Visible */
    open?: boolean;
    /** Callback đóng */
    onClose?: (result?: any) => void;
    /** Children content */
    children?: React.ReactNode;
    /** Custom className */
    className?: string;
}

export function PopupWrapperCore({
    hasHeader = true,
    title = "",
    minHeight = "800px",
    width = "90vw",
    open = true,
    onClose,
    children,
    className,
}: PopupWrapperCoreProps) {
    const bodyStyle: CSSProperties = {
        minHeight,
        maxHeight: "80vh",
        overflowY: "auto",
        padding: "16px 24px",
    };

    return (
        <Modal
            open={open}
            title={hasHeader ? title : null}
            width={width}
            centered
            closable={hasHeader}
            maskClosable
            footer={null}
            onCancel={() => onClose?.()}
            className={`custom-modal-container ${className ?? ""}`}
            styles={{ body: bodyStyle }}
        >
            {children}
        </Modal>
    );
}

export default PopupWrapperCore;
