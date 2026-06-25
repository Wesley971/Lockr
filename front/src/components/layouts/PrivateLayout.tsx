import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import NavBarDashboard from "../ui/NavBarDashboard";

const PrivateLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface-base text-white">
      {/* Header mobile */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/4 bg-surface-base/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          className="rounded-xl border border-white/10 bg-white/5 p-2 text-white transition hover:bg-white/10"
          aria-label="Ouvrir le menu"
        >
          <Menu size={22} />
        </button>

        <h1
          className="text-lg font-bold tracking-tight font-display"
        >
          Lock<span className="text-aurora">r</span>
        </h1>

        <div className="w-10" />
      </header>

      <div className="flex min-h-screen">
        {/* Sidebar desktop */}
        <aside className="hidden lg:block lg:w-64 lg:flex-none">
          <NavBarDashboard />
        </aside>

        {/* Drawer mobile */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-100 lg:hidden">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />

            <div className="absolute left-0 top-0 h-full w-72 max-w-[85vw] bg-surface-panel shadow-[8px_0_40px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between border-b border-white/4 px-4 py-4">
                <h2
                  className="text-lg font-semibold font-display"
                >
                  Menu
                </h2>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-white transition hover:bg-white/10"
                  aria-label="Fermer le menu"
                >
                  <X size={20} />
                </button>
              </div>
              <NavBarDashboard />
            </div>
          </div>
        )}

        {/* Contenu */}
        <main className="min-w-0 flex-1">
          <div className="p-4 sm:p-6">
            <Outlet />
          </div>
        </main>
      </div>

    </div>
  );
};

export default PrivateLayout;
