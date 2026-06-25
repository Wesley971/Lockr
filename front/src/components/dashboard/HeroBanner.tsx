import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/useAuthStore";

interface HeroBannerProps {
  storagePercent: number;
  storageLabel: string;
  docCount: number;
}

export default function HeroBanner({
  storagePercent,
  storageLabel,
  docCount,
}: HeroBannerProps) {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const firstName = user?.profile?.firstName ?? "vous";

  const R = 64;
  const CIRCUMFERENCE = 2 * Math.PI * R;
  const dash = CIRCUMFERENCE * (storagePercent / 100);
  const gap = CIRCUMFERENCE - dash;

  return (
    <div className="relative overflow-hidden h-full rounded-2xl border border-aurora/10 bg-linear-to-br from-[#0b1120] to-[#0d1a2a]">
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 75% 50%, rgba(91,230,240,0.08), transparent 70%)",
        }}
      />
      {/* Blobs */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-aurora/6 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-aurora/3 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-aurora/20 to-transparent" />

      <div className="relative z-10 flex items-center justify-between gap-6 px-7 py-8 sm:px-10 sm:py-10 h-full">
        {/* Left: text + CTA */}
        <div className="flex-1 min-w-0">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-aurora/60">
            Tableau de bord
          </p>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl font-display">
            Bonjour, <span className="text-aurora">{firstName}</span>
          </h1>
          <p className="mt-2 text-sm text-gray-500 max-w-xs">
            <span className="text-gray-400 font-medium">
              {docCount} document{docCount !== 1 ? "s" : ""}
            </span>{" "}
            protégé{docCount !== 1 ? "s" : ""} en AES-256.
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => navigate("/documents")}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-aurora/10 border border-aurora/20 text-aurora text-sm font-semibold hover:bg-aurora/20 transition-all duration-200 shadow-[0_0_16px_rgba(91,230,240,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora/50"
            >
              Voir mes documents
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right: Storage donut gauge (160px) */}
        <div className="hidden sm:flex flex-col items-center gap-3 shrink-0">
          <div className="relative w-40 h-40">
            <svg
              width="160"
              height="160"
              viewBox="0 0 160 160"
              className="-rotate-90"
            >
              <defs>
                <linearGradient id="donutGradient" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5BE6F0" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              {/* Track */}
              <circle
                cx="80"
                cy="80"
                r={R}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="10"
              />
              {/* Progress arc */}
              <circle
                cx="80"
                cy="80"
                r={R}
                fill="none"
                stroke="url(#donutGradient)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${dash} ${gap}`}
                style={{ filter: "drop-shadow(0 0 8px rgba(91,230,240,0.55))" }}
              />
            </svg>
            {/* Center label */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white leading-none font-display">
                {storagePercent}%
              </span>
              <span className="text-[10px] text-gray-600 mt-1">stockage</span>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 text-center leading-snug">
            {storageLabel}
          </p>
        </div>
      </div>
    </div>
  );
}
