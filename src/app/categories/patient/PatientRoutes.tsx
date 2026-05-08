import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const PatientListLazy = lazy(() => import("./list/PatientList"));
const PatientFormLazy = lazy(() => import("./create-update-view/PatientForm"));

export const patientRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.patient_list,
        element: <PatientListLazy />,
        handle: { breadcrumb: "Danh sách bệnh nhân" },
      },
      {
        path: EAppRoute.patient_create,
        element: <PatientFormLazy />,
        handle: { breadcrumb: "Thêm mới bệnh nhân" },
      },
      {
        path: EAppRoute.patient_update,
        element: <PatientFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa bệnh nhân" },
      },
      {
        path: EAppRoute.patient_view,
        element: <PatientFormLazy />,
        handle: { breadcrumb: "Xem chi tiết bệnh nhân" },
      },
    ],
  },
];

export default patientRoutes;
