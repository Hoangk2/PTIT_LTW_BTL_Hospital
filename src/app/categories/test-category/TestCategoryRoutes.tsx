import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const TestCategoryListLazy = lazy(() => import("./list/TestCategoryList"));
const TestCategoryFormLazy = lazy(() => import("./create-update-view/TestCategoryForm"));

export const testCategoryRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.test_category_list,
        element: <TestCategoryListLazy />,
        handle: { breadcrumb: "Danh mục xét nghiệm" },
      },
      {
        path: EAppRoute.test_category_create,
        element: <TestCategoryFormLazy />,
        handle: { breadcrumb: "Thêm mới xét nghiệm" },
      },
      {
        path: EAppRoute.test_category_update,
        element: <TestCategoryFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa xét nghiệm" },
      },
      {
        path: EAppRoute.test_category_view,
        element: <TestCategoryFormLazy />,
        handle: { breadcrumb: "Xem chi tiết xét nghiệm" },
      },
    ],
  },
];

export default testCategoryRoutes;
