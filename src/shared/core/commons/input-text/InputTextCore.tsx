import { CloseCircleFilled } from "@ant-design/icons";
import useFormMode from "@shared/base/hooks/useFormMode";
import {
  useFormColorContext,
  useFormDimensionContext,
} from "@shared/core/contexts/global-context.core.tsx";
import {
  CSSVariables,
  IFormAllStateColor,
  IFormDimension,
} from "@shared/core/types/system-ui.core.interface.ts";
import { Input } from "antd";
import React, { useCallback, useMemo } from "react";
import { Controller, ControllerRenderProps, useFormContext } from "react-hook-form";
import { ETransformName } from "../../enum-constants/enum-constant.core.ts";
import { IFormLabelStyle, TFontWeight, TRules } from "../../types/common.core.interface.ts";
import { transformText } from "../../utils/transform-text.core";
import InlineErrorMessage from "../shared/InlineErrorMessage.tsx";
import LabelCore from "../shared/LabelCore.tsx";
import ValueInViewMode from "../shared/ValueInViewMode.tsx";
import styles from "./InputTextCore.module.scss";

export function InputTextCore({
  "data-mark": dataMark,
  name,
  label,
  placeholder,
  customLabel,
  customStateColor,
  customDimension,
  customLabelStyle,
  layout,
  textAlign,
  fontSize,
  fontWeight,
  transformName = [],
  maxLengthHardLimit,
  isAllowClear,
  hasRequiredIcon,
  isReadonly,
  typeInput,
  marginBottom,
  rules,
  separator,
  isDisabled,
  prefixIcon,
}: {
  "data-mark": string;
  name: string;
  label: string | null;
  customLabel: React.ReactNode | null;
  placeholder: string | null;
  customStateColor: IFormAllStateColor | null;
  customDimension: IFormDimension | null;
  customLabelStyle: IFormLabelStyle | null;
  isDisabled: boolean;
  marginBottom: number | string;
  layout: "vertical" | "horizontal";
  rules: TRules;
  disabled: (field: any, formValues?: any) => boolean;
  transformName: ETransformName[];
  textAlign: "left" | "center" | "right";
  fontWeight: TFontWeight;
  maxLengthHardLimit: number | null;
  isAllowClear: boolean;
  isReadonly: boolean;
  hasRequiredIcon: boolean;
  separator: string | null;
  typeInput: "text" | "select" | null;
  fontSize: string;
  prefixIcon: React.ReactNode | null;
}) {
  const { queryId, isCreate, isUpdate, isView } = useFormMode();
  const { control } = useFormContext();

  /** Xử lý input change - kết hợp react-hook-form và custom logic */
  const handleChange = useCallback(
    (field: ControllerRenderProps) => {
      return (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value;
        if (transformName.length > 0) {
          val = transformText(val, transformName);
        }
        field.onChange(val);
        field.onBlur();
      };
    },
    [transformName],
  );

  /** Clear value */
  const handleClear = useCallback(
    (fieldOnChange: any) => () => {
      fieldOnChange(null); // Update react-hook-form state
    },
    [],
  );

  const defaultColor = useFormColorContext();
  const defaultDimension = useFormDimensionContext();

  /** Ưu tiên customStateColor → defaultStateColor */
  const stateColor = useMemo<IFormAllStateColor>(
    () => customStateColor ?? defaultColor,
    [customStateColor, defaultColor],
  );

  /** Ưu tiên customDimension → defaultDimension */
  const dimension = useMemo(
    () => (customDimension ?? defaultDimension) as IFormDimension,
    [customDimension, defaultDimension],
  );

  /** Chuyển đổi fontSize (rem, em, px) sang px */
  const convertFontSizeToPx = (fontSize: string): number => {
    const fs = fontSize || "";
    let basePxValue = 16; // Giá trị fallback
    let pxValue = 16;

    // Lấy font-size từ thẻ html (root element) cho rem
    if (typeof window !== "undefined") {
      const rootFontSize = window
        .getComputedStyle(document.documentElement)
        .getPropertyValue("font-size");
      basePxValue = parseFloat(rootFontSize) || 16;
    }

    // Parse giá trị fontSize string để lấy ra px
    if (fs.endsWith("rem") || fs.endsWith("em")) {
      pxValue = parseFloat(fs) * basePxValue;
    } else if (fs.endsWith("px")) {
      pxValue = parseFloat(fs);
    } else if (!isNaN(Number(fs)) && fs.trim() !== "") {
      pxValue = Number(fs);
    }

    return pxValue;
  };

  /** Màu chữ ở các trạng thái */
  const textColor = useMemo(
    () => ({
      default: stateColor.default.textColor,
      hover: stateColor.hover.textColor,
      focus: stateColor.focus.textColor,
      error: stateColor.error.textColor,
      disabled: stateColor.disabled.textColor,
      readonly: stateColor.readonly.textColor,
    }),
    [stateColor],
  );

  /** Màu border ở các trạng thái */
  const borderColor = useMemo(
    () => ({
      default: stateColor.default.borderColor,
      hover: stateColor.hover.borderColor,
      focus: stateColor.focus.borderColor,
      error: stateColor.error.borderColor,
      readonly: stateColor.readonly.borderColor,
      disabled: stateColor.disabled.borderColor,
    }),
    [stateColor],
  );

  /** Màu chữ ở các trạng thái */
  const placeholderColor = useMemo(
    () => ({
      default: stateColor.default.placeholder,
      hover: stateColor.hover.placeholder,
      focus: stateColor.focus.placeholder,
      error: stateColor.error.placeholder,
      disabled: stateColor.disabled.placeholder,
      readonly: stateColor.readonly.placeholder,
    }),
    [stateColor],
  );

  /** Màu nền ở các trạng thái */
  const backgroundColor = useMemo(() => {
    return {
      default: stateColor.default.backgroundColor,
      hover: stateColor.hover.backgroundColor,
      focus: stateColor.focus.backgroundColor,
      error: stateColor.error.backgroundColor,
      readonly: stateColor.readonly.backgroundColor,
      disabled: stateColor.disabled.backgroundColor,
    };
  }, [stateColor]);

  const height = useMemo(() => dimension.height ?? "40px", [dimension]);
  const paddingLeft = useMemo(() => dimension.paddingLeft ?? "8px", [dimension]);
  const paddingRight = useMemo(() => dimension.paddingRight ?? "8px", [dimension]);
  const borderRadius = useMemo(() => dimension.borderRadius ?? "8px", [dimension]);

  const lineHeight = useMemo(() => {
    const pxValue = convertFontSizeToPx(fontSize);
    return `${pxValue * 1.5}px`;
  }, [fontSize]);

  const styleVars = useMemo<CSSVariables>(
    () => ({
      width: "100%",
      marginBottom: marginBottom,

      "--height": height,
      "--border-radius": borderRadius,
      "--line-height": lineHeight,
      "--padding-left": paddingLeft,
      "--padding-right": paddingRight,

      "--text-color-default": textColor.default,
      "--placeholder-color-default": placeholderColor.default,
      "--border-color-default": borderColor.default,
      "--bg-color-default": backgroundColor.default,

      "--text-color-hover": textColor.hover,
      "--border-color-hover": borderColor.hover,
      "--placeholder-color-hover": placeholderColor.hover,
      "--bg-color-hover": backgroundColor.hover,

      "--text-color-focus": textColor.focus,
      "--border-color-focus": borderColor.focus,
      "--placeholder-color-focus": placeholderColor.focus,
      "--bg-color-focus": backgroundColor.focus,

      "--text-color-error": textColor.error,
      "--placeholder-color-error": placeholderColor.error,
      "--border-color-error": borderColor.error,
      "--bg-color-error": backgroundColor.error,

      "--text-color-readonly": textColor.readonly,
      "--placeholder-color-readonly": placeholderColor.readonly,
      "--border-color-readonly": borderColor.readonly,
      "--bg-color-readonly": backgroundColor.readonly,

      "--text-color-disabled": textColor.disabled,
      "--placeholder-color-disabled": placeholderColor.disabled,
      "--border-color-disabled": borderColor.disabled,
      "--bg-color-disabled": backgroundColor.disabled,
    }),
    [
      marginBottom,
      layout,
      height,
      borderRadius,
      textColor,
      placeholderColor,
      borderColor,
      backgroundColor,
    ],
  );

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => {
        return (
          <div
            data-mark={dataMark}
            className={`${styles.inputText} ${isAllowClear ? styles.isAllowClear : ""}`}
            style={styleVars}
          >
            <LabelCore
              label={label}
              customLabel={customLabel}
              customLabelStyle={customLabelStyle}
              hasRequiredIcon={hasRequiredIcon}
              rules={rules}
            />

            {isView ? (
              <ValueInViewMode value={field.value} />
            ) : (
              <>
                <Input
                  data-mark="⛔ Input"
                  className={fieldState.error ? "input-error" : ""}
                  name={field.name}
                  value={field.value ?? ""}
                  onChange={handleChange(field)}
                  onBlur={field.onBlur}
                  placeholder={placeholder as any}
                  disabled={isDisabled}
                  readOnly={isReadonly}
                  maxLength={maxLengthHardLimit ?? undefined}
                  suffix={
                    <>
                      {isAllowClear && field.value && !isReadonly && (
                        <CloseCircleFilled onClick={handleClear(field.onChange)} />
                      )}
                    </>
                  }
                  prefix={prefixIcon}
                />

                <InlineErrorMessage
                  fieldState={fieldState}
                  isDisabled={isDisabled}
                />
              </>
            )}
          </div>
        );
      }}
    />
  );
}

export default InputTextCore;
