import {
    Cell,
    Pie,
    PieChart as RechartsPieChart,
    ResponsiveContainer,
    Tooltip,
} from "recharts";
import { FileX } from "lucide-react";
import { useMyDocuments } from "../../hooks/useDocuments";

const IMAGE_TYPES = ["PNG", "JPG", "JPEG", "WEBP", "GIF"];
const DOC_TYPES = ["DOCX", "DOC", "PPTX", "XLSX"];

const SEGMENT_META = [
    { key: "PDF",    label: "PDF",    color: "#22d3ee" },
    { key: "Images", label: "Images", color: "#6366f1" },
    { key: "Docs",   label: "Docs",   color: "#a78bfa" },
    { key: "Autres", label: "Autres", color: "#374151" },
];

export default function PieChart() {
    const { data: documents = [], isLoading, isError } = useMyDocuments();

    const buckets: Record<string, number> = { PDF: 0, Images: 0, Docs: 0, Autres: 0 };
    for (const doc of documents) {
        if (doc.type === "PDF") buckets.PDF++;
        else if (IMAGE_TYPES.includes(doc.type)) buckets.Images++;
        else if (DOC_TYPES.includes(doc.type)) buckets.Docs++;
        else buckets.Autres++;
    }
    const segments = SEGMENT_META.map((s) => ({ name: s.label, value: buckets[s.key], color: s.color }));
    const total = segments.reduce((acc, s) => acc + s.value, 0);

    return (
        <div className="rounded-2xl border border-aurora/10 bg-surface-card p-4 sm:p-6 aurora-card-glow min-h-70">
            <div className="mb-4 sm:mb-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-aurora/50 mb-1">
                    Fichiers
                </p>
                <p
                    className="text-gray-200 font-semibold font-display"
                >
                    Répartition
                </p>
            </div>

            {isLoading && (
                <p className="text-gray-500 text-sm text-center py-12 sm:py-16">Chargement…</p>
            )}

            {isError && (
                <p className="text-red-400 text-sm text-center py-12 sm:py-16">
                    Impossible de charger les données.
                </p>
            )}

            {!isLoading && !isError && total === 0 && (
                <div className="flex flex-col items-center justify-center py-14 gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-aurora/4 border border-aurora/10 flex items-center justify-center">
                        <FileX size={24} className="text-gray-500" />
                    </div>
                    <div className="text-center">
                        <p className="text-gray-400 text-sm font-medium">Aucun document</p>
                        <p className="text-gray-600 text-xs mt-1">
                            Importez votre premier fichier pour commencer
                        </p>
                    </div>
                </div>
            )}

            {!isLoading && !isError && total > 0 && (
                <div className="flex flex-row items-center gap-6">
                    {/* Donut 160px */}
                    <div className="relative w-40 h-40 shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <RechartsPieChart>
                                <Pie
                                    data={segments}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={56}
                                    outerRadius={76}
                                    paddingAngle={3}
                                    dataKey="value"
                                    startAngle={90}
                                    endAngle={-270}
                                    strokeWidth={0}
                                >
                                    {segments.map((seg, i) => (
                                        <Cell key={i} fill={seg.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#0C0F14",
                                        border: "1px solid rgba(91,230,240,0.15)",
                                        borderRadius: "10px",
                                        fontSize: "12px",
                                        color: "#e5e7eb",
                                    }}
                                />
                            </RechartsPieChart>
                        </ResponsiveContainer>
                        {/* Center total */}
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <span
                                className="text-3xl font-bold text-white leading-none font-display"
                            >
                                {total}
                            </span>
                            <span className="text-[10px] text-gray-500 mt-0.5">fichiers</span>
                        </div>
                    </div>

                    {/* Légende droite */}
                    <div className="flex flex-col gap-3 flex-1">
                        {segments.map((seg) => (
                            <div key={seg.name} className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div
                                        className="w-2.5 h-2.5 rounded-full shrink-0"
                                        style={{ backgroundColor: seg.color }}
                                    />
                                    <span className="text-xs text-gray-400 truncate">{seg.name}</span>
                                </div>
                                <span className="text-xs font-semibold text-gray-400 shrink-0">
                                    {Math.round((seg.value / total) * 100)}%
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
