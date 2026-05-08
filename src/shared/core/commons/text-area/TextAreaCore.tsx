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
import React, { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ETransformName } from "../../enum-constants/enum-constant.core.ts";
import { IFormLabelStyle, TFontWeight, TRules } from "../../types/common.core.interface.ts";
import { transformText } from "../../utils/transform-text.core";
import styles from "./TextAreaCore.module.scss";

const { TextArea } = Input;

export function TextAreaCore({
  "data-mark": dataMark,
  name,
  label,
  placeholder = "",
  layout,
  marginBottom,
  transformName,
  textAlign,
  fontSize,
  fontWeight,
  maxLengthHardLimit,
  hasRequiredIcon,
  separator,
  customLabelStyle,
  customStateColor,
  customDimension,
  showCount,
  isDisabled,
  isReadonly,
  rules,
  minRowNumber,
  maxRowNumber,
  customLabel,
}: {
  "data-mark": string;
  name: string;
  label: string | null;
  placeholder: string | null;
  layout: "vertical" | "horizontal";
  marginBottom: string;
  transformName: ETransformName[];
  textAlign: "left" | "center" | "right";
  fontSize: string;
  fontWeight: TFontWeight;
  maxLengthHardLimit: number | null;
  hasRequiredIcon: boolean;
  separator: string | null;
  customLabelStyle: IFormLabelStyle | null;
  customStateColor: IFormAllStateColor | null;
  customDimension: IFormDimension | null;
  showCount: boolean;
  isDisabled: boolean;
  isReadonly: boolean;
  rules: TRules;
  minRowNumber: number;
  maxRowNumber: number | null;
  customLabel: React.ReactNode | null;
}) {
  const { control, watch } = useFormContext();

  // ── Context ────────────────────────────────────────────
  const defaultColor = useFormColorContext();
  const defaultDimension = useFormDimensionContext();

  const stateColor = useMemo<IFormAllStateColor>(
    () => customStateColor ?? defaultColor,
    [customStateColor, defaultColor],
  );

  const dimension = useMemo<IFormDimension>(
    () => customDimension ?? defaultDimension,
    [customDimension, defaultDimension],
  );

  // ── Dimension vars ─────────────────────────────────────
  // TextArea không có height cố định (do rows) nên chỉ lấy padding và borderRadius
  const paddingLeft = useMemo(() => dimension.paddingLeft ?? "10px", [dimension]);
  const paddingRight = useMemo(() => dimension.paddingRight ?? "10px", [dimension]);
  const borderRadius = useMemo(() => dimension.borderRadius ?? "8px", [dimension]);

  // ── Color vars ─────────────────────────────────────────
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

  const borderColor = useMemo(
    () => ({
      default: stateColor.default.borderColor,
      hover: stateColor.hover.borderColor,
      focus: stateColor.focus.borderColor,
      error: stateColor.error.borderColor,
      disabled: stateColor.disabled.borderColor,
      readonly: stateColor.readonly.borderColor,
    }),
    [stateColor],
  );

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

  const backgroundColor = useMemo(
    () => ({
      default: stateColor.default.backgroundColor,
      hover: stateColor.hover.backgroundColor,
      focus: stateColor.focus.backgroundColor,
      error: stateColor.error.backgroundColor,
      disabled: stateColor.disabled.backgroundColor,
      readonly: stateColor.readonly.backgroundColor,
    }),
    [stateColor],
  );

  // ── CSS Variables ──────────────────────────────────────
  const styleVars = useMemo<CSSVariables>(
    () => ({
      width: "100%",
      marginBottom: marginBottom ?? 0,

      "--border-radius": borderRadius,
      "--padding-left": paddingLeft,
      "--padding-right": paddingRight,
      "--font-weight": String(fontWeight),

      "--text-color-default": textColor.default,
      "--border-color-default": borderColor.default,
      "--placeholder-color-default": placeholderColor.default,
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
      "--border-color-error": borderColor.error,
      "--placeholder-color-error": placeholderColor.error,
      "--bg-color-error": backgroundColor.error,

      "--text-color-readonly": textColor.readonly,
      "--border-color-readonly": borderColor.readonly,
      "--placeholder-color-readonly": placeholderColor.readonly,
      "--bg-color-readonly": backgroundColor.readonly,

      "--text-color-disabled": textColor.disabled,
      "--border-color-disabled": borderColor.disabled,
      "--placeholder-color-disabled": placeholderColor.disabled,
      "--bg-color-disabled": backgroundColor.disabled,
    }),
    [
      marginBottom,
      borderRadius,
      paddingLeft,
      paddingRight,
      fontWeight,
      textColor,
      borderColor,
      placeholderColor,
      backgroundColor,
    ],
  );

  // ── Handler ────────────────────────────────────────────
  const handleChange = (fieldOnChange: any) => (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    let val = e.target.value;
    if (transformName.length > 0) val = transformText(val, transformName);
    fieldOnChange(val);
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div
          data-mark={dataMark}
          className={`${styles.textArea} ${fieldState.error ? styles.error : ""}`}
          style={styleVars}
        >
          {label && (
            <label
              data-mark="⛔ Label"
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
                  {hasRequiredIcon && <span style={{ color: "red", marginLeft: "2px" }}>*</span>}
                </>
              )}
            </label>
          )}

          <TextArea
            name={field.name}
            value={field.value ?? ""}
            onChange={handleChange(field.onChange)}
            onBlur={field.onBlur}
            placeholder={placeholder as any}
            disabled={isDisabled}
            readOnly={isReadonly}
            maxLength={maxLengthHardLimit ?? undefined}
            showCount={showCount}
            autoSize={
              maxRowNumber
                ? { minRows: minRowNumber, maxRows: maxRowNumber }
                : { minRows: 3, maxRows: undefined }
            }
          />

          {fieldState.error && !isDisabled && (
            <span style={{ color: "red", fontSize: 12 }}>{fieldState.error.message}</span>
          )}
        </div>
      )}
    />
  );
}

export default TextAreaCore;
