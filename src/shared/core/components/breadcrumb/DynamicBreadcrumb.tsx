import { Breadcrumb } from "antd";
import { Link, useMatches } from "react-router-dom";
import styles from "./DynamicBreadcrumb.module.scss";

interface RouteHandle {
  breadcrumb?: string;
}

const findBreadcrumbPath = (items: any[], targetKey: string, parentPath: string = ""): any[] => {
  for (const item of items) {
    const currentFullPath = `${parentPath}/${item.key}`.replace(/\/+/g, "/");

    if (currentFullPath === targetKey) {
      return [item];
    }

    if (item.children && item.children.length > 0 && targetKey.startsWith(currentFullPath)) {
      const childPath = findBreadcrumbPath(item.children, targetKey, currentFullPath);

      if (childPath.length > 0) {
        return [item, ...childPath];
      }
    }
  }
  return [];
};

export const DynamicBreadcrumb = ({ "data-mark": dataMark }: { "data-mark": string }) => {
  const matches = useMatches();

  const breadcrumbItems = matches
    .filter((match) => (match.handle as RouteHandle)?.breadcrumb)
    .map((match, index, arr) => {
      const handle = match.handle as RouteHandle;
      const isLast = index === arr.length - 1;

      return {
        key: match.pathname,
        title: isLast ? handle.breadcrumb : <Link to={match.pathname}>{handle.breadcrumb}</Link>,
      };
    });

  return (
    <div
      data-mark={dataMark}
      className={styles.breadCrumb}
    >
      <Breadcrumb
        items={breadcrumbItems}
        style={{ margin: "16px 0" }}
      />
    </div>
  );
};
