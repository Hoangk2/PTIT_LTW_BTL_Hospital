import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const StaffListLazy = lazy(() => import("./list/StaffList"));
const StaffFormLazy = lazy(() => import("./create-update-view/StaffForm"));

export const staffRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.staff_list,
        element: <StaffListLazy />,
        handle: { breadcrumb: "Danh sách nhân viên" },
      },
      {
        path: EAppRoute.staff_create,
        element: <StaffFormLazy />,
        handle: { breadcrumb: "Thêm mới nhân viên" },
      },
      {
        path: EAppRoute.staff_update,
        element: <StaffFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa nhân viên" },
      },
      {
        path: EAppRoute.staff_view,
        element: <StaffFormLazy />,
        handle: { breadcrumb: "Xem chi tiết nhân viên" },
      },
    ],
  },
];

export default staffRoutes;
