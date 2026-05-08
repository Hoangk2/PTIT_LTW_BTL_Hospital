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
import { DatePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { EDateFormat } from "../../enum-constants/enum-constant.core.ts";
import { IFormLabelStyle, TFontWeight, TRules } from "../../types/common.core.interface.ts";
import InlineErrorMessage from "../shared/InlineErrorMessage.tsx";
import LabelCore from "../shared/LabelCore.tsx";
import ValueInViewMode from "../shared/ValueInViewMode.tsx";
import styles from "./DatePickerCore.module.scss";

export function DatePickerCore({
  "data-mark": dataMark,
  name,
  label,
  placeholder,
  layout,
  marginBottom,
  uiFormat,
  apiFormat,
  disableDateMode,
  customLabel,
  customLabelStyle,
  isAllowClear,
  separator,
  hasRequiredIcon,
  fontWeight,
  fontSize,
  customStateColor,
  customDimension,
  isDisabled,
  rules,
  calendarMode,
}: {
  "data-mark": string;
  name: string;
  label: string | null;
  placeholder: string | null;
  layout: "vertical" | "horizontal";
  marginBottom: number | string;
  uiFormat: EDateFormat;
  apiFormat: EDateFormat;
  disableDateMode: "beforeToday" | "afterToday" | "false";
  customLabel: React.ReactNode | null;
  customLabelStyle: IFormLabelStyle | null;
  isAllowClear: boolean;
  separator: string | null;
  hasRequiredIcon: boolean;
  fontWeight: TFontWeight;
  fontSize: string;
  customStateColor: IFormAllStateColor | null;
  customDimension: IFormDimension | null;
  isDisabled: boolean;
  rules: TRules;
  calendarMode: "date" | "week" | "month" | "quarter" | "year";
}) {
  const { queryId, isCreate, isUpdate, isView } = useFormMode();
  const { control } = useFormContext();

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
      textColor,
      borderColor,
      placeholderColor,
      backgroundColor,
    ],
  );

  // ── Date helpers ───────────────────────────────────────
  const convertValueToDayjs = (value: string | null | undefined): Dayjs | null => {
    if (!value) return null;
    const d = dayjs(value, apiFormat);
    return d.isValid() ? d : null;
  };

  const convertDayjsToApiFormat = (date: Dayjs | null): string | null => {
    if (!date) return null;
    return date.format(apiFormat);
  };

  const disabledDate = useMemo(() => {
    if (disableDateMode === "beforeToday") return (d: Dayjs) => d.isBefore(dayjs(), "day");
    if (disableDateMode === "afterToday") return (d: Dayjs) => d.isAfter(dayjs(), "day");
    return undefined;
  }, [disableDateMode]);

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div
          data-mark={dataMark}
          className={`${styles.datePicker} ${fieldState.error ? styles.error : ""}`}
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
            <ValueInViewMode value={convertValueToDayjs(field.value)?.format(uiFormat) ?? ""} />
          ) : (
            <>
              <DatePicker
                name={field.name}
                value={convertValueToDayjs(field.value)}
                onChange={(date) => field.onChange(convertDayjsToApiFormat(date))}
                format={uiFormat}
                allowClear={isAllowClear}
                disabled={isDisabled}
                placeholder={placeholder as any}
                disabledDate={disabledDate}
                picker={calendarMode}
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

export default DatePickerCore;
