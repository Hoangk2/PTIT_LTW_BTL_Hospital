import React from "react";
import styles from "./FormRowCore.module.scss";

type TColNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

interface FormRowCoreProps {
  mobile: TColNumber;
  tablet: TColNumber;
  desktop: TColNumber;
  gapX: string;
  gapY: string;
  padding: string;
  children: React.ReactNode;
}

export const FormRowCore: React.FC<FormRowCoreProps> = ({
  mobile,
  tablet,
  desktop,
  gapX,
  gapY,
  padding,
  children,
}) => {
  return (
    <div
      data-mark="⛔ Form Row Core"
      className={styles.formRowWrapper}
    >
      <div
        className={styles.formRow}
        data-mobile-cols={mobile}
        data-tablet-cols={tablet}
        data-desktop-cols={desktop}
        style={{
          columnGap: gapX,
          rowGap: gapY,
          padding: padding,
        }}
      >
        {children}
      </div>
    </div>
  );
};
