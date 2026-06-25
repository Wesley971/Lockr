import { Download, Edit2, Trash2 } from "lucide-react";
import type { DocumentFile } from "../../types/documentFiles";

interface DocumentContextMenuProps {
    doc: DocumentFile;
    position: { top: number; left: number };
    menuRef: React.RefObject<HTMLDivElement | null>;
    onDownload: (doc: DocumentFile) => void;
    onRename: (doc: DocumentFile) => void;
    onDelete: (doc: DocumentFile) => void;
}

export function DocumentContextMenu({
    doc,
    position,
    menuRef,
    onDownload,
    onRename,
    onDelete,
}: DocumentContextMenuProps) {
    return (
        <div
            ref={menuRef}
            className="fixed z-50 w-56 overflow-hidden rounded-2xl border border-aurora/10 bg-surface-card shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-sm"
            style={{ top: position.top, left: position.left }}
        >
            <ul className="py-2">
                <li>
                    <button
                        type="button"
                        onClick={() => onDownload(doc)}
                        className="w-full px-4 py-3 text-left text-sm text-gray-300 transition hover:bg-aurora/10 hover:text-aurora"
                    >
                        <span className="flex items-center gap-3">
                            <Download size={16} className="text-aurora" />
                            <span>Télécharger</span>
                        </span>
                    </button>
                </li>

                <li>
                    <button
                        type="button"
                        onClick={() => onRename(doc)}
                        className="w-full px-4 py-3 text-left text-sm text-gray-300 transition hover:bg-aurora/10 hover:text-aurora"
                    >
                        <span className="flex items-center gap-3">
                            <Edit2 size={16} className="text-aurora" />
                            <span>Renommer</span>
                        </span>
                    </button>
                </li>

                <div className="mx-4 h-px bg-white/5" />

                <li>
                    <button
                        type="button"
                        onClick={() => onDelete(doc)}
                        className="w-full px-4 py-3 text-left text-sm text-red-400 transition hover:bg-red-500/10"
                    >
                        <span className="flex items-center gap-3">
                            <Trash2 size={16} />
                            <span>Supprimer</span>
                        </span>
                    </button>
                </li>
            </ul>
        </div>
    );
}
