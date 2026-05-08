import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const PaymentListLazy = lazy(() => import("./list/PaymentList"));
const PaymentFormLazy = lazy(() => import("./create-update-view/PaymentForm"));

export const paymentRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.payment_list,
        element: <PaymentListLazy />,
        handle: { breadcrumb: "Danh sách thanh toán" },
      },
      {
        path: EAppRoute.payment_create,
        element: <PaymentFormLazy />,
        handle: { breadcrumb: "Thêm mới thanh toán" },
      },
      {
        path: EAppRoute.payment_update,
        element: <PaymentFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa thanh toán" },
      },
      {
        path: EAppRoute.payment_view,
        element: <PaymentFormLazy />,
        handle: { breadcrumb: "Xem chi tiết thanh toán" },
      },
    ],
  },
];

export default paymentRoutes;
