/**
 * useFormField - ReactJS Custom Hook
 * Chuyển đổi từ Angular CVACore (ControlValueAccessor)
 *
 * Angular ControlValueAccessor → Custom hook kết hợp với Ant Design Form.Item
 * Angular NgControl → Ant Design Form.Item name prop
 *
 * Trong React + Ant Design, Form.Item tự động kết nối value/onChange cho component con.
 * Hook này cung cấp các tiện ích chung cho form fields.
 */

import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { EDateFormat, EFormAction, ETransformName } from "../enum-constants/enum-constant.core.ts";
import { IQueryParams } from "../types/common.core.interface.ts";

/**
 * useFormField - Hook cho các form field components
 * Tương đương CVACore trong Angular
 */
export function useFormField() {
  const [searchParams] = useSearchParams();

  /** Chế độ form */
  const queryParams: IQueryParams = useMemo(
    () => ({
      id: searchParams.get("id") ?? "",
      formAction: (searchParams.get("formAction") as EFormAction) ?? EFormAction.CREATE,
    }),
    [searchParams],
  );

  const isCreate = queryParams.formAction === EFormAction.CREATE;
  const isUpdate = queryParams.formAction === EFormAction.UPDATE;
  const isView = queryParams.formAction === EFormAction.VIEW;

  /** Giá trị bên trong component */
  const [innerValue, setInnerValue] = useState<any>(null);

  /** Disabled state */
  const [isDisabled, setIsDisabled] = useState(false);

  /** Initialized */
  const [isInitialized, setIsInitialized] = useState(false);

  /** Selected id (cho popup) */
  const [selectedId, setSelectedId] = useState<string | null>(null);

  /** Enum constants exposed */
  const INPUT_ETransformName = ETransformName;
  const DATE_EDateFormat = EDateFormat;

  return {
    queryParams,
    isCreate,
    isUpdate,
    isView,
    innerValue,
    setInnerValue,
    isDisabled,
    setIsDisabled,
    isInitialized,
    setIsInitialized,
    selectedId,
    setSelectedId,
    INPUT_ETransformName,
    DATE_EDateFormat,
  };
}
