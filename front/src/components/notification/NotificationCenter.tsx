import {
  Bell,
  Share2,
  Users,
  ShieldCheck,
  Trash2,
  BellOff,
  Check,
} from "lucide-react";
import { useState } from "react";
import { useNotifications } from "../../hooks/useNotifications";
import { formatDate } from "../../utils/dateUtils";
import type { NotificationItem } from "../../api/notifications.api";

const TABS = ["Tout", "Non lu", "Partages", "Sécurité"] as const;
type Tab = (typeof TABS)[number];

const GROUP_ORDER = ["AUJOURD'HUI", "CETTE SEMAINE", "PLUS ANCIEN"] as const;
type DateGroup = (typeof GROUP_ORDER)[number];

function getDateGroup(createdAt: string): DateGroup {
  const diffDays = (Date.now() - new Date(createdAt).getTime()) / 86_400_000;
  if (diffDays < 1) return "AUJOURD'HUI";
  if (diffDays < 7) return "CETTE SEMAINE";
  return "PLUS ANCIEN";
}

function groupNotifications(notifications: NotificationItem[]) {
  const map = new Map<DateGroup, NotificationItem[]>();
  for (const n of notifications) {
    const g = getDateGroup(n.createdAt);
    if (!map.has(g)) map.set(g, []);
    map.get(g)!.push(n);
  }
  return map;
}

function NotifIcon({ type }: { type: string }) {
  if (type === "addDocInGroup" || type === "deleteDocInGroup") {
    return (
      <div
        className="w-10.5 h-10.5 rounded-[13px] flex items-center justify-center shrink-0"
        style={{ background: "rgba(124,92,240,0.16)", color: "#a892f5" }}
      >
        <Share2 size={20} />
      </div>
    );
  }
  if (
    type === "addUserInGroup" ||
    type === "removeUserInGroup" ||
    type === "removeUserFromGroup"
  ) {
    return (
      <div
        className="w-10.5 h-10.5 rounded-[13px] flex items-center justify-center shrink-0"
        style={{ background: "rgba(44,128,230,0.14)", color: "#7fb4f5" }}
      >
        <Users size={20} />
      </div>
    );
  }
  if (type === "deleteGroup") {
    return (
      <div
        className="w-10.5 h-10.5 rounded-[13px] flex items-center justify-center shrink-0"
        style={{ background: "rgba(214,90,90,0.14)", color: "#ee8585" }}
      >
        <Trash2 size={20} />
      </div>
    );
  }
  if (type === "security" || type === "login") {
    return (
      <div
        className="w-10.5 h-10.5 rounded-[13px] flex items-center justify-center shrink-0"
        style={{ background: "rgba(78,212,154,0.16)", color: "#5fdcab" }}
      >
        <ShieldCheck size={20} />
      </div>
    );
  }
  return (
    <div
      className="w-10.5 h-10.5 rounded-[13px] flex items-center justify-center shrink-0"
      style={{ background: "rgba(52,214,232,0.14)", color: "#7DE6F2" }}
    >
      <Bell size={20} />
    </div>
  );
}

export default function NotificationsCenter() {
  const { data, isLoading, isError, markAsRead, markAllAsRead } =
    useNotifications();
  const [activeTab, setActiveTab] = useState<Tab>("Tout");

  const notifications = data ?? [];
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkAllRead = () => markAllAsRead.mutate();

  const SHARE_TYPES = ["addDocInGroup", "deleteDocInGroup"];
  const SECURITY_TYPES = ["security", "login"];

  const filtered = notifications.filter((n) => {
    if (activeTab === "Non lu") return !n.isRead;
    if (activeTab === "Partages")
      return SHARE_TYPES.includes(n.notification.type);
    if (activeTab === "Sécurité")
      return SECURITY_TYPES.includes(n.notification.type);
    return true;
  });

  const groups = groupNotifications(filtered);

  if (isLoading)
    return (
      <p className="text-gray-500 text-sm py-12 text-center">
        Chargement des notifications…
      </p>
    );
  if (isError)
    return (
      <p className="text-red-400 text-sm py-12 text-center">
        Impossible de charger les notifications.
      </p>
    );

  return (
    <div className="flex flex-col gap-6">
      {/* Tabs + "Tout marquer comme lu" */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl border px-4 py-2 text-[13px] font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-aurora/16 border-aurora/30 text-aurora font-semibold"
                    : "bg-white/[0.035] border-white/[0.07] text-gray-500 hover:border-aurora/20 hover:text-gray-300"
                }`}
              >
                {tab}
                {tab === "Non lu" && unreadCount > 0 && (
                  <span className="ml-2 inline-flex items-center justify-center font-bold text-[10px] px-1.75 py-px rounded-full text-[#02141a] bg-aurora">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="flex items-center gap-2 px-4.5 py-2.75 rounded-[13px] text-[13px] font-semibold text-[#C7D2DD] hover:text-white transition shrink-0"
            style={{
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Check size={16} />
            Tout marquer comme lu
          </button>
        )}
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-aurora/4 border border-aurora/10">
            <BellOff size={22} className="text-gray-600" />
          </div>
          <div className="text-center">
            <p className="text-gray-400 text-sm font-medium">
              Aucune notification
            </p>
            <p className="text-gray-600 text-xs mt-1">
              {activeTab === "Non lu"
                ? "Toutes vos notifications sont lues"
                : activeTab === "Partages"
                  ? "Aucun partage récent"
                  : activeTab === "Sécurité"
                    ? "Aucune alerte de sécurité"
                    : "Vous êtes à jour"}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {GROUP_ORDER.filter((g) => groups.has(g)).map((group) => (
            <div key={group} className="flex flex-col gap-3">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#5E6B78]">
                {group}
              </p>
              <div className="flex flex-col gap-2.5">
                {groups.get(group)!.map((notif) => (
                  <div
                    key={notif.notificationId}
                    className="relative flex items-center gap-3.75 rounded-[18px] border transition-all duration-200"
                    style={
                      !notif.isRead
                        ? {
                            background:
                              "linear-gradient(120deg,rgba(52,214,232,0.09),rgba(255,255,255,0.02))",
                            borderColor: "rgba(52,214,232,0.18)",
                            padding: "16px 18px 16px 20px",
                          }
                        : {
                            background: "rgba(255,255,255,0.025)",
                            borderColor: "rgba(255,255,255,0.05)",
                            padding: "16px 18px",
                          }
                    }
                  >
                    {/* Unread left bar */}
                    {!notif.isRead && (
                      <span
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-0.75 h-6.5 rounded-r-full"
                        style={{
                          background: "#34D6E8",
                          boxShadow: "0 0 10px #34D6E8",
                        }}
                      />
                    )}

                    <NotifIcon type={notif.notification.type} />

                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] text-[#EAF0F5]">
                        {notif.notification.message}
                      </p>
                      <p className="text-[11.5px] text-[#5E6B78] mt-1">
                        {formatDate(notif.createdAt)}
                      </p>
                      {!notif.isRead && (
                        <button
                          type="button"
                          onClick={() =>
                            markAsRead.mutate(notif.notificationId)
                          }
                          className="mt-2 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-aurora hover:bg-aurora/10 transition-all duration-200"
                        >
                          <Check size={11} />
                          Marquer comme lue
                        </button>
                      )}
                    </div>

                    {!notif.isRead && (
                      <span
                        className="w-2.25 h-2.25 rounded-full shrink-0"
                        style={{
                          background: "#34D6E8",
                          boxShadow: "0 0 8px #34D6E8",
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
