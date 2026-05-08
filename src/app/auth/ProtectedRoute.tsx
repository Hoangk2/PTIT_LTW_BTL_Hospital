import { useAuth, UserRole } from "@shared/base/contexts/auth.context";
import { Result } from "antd";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
  roles?: UserRole[];
}

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, canAccess } = useAuth();
  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !canAccess(roles)) {
    return (
      <Result
        status="403"
        title="403"
        subTitle="Bạn không có quyền truy cập chức năng này."
      />
    );
  }
  return <>{children}</>;
}
