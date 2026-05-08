import React from "react";

export default function ListTableBatchActions({
  "data-mark": dataMark,
  children,
}: {
  "data-mark": string;
  children: React.ReactNode | React.ReactNode[];
}) {
  return <div data-mark={dataMark}>{children}</div>;
}
