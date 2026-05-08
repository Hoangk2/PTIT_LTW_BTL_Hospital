import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { useAuth } from "@shared/base/contexts/auth.context";
import { Alert, Button, Form, Input } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.scss";

interface LoginFormValues {
  username: string;
  password: string;
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form] = Form.useForm<LoginFormValues>();

  const handleSubmit = async (values: LoginFormValues) => {
    setLoading(true);
    setErrorMsg(null);
    const result = await login(values.username, values.password);
    setLoading(false);
    if (result.success) {
      navigate("/dashboard", { replace: true });
    } else {
      setErrorMsg(result.message || "Đăng nhập thất bại");
    }
  };

  const quickLogin = (username: string, password: string) => {
    form.setFieldsValue({ username, password });
    form.submit();
  };

  return (
    <div className={styles.loginPage}>
      {/* Header giống AppLayout */}
      <div className={styles.topHeader} style={{ backgroundImage: "var(--header-bg)" }}>
        <div className={styles.headerText}>
          <div className={styles.mainText}>THIẾT KẾ WEB</div>
          <div className={styles.subText}>HỆ THỐNG QUẢN LÝ BỆNH VIỆN THÔNG MINH</div>
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.loginCard}>
          {/* Card header */}
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>Đăng nhập hệ thống</div>
          </div>

          {/* Card body */}
          <div className={styles.cardBody}>
            {errorMsg && (
              <Alert
                message={errorMsg}
                type="error"
                showIcon
                closable
                onClose={() => setErrorMsg(null)}
                style={{ marginBottom: 20 }}
              />
            )}

            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              autoComplete="off"
            >
              <Form.Item
                name="username"
                label="Tên đăng nhập"
                rules={[{ required: true, message: "Vui lòng nhập tên đăng nhập" }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: "var(--color-gray-700)" }} />}
                  placeholder="Nhập tên đăng nhập"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="password"
                label="Mật khẩu"
                rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
                style={{ marginBottom: 24 }}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: "var(--color-gray-700)" }} />}
                  placeholder="Nhập mật khẩu"
                  size="large"
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                size="large"
                style={{
                  backgroundColor: "var(--primary-color)",
                  borderColor: "var(--primary-color)",
                  height: 44,
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                Đăng nhập
              </Button>
            </Form>

            {/* Đăng nhập nhanh */}
            <div className={styles.quickSection}>
              <div className={styles.quickLabel}>Đăng nhập nhanh:</div>
              <div className={styles.quickButtons}>
                <button
                  type="button"
                  className={`${styles.quickBtn} ${styles.admin}`}
                  onClick={() => quickLogin("admin", "admin123")}
                >
                  Quản trị viên
                </button>
                <button
                  type="button"
                  className={`${styles.quickBtn} ${styles.staff}`}
                  onClick={() => quickLogin("receptionist", "staff123")}
                >
                  Lễ tân
                </button>
                <button
                  type="button"
                  className={`${styles.quickBtn} ${styles.doctor}`}
                  onClick={() => quickLogin("doctor", "doctor123")}
                >
                  Bác sĩ
                </button>
              </div>
            </div>
          </div>

          {/* Bảng tài khoản */}
          <div className={styles.accountTable}>
            <table>
              <thead>
                <tr>
                  <th>Đối tượng</th>
                  <th>Username</th>
                  <th>Password</th>
                  <th>Quyền</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Quản trị viên</td>
                  <td><code>admin</code></td>
                  <td><code>admin123</code></td>
                  <td><span className={`${styles.badge} ${styles.badgeAdmin}`}>ADMIN</span></td>
                </tr>
                <tr>
                  <td>Lễ tân</td>
                  <td><code>receptionist</code></td>
                  <td><code>staff123</code></td>
                  <td><span className={`${styles.badge} ${styles.badgeStaff}`}>STAFF</span></td>
                </tr>
                <tr>
                  <td>Bác sĩ</td>
                  <td><code>doctor</code></td>
                  <td><code>doctor123</code></td>
                  <td><span className={`${styles.badge} ${styles.badgeDoctor}`}>DOCTOR</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
