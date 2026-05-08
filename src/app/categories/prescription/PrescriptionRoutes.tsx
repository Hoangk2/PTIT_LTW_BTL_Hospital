import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const PrescriptionListLazy = lazy(() => import("./list/PrescriptionList"));
const PrescriptionFormLazy = lazy(() => import("./create-update-view/PrescriptionForm"));

export const prescriptionRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.prescription_list,
        element: <PrescriptionListLazy />,
        handle: { breadcrumb: "Danh sách đơn thuốc" },
      },
      {
        path: EAppRoute.prescription_create,
        element: <PrescriptionFormLazy />,
        handle: { breadcrumb: "Thêm mới đơn thuốc" },
      },
      {
        path: EAppRoute.prescription_update,
        element: <PrescriptionFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa đơn thuốc" },
      },
      {
        path: EAppRoute.prescription_view,
        element: <PrescriptionFormLazy />,
        handle: { breadcrumb: "Xem chi tiết đơn thuốc" },
      },
    ],
  },
];

export default prescriptionRoutes;
