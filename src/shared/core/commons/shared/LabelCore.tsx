import useFormMode from "@shared/base/hooks/useFormMode";
import { TRules } from "@shared/core/types/common.core.interface";
import { IFormLabelStyle } from "@shared/core/types/system-ui.core.interface";
import styles from "./LabelCore.module.scss";

const LabelCore = ({
  label,
  customLabel,
  customLabelStyle,
  rules,
  hasRequiredIcon,
}: {
  label: string | null;
  customLabel: React.ReactNode | null;
  customLabelStyle: IFormLabelStyle | null;
  rules?: TRules;
  hasRequiredIcon: boolean;
}) => {
  const { queryId, isCreate, isUpdate, isView } = useFormMode();

  return (
    <>
      {(label || customLabel) && (
        <label
          data-mark="⛔ Label"
          className={styles.label}
          style={{
            fontSize: customLabelStyle?.fontSize,
            fontWeight: customLabelStyle?.fontWeight,
            color: customLabelStyle?.color,
            lineHeight: customLabelStyle?.lineHeight,
          }}
        >
          {customLabel ?? (
            <>
              {label}
              {rules?.required && hasRequiredIcon && !isView && (
                <span style={{ color: "red", marginLeft: "2px" }}>*</span>
              )}
            </>
          )}
        </label>
      )}
    </>
  );
};

export default LabelCore;
