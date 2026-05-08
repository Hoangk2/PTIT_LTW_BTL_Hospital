import { FormRowCore } from "@shared/core/grid/form-row/FormRowCore";
import React from "react";

export const FormRow_01_01_01_20px_0_0_Base: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <FormRowCore
      mobile={1}
      tablet={1}
      desktop={1}
      gapX="20px"
      gapY="0"
      padding="0"
    >
      {children}
    </FormRowCore>
  );
};
