import ChangeRowHeightIconButtonBase from "@shared/base/buttons/ChangeRowHeightIconButtonBase.tsx";
import ListTableBatchActions from "@shared/base/layouts/list-table-layout/ListTableBatchActions.tsx";
import { PaginationCore } from "@shared/core/components/pagination/PaginationCore.tsx";
import HeaderCellCore from "@shared/core/components/table/HeaderCellCore.tsx";
import RowCellCore, {
  IRowCellCoreChildrenProps,
} from "@shared/core/components/table/RowCellCore.tsx";
import TableColumnCore, {
  TABLE_COLUMN_CORE_SYMBOL,
} from "@shared/core/components/table/TableColumnCore.tsx";
import { useTriStateCheckbox } from "@shared/core/hooks/useTriStateCheckbox.ts";
import { Badge, Checkbox, Dropdown, Tabs } from "antd";
import React, { memo, useEffect, useMemo } from "react";
import { TableCore } from "../../../core/components/table/TableCore.tsx";
import {
  IListTableTabConfig,
  IPagination,
  ITableClickRowEvent,
} from "../../../core/types/common.core.interface.ts";
import styles from "./ListTableBase.module.scss";

export function ListTableBase({
  "data-mark": dataMark,
  tabConfigs,
  tableData,
  totalElements,
  selectedTabIndex,
  onTabChange,
  rowKey = "id",
  pagination,
  onPaginationChange,
  onClickRow,
  isShowCheckBox,
  onSelectionChange,
  children,
}: {
  "data-mark": string;
  tabConfigs: IListTableTabConfig[] | null;
  tableData: any[];
  totalElements: number;
  selectedTabIndex: number;
  rowKey: string;
  pagination: IPagination;
  hasCheckbox: boolean;
  hasColumnVisibility: boolean;
  isShowCheckBox: boolean;
  onTabChange: (index: number) => void;
  onPaginationChange: (pagination: IPagination) => void;
  onClickRow: (event: ITableClickRowEvent) => void;
  onSelectionChange?: (selectedRows: any[]) => void;
  children: React.ReactNode;
}) {
  const [density, setDensity] = React.useState<1 | 2 | 3>(1);
  const [isDensityDropdownOpen, setIsDensityDropdownOpen] = React.useState(false);

  const currentTab = useMemo(() => {
    return tabConfigs
      ? tabConfigs![selectedTabIndex]
      : { data: tableData, totalElements: totalElements };
  }, [tabConfigs, selectedTabIndex, tableData]);

  // Sử dụng useTriStateCheckbox hook
  const {
    checkedIds,
    setRowData,
    onToggleOneRow,
    isCheckAllRows,
    getIndeterminateStateRow,
    onToggleAllRows,
  } = useTriStateCheckbox({
    initialRowData: currentTab?.data,
  });

  const childrenArray = React.Children.toArray(children);

  const { batchActions, columnTempls } = useMemo(
    () =>
      childrenArray.reduce(
        (acc, child) => {
          if (!React.isValidElement(child)) return acc;

          if (child.type === ListTableBatchActions) {
            acc.batchActions = child;
          } else if ((child.type as any).$$type === TABLE_COLUMN_CORE_SYMBOL) {
            acc.columnTempls.push(child);
          }

          return acc;
        },
        {
          batchActions: null as React.ReactNode,
          columnTempls: [] as React.ReactNode[],
        },
      ),
    [children],
  );

  // Cập nhật rowData khi dataSource thay đổi
  useEffect(() => {
    setRowData(currentTab?.data);
  }, [currentTab?.data, setRowData]);

  useEffect(() => {
    if (onSelectionChange) {
      const selectedRows = tableData.filter((row) => checkedIds.has(row[rowKey]));
      onSelectionChange(selectedRows);
    }
  }, [checkedIds, tableData, rowKey, onSelectionChange]);

  const handleTabChange = (key: string) => {
    const index = Number(key);
    onTabChange(index);
  };

  const dataSource = useMemo(() => {
    return currentTab.data;
  }, [currentTab]);

  return (
    <div
      data-mark={dataMark}
      className={styles.listTableBase}
    >
      <div className={styles.tabWrapper}>
        {/* ===== TABS ===== */}
        {tabConfigs && tabConfigs.length > 0 && (
          <Tabs
            items={tabConfigs.map((tab, index) => ({
              key: String(index),
              label: (
                <div className={styles.tabLabel}>
                  {tab.title}
                  {tab.total && (
                    <Badge
                      count={tab.total}
                      overflowCount={99999}
                      showZero
                    />
                  )}
                </div>
              ),
            }))}
            activeKey={String(selectedTabIndex)}
            onChange={handleTabChange}
            style={{ marginBottom: 0 }}
          />
        )}

        <Dropdown
          overlayClassName={styles.dropDown}
          open={isDensityDropdownOpen}
          onOpenChange={setIsDensityDropdownOpen}
          menu={{
            items: [
              {
                key: "default",
                label: (
                  <div className={styles.densityItem}>
                    <i className="icon icon-setting-col-width" />
                    <span>Mặc định</span>
                  </div>
                ),
                onClick: () => setDensity(1),
              },
              {
                key: "medium",
                label: (
                  <div className={styles.densityItem}>
                    <i className="icon icon-setting-col-width" />
                    <span>Trung bình</span>
                  </div>
                ),
                onClick: () => setDensity(2),
              },
              {
                key: "large",
                label: (
                  <div className={styles.densityItem}>
                    <i className="icon icon-setting-col-width" />
                    <span>Cao</span>
                  </div>
                ),
                onClick: () => setDensity(3),
              },
            ],
          }}
          getPopupContainer={() => document.body}
          trigger={["click"]}
          placement="bottomRight"
        >
          <span style={{ display: "inline-flex" }}>
            <ChangeRowHeightIconButtonBase
              data-mark="⛔ Thay đổi kích thước dòng"
              tooltipText="Thay đổi kích thước dòng"
              onClick={() => setIsDensityDropdownOpen((prev) => !prev)}
            />
          </span>
        </Dropdown>
      </div>

      <div
        data-mark="⛔ Thông tin khi thao tác hàng loạt"
        className={styles.tablePaginationWrapper}
      >
        {isShowCheckBox && checkedIds.size !== 0 && (
          <div className={styles.actionsSelect}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Bạn đã chọn</span>
              <span style={{ fontWeight: 500 }}>{checkedIds.size}</span>
            </div>

            <span className={styles.separation} />

            <div
              data-mark="⛔ Thao tác hàng loạt"
              className={styles.actions}
            >
              {batchActions}
            </div>
          </div>
        )}

        <div className={`⛔ ${styles.tableCoreWrapper} density-${density}`}>
          {/* ===== TABLE ===== */}
          <TableCore
            data-mark="⛔ Table Core"
            dataSource={dataSource}
            rowKey={rowKey}
            onClickRow={onClickRow}
          >
            <TableColumnCore
              data-mark="⛔ Checkbox"
              header="Checkbox"
              apiKey="__checkbox__"
              width="60px"
              minWidth="60px"
              widthRatio={0}
              sticky="left"
              align="center"
            >
              <HeaderCellCore>
                <Checkbox
                  checked={isCheckAllRows}
                  indeterminate={getIndeterminateStateRow}
                  onChange={onToggleAllRows}
                  onClick={(e) => e.stopPropagation()}
                ></Checkbox>
              </HeaderCellCore>

              <RowCellCore>
                {(props: IRowCellCoreChildrenProps) => (
                  <Checkbox
                    checked={checkedIds.has(props.rowData.id)}
                    onChange={(e) => {
                      onToggleOneRow(props.rowData.id, e.target.checked);
                    }}
                    onClick={(event) => {
                      event.stopPropagation();
                    }}
                  ></Checkbox>
                )}
              </RowCellCore>
            </TableColumnCore>

            {columnTempls}
          </TableCore>

          <PaginationCore
            data-mark="⛔ Phân trang"
            page={pagination.page}
            size={pagination.size}
            total={totalElements}
            onPaginationChange={onPaginationChange}
          />
        </div>
      </div>
    </div>
  );
}

export default memo(ListTableBase);
