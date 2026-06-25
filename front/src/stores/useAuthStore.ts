import { create } from "zustand";
import type { IUser } from "../types/IUser";

type AuthState = {
  user: IUser | null;
  accessToken: string | null;
  isInitialized: boolean;
  setUser: (user: IUser | null) => void;
  setAccessToken: (token: string | null) => void;
  setInitialized: (value: boolean) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  // La session est maintenue par le cookie HttpOnly du refresh token
  user: null,
  accessToken: null,
  isInitialized: false,

  setUser: (user) => set({ user }),
  setAccessToken: (token) => set({ accessToken: token }),
  setInitialized: (value) => set({ isInitialized: value }),
  clearAuth: () => set({ user: null, accessToken: null }),
}));
