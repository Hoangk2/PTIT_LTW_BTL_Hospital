import { CheckboxChangeEvent } from "antd";
import { useCallback, useMemo, useState } from "react";

interface UseTriStateCheckboxOptions {
  initialRowData?: any[];
  initialDisabledIds?: string[];
  initialCheckedIds?: string[];
}

export function useTriStateCheckbox(options: UseTriStateCheckboxOptions = {}) {
  const { initialRowData = [], initialDisabledIds = [], initialCheckedIds = [] } = options;

  // State management
  const [rowData, setRowData] = useState<any[]>(initialRowData);
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set(initialCheckedIds));
  const [disabledIds, setDisabledIds] = useState<Set<string>>(new Set(initialDisabledIds));

  // Computed: Selectable rows (không disabled)
  const selectableRows = useMemo(() => {
    return rowData.filter((row) => !disabledIds.has(row.id));
  }, [rowData, disabledIds]);

  // Computed: Check if all rows are selected
  const isCheckAllRows = useMemo(() => {
    if (selectableRows.length === 0) return false;

    return selectableRows.every((row) => checkedIds.has(row.id));
  }, [selectableRows, checkedIds]);

  // Computed: Indeterminate state for rows
  const getIndeterminateStateRow = useMemo(() => {
    if (selectableRows.length === 0) return false;

    const checkedCount = selectableRows.filter((row) => checkedIds.has(row.id)).length;

    return checkedCount > 0 && checkedCount < selectableRows.length;
  }, [selectableRows, checkedIds]);

  // Check if a row is disabled
  const isRowDisabled = useCallback(
    (id: string): boolean => {
      return disabledIds.has(id);
    },
    [disabledIds],
  );

  // Toggle all rows
  const onToggleAllRows = useCallback(
    (e: CheckboxChangeEvent): void => {
      const checked = e.target.checked;
      setCheckedIds((prev) => {
        const next = new Set(prev);

        if (checked) {
          // Chỉ add các row hợp lệ (selectable)
          selectableRows.forEach((row) => {
            next.add(row.id);
          });
        } else {
          // Chỉ remove các row trong page hiện tại
          selectableRows.forEach((row) => {
            next.delete(row.id);
          });
        }

        return next;
      });
    },
    [selectableRows],
  );

  // Toggle one row
  const onToggleOneRow = useCallback(
    (id: string, checked: boolean): void => {
      if (disabledIds.has(id)) return;

      setCheckedIds((prev) => {
        const next = new Set(prev);
        checked ? next.add(id) : next.delete(id);
        return next;
      });
    },
    [disabledIds],
  );

  return {
    // State
    rowData,
    checkedIds,
    disabledIds,

    // Setters
    setRowData,
    setCheckedIds,
    setDisabledIds,

    // Computed values
    selectableRows,

    // Methods
    isRowDisabled,
    onToggleOneRow,

    isCheckAllRows,
    getIndeterminateStateRow,
    onToggleAllRows,
  };
}
