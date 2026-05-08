import { EFormAction } from "@shared/core/enum-constants/enum-constant.core.ts";
import { useSearchParams } from "react-router-dom";

export default function useFormMode() {
  const [searchParams] = useSearchParams();

  const queryId = searchParams.get("id") ?? "";
  const formAction = (searchParams.get("formAction") as EFormAction) ?? EFormAction.CREATE;

  const isCreate = formAction === EFormAction.CREATE;
  const isUpdate = formAction === EFormAction.UPDATE;
  const isView = formAction === EFormAction.VIEW;

  return {
    queryId,
    isCreate,
    isUpdate,
    isView,
  };
}
