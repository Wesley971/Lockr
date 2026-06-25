import { useQuery } from "@tanstack/react-query";
import { getAllDocuments } from "../api/documents.api";

export interface PieSlice {
    name: string;
    value: number;
}

export interface ParetoEntry {
    month: string;
    imports: number;
    cumul: number;
}

function buildPieData(docs: Awaited<ReturnType<typeof getAllDocuments>>): PieSlice[] {
    const counts = new Map<string, number>();
    for (const doc of docs) {
        const label = doc.docType?.name ?? doc.extension.toUpperCase();
        counts.set(label, (counts.get(label) ?? 0) + 1);
    }
    return Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([name, value]) => ({ name, value }));
}

function buildParetoData(docs: Awaited<ReturnType<typeof getAllDocuments>>): ParetoEntry[] {
    const now = new Date();
    const months: Array<{ key: string; label: string; imports: number }> = [];

    for (let i = 11; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        months.push({
            key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
            label: d.toLocaleString("fr-FR", { month: "short" }),
            imports: 0,
        });
    }

    for (const doc of docs) {
        const d = new Date(doc.addedDate);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        const entry = months.find((m) => m.key === key);
        if (entry) entry.imports++;
    }

    const total = months.reduce((s, m) => s + m.imports, 0);
    let cumul = 0;
    return months.map((m) => {
        cumul += m.imports;
        return {
            month: m.label,
            imports: m.imports,
            cumul: total > 0 ? Math.round((cumul / total) * 100) : 0,
        };
    });
}

export function useDocumentStats() {
    return useQuery({
        queryKey: ["documents", "stats"],
        queryFn: async () => {
            const docs = await getAllDocuments();
            return {
                pieData: buildPieData(docs),
                paretoData: buildParetoData(docs),
            };
        },
    });
}
