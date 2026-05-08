import React from "react";

export default function FormTitleBase({
  "data-mark": dataMark,
  children,
}: {
  "data-mark": string;
  children: React.ReactNode | React.ReactNode[];
}) {
  return (
    <h2
      data-mark={dataMark}
      style={{
        margin: 0,
        fontSize: 24,
        fontWeight: 600,
        lineHeight: 1.5,
        color: "var(--primary-color)",
      }}
    >
      {children}
    </h2>
  );
}
