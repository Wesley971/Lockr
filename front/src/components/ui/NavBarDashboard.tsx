import { Bell, FileText, LogOut, UserCircle, Users, Home } from "lucide-react";
import { NavLink } from "react-router";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { useLogout } from "../../hooks/useAuth";
import { useAuthStore } from "../../stores/useAuthStore";
import { useNotifications } from "../../hooks/useNotifications";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 cursor-pointer ${
    isActive
      ? "bg-aurora/10 text-aurora border-l-2 border-aurora nav-active-glow"
      : "text-gray-400 hover:bg-white/5 hover:text-white"
  }`;

const NavBarDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { mutate: logout, isPending } = useLogout();
  const user = useAuthStore((state) => state.user);
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const { data: notifs } = useNotifications();
  const unreadCount = notifs?.filter((n) => !n.isRead).length ?? 0;

  const firstName = user?.profile?.firstName ?? "";
  const lastName = user?.profile?.lastName ?? "";
  const rawUrl = user?.profile?.imgUrl;
  const avatarSrc = rawUrl
    ? rawUrl.startsWith("http")
      ? rawUrl
      : `${import.meta.env.VITE_API_URL ?? ""}/${rawUrl}`
    : null;
  const initials =
    firstName || lastName
      ? `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase()
      : "?";

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => navigate("/signin"),
    });
  };

  const isNotifActive = location.pathname === "/notifications";

  return (
    <aside className="h-full w-full bg-surface-panel text-white border-r border-white/4 aurora-panel-glow flex flex-col">
      <div className="px-6 py-2 border-b border-white/4">
        <div className="flex items-center gap-1">
          <img
            src={logo}
            alt="Lockr"
            className="w-20 h-20 object-contain drop-shadow-[0_0_12px_rgba(91,230,240,0.5)]"
          />
          <h1
            className="text-2xl sm:text-4xl font-bold tracking-tight text-white font-display"
          >
            Lock<span className="text-aurora">r</span>
          </h1>
        </div>
      </div>

      <div className="px-4 py-4 sm:py-5 border-b border-white/4">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-aurora/60 shadow-[0_0_16px_rgba(91,230,240,0.2)]">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt="Photo profil"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-aurora/20 border border-aurora/30 rounded-full flex items-center justify-center">
                <span className="text-aurora font-bold font-display text-sm">
                  {initials}
                </span>
              </div>
            )}
          </div>

          {isInitialized && user ? (
            <div>
              <h2 className="text-base font-bold tracking-wide text-white">
                {firstName} {lastName}
              </h2>
              <p className="text-xs text-gray-500 truncate max-w-35">{user.email}</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="w-28 h-4 bg-white/10 rounded-lg animate-pulse" />
              <div className="w-20 h-3 bg-white/10 rounded-lg animate-pulse" />
            </div>
          )}
        </div>
      </div>

      <ul className="menu px-4 py-6 space-y-1 text-sm flex-1">
        <li>
          <button
            type="button"
            onClick={() => navigate("/notifications")}
            className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora/50 focus-visible:ring-offset-1 focus-visible:ring-offset-transparent ${isNotifActive ? "bg-aurora/10 text-aurora border-l-2 border-aurora nav-active-glow" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
          >
            <div className="relative">
              <Bell size={22} />
              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </div>
            <span>Notifications</span>
          </button>
        </li>

        <li>
          <NavLink to="/documents" className={navLinkClass}>
            <FileText size={22} />
            <span>Documents</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/groups" className={navLinkClass}>
            <Users size={22} />
            <span>Groupes</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/myAccount" className={navLinkClass}>
            <UserCircle size={22} />
            <span>Mon compte</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard" className={navLinkClass}>
            <Home size={22} />
            <span>Accueil</span>
          </NavLink>
        </li>
      </ul>

      <div className="p-4 border-t border-white/4">
        <button type="button"
          onClick={handleLogout}
          disabled={isPending}
          className="w-full flex items-center gap-3 rounded-xl px-4 py-3 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all duration-300 disabled:opacity-50"
        >
          <LogOut size={22} />
          <span>{isPending ? "Déconnexion..." : "Se déconnecter"}</span>
        </button>
      </div>
    </aside>
  );
};

export default NavBarDashboard;
