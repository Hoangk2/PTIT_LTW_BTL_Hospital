import React from "react";

export default function FormFooterActionsBase({
  children,
  "data-mark": dataMark,
}: {
  children: React.ReactNode | React.ReactNode[];
  "data-mark"?: string;
}) {
  return (
    <div
      data-mark={dataMark}
      style={{
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
        padding: "12px 24px",
        borderTop: "1px solid #f0f0f0",
        backgroundColor: "#fff",
      }}
    >
      {children}
    </div>
  );
}
