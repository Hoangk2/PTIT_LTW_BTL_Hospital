import { Pagination } from "antd";
import { useCallback } from "react";
import { IPagination } from "../../types/common.core.interface.ts";

export function PaginationCore({
  "data-mark": dataMark,
  total,
  page,
  size,
  onPaginationChange,
}: {
  "data-mark": string;
  total: number;
  page: number;
  size: number;
  onPaginationChange: (pagination: IPagination) => void;
}) {
  const handleChange = useCallback(
    (currentPage: number, pageSize: number) => {
      onPaginationChange({
        page: currentPage - 1, // Ant Design 1-indexed → 0-indexed
        size: pageSize,
      });
    },
    [onPaginationChange],
  );

  const pageSizeOptions = [10, 20, 50, 100];

  return (
    <div
      data-mark={dataMark}
      style={{
        display: "flex",
        justifyContent: "flex-end",
        padding: "12px 0",
      }}
    >
      <Pagination
        current={page + 1} // 0-indexed → 1-indexed
        pageSize={size}
        total={total}
        pageSizeOptions={pageSizeOptions}
        showQuickJumper={true}
        showSizeChanger={true}
        showTotal={(totalRecords, range) => `${range[0]}-${range[1]} / ${totalRecords} bản ghi`}
        onChange={handleChange}
      />
    </div>
  );
}

export default PaginationCore;
