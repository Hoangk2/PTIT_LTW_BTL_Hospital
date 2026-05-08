import {
  AppstoreOutlined,
  AuditOutlined,
  BankOutlined,
  BarChartOutlined,
  ContainerOutlined,
  DollarOutlined,
  ExperimentOutlined,
  FileProtectOutlined,
  FileTextOutlined,
  HomeOutlined,
  IdcardOutlined,
  LogoutOutlined,
  MedicineBoxOutlined,
  ProfileOutlined,
  ShopOutlined,
  TeamOutlined,
  UnorderedListOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useAuth } from "@shared/base/contexts/auth.context";
import { EAppRoute } from "@shared/base/enum-constant/CommonEnumBase";
import { useResizable } from "@shared/base/hooks/useResizable";
import { useLoadingContextCore } from "@shared/core/contexts/loading-context.core";
import { Button, Layout, Menu, Spin, Tag, Tooltip } from "antd";
import type { MenuProps } from "antd";
import React, { useMemo, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import styles from "./AppLayout.module.scss";

const ROLE_LABEL: Record<string, string> = {
  ADMIN: "Quản trị viên",
  STAFF: "Lễ tân",
  DOCTOR: "Bác sĩ",
};

const ROLE_COLOR: Record<string, string> = {
  ADMIN: "red",
  STAFF: "blue",
  DOCTOR: "green",
};

function AppLayout() {
  const [collapsed, setCollapsed] = React.useState(false);
  const { width: siderWidth, handleMouseDown } = useResizable({
    defaultWidth: 300,
    minWidth: 200,
    maxWidth: 400,
  });
  const { isLoading } = useLoadingContextCore();
  const [openKeys, setOpenKeys] = useState([EAppRoute.category]);
  const { user, logout, canAccess } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const menuItems: MenuProps["items"] = useMemo(() => {
    const isAdmin = canAccess(["ADMIN"]);
    const isStaffOrAdmin = canAccess(["ADMIN", "STAFF"]);
    const isDoctorOrAdmin = canAccess(["ADMIN", "DOCTOR"]);

    const children: MenuProps["items"] = [
      // Danh mục cơ sở vật chất — Admin only
      ...(isAdmin
        ? [
            {
              key: EAppRoute.facility,
              icon: <BankOutlined />,
              label: <Link to={`/${EAppRoute.facility_list}`}>Cơ sở</Link>,
            },
            {
              key: EAppRoute.clinic,
              icon: <ShopOutlined />,
              label: <Link to={`/${EAppRoute.clinic_list}`}>Phòng khám</Link>,
            },
            {
              key: EAppRoute.medicine,
              icon: <MedicineBoxOutlined />,
              label: <Link to={`/${EAppRoute.medicine_list}`}>Thuốc</Link>,
            },
            {
              key: EAppRoute.test_category,
              icon: <UnorderedListOutlined />,
              label: <Link to={`/${EAppRoute.test_category_list}`}>Danh mục xét nghiệm</Link>,
            },
          ]
        : []),
      // Quản lý con người — Admin only
      ...(isAdmin
        ? [
            {
              key: EAppRoute.staff,
              icon: <TeamOutlined />,
              label: <Link to={`/${EAppRoute.staff_list}`}>Nhân viên</Link>,
            },
            {
              key: EAppRoute.doctor,
              icon: <IdcardOutlined />,
              label: <Link to={`/${EAppRoute.doctor_list}`}>Bác sĩ</Link>,
            },
          ]
        : []),
      // Bệnh nhân — Admin và Staff
      ...(isStaffOrAdmin
        ? [
            {
              key: EAppRoute.patient,
              icon: <UserOutlined />,
              label: <Link to={`/${EAppRoute.patient_list}`}>Bệnh nhân</Link>,
            },
          ]
        : []),
      // Phiếu khám — Staff tạo, Admin xem
      ...(isStaffOrAdmin
        ? [
            {
              key: EAppRoute.medical_exam,
              icon: <AuditOutlined />,
              label: <Link to={`/${EAppRoute.medical_exam_list}`}>Phiếu khám</Link>,
            },
          ]
        : []),
      // Hóa đơn & Thanh toán — Staff và Admin
      ...(isStaffOrAdmin
        ? [
            {
              key: EAppRoute.invoice,
              icon: <FileTextOutlined />,
              label: <Link to={`/${EAppRoute.invoice_list}`}>Hóa đơn</Link>,
            },
            {
              key: EAppRoute.payment,
              icon: <DollarOutlined />,
              label: <Link to={`/${EAppRoute.payment_list}`}>Thanh toán</Link>,
            },
          ]
        : []),
      // Bệnh án, xét nghiệm, đơn thuốc — Bác sĩ và Admin
      ...(isDoctorOrAdmin
        ? [
            {
              key: EAppRoute.medical_record,
              icon: <ContainerOutlined />,
              label: <Link to={`/${EAppRoute.medical_record_list}`}>Bệnh án</Link>,
            },
            {
              key: EAppRoute.test_order,
              icon: <ExperimentOutlined />,
              label: <Link to={`/${EAppRoute.test_order_list}`}>Chỉ định xét nghiệm</Link>,
            },
            {
              key: EAppRoute.test_result,
              icon: <BarChartOutlined />,
              label: <Link to={`/${EAppRoute.test_result_list}`}>Kết quả xét nghiệm</Link>,
            },
            {
              key: EAppRoute.prescription,
              icon: <FileProtectOutlined />,
              label: <Link to={`/${EAppRoute.prescription_list}`}>Đơn thuốc</Link>,
            },
            {
              key: EAppRoute.prescription_detail,
              icon: <ProfileOutlined />,
              label: <Link to={`/${EAppRoute.prescription_detail_list}`}>Chi tiết đơn thuốc</Link>,
            },
          ]
        : []),
    ];

    return [
      {
        key: EAppRoute.dashboard,
        icon: <HomeOutlined />,
        label: <Link to={`/${EAppRoute.dashboard}`}>Dashboard</Link>,
      },
      {
        key: EAppRoute.category,
        icon: <AppstoreOutlined />,
        label: "Danh mục",
        children,
      },
      {
        type: "divider",
      },
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: "Đăng xuất",
        onClick: handleLogout,
      },
    ];
  }, [canAccess]);

  return (
    <Spin
      tip="Loading"
      spinning={isLoading}
    >
      <div
        className={styles.mainLayout}
        data-mark="⛔ Main Layout"
      >
        <div
          data-mark="⛔ Biểu ngữ"
          className={styles.topHeader}
          style={{ backgroundImage: "var(--header-bg)" }}
        >
          <div className={styles.headerLeft}>
            <div className={styles.headerText}>
              <div className={styles.mainText}>THIẾT KẾ WEB</div>
              <div className={styles.subText}>HỆ THỐNG QUẢN LÝ BỆNH VIỆN THÔNG MINH</div>
            </div>
          </div>
          {/* User info + logout */}
          <div className={styles.headerRight}>
            <div className={styles.userAvatar}>
              {user?.fullName?.[0] || "U"}
            </div>
            <div className={styles.userInfo}>
              <div className={styles.userName}>{user?.fullName}</div>
              <Tag color={ROLE_COLOR[user?.role || ""] || "default"} style={{ margin: 0 }}>
                {ROLE_LABEL[user?.role || ""] || user?.role}
              </Tag>
            </div>
            <Tooltip title="Đăng xuất">
              <Button
                icon={<LogoutOutlined />}
                type="text"
                onClick={handleLogout}
                style={{ color: "white" }}
              />
            </Tooltip>
          </div>
        </div>

        <div
          data-mark="⛔ Menu và nội dung"
          className={styles.body}
        >
          <Layout.Sider
            data-mark="⛔ Thanh bên trái"
            className={styles.siderBar}
            collapsible
            collapsed={collapsed}
            onCollapse={(value) => setCollapsed(value)}
            width={siderWidth}
          >
            <Menu
              data-mark="⛔ Menu"
              theme="dark"
              defaultSelectedKeys={["home"]}
              mode="inline"
              items={menuItems}
              openKeys={openKeys}
              onOpenChange={(keys: string[]) => setOpenKeys(keys as any[])}
            />
            <div
              className={styles.resizeHandle}
              onMouseDown={handleMouseDown}
            />
          </Layout.Sider>

          <div
            data-mark="⛔ Content"
            className={styles.content}
          >
            <div className={styles.innerContent}>
              <div className={styles.listTable}>
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Spin>
  );
}

export default AppLayout;
