import { api } from "../utils/axios-client";

export interface NotificationItem {
    notificationId: string;
    userId: string;
    isRead: boolean;
    createdAt: string;
    notification: {
        id: string;
        message: string;
        relatedId: string;
        relatedType: string;
        type: string;
    };
}

export const NotificationsApi = {
    findAll: () =>
        api.get<NotificationItem[]>("/notifications").then((r) => r.data),

    markAsRead: (notificationId: string) =>
        api.patch(`/notifications/${notificationId}/read`).then((r) => r.data),

    markAllAsRead: () =>
        api.patch("/notifications/read-all").then((r) => r.data),

    deleteOne: (notificationId: string) =>
        api.delete(`/notifications/${notificationId}`).then((r) => r.data),
};
