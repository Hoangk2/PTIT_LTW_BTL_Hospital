import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const MedicineListLazy = lazy(() => import("./list/MedicineList"));
const MedicineFormLazy = lazy(() => import("./create-update-view/MedicineForm"));

export const medicineRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.medicine_list,
        element: <MedicineListLazy />,
        handle: { breadcrumb: "Danh sách thuốc" },
      },
      {
        path: EAppRoute.medicine_create,
        element: <MedicineFormLazy />,
        handle: { breadcrumb: "Thêm mới thuốc" },
      },
      {
        path: EAppRoute.medicine_update,
        element: <MedicineFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa thuốc" },
      },
      {
        path: EAppRoute.medicine_view,
        element: <MedicineFormLazy />,
        handle: { breadcrumb: "Xem chi tiết thuốc" },
      },
    ],
  },
];

export default medicineRoutes;
