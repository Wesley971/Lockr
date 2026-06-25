import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { useDocumentStats } from "../../hooks/useDocumentStats";

export default function ParetoChart() {
    const { data, isLoading, isError } = useDocumentStats();
    const paretoData = data?.paretoData ?? [];

    const growth =
        paretoData.length >= 2 && paretoData[paretoData.length - 2].imports > 0
            ? Math.round(
                  ((paretoData[paretoData.length - 1].imports /
                      paretoData[paretoData.length - 2].imports) -
                      1) *
                      100,
              )
            : null;

    return (
        <div className="rounded-2xl border border-aurora/10 bg-surface-card p-4 sm:p-6 aurora-card-glow min-h-70">
            <div className="flex items-start justify-between mb-4 sm:mb-5">
                <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-aurora/50 mb-1">
                        Importations
                    </p>
                    <p
                        className="text-gray-200 font-semibold font-display"
                    >
                        Activité par mois
                    </p>
                </div>
                {growth !== null && (
                    <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                            growth >= 0
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                                : "border-red-500/30 bg-red-500/10 text-red-400"
                        }`}
                    >
                        {growth >= 0 ? "+" : ""}
                        {growth}%
                    </span>
                )}
            </div>

            {isLoading && (
                <p className="text-gray-500 text-sm text-center py-12 sm:py-20">
                    Chargement…
                </p>
            )}

            {isError && (
                <p className="text-red-400 text-sm text-center py-12 sm:py-20">
                    Impossible de charger les données.
                </p>
            )}

            {!isLoading && !isError && (
                <div className="overflow-x-auto">
                    <div className="min-w-70 h-48 sm:h-56">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={paretoData} barSize={18}>
                                <defs>
                                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#5BE6F0" stopOpacity={0.9} />
                                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.85} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="rgba(255,255,255,0.04)"
                                    vertical={false}
                                />
                                <XAxis
                                    dataKey="month"
                                    tick={{ fill: "#4b5563", fontSize: 11 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    allowDecimals={false}
                                    tick={{ fill: "#4b5563", fontSize: 11 }}
                                    axisLine={false}
                                    tickLine={false}
                                    width={28}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#0C0F14",
                                        border: "1px solid rgba(91,230,240,0.15)",
                                        borderRadius: "10px",
                                        fontSize: "12px",
                                        color: "#e5e7eb",
                                    }}
                                    cursor={{ fill: "rgba(91,230,240,0.04)" }}
                                />
                                <Bar
                                    dataKey="imports"
                                    name="Documents"
                                    fill="url(#barGradient)"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}
        </div>
    );
}
