import {
  useFormColorContext,
  useFormDimensionContext,
} from "@shared/core/contexts/global-context.core.tsx";
import { EDateFormat } from "@shared/core/enum-constants/enum-constant.core.ts";
import {
  CSSVariables,
  IFormAllStateColor,
  IFormDimension,
} from "@shared/core/types/system-ui.core.interface.ts";
import { DatePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { IFormLabelStyle, TFontWeight, TRules } from "../../types/common.core.interface.ts";
import InlineErrorMessage from "../shared/InlineErrorMessage.tsx";
import LabelCore from "../shared/LabelCore.tsx";
import styles from "./DateRangePickerCore.module.scss";

const { RangePicker } = DatePicker;

export function DateRangePickerCore({
  "data-mark": dataMark,
  name,
  label,
  placeholder = ["Từ ngày", "Đến ngày"],
  layout,
  marginBottom,
  hasRequiredIcon,
  uiFormat,
  apiFormat,
  calendarMode,
  showCalendarIcon,
  disableDate,
  customLabelStyle,
  isAllowClear,
  isReadonly,
  separator,
  fontSize,
  fontWeight,
  customStateColor,
  customDimension,
  isDisabled,
  rules,
  customLabel,
}: {
  "data-mark": string;
  name: string;
  label: string | null;
  placeholder: [string, string] | null;
  layout: "vertical" | "horizontal";
  marginBottom: string;
  hasRequiredIcon: boolean;
  uiFormat: EDateFormat;
  apiFormat: EDateFormat;
  calendarMode: "date" | "week" | "month" | "quarter" | "year";
  showCalendarIcon: boolean;
  disableDate: "beforeToday" | "afterToday" | "false";
  customLabelStyle: IFormLabelStyle | null;
  isAllowClear: boolean;
  isReadonly: boolean;
  separator: string | null;
  fontSize: string;
  fontWeight: TFontWeight;
  customStateColor: IFormAllStateColor | null;
  customDimension: IFormDimension | null;
  isDisabled: boolean;
  rules: TRules;
  customLabel: React.ReactNode | null;
}) {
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
  const convertValueToDayjsRange = (
    value: [any, any] | null | undefined,
  ): [Dayjs, Dayjs] | null => {
    if (!value || !value[0] || !value[1]) return null;
    const start = dayjs(value[0], apiFormat);
    const end = dayjs(value[1], apiFormat);
    return start.isValid() && end.isValid() ? [start, end] : null;
  };

  const convertDayjsRangeToApiFormat = (
    dates: [Dayjs | null, Dayjs | null] | null,
  ): [string, string] | null => {
    if (!dates || !dates[0] || !dates[1]) return null;
    return [dates[0].format(apiFormat), dates[1].format(apiFormat)];
  };

  const disabledDate = useMemo(() => {
    if (disableDate === "beforeToday") return (d: Dayjs) => d.isBefore(dayjs(), "day");
    if (disableDate === "afterToday") return (d: Dayjs) => d.isAfter(dayjs(), "day");
    return undefined;
  }, [disableDate]);

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div
          data-mark={dataMark}
          className={`${styles.dateRangePicker} ${fieldState.error ? styles.error : ""}`}
          style={styleVars}
        >
          <LabelCore
            label={label}
            customLabel={customLabel}
            customLabelStyle={customLabelStyle}
            hasRequiredIcon={hasRequiredIcon}
            rules={rules}
          />

          <RangePicker
            value={convertValueToDayjsRange(field.value)}
            onChange={(dates) => field.onChange(convertDayjsRangeToApiFormat(dates))}
            format={uiFormat}
            disabled={isDisabled}
            placeholder={placeholder as any}
            disabledDate={disabledDate}
            allowClear={isAllowClear}
            picker={calendarMode}
          />

          <InlineErrorMessage
            fieldState={fieldState}
            isDisabled={isDisabled}
          />
        </div>
      )}
    />
  );
}

export default DateRangePickerCore;
