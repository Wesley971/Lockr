import { MoreHorizontal, Lock } from "lucide-react";
import type { DocumentFile } from "../../types/documentFiles";
import { getFileTypeClasses, getFileTypeLabel, getFileIconClasses, formatSize } from "../../utils/document-utils.ts";
import { FileTypeIcon } from "../../utils/document-utils.tsx";

interface DocumentDesktopProps {
  documents: DocumentFile[];
  handleMenuToggle: (
    doc: DocumentFile,
    e: React.MouseEvent<HTMLButtonElement>,
  ) => void;
}

export function DocumentDesktop({
  documents,
  handleMenuToggle,
}: DocumentDesktopProps) {
  return (
    <div className="hidden lg:block rounded-2xl border border-white/9 bg-linear-to-b from-white/5.5 to-white/[0.012] backdrop-blur-xl overflow-hidden">
      {/* Header row */}
      <div className="flex items-center gap-4 px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-gray-600 border-b border-white/6">
        <span className="w-4.5 shrink-0" />
        <span className="flex-1">NOM</span>
        <span className="w-24 shrink-0">TYPE</span>
        <span className="w-22.5 shrink-0">TAILLE</span>
        <span className="w-30 shrink-0">MODIFIÉ</span>
        <span className="w-42.5 shrink-0">PARTAGÉ AVEC</span>
        <span className="w-10 shrink-0" />
      </div>

      {/* Rows */}
      {documents.map((doc, i) => {
        const iconClasses = getFileIconClasses(doc.type);
        const isLast = i === documents.length - 1;
        return (
          <div
            key={doc.id}
            className={`flex items-center gap-4 px-6 py-3.75 hover:bg-aurora/2.5 transition-colors duration-150 group ${!isLast ? "border-b border-white/4.5" : ""}`}
          >
            {/* Checkbox placeholder */}
            <span className="w-4.5 h-4.5 shrink-0 rounded-md border border-white/18" />

            {/* NOM — icon + filename */}
            <div className="flex-1 flex items-center gap-3 min-w-0">
              <span
                className={`w-9.5 h-9.5 shrink-0 rounded-[11px] flex items-center justify-center ${iconClasses.bg} ${iconClasses.text}`}
              >
                <FileTypeIcon type={doc.type} />
              </span>
              <span className="text-[14px] font-semibold text-[#E7EDF3] truncate group-hover:text-aurora/90 transition-colors duration-150">
                {doc.name}
              </span>
            </div>

            {/* TYPE badge */}
            <span
              className={`w-24 shrink-0 text-center text-[12px] font-semibold rounded-[7px] py-1 ${getFileTypeClasses(doc.type)}`}
            >
              {getFileTypeLabel(doc.type)}
            </span>

            {/* TAILLE */}
            <span className="w-22.5 shrink-0 font-mono text-[12.5px] text-[#8A98A6]">
              {formatSize(doc.size)}
            </span>

            {/* MODIFIÉ */}
            <span className="w-30 shrink-0 text-[12.5px] text-[#8A98A6]">
              {doc.date}
            </span>

            {/* PARTAGÉ AVEC */}
            <div className="w-42.5 shrink-0 flex items-center gap-2 text-[12.5px]">
              {doc.isShared ? (
                <span className="text-aurora/80 truncate">Partagé</span>
              ) : (
                <>
                  <Lock size={13} strokeWidth={1.8} className="text-gray-600" />
                  <span className="text-gray-600">Privé</span>
                </>
              )}
            </div>

            {/* ACTIONS */}
            <div className="w-10 shrink-0 flex justify-end">
              <button
                type="button"
                aria-label="Options"
                className="rounded-lg p-1.5 text-gray-600 transition hover:bg-aurora/10 hover:text-aurora"
                onClick={(e) => handleMenuToggle(doc, e)}
              >
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
