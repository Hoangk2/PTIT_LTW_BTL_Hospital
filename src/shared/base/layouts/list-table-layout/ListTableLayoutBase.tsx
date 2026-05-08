import AdvancedFilterButtonBase from "@shared/base/buttons/AdvancedFilterButtonBase";
import InputSearchBase from "@shared/base/commons/input-text/InputSearchBase";
import FlexRowCenterBetweenGap16px16pxBase from "@shared/base/flex/FlexRowCenterBetweenGap16px16pxBase";
import { ListTableTitleBase } from "@shared/base/texts/ListTableTitleBase";
import { DynamicBreadcrumb } from "@shared/core/components/breadcrumb/DynamicBreadcrumb";
import { Children, isValidElement, useEffect, useMemo, useState } from "react";
import { FormProvider, useFormContext } from "react-hook-form";
import ListTableActions from "./ListTableActions";
import ListTableBatchActions from "./ListTableBatchActions";
import styles from "./ListTableLayoutBase.module.scss";

const ListTableLayoutBase = ({
  methods,
  children,
}: {
  methods: ReturnType<typeof useFormContext>;
  children: React.ReactNode;
}) => {
  const [isAdvancedSearch, setIsAdvancedSearch] = useState(false);

  const onToggleAdvancedSearch = () => {
    setIsAdvancedSearch((prev) => !prev);
  };

  useEffect(() => {
    if (isAdvancedSearch) {
      methods.setValue("timKiemNhanh", null);
    } else {
      const values = methods.getValues();
      Object.keys(values).forEach((key) => {
        if (key !== "timKiemNhanh") {
          methods.setValue(key, null);
        }
      });
    }
  }, [isAdvancedSearch]);

  const childrenArray = Children.toArray(children);

  const { title, batchActions, actions, advancedSearchTempls, table } = useMemo(
    () =>
      childrenArray.reduce(
        (acc, child) => {
          if (!isValidElement(child)) return acc;

          if (child.type === ListTableBatchActions) {
            acc.batchActions = child;
          } else if (child.type === ListTableTitleBase) {
            acc.title = child;
          } else if (child.type === ListTableActions) {
            acc.actions.push(child);
          } else if (child.type === FormProvider) {
            acc.advancedSearchTempls.push(child);
          } else {
            acc.table = child;
          }

          return acc;
        },
        {
          title: null as React.ReactNode,
          batchActions: null as React.ReactNode,
          actions: [] as React.ReactNode[],
          advancedSearchTempls: [] as React.ReactNode[],
          table: null as React.ReactNode,
        },
      ),
    [children],
  );

  return (
    <div className={styles.listTableBase}>
      {/* <Breadcrumb data-mark="⛔ Breadcrumb" /> */}
      <DynamicBreadcrumb data-mark="⛔ Breadcrumb động" />

      <div className={styles.listTableBaseContent}>
        <div
          data-mark="⛔ Tiêu đề, nút tìm kiếm nhanh, tìm kiếm nâng cao, xuất danh sách của màn Danh sách"
          className={styles.header}
        >
          <FlexRowCenterBetweenGap16px16pxBase>
            {/* ⛔ Tiêu đề */}
            {title}

            <div className={styles.actionGroup}>
              <FormProvider {...methods}>
                {!isAdvancedSearch && (
                  <div style={{ width: 320 }}>
                    <InputSearchBase
                      data-mark="⛔ Tìm kiếm nhanh"
                      name="timKiemNhanh"
                      placeholder="Tìm kiếm theo tên hoặc mã"
                      isDisabled={false}
                    />
                  </div>
                )}
              </FormProvider>

              <AdvancedFilterButtonBase
                data-mark="⛔ Lọc nâng cao"
                isAdvancedSearch={isAdvancedSearch}
                onClick={onToggleAdvancedSearch}
              />

              {/* ⛔ Các hành động thêm của màn danh sách */}
              {actions}
            </div>
          </FlexRowCenterBetweenGap16px16pxBase>
        </div>

        {isAdvancedSearch && (
          <div
            data-mark="⛔ Khu vực chứa form tìm kiếm nâng cao"
            style={{
              padding: 16,
              border: "1px solid var(--border-color)",
              borderRadius: 8,
            }}
          >
            {advancedSearchTempls}
          </div>
        )}

        {/* ⛔ Bảng dữ liệu */}
        {table}
      </div>
    </div>
  );
};

export default ListTableLayoutBase;
