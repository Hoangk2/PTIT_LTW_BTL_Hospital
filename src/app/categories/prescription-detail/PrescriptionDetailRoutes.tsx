import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const PrescriptionDetailListLazy = lazy(() => import("./list/PrescriptionDetailList"));
const PrescriptionDetailFormLazy = lazy(
  () => import("./create-update-view/PrescriptionDetailForm"),
);

export const prescriptionDetailRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.prescription_detail_list,
        element: <PrescriptionDetailListLazy />,
        handle: { breadcrumb: "Danh sách chi tiết đơn thuốc" },
      },
      {
        path: EAppRoute.prescription_detail_create,
        element: <PrescriptionDetailFormLazy />,
        handle: { breadcrumb: "Thêm mới chi tiết đơn thuốc" },
      },
      {
        path: EAppRoute.prescription_detail_update,
        element: <PrescriptionDetailFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa chi tiết đơn thuốc" },
      },
      {
        path: EAppRoute.prescription_detail_view,
        element: <PrescriptionDetailFormLazy />,
        handle: { breadcrumb: "Xem chi tiết đơn thuốc" },
      },
    ],
  },
];

export default prescriptionDetailRoutes;
