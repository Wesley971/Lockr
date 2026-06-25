import { api } from "../utils/axios-client";
import type { IResponse } from "../types/IResponse";

export interface ActivityLogUser {
    id: string;
    email: string;
    profile: { firstName: string; lastName: string } | null;
}

export interface ActivityLogItem {
    id: string;
    userId: string;
    groupId: string;
    actionType: string;
    createdAt: string;
    user: ActivityLogUser;
    group: { id: string; name: string };
}

interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export const ActivityLogApi = {
    getRecent: (limit = 5): Promise<ActivityLogItem[]> =>
        api
            .get<IResponse<PaginatedResponse<ActivityLogItem>>>("/activitylog", {
                params: { limit: String(limit), page: "1" },
            })
            .then((r) => r.data.data.items),
};
