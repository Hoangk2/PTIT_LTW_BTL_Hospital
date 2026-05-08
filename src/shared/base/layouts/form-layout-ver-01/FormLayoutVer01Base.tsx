import BackIconButtonBase from "@shared/base/buttons/BackIconButtonBase.tsx";
import FormFooterActionsBase from "@shared/base/layouts/form-layout-ver-01/FormFooterActionsBase.tsx";
import { generateSameKeyValueFromEnum } from "@shared/core/enum-constants/generateFromEnum.ts";
import { Form, Spin, Tag } from "antd";
import React, { useMemo, useState } from "react";
import { EVietnameseStatus } from "../../enum-constant/CommonEnumBase.ts";
import useFormMode from "../../hooks/useFormMode.ts";
import ActionsInViewModeBase from "./ActionsInViewModeBase.tsx";
import styles from "./FormLayoutVer01Base.module.scss";
import FormTitleBase from "./FormTitleBase.tsx";

export default function FormLayoutVer01Base({
  "data-mark": dataMark,
  children,
  onBack,
}: {
  "data-mark": string;
  children: React.ReactNode;
  onBack: () => void;
}) {
  const { queryId, isCreate, isUpdate, isView } = useFormMode();

  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [formReady, setFormReady] = useState(false);

  const statusValue = Form.useWatch("trangThai", form);

  const TABLE_STATUS = useMemo(() => generateSameKeyValueFromEnum(EVietnameseStatus), []);

  const getStatusTag = () => {
    if (!isView || !statusValue) return null;
    const colorMap: Record<string, string> = {
      NOT_STARTED: "#8c8c8c",
      IN_PROGRESS: "#1890ff",
      COMPLETED: "#52c41a",
    };
    return (
      <Tag color={colorMap[statusValue] ?? "#8c8c8c"}>
        {(EVietnameseStatus as any)[statusValue] ?? statusValue}
      </Tag>
    );
  };

  const childrenArray = React.Children.toArray(children);

  const { title, updateActions, actionsInViewMode, others } = childrenArray.reduce(
    (acc, child) => {
      if (!React.isValidElement(child)) return acc;

      if (child.type === FormTitleBase) {
        acc.title.push(child);
      } else if (child.type === FormFooterActionsBase) {
        acc.updateActions.push(child);
      } else if (child.type === ActionsInViewModeBase) {
        acc.actionsInViewMode.push(child);
      } else {
        acc.others.push(child);
      }

      return acc;
    },
    {
      title: [] as React.ReactNode[],
      updateActions: [] as React.ReactNode[],
      actionsInViewMode: [] as React.ReactNode[],
      others: [] as React.ReactNode[],
    },
  );

  if (loading && !formReady) {
    return (
      <div
        style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}
      >
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div
      data-mark={dataMark}
      className={styles.formLayoutVer01Base}
    >
      {/* ===== HEADER ===== */}
      <div
        data-mark="⛔ Tiêu đề"
        className={styles.header}
      >
        <div className={styles.headerWrapper}>
          <div
            data-mark="⛔ Bên trái"
            className={styles.titleInfo}
          >
            <BackIconButtonBase
              data-mark="⛔ Quay lại"
              tooltipText="Quay lại"
              onClick={onBack}
            />

            <div
              data-mark="⛔ Tiêu đề"
              style={{ margin: 0, fontSize: 18, fontWeight: 600 }}
            >
              {title}
            </div>

            {getStatusTag()}
          </div>

          <div
            data-mark="⛔ Bên phải"
            className={styles.headerActions}
          >
            {actionsInViewMode}
          </div>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div
        data-mark="⛔ Body"
        className={styles.content}
      >
        {others}
      </div>

      <div data-mark="⛔ Footer Actions">{updateActions}</div>
    </div>
  );
}
