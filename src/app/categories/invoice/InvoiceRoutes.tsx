import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const InvoiceListLazy = lazy(() => import("./list/InvoiceList"));
const InvoiceFormLazy = lazy(() => import("./create-update-view/InvoiceForm"));

export const invoiceRoutes: RouteObject[] = [
  {
    path: "",
    handle: { breadcrumb: "Danh mục" },
    children: [
      {
        path: EAppRoute.invoice_list,
        element: <InvoiceListLazy />,
        handle: { breadcrumb: "Danh sách hóa đơn" },
      },
      {
        path: EAppRoute.invoice_create,
        element: <InvoiceFormLazy />,
        handle: { breadcrumb: "Thêm mới hóa đơn" },
      },
      {
        path: EAppRoute.invoice_update,
        element: <InvoiceFormLazy />,
        handle: { breadcrumb: "Chỉnh sửa hóa đơn" },
      },
      {
        path: EAppRoute.invoice_view,
        element: <InvoiceFormLazy />,
        handle: { breadcrumb: "Xem chi tiết hóa đơn" },
      },
    ],
  },
];

export default invoiceRoutes;
