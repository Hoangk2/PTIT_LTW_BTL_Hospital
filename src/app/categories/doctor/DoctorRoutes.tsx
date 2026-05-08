import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const DoctorListLazy = lazy(() => import("./list/DoctorList"));
const DoctorFormLazy = lazy(() => import("./create-update-view/DoctorForm"));

export const doctorRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.doctor_list,
        element: <DoctorListLazy />,
        handle: { breadcrumb: "Danh sách bác sĩ" },
      },
      {
        path: EAppRoute.doctor_create,
        element: <DoctorFormLazy />,
        handle: { breadcrumb: "Thêm mới bác sĩ" },
      },
      {
        path: EAppRoute.doctor_update,
        element: <DoctorFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa bác sĩ" },
      },
      {
        path: EAppRoute.doctor_view,
        element: <DoctorFormLazy />,
        handle: { breadcrumb: "Xem chi tiết bác sĩ" },
      },
    ],
  },
];

export default doctorRoutes;
