import { useApiContextCore, useToastContextCore } from "@shared/core/contexts/global-context.core";
import { useLoadingContextCore } from "@shared/core/contexts/loading-context.core";
import { EFormAction } from "@shared/core/enum-constants/enum-constant.core";
import {
  CORE_UTIL_generateOptionsFromEnum,
  CORE_UTIL_generateTheSameKeyValueConstFromObject,
} from "@shared/core/utils/generate";
import {
  CORE_buildPayload,
  CORE_initDefaultValue,
  CORE_patchValue,
} from "@shared/core/utils/handle-form";
import { useSyncFormFieldsFromConfig } from "@shared/core/utils/handle-form-sync";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { EVietnameseGender, EVietnameseStatus } from "../enum-constant/CommonEnumBase";
import useFormMode from "../hooks/useFormMode";

export function useLayoutVer01FacadeBase(
  FORM_CONFIG: Record<string, any>,
  apiGetByIdFunctionName: string,
  apiCreateFunctionName: string,
  apiUpdateFunctionName: string,
  backRoute: string,
  statusEnum: any = EVietnameseStatus,
) {
  const navigate = useNavigate();
  const { queryId, isCreate, isUpdate, isView } = useFormMode();

  const toastBase = useToastContextCore();
  const apiService = useApiContextCore();

  const { setIsLoading } = useLoadingContextCore();

  const methods = useForm({
    defaultValues: CORE_initDefaultValue(FORM_CONFIG),
    mode: "onChange",
  });

  const { handleSubmit, reset, getValues, setValue, watch } = methods;

  const KEY = CORE_UTIL_generateTheSameKeyValueConstFromObject(FORM_CONFIG);

  const GENDER_OPTIONS = useMemo(() => CORE_UTIL_generateOptionsFromEnum(EVietnameseGender), []);
  useSyncFormFieldsFromConfig(watch, setValue, FORM_CONFIG);

  const onBack = (route: string) => {
    navigate(`/${route}`);
  };

  const onNavigateToUpdate = (route: string) => {
    navigate(`/${route}?id=${getValues("id")}&formAction=${EFormAction.UPDATE}`);
  };

  useEffect(() => {
    if (!queryId || !apiService) return;
    setIsLoading(true);
    apiService[apiGetByIdFunctionName](queryId)
      .then((data: any) => {
        CORE_patchValue(reset, FORM_CONFIG, data);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [queryId]);

  const onValid = async (values: any) => {
    if (!apiService) return;
    const payload = CORE_buildPayload(FORM_CONFIG, values);

    try {
      setIsLoading(true);
      isCreate
        ? await apiService[apiCreateFunctionName](payload)
        : await apiService[apiUpdateFunctionName](values.id, payload);
      onBack(backRoute);
      setIsLoading(false);
    } catch {
      toastBase.error("Có lỗi xảy ra, vui lòng thử lại");
    }
  };

  const onInvalid = (fieldErrors: any) => {
    console.error("Form validation errors:", fieldErrors);
  };

  const STATUS_OPTIONS = useMemo(() => CORE_UTIL_generateOptionsFromEnum(statusEnum), [statusEnum]);

  return {
    KEY,
    navigate,
    onBack,
    methods,
    isCreate,
    isUpdate,
    isView,
    toastBase,
    apiService,
    onNavigateToUpdate,
    onValid,
    onInvalid,
    handleSubmit,
    STATUS_OPTIONS,
    GENDER_OPTIONS,
  };
}
