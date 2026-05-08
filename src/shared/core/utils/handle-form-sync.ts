import { useEffect, useRef } from "react";

export interface ISyncValueConfig {
  sourceKey: string;
  transform: (value: any) => any;
}

/**
 * Đồng bộ dữ liệu giữa các trường
 */
export function useSyncFormFieldsFromConfig(
  watch: any,
  setValue: any,
  formConfig: Record<string, any>,
) {
  // Track giá trị cũ để tránh infinite loop
  const prevValuesRef = useRef<Record<string, any>>({});

  useEffect(() => {
    // Lấy tất cả rules sync
    const allSyncRules: Array<{
      sourceKey: string;
      targetKey: string;
      transform: (value: any) => any;
    }> = [];

    Object.keys(formConfig).forEach((targetFieldKey) => {
      const fieldConfig = formConfig[targetFieldKey];

      if (!fieldConfig.syncValue || !Array.isArray(fieldConfig.syncValue)) {
        return;
      }

      fieldConfig.syncValue.forEach((syncRule: ISyncValueConfig) => {
        if (!syncRule.sourceKey) return;

        allSyncRules.push({
          sourceKey: syncRule.sourceKey,
          targetKey: targetFieldKey,
          transform: syncRule.transform,
        });
      });
    });

    if (allSyncRules.length === 0) return;

    // Watch tất cả source fields và sync khi thay đổi
    watch((data: any) => {
      allSyncRules.forEach((rule) => {
        const sourceValue = data[rule.sourceKey];

        // Bỏ qua nếu giá trị source không hợp lệ
        if (sourceValue === undefined || sourceValue === null || sourceValue === "") {
          return;
        }

        // Kiểm tra xem giá trị source có thay đổi không
        const prevSourceValue = prevValuesRef.current[rule.sourceKey];
        if (prevSourceValue === sourceValue) {
          // Giá trị source không đổi, bỏ qua
          return;
        }

        // Update giá trị cũ
        prevValuesRef.current[rule.sourceKey] = sourceValue;

        // Transform và update target
        const newTargetValue = rule.transform(sourceValue);
        const currentTargetValue = data[rule.targetKey];

        // Chỉ gọi setValue nếu giá trị thực sự thay đổi
        if (currentTargetValue !== newTargetValue) {
          setValue(rule.targetKey, newTargetValue, { shouldValidate: false });
        }
      });
    });
  }, [watch, setValue, formConfig]);
}
