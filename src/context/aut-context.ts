// "use client";

// import { createContext, useContext, useMemo } from "react";
// import { User } from "@/types";
// import { useAuthStore } from "@/lib/authStore";

// interface AuthContextType {
//   token: string | null;
//   user: User | null;
//   isAuthenticated: boolean;
//   logout: () => void;
//   permissions: string[];
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const { token, logout: authLogout, user, isAuthenticated } =
//     useAuthStore();

//   // wrapper que limpia todos los stores
//   const logout = () => {
//     authLogout();
//     resetAllStores();
//   };

//   const contextValue = useMemo(
//     () => ({
//       token,
//       user,
//       isAuthenticated,
//       logout,
//     }),
//     [token, user, isAuthenticated]
//   );

//   return (
//     <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
//   );
// }

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useAuth debe usarse dentro de un AuthProvider");
//   }
//   return context;
// };
// function resetAllStores() {
//   throw new Error("Function not implemented.");
// }

