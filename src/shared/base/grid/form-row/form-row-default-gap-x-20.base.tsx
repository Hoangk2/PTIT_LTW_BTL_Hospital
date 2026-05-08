import { FormRowCore } from "@shared/core/grid/form-row/FormRowCore";
import React from "react";

export const FormRowDefaultGapX20pxBase: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <FormRowCore
      mobile={1}
      tablet={2}
      desktop={3}
      gapX="20px"
      gapY="0"
      padding="0"
    >
      {children}
    </FormRowCore>
  );
};
