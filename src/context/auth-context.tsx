"use client";

import { useAuthStore } from "@/lib/authStore";
import { Login } from "@/types";
import { createContext, useContext, useMemo } from "react";

interface AuthContextType {
  token: string | null;
  user: Login | null;
  isAuthenticated: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { token, logout: authLogout, user, isAuthenticated } = useAuthStore();
  // wrapper que limpia todos los stores
  const logout = () => {
    authLogout();
  };

  const contextValue = useMemo(
    () => ({
      token,
      user,
      isAuthenticated,
      logout,
    }),
    [token, user, isAuthenticated]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};
