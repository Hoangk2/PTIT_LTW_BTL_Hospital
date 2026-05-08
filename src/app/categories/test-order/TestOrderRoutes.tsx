import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const TestOrderListLazy = lazy(() => import("./list/TestOrderList"));
const TestOrderFormLazy = lazy(() => import("./create-update-view/TestOrderForm"));

export const testOrderRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.test_order_list,
        element: <TestOrderListLazy />,
        handle: { breadcrumb: "Danh sách chỉ định xét nghiệm" },
      },
      {
        path: EAppRoute.test_order_create,
        element: <TestOrderFormLazy />,
        handle: { breadcrumb: "Thêm mới chỉ định" },
      },
      {
        path: EAppRoute.test_order_update,
        element: <TestOrderFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa chỉ định" },
      },
      {
        path: EAppRoute.test_order_view,
        element: <TestOrderFormLazy />,
        handle: { breadcrumb: "Xem chi tiết chỉ định" },
      },
    ],
  },
];

export default testOrderRoutes;
