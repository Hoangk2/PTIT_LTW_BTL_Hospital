import React from "react";

export default function ActionsInViewModeBase({
  "data-mark": dataMark,
  children,
}: {
  "data-mark": string;
  children: React.ReactNode | React.ReactNode[];
}) {
  return (
    <div
      data-mark={dataMark}
      style={{
        display: "flex",
        justifyContent: "flex-end",
        gap: 12,
      }}
    >
      {children}
    </div>
  );
}
