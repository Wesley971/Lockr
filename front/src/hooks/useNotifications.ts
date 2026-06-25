import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { NotificationsApi } from "../api/notifications.api";

export const useNotifications = () => {
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ["notifications"],
        queryFn: NotificationsApi.findAll,
    });

    const markAsRead = useMutation({
        mutationFn: (notificationId: string) =>
            NotificationsApi.markAsRead(notificationId),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ["notifications"] }),
    });

    const markAllAsRead = useMutation({
        mutationFn: NotificationsApi.markAllAsRead,
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ["notifications"] }),
    });

    const deleteOne = useMutation({
        mutationFn: (notificationId: string) =>
            NotificationsApi.deleteOne(notificationId),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ["notifications"] }),
    });

    return { ...query, markAsRead, markAllAsRead, deleteOne };
};
