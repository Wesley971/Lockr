import { Activity } from "lucide-react";
import { useRecentActivities } from "../../hooks/useRecentActivities";
import type { ActivityLogItem } from "../../api/activitylog.api";
import { formatDate } from "../../utils/dateUtils";

type TargetEnum =
  | "createDoc"
  | "deleteDoc"
  | "createGroup"
  | "addDocInGroup"
  | "deleteDocInGroup"
  | "addUserInGroup"
  | "removeUserInGroup";

const actionLabel: Record<TargetEnum, string> = {
  createDoc: "Document importé",
  deleteDoc: "Document supprimé",
  createGroup: "Groupe créé",
  addDocInGroup: "Doc ajouté au groupe",
  deleteDocInGroup: "Doc retiré du groupe",
  addUserInGroup: "Membre ajouté",
  removeUserInGroup: "Membre retiré",
};

function getTarget(item: ActivityLogItem): string {
  if (item.group?.name) return item.group.name;
  return item.user.profile
    ? `${item.user.profile.firstName} ${item.user.profile.lastName}`
    : item.user.email;
}

export default function RecentActivities() {
  const { data, isLoading, isError } = useRecentActivities(5);

  return (
    <div className="rounded-2xl border border-aurora/10 bg-surface-card p-4 sm:p-5 aurora-card-glow">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-aurora/50 mb-0.5">
            Historique
          </p>
          <p className="text-gray-200 font-semibold text-sm font-display">
            Activités récentes
          </p>
        </div>
        <span className="text-[10px] text-gray-600 uppercase tracking-[0.15em]">
          5 dernières
        </span>
      </div>

      {isLoading && (
        <p className="text-gray-500 text-sm py-6 text-center">Chargement…</p>
      )}

      {isError && (
        <p className="text-red-400 text-sm py-6 text-center">
          Impossible de charger les activités.
        </p>
      )}

      {!isLoading && !isError && (!data || data.length === 0) && (
        <div className="flex flex-col items-center justify-center py-8 gap-3">
          <div className="w-10 h-10 rounded-xl bg-aurora/4 border border-aurora/10 flex items-center justify-center">
            <Activity size={18} className="text-gray-600" />
          </div>
          <p className="text-gray-500 text-xs">Aucune activité récente</p>
        </div>
      )}

      {data && data.length > 0 && (
        <div className="flex gap-3 overflow-x-auto pb-1 [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full">
          {data.map((activity) => (
            <div
              key={activity.id}
              className="shrink-0 w-52 rounded-xl border border-white/5 bg-white/2 p-3.5 hover:border-aurora/15 hover:bg-aurora/2 transition-all duration-200"
            >
              {/* Dot + action type */}
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-aurora/60 shrink-0 shadow-[0_0_6px_rgba(91,230,240,0.5)]" />
                <span className="text-xs font-semibold text-gray-300 truncate">
                  {actionLabel[activity.actionType as TargetEnum] ??
                    activity.actionType}
                </span>
              </div>
              {/* Target (group name or user name) */}
              <p className="text-[11px] text-gray-500 leading-snug line-clamp-2 pl-3.5">
                {getTarget(activity)}
              </p>
              {/* Date */}
              <p className="mt-2.5 text-[10px] text-gray-600 pl-3.5">
                {formatDate(activity.createdAt)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
