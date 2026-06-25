import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthApi } from "../api/auth.api";
import { useAuthStore } from "../stores/useAuthStore";
import { useToastStore } from "../stores/useToastStore";

export function useLogout() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const queryClient = useQueryClient();
  const addToast = useToastStore((s) => s.addToast);

  return useMutation<void, Error, void>({
    mutationFn: () => AuthApi.logout(),
    onSuccess: () => {
      clearAuth();
      queryClient.removeQueries({ queryKey: ["session"] });
      addToast("Déconnexion réussie", "success");
    },
    onError: () => {
      clearAuth();
      queryClient.removeQueries({ queryKey: ["session"] });
      addToast("Erreur lors de la déconnexion. Veuillez réessayer.", "error");
    },
  });
}
