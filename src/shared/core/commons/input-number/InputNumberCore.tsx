import useFormMode from "@shared/base/hooks/useFormMode.ts";
import {
  useFormColorContext,
  useFormDimensionContext,
} from "@shared/core/contexts/global-context.core.tsx";
import {
  CSSVariables,
  IFormAllStateColor,
  IFormDimension,
} from "@shared/core/types/system-ui.core.interface.ts";
import { InputNumber } from "antd";
import { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { IFormLabelStyle, TFontWeight, TRules } from "../../types/common.core.interface.ts";
import InlineErrorMessage from "../shared/InlineErrorMessage.tsx";
import LabelCore from "../shared/LabelCore.tsx";
import ValueInViewMode from "../shared/ValueInViewMode.tsx";
import styles from "./InputNumberCore.module.scss";

export function InputNumberCore({
  name,
  label,
  placeholder,
  customLabel,
  customStateColor,
  customDimension,
  customLabelStyle,
  layout,
  isDisabled,
  marginBottom,
  rules,
  min,
  max,
  step,
  hasRequiredIcon,
  fontSize,
  fontWeight,
  textAlign,
  formatter,
  parser,
}: {
  name: string;
  label: string | null;
  placeholder: string | null;
  customLabel: React.ReactNode | null;
  customStateColor: IFormAllStateColor | null;
  customDimension: IFormDimension | null;
  customLabelStyle: IFormLabelStyle | null;
  layout: "vertical" | "horizontal";
  isDisabled: boolean;
  marginBottom: number | string;
  rules: TRules;
  min: number;
  max: number;
  step: number;
  hasRequiredIcon: boolean;
  fontWeight: TFontWeight;
  textAlign: "left" | "center" | "right";
  formatter: (value: number | undefined) => string;
  parser: (value: string | undefined) => number;
  fontSize: string;
}) {
  const { queryId, isCreate, isUpdate, isView } = useFormMode();
  const { control, watch } = useFormContext();
  const formValues = watch();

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
  const height = useMemo(() => dimension.height ?? "40px", [dimension]);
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
    }),
    [stateColor],
  );

  // ── CSS Variables ──────────────────────────────────────
  const styleVars = useMemo<CSSVariables>(
    () => ({
      width: "100%",
      marginBottom: marginBottom ?? 0,

      "--height": height,
      "--border-radius": borderRadius,
      "--padding-left": paddingLeft,
      "--padding-right": paddingRight,
      "--font-weight": String(fontWeight),
      "--text-align": textAlign,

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

      "--text-color-disabled": textColor.disabled,
      "--border-color-disabled": borderColor.disabled,
      "--placeholder-color-disabled": placeholderColor.disabled,
      "--bg-color-disabled": backgroundColor.disabled,
    }),
    [
      marginBottom,
      height,
      borderRadius,
      paddingLeft,
      paddingRight,
      fontWeight,
      textAlign,
      textColor,
      borderColor,
      placeholderColor,
      backgroundColor,
    ],
  );

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div
          data-mark={`input-number-${name}`}
          className={`${styles.inputNumber} ${fieldState.error ? styles.error : ""}`}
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
              <InputNumber
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder={placeholder as any}
                disabled={isDisabled}
                min={min}
                max={max}
                step={step}
                formatter={formatter}
                parser={parser}
              />

              <InlineErrorMessage
                fieldState={fieldState}
                isDisabled={isDisabled}
              />
            </>
          )}
        </div>
      )}
    />
  );
}

export default InputNumberCore;
