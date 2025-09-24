// store/authStore.ts
import { User } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStoreActions {
    login: (token: string, user: User) => void;
    logout: () => void;
    reset: () => void;
}

interface AuthStoreState {
    token: string | null;
    user: User | null;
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
            login: (token: string, user: User) => set({ token, user, isAuthenticated: true }),
            logout: () => set({ ...initialState }),
            reset: () => set({ ...initialState })
        }),
        {
            name: "auth-storage",
        }
    )
);
