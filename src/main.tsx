import "@ant-design/v5-patch-for-react-19";
import { appRoutes } from "@app/AppRoutes";
import SharedProvider from "@shared/base/contexts/global.base.context.tsx";
import { ConfigProvider } from "antd";
import viVN from "antd/locale/vi_VN";
import "dayjs/locale/vi";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./assets/icons/icons.scss";
import "./styles.scss";

// Root element
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Failed to find the root element");
}

const root = ReactDOM.createRoot(rootElement);

root.render(
  // <React.StrictMode>
  <ConfigProvider locale={viVN}>
    <SharedProvider>
      <RouterProvider router={appRoutes} />
    </SharedProvider>
  </ConfigProvider>,
  // </React.StrictMode>,
);
