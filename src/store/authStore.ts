
import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
    User,
    LoginCredentials
} from "../types/User";

import { login as loginService } from "../services/authService";

interface AuthState {
    user: User | null;
    token: string | null;
    loading: boolean;
    error: string;

    login: (credentials: LoginCredentials) => Promise<boolean>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            loading: false,
            error: "",

            login: async (credentials) => {
                set({
                    loading: true,
                    error: ""
                });

                try {
                    const response =
                        await loginService(credentials);

                    set({
                        user: response.user,
                        token: response.token,
                        loading: false
                    });

                    return true;

                } catch (error) {
                    set({
                        user: null,
                        token: null,
                        loading: false,
                        error: error instanceof Error
                            ? error.message
                            : "Login failed."
                    });

                    return false;
                }
            },

            logout: () => {
                set({
                    user: null,
                    token: null,
                    loading: false,
                    error: ""
                });
            }
        }),
        {
            name: "libraryhub-auth",

            partialize: (state) => ({
                user: state.user,
                token: state.token
            })
        }
    )
);
