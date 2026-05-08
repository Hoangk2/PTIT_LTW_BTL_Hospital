import CreateButtonBase from "@shared/base/buttons/CreateButtonBase";
import ResetIconButtonBase from "@shared/base/buttons/ResetIconButtonBase";
import SearchButtonBase from "@shared/base/buttons/SearchButtonBase";
import ComboboxDefaultBase from "@shared/base/commons/combobox/ComboboxDefaultBase";
import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { useListTableLayoutFacadeBase } from "@shared/base/facades/useListTableLayoutFacadeBase";
import FlexRowCenterEndGap16px16pxBase from "@shared/base/flex/FlexRowCenterEndGap16px16pxBase";
import { FormRowDefaultGapX20pxBase } from "@shared/base/grid/form-row/form-row-default-gap-x-20.base";
import ListTableActions from "@shared/base/layouts/list-table-layout/ListTableActions";
import ListTableLayoutBase from "@shared/base/layouts/list-table-layout/ListTableLayoutBase";
import { ListTableTitleBase } from "@shared/base/texts/ListTableTitleBase";
import { ITableClickRowEvent } from "@shared/core/types/common.core.interface";
import { useCallback } from "react";
import { FormProvider } from "react-hook-form";
import TestCategoryTable from "./TestCategoryTable";

const FORM_CONFIG = {
  timKiemNhanh: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ quickSearch: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  maXetNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ code: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  tenXetNghiem: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ name: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
  trangThai: {
    defaultValue: null,
    mapFromApi: (res: any) => null,
    mapToApi: (value: string) => ({ status: value }),
    syncValue: [{ sourceKey: null, transform: (value: any) => null }],
  },
};

export default function TestCategoryList() {
  const {
    STATUS_OPTIONS,
    methods,
    pagination,
    onNavigateToUpdate,
    onNavigateToCreate,
    onPaginationChange,
    tableData,
    totalElements,
    onDelete,
    onNavigateToView,
    onValid,
    onInvalid,
  } = useListTableLayoutFacadeBase(FORM_CONFIG, "postTestCategoryList", "deleteTestCategory");

  const onRowClicked = useCallback((event: ITableClickRowEvent) => {
    onNavigateToView(event, EAppRoute.test_category_view);
  }, []);

  return (
    <ListTableLayoutBase methods={methods}>
      <ListTableTitleBase>Danh mục xét nghiệm</ListTableTitleBase>
      <ListTableActions data-mark="⛔ Hành động trên bảng">
        <CreateButtonBase
          data-mark="⛔ Thêm mới"
          onClick={() => onNavigateToCreate(EAppRoute.test_category_create)}
        />
      </ListTableActions>
      <FormProvider {...methods}>
        <FormRowDefaultGapX20pxBase>
          <InputTextDefaultBase
            data-mark="⛔ Mã xét nghiệm"
            name="maXetNghiem"
            label="Mã xét nghiệm"
            placeholder="Nhập mã xét nghiệm"
            isDisabled={false}
            rules={{}}
          />
          <InputTextDefaultBase
            data-mark="⛔ Tên xét nghiệm"
            name="tenXetNghiem"
            label="Tên xét nghiệm"
            placeholder="Nhập tên xét nghiệm"
            isDisabled={false}
            rules={{}}
          />
          <ComboboxDefaultBase
            data-mark="⛔ Trạng thái"
            name="trangThai"
            label="Trạng thái"
            placeholder="Chọn trạng thái"
            isDisabled={false}
            options={STATUS_OPTIONS}
            rules={{}}
          />
        </FormRowDefaultGapX20pxBase>
        <FlexRowCenterEndGap16px16pxBase>
          <SearchButtonBase
            data-mark="⛔ Tìm kiếm"
            tooltipText="Tìm kiếm"
            isDisabled={false}
            onClick={methods.handleSubmit(onValid, onInvalid)}
          />
          <ResetIconButtonBase
            data-mark="⛔ Đặt lại"
            tooltipText="Đặt lại"
            isDisabled={false}
            onClick={methods.handleSubmit(onValid, onInvalid)}
          />
        </FlexRowCenterEndGap16px16pxBase>
      </FormProvider>

      <TestCategoryTable
        data-mark="⛔ Bảng danh mục xét nghiệm"
        tableData={tableData}
        totalElements={totalElements}
        pagination={pagination}
        onNavigateToUpdate={onNavigateToUpdate}
        onClickRow={onRowClicked}
        onDelete={onDelete}
        onPaginationChange={onPaginationChange}
      />
    </ListTableLayoutBase>
  );
}
