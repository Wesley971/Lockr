import { useState } from "react";
import { FileText, Users, Search, Bell, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import HeroBanner from "../components/dashboard/HeroBanner";
import ParetoChart from "../components/dashboard/ParetoChart";
import PieChart from "../components/dashboard/PieChart";
import RecentActivities from "../components/dashboard/RecentActivities";
import { useMyDocuments } from "../hooks/useDocuments";
import { useMyGroups } from "../hooks/useGroups";
import { useRecentActivities } from "../hooks/useRecentActivities";
import { useNotifications } from "../hooks/useNotifications";
import type { DocumentFile } from "../types/documentFiles";

function parseSizeMo(sizeStr: string | undefined): number {
  if (!sizeStr) return 0;
  const m = sizeStr.match(/([\d,.]+)\s*(Ko|Mo|Go)/i);
  if (!m) return 0;
  const v = parseFloat(m[1].replace(",", "."));
  const unit = m[2].toLowerCase();
  if (unit === "ko") return v / 1024;
  if (unit === "go") return v * 1024;
  return v;
}

function computeStorage(documents: DocumentFile[]): {
  percent: number;
  label: string;
} {
  const totalMo = documents.reduce((acc, d) => acc + parseSizeMo(d.size), 0);
  const totalGo = totalMo / 1024;
  const percent = Math.min(Math.round((totalGo / 15) * 100), 100);
  const label =
    totalGo < 0.1
      ? `${Math.round(totalMo)} Mo / 15 Go`
      : `${totalGo.toFixed(1)} / 15 Go`;
  return { percent, label };
}

interface KpiCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  badge?: string;
  accentColor?: string;
  iconBg?: string;
  glowColor?: string;
  isLoading?: boolean;
  isError?: boolean;
}

function KpiCard({
  icon,
  label,
  value,
  badge,
  accentColor = "text-aurora",
  iconBg = "bg-aurora/10 border-aurora/20",
  glowColor = "rgba(91,230,240,0.05)",
  isLoading = false,
  isError = false,
}: KpiCardProps) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/6 bg-surface-card p-5 flex-1 flex flex-col gap-3 hover:border-white/10 transition-all duration-200"
      style={{ boxShadow: `0 0 40px ${glowColor}` }}
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-30"
        style={{
          background: `radial-gradient(circle, ${glowColor.replace("0.05", "0.4")}, transparent 70%)`,
        }}
      />
      <div
        className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-xl border ${iconBg} ${accentColor}`}
      >
        {icon}
      </div>
      <div className="relative z-10">
        <div className="flex items-end gap-2 mb-1">
          {isLoading ? (
            <div className="h-12 w-16 rounded-lg bg-white/10 animate-pulse" />
          ) : (
            <span className="text-5xl font-bold text-white leading-none font-display">
              {isError ? "—" : value}
            </span>
          )}
          {!isLoading && !isError && badge && (
            <span className="mb-2 inline-flex items-center rounded-full bg-green-500 px-2 py-0.5 text-[10px] font-bold text-white">
              {badge}
            </span>
          )}
        </div>
        <p className="text-[11px] text-gray-500 uppercase tracking-[0.15em] mt-1">
          {label}
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const {
    data: documents = [],
    isLoading: loadingDocs,
    isError: errorDocs,
  } = useMyDocuments();
  const {
    data: myGroups = [],
    isLoading: loadingGroups,
    isError: errorGroups,
  } = useMyGroups();
  const { data: activities = [] } = useRecentActivities(10);
  const { data: notifs } = useNotifications();
  const unreadCount = notifs?.filter((n) => !n.isRead).length ?? 0;

  const [searchQuery, setSearchQuery] = useState("");
  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const { percent: storagePercent, label: storageLabel } =
    computeStorage(documents);

  const newDocsCount = activities.filter(
    (a) => a.actionType === "createDoc",
  ).length;
  const newGroupsCount = activities.filter(
    (a) => a.actionType === "createGroup",
  ).length;

  return (
    <div className="flex flex-col gap-4 sm:gap-5 overflow-x-hidden">
      {/* ── HEADER BAR ── */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-white/6 bg-surface-card pl-9 pr-4 py-2.5 text-sm text-gray-300 placeholder:text-gray-600 focus:outline-none focus:border-aurora/30 transition-colors"
          />
        </div>
        <button
          type="button"
          onClick={() => navigate("/notifications")}
          className="relative flex items-center justify-center w-10 h-10 rounded-xl border border-white/6 bg-surface-card hover:border-aurora/20 transition-colors shrink-0"
          aria-label="Notifications"
        >
          <Bell size={18} className="text-gray-400" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => navigate("/documents")}
          className="flex items-center gap-2 rounded-xl px-4 py-2.5 bg-aurora text-black text-sm font-bold hover:bg-aurora/80 transition-colors shadow-[0_0_20px_rgba(91,230,240,0.15)] shrink-0"
        >
          <Upload size={15} />
          <span className="hidden sm:inline">Importer un fichier</span>
        </button>
      </div>

      {/* ── TOP BENTO: hero (2/3) + 2 KPI stacked (1/3) ── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 min-h-55">
          <HeroBanner
            storagePercent={storagePercent}
            storageLabel={storageLabel}
            docCount={filteredDocuments.length}
          />
        </div>
        <div className="flex flex-col gap-4">
          <KpiCard
            icon={<FileText size={18} />}
            label="Documents sécurisés"
            value={filteredDocuments.length}
            badge={newDocsCount > 0 ? `+${newDocsCount}` : undefined}
            accentColor="text-aurora"
            iconBg="bg-aurora/10 border-aurora/20"
            glowColor="rgba(91,230,240,0.05)"
            isLoading={loadingDocs}
            isError={errorDocs}
          />
          <KpiCard
            icon={<Users size={18} />}
            label="Groupes actifs"
            value={myGroups.length}
            badge={newGroupsCount > 0 ? `+${newGroupsCount}` : undefined}
            accentColor="text-violet-400"
            iconBg="bg-violet-500/10 border-violet-500/20"
            glowColor="rgba(139,92,246,0.05)"
            isLoading={loadingGroups}
            isError={errorGroups}
          />
        </div>
      </div>

      {/* ── CHARTS ROW ── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ParetoChart />
        <PieChart />
      </div>

      {/* ── ACTIVITÉS RÉCENTES (horizontal) ── */}
      <RecentActivities />
    </div>
  );
}
