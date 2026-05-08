import React, { createContext, useContext } from "react";

/**
 * Form Config Type
 * Định nghĩa cấu trúc của mỗi field trong FORM_CONFIG
 */
export interface IFormFieldConfig {
  defaultValue?: any;
  validators?: ((value: any, formValues?: any) => true | string)[];
  disabled?: (field: any, formValues?: any) => boolean;
  mapFromApi?: (res: any) => any;
  mapToApi?: (value: any, formValues?: any) => Record<string, any>;
  [key: string]: any; // Cho phép các properties khác
}

/**
 * Form Config Context Type
 */
interface IFormConfigContext {
  config: Record<string, IFormFieldConfig> | null;
}

/**
 * Context để share FORM_CONFIG cho toàn bộ form
 */
export const FormConfigContext = createContext<IFormConfigContext>({
  config: null,
});

/**
 * Provider để wrap form và cung cấp FORM_CONFIG
 *
 * @example
 * ```tsx
 * <FormConfigProvider config={FORM_CONFIG}>
 *   <FormProvider {...methods}>
 *     <InputTextCore name="email" ... />
 *   </FormProvider>
 * </FormConfigProvider>
 * ```
 */
export function FormConfigProvider({
  config,
  children,
}: {
  config: Record<string, IFormFieldConfig>;
  children: React.ReactNode;
}) {
  return <FormConfigContext.Provider value={{ config }}>{children}</FormConfigContext.Provider>;
}

/**
 * Hook để lấy config của một field cụ thể
 * Component Core có thể dùng hook này để tự động lấy validators và disabled
 *
 * @example
 * ```tsx
 * export function InputTextCore({ name, ...props }) {
 *   const fieldConfig = useFieldConfig(name);
 *   const validators = fieldConfig?.validators;
 *   const isDisabled = fieldConfig?.disabled?.(null, formValues);
 *   ...
 * }
 * ```
 */

/**
 * Hook để lấy toàn bộ FORM_CONFIG
 * Hữu ích khi cần access nhiều fields
 */
export function useFormConfig(): Record<string, IFormFieldConfig> | null {
  const { config } = useContext(FormConfigContext);
  return config;
}
