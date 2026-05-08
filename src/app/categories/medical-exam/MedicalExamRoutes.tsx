import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const MedicalExamListLazy = lazy(() => import("./list/MedicalExamList"));
const MedicalExamFormLazy = lazy(() => import("./create-update-view/MedicalExamForm"));

export const medicalExamRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.medical_exam_list,
        element: <MedicalExamListLazy />,
        handle: { breadcrumb: "Danh sách phiếu khám" },
      },
      {
        path: EAppRoute.medical_exam_create,
        element: <MedicalExamFormLazy />,
        handle: { breadcrumb: "Thêm mới phiếu khám" },
      },
      {
        path: EAppRoute.medical_exam_update,
        element: <MedicalExamFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa phiếu khám" },
      },
      {
        path: EAppRoute.medical_exam_view,
        element: <MedicalExamFormLazy />,
        handle: { breadcrumb: "Xem chi tiết phiếu khám" },
      },
    ],
  },
];

export default medicalExamRoutes;
