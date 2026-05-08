import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../interceptors/authorization";

export type UserRole = "ADMIN" | "STAFF" | "DOCTOR";

export interface IUser {
  id: number;
  username: string;
  role: UserRole;
  facilityCode: string;
  fullName: string;
}

interface IAuthContext {
  user: IUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  facilityCode: string | null;
  login: (username: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  canAccess: (roles: UserRole[]) => boolean;
}

const AuthContext = createContext<IAuthContext | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<IUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("currentUser");
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("currentUser");
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    try {
      const res = await api.post("/auth/login", { username, password });
      const data = res.data;
      if (data.code === 200) {
        const { token, user: userData } = data.data;
        localStorage.setItem("token", token);
        localStorage.setItem("currentUser", JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Đăng nhập thất bại. Vui lòng thử lại.";
      return { success: false, message: msg };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    setUser(null);
  }, []);

  const canAccess = useCallback(
    (roles: UserRole[]) => {
      if (!user) return false;
      return roles.includes(user.role);
    },
    [user],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        facilityCode: user?.facilityCode || null,
        login,
        logout,
        canAccess,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
