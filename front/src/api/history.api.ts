import { api } from "../utils/axios-client";
import type { IHistory, HistoryAction } from "../types/IHistory";
import type { IResponse } from "../types/IResponse";

interface ActivityLogEntry {
    id: string;
    groupId?: string;
    actionType: string;
    log: string;
    createdAt: string;
    user: {
        id: string;
        email: string;
        profile: { firstName: string; lastName: string } | null;
    };
}

interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

const ACTION_MAP: Record<string, HistoryAction> = {
    createDoc: "create",
    deleteDoc: "delete",
    createGroup: "create",
    addDocInGroup: "share",
    deleteDocInGroup: "delete",
    addUserInGroup: "update",
    removeUserInGroup: "delete",
};

export async function getGroupHistory(groupId: string): Promise<IHistory[]> {
    const { data } = await api.get<IResponse<PaginatedResponse<ActivityLogEntry>>>(
        "/activitylog",
        { params: { groupId, limit: "100" } },
    );
    return data.data.items.map((entry) => ({
        id: entry.id,
        groupId: entry.groupId ?? groupId,
        action: ACTION_MAP[entry.actionType] ?? "update",
        targetName: entry.log,
        performedBy: entry.user.profile
            ? `${entry.user.profile.firstName} ${entry.user.profile.lastName}`
            : entry.user.email,
        createdAt: entry.createdAt,
    }));
}
