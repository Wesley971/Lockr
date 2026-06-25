import { useQuery } from "@tanstack/react-query";
import { ActivityLogApi } from "../api/activitylog.api";

export const useRecentActivities = (limit = 5) =>
    useQuery({
        queryKey: ["activitylog", "recent", limit],
        queryFn: () => ActivityLogApi.getRecent(limit),
    });
