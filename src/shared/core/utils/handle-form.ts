// =============================
// TYPES
// =============================
import { FieldValues, RegisterOptions } from "react-hook-form";

type TABLE_FormConfig = {
  defaultValue: any;
  validators?: ((value: any, formValues?: any) => true | string)[];
  disabled?: (field: any, formValues?: any) => boolean;
  mapFromApi?: (res: any) => any;
  mapToApi?: (value: any, formValues?: any) => Record<string, any>;
};

// =============================
// HELPERS
// =============================
export const CORE_initDefaultValue = (config: Record<string, TABLE_FormConfig>) => {
  const result: any = {};
  Object.keys(config).forEach((key) => {
    result[key] = config[key].defaultValue ?? null;
  });
  return result;
};

export const CORE_patchValue = (
  reset: Function,
  config: Record<string, TABLE_FormConfig>,
  data: any,
) => {
  const result: any = {};
  Object.keys(config).forEach((key) => {
    const field = config[key];
    result[key] = field.mapFromApi ? field.mapFromApi(data) : data[key];
  });
  reset(result);
};

export const CORE_buildPayload = (config: Record<string, TABLE_FormConfig>, values: any) => {
  let result: any = {};
  Object.keys(config).forEach((key) => {
    const field = config[key];
    if (field.mapToApi) {
      Object.assign(result, field.mapToApi(values[key], values));
    }
  });
  return result;
};

export const TABLE_getEnabledValues = (config: Record<string, any>, values: any) => {
  const result: any = {};

  for (const key in config) {
    const field = config[key];

    const isDisabled = field.disabled?.(null, values);

    if (!isDisabled) {
      result[key] = values[key];
    }
  }

  return result;
};

/**
 * Build validators cho react-hook-form
 * @example
 * ```tsx
 * <Controller
 *   name="email"
 *   rules={CORE_buildValidators(FORM_CONFIG.email.validators)}
 *   {...}
 * />
 * ```
 */
export const CORE_buildValidators = (
  validators: ((value: any, formValues?: any) => true | string)[] = [],
): Pick<RegisterOptions<FieldValues>, "validate"> => ({
  validate: (value: any, formValues: any) => {
    for (const fn of validators) {
      const res = fn(value, formValues);
      if (res !== true) return res;
    }
    return true;
  },
});

/**
 * Kiểm tra xem field có bị disabled không
 * @example
 * ```tsx
 * <InputTextDefaultBase
 *   name="email"
 *   isDisabled={CORE_getDisabled(FORM_CONFIG.email, formValues)}
 *   {...}
 * />
 * ```
 */
export const CORE_getDisabled = (fieldConfig: TABLE_FormConfig, formValues: any): boolean => {
  if (!fieldConfig.disabled) return false;
  return fieldConfig.disabled(null, formValues);
};

/** Xóa các property null/undefined khỏi object */
export const removeNullAndUndefinedProperties = (obj: any): any => {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (value !== null && value !== undefined) {
      acc[key] = value;
    }
    return acc;
  }, {} as any);
};
