import { useApiContextCore, useToastContextCore } from "@shared/core/contexts/global-context.core";
import { useLoadingContextCore } from "@shared/core/contexts/loading-context.core";
import { EFormAction } from "@shared/core/enum-constants/enum-constant.core";
import { generateSameKeyValueFromEnum } from "@shared/core/enum-constants/generateFromEnum";
import { ITableClickRowEvent } from "@shared/core/types/common.core.interface";
import { CORE_UTIL_generateOptionsFromEnum } from "@shared/core/utils/generate";
import {
  CORE_buildPayload,
  CORE_initDefaultValue,
  removeNullAndUndefinedProperties,
} from "@shared/core/utils/handle-form";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { ETabIndex, EVietnameseGender, EVietnameseStatus } from "../enum-constant/CommonEnumBase";
import { IPagination } from "../interfaces/interface.base";

export function useListTableLayoutFacadeBase(
  FORM_CONFIG: Record<string, any>,
  apiSearchFunctionName: string,
  apiDeleteFunctionName: string,
  statusEnum: any = EVietnameseStatus,
) {
  const navigate = useNavigate();
  const toastBase = useToastContextCore();
  const apiService = useApiContextCore();
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);
  const [tableData, setTableData] = useState<any[]>([]);
  const [totalElements, setTotalElements] = useState<number>(0);
  const { setIsLoading } = useLoadingContextCore();

  const STATUS = useMemo(() => generateSameKeyValueFromEnum(statusEnum), [statusEnum]);
  const STATUS_OPTIONS = useMemo(() => CORE_UTIL_generateOptionsFromEnum(statusEnum), [statusEnum]);
  const GENDER_OPTIONS = useMemo(() => CORE_UTIL_generateOptionsFromEnum(EVietnameseGender), []);
  const TabIndexEnum = ETabIndex;

  const methods = useForm({
    defaultValues: CORE_initDefaultValue(FORM_CONFIG),
    mode: "onBlur",
  });

  const [selectedTabStatus, setSelectedTabStatus] = useState<string>(STATUS.ACTIVE);
  const [pagination, setPagination] = useState({ page: 0, size: 20 });
  const [searchFormValue, setSearchFormValue] = useState<any>({});

  const onNavigateToUpdate = useCallback(
    (rowData: any, route: string) => {
      navigate(`/${route}?id=${rowData.id}&formAction=${EFormAction.UPDATE}`);
    },
    [navigate],
  );

  const onNavigateToCreate = (route: string) => {
    navigate(`/${route}?formAction=${EFormAction.CREATE}`);
  };

  const onNavigateToView = useCallback(
    (event: ITableClickRowEvent, route: string) => {
      navigate(`/${route}?id=${event.data.id}&formAction=${EFormAction.VIEW}`);
    },
    [navigate],
  );

  const callAPIGetTableData = useCallback(async () => {
    if (!apiService) return;

    const payload = CORE_buildPayload(FORM_CONFIG, methods.getValues());
    const filteredPayload = removeNullAndUndefinedProperties(payload);

    setIsLoading(true);
    const result = await apiService[apiSearchFunctionName](pagination, filteredPayload);
    if (!result) return;

    setTableData(result.data);
    setTotalElements(result.totalElements);
    setIsLoading(false);
  }, [apiService, methods, pagination]);

  const [selectedRows, setSelectedRows] = useState<any[]>([]);

  const handleSelectionChange = useCallback((rows: any[]) => {
    setSelectedRows(rows);
  }, []);

  const onDelete = useCallback(
    async (deletedData: any[]) => {
      if (!apiService) return;

      const itemsToDelete = deletedData.length > 0 ? deletedData : selectedRows;
      if (itemsToDelete.length === 0) {
        toastBase.warning("Vui lòng chọn ít nhất một bản ghi để xóa.");
        return;
      }

      const ids = itemsToDelete.map((item) => item.id);
      setIsLoading(true);
      apiService[apiDeleteFunctionName](ids)
        .then(() => {
          toastBase.success("Xóa thành công.");
          setSelectedRows([]); // Clear selection after delete
          callAPIGetTableData();
        })
        .finally(() => {
          setIsLoading(false);
        });
    },
    [apiService, apiDeleteFunctionName, callAPIGetTableData, selectedRows, toastBase],
  );

  useEffect(() => {
    callAPIGetTableData();
  }, [callAPIGetTableData]);

  const timKiemNhanh = methods.watch("timKiemNhanh");
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    const timer = setTimeout(() => {
      setPagination({ page: 0, size: 20 });
    }, 500);
    return () => clearTimeout(timer);
  }, [timKiemNhanh]);

  const onPaginationChange = useCallback((newPagination: IPagination) => {
    setPagination(newPagination);
  }, []);

  const onSearchAdvanced = useCallback(() => {
    setPagination({ page: 0, size: 20 });
  }, []);

  const onSearchModeChange = useCallback(() => {
    setPagination({ page: 0, size: 20 });
  }, []);

  const onValid = useCallback(
    (data: any) => {
      onSearchAdvanced();
    },
    [onSearchAdvanced],
  );

  const onInvalid = useCallback(
    (errors: any) => {
      toastBase.error("Vui lòng kiểm tra lại thông tin tìm kiếm.");
    },
    [toastBase],
  );

  return {
    // Context & Navigation
    navigate,
    toastBase,
    apiService,

    // Form
    methods,

    // Enums & Constants
    STATUS_OPTIONS,
    GENDER_OPTIONS,
    TabIndexEnum,

    // State
    selectedTabStatus,
    setSelectedTabStatus,
    pagination,
    setPagination,
    searchFormValue,
    selectedRows,

    // Event Handlers
    onNavigateToUpdate,
    onNavigateToCreate,
    onPaginationChange,
    handleSelectionChange,

    selectedTabIndex,
    setIsLoading,

    tableData,
    setTableData,
    callAPIGetTableData,
    totalElements,
    onDelete,
    onNavigateToView,
    onSearchAdvanced,
    onSearchModeChange,
    onValid,
    onInvalid,
  };
}
