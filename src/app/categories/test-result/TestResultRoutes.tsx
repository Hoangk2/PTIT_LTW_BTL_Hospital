import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const TestResultListLazy = lazy(() => import("./list/TestResultList"));
const TestResultFormLazy = lazy(() => import("./create-update-view/TestResultForm"));

export const testResultRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.test_result_list,
        element: <TestResultListLazy />,
        handle: { breadcrumb: "Danh sách kết quả xét nghiệm" },
      },
      {
        path: EAppRoute.test_result_create,
        element: <TestResultFormLazy />,
        handle: { breadcrumb: "Thêm mới kết quả" },
      },
      {
        path: EAppRoute.test_result_update,
        element: <TestResultFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa kết quả" },
      },
      {
        path: EAppRoute.test_result_view,
        element: <TestResultFormLazy />,
        handle: { breadcrumb: "Xem chi tiết kết quả" },
      },
    ],
  },
];

export default testResultRoutes;
