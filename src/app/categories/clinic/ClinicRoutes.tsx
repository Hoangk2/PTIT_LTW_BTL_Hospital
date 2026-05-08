import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const ClinicListLazy = lazy(() => import("./list/ClinicList"));
const ClinicFormLazy = lazy(() => import("./create-update-view/ClinicForm"));

export const clinicRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.clinic_list,
        element: <ClinicListLazy />,
        handle: { breadcrumb: "Danh sách phòng khám" },
      },
      {
        path: EAppRoute.clinic_create,
        element: <ClinicFormLazy />,
        handle: { breadcrumb: "Thêm mới phòng khám" },
      },
      {
        path: EAppRoute.clinic_update,
        element: <ClinicFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa phòng khám" },
      },
      {
        path: EAppRoute.clinic_view,
        element: <ClinicFormLazy />,
        handle: { breadcrumb: "Xem chi tiết phòng khám" },
      },
    ],
  },
];

export default clinicRoutes;
