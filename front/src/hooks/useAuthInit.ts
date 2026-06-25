import { useEffect, useState } from "react";
import { AuthApi } from "../api/auth.api";
import { useAuthStore } from "../stores/useAuthStore";
import { useHydrateUser } from "./useHydrateUser";

export const useAuthInit = () => {
  const [isLoading, setIsLoading] = useState(true);

  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setUser = useAuthStore((state) => state.setUser);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setInitialized = useAuthStore((state) => state.setInitialized);
  const { hydrateUser } = useHydrateUser();

  useEffect(() => {
    AuthApi.refresh()
      .then(async ({ accessToken, user }) => {
        setAccessToken(accessToken);
        if (user?.id) {
          setUser(user);
          setInitialized(true);
        } else {
          await hydrateUser();
        }
      })
      .catch(() => {
        clearAuth();
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [setAccessToken, setUser, clearAuth, setInitialized, hydrateUser]);

  return { isLoading };
};
