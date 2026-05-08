import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const FacilityListLazy = lazy(() => import("./list/FacilityList"));
const FacilityFormLazy = lazy(() => import("./create-update-view/FacilityForm"));

export const facilityRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.facility_list,
        element: <FacilityListLazy />,
        handle: { breadcrumb: "Danh sách cơ sở" },
      },
      {
        path: EAppRoute.facility_create,
        element: <FacilityFormLazy />,
        handle: { breadcrumb: "Thêm mới cơ sở" },
      },
      {
        path: EAppRoute.facility_update,
        element: <FacilityFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa cơ sở" },
      },
      {
        path: EAppRoute.facility_view,
        element: <FacilityFormLazy />,
        handle: { breadcrumb: "Xem chi tiết cơ sở" },
      },
    ],
  },
];

export default facilityRoutes;
