// store/authStore.ts
// Maneja el estado de autenticación del usuario
// usando Zustand con persistencia en localStorage
// para mantener la sesión activa entre recargas de página.
// Incluye acciones para login, logout y resetear el estado.
// El estado incluye el token de autenticación, información del usuario
// y un flag para saber si el usuario está autenticado.

import { Login, User } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStoreActions {
    login: (token: string, user: Login) => void;
    logout: () => void;
    reset: () => void;
}

interface AuthStoreState {
    token: string | null;
    user: Login | null;
    isAuthenticated: boolean;
}

const initialState: AuthStoreState = {
    token: null,
    user: null,
    isAuthenticated: false
};

type AuthState = AuthStoreState & AuthStoreActions;

export const useAuthStore = create<AuthState>()(
    persist<AuthState>(
        (set) => ({
            ...initialState,
            login: (token: string, user: Login) => set({ token, user, isAuthenticated: true }),
            logout: () => set({   token: null,
    user: null,
    isAuthenticated: false }),
            reset: () => set({ ...initialState })
        }),
        {
            name: "auth-storage",
        }
    )
);
