import { useMutation, useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../stores/useAuthStore";
import { useToastStore } from "../stores/useToastStore";
import { UserApi, type UpdateUserPayload } from "../api/user.api";

export function useAllUsers(search?: string) {
    const userId = useAuthStore((state) => state.user?.id);
    return useQuery({
        queryKey: ["users", "all", search ?? ""],
        queryFn: () => UserApi.getAllUsers(search),
        enabled: !!userId,
    });
}

export function useUpdateUser() {
    const user = useAuthStore((state) => state.user);
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation({
        mutationFn: (data: UpdateUserPayload) =>
            user ? UserApi.update(user.id, data) : Promise.reject(new Error("Non authentifié")),
        onSuccess: (res) => {
            setUser(res.data);
        },
    });
}

export function useUploadPhoto() {
    const user = useAuthStore((state) => state.user);
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation({
        mutationFn: (file: File) =>
            user ? UserApi.uploadPhoto(user.id, file) : Promise.reject(new Error("Non authentifié")),
        onSuccess: (res) => {
            setUser(res.data);
        },
    });
}

export function useDeleteUser() {
    const user = useAuthStore((state) => state.user);
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const addToast = useToastStore((s) => s.addToast);

    return useMutation({
        mutationFn: () =>
            user ? UserApi.delete(user.id) : Promise.reject(new Error("Non authentifié")),
        onSuccess: () => {
            clearAuth();
            window.location.href = "/signin";
        },
        onError: () => {
            addToast("Erreur lors de la suppression du compte", "error");
        },
    });
}
