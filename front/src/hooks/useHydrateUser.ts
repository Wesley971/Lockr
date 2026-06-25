import { useCallback } from "react";
import { AuthApi } from "../api/auth.api";
import { useAuthStore } from "../stores/useAuthStore";

export const useHydrateUser = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const setInitialized = useAuthStore((state) => state.setInitialized);

  const hydrateUser = useCallback(async () => {
    const meRes = await AuthApi.me();
    setUser(meRes.data);
    setInitialized(true);
  }, [setUser, setInitialized]);

  return { hydrateUser };
};
