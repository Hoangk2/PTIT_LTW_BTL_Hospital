import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const MedicalRecordListLazy = lazy(() => import("./list/MedicalRecordList"));
const MedicalRecordFormLazy = lazy(() => import("./create-update-view/MedicalRecordForm"));

export const medicalRecordRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.medical_record_list,
        element: <MedicalRecordListLazy />,
        handle: { breadcrumb: "Danh sách bệnh án" },
      },
      {
        path: EAppRoute.medical_record_create,
        element: <MedicalRecordFormLazy />,
        handle: { breadcrumb: "Thêm mới bệnh án" },
      },
      {
        path: EAppRoute.medical_record_update,
        element: <MedicalRecordFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa bệnh án" },
      },
      {
        path: EAppRoute.medical_record_view,
        element: <MedicalRecordFormLazy />,
        handle: { breadcrumb: "Xem chi tiết bệnh án" },
      },
    ],
  },
];

export default medicalRecordRoutes;
