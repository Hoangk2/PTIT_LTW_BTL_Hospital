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
import { Select } from "antd";
import { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import {
  IComboboxSelectOptionChange,
  IFormLabelStyle,
  IOption,
  TRules,
} from "../../types/common.core.interface.ts";
import InlineErrorMessage from "../shared/InlineErrorMessage.tsx";
import LabelCore from "../shared/LabelCore.tsx";
import ValueInViewMode from "../shared/ValueInViewMode.tsx";
import styles from "./ComboboxCore.module.scss";

const { Option } = Select;

export function ComboboxCore({
  "data-mark": dataMark,
  name,
  label,
  placeholder,
  customLabel,
  marginBottom,
  isDisabled,
  options,
  rules,
  layout,
  labelKey,
  valueKey,
  isAllowClear,
  apiFunctionName,
  fontSize,
  separator,
  customLabelStyle,
  customStateColor,
  customDimension,
  hasRequiredIcon,
  showSearch,
  mode,
  onSelectOption,
}: {
  "data-mark": string;
  name: string;
  label: string | null;
  placeholder: string | null;
  customLabel: React.ReactNode | null;
  isDisabled: boolean;
  marginBottom: string;
  options: IOption[];
  rules: TRules;
  layout: "vertical" | "horizontal";
  labelKey: string;
  valueKey: string;
  isAllowClear: boolean;
  apiFunctionName: string | null;
  fontSize: string;
  separator: string | null;
  customLabelStyle: IFormLabelStyle | null;
  customStateColor: IFormAllStateColor | null;
  customDimension: IFormDimension | null;
  hasRequiredIcon: boolean;
  showSearch: boolean;
  mode: "multiple" | "tags" | undefined;
  onSelectOption: (change: IComboboxSelectOptionChange) => void;
}) {
  const { queryId, isCreate, isUpdate, isView } = useFormMode();
  const {
    control,
    formState: { errors },
    watch,
  } = useFormContext();

  // ── Context (giống InputTextCore) ──────────────────────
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

  // ── CSS Variables object (inject xuống SCSS) ───────────
  const styleVars = useMemo<CSSVariables>(
    () => ({
      width: "100%",
      marginBottom: marginBottom ?? 0,

      "--height": height,
      "--border-radius": borderRadius,
      "--padding-left": paddingLeft,
      "--padding-right": paddingRight,
      "--font-size": fontSize,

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
      fontSize,
      textColor,
      borderColor,
      placeholderColor,
      backgroundColor,
    ],
  );

  // ── Handlers ───────────────────────────────────────────
  const handleChange = (fieldOnChange: any, fieldValue: any) => (newValue: any) => {
    fieldOnChange(newValue);
    if (onSelectOption) {
      const rawData = options.find((opt) => opt[valueKey] === newValue)?.rawData ?? null;
      onSelectOption({ prev: fieldValue, current: newValue, currentRawData: rawData });
    }
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div
          data-mark={dataMark}
          className={`${styles.combobox} ${fieldState.error ? styles.error : ""}`}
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
              <Select
                value={field.value}
                onChange={handleChange(field.onChange, field.value)}
                onBlur={field.onBlur}
                placeholder={placeholder as any}
                disabled={isDisabled}
                allowClear={isAllowClear}
                showSearch={showSearch}
                mode={mode}
                style={{ width: "100%" }}
                filterOption={(input, option) =>
                  (option?.children as unknown as string)
                    ?.toLowerCase()
                    .includes(input.toLowerCase()) ?? false
                }
              >
                {options.map((opt) => (
                  <Option
                    key={opt[valueKey]}
                    value={opt[valueKey]}
                    disabled={opt.disabled}
                  >
                    {opt[labelKey]}
                  </Option>
                ))}
              </Select>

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

export default ComboboxCore;
