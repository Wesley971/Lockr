import { MoreVertical } from "lucide-react";
import type { DocumentFile } from "../../types/documentFiles";
import { getFileTypeClasses, getFileTypeLabel, getFileIconClasses, formatSize } from "../../utils/document-utils.ts";
import { FileTypeIcon } from "../../utils/document-utils.tsx";

interface DocumentMobileProps {
  documents: DocumentFile[];
  handleMenuToggle: (
    doc: DocumentFile,
    e: React.MouseEvent<HTMLButtonElement>,
  ) => void;
}

export function DocumentMobile({
  documents,
  handleMenuToggle,
}: DocumentMobileProps) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:hidden">
      {documents.map((doc) => {
        const iconClasses = getFileIconClasses(doc.type);
        return (
          <div
            key={doc.id}
            className="rounded-2xl border border-white/9 bg-linear-to-b from-white/5.5 to-white/[0.012] backdrop-blur-xl p-4 hover:border-aurora/20 hover:bg-aurora/3 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-3">
              {/* Icon + name */}
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-9.5 h-9.5 shrink-0 rounded-[11px] flex items-center justify-center ${iconClasses.bg} ${iconClasses.text}`}
                >
                  <FileTypeIcon type={doc.type} size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#E7EDF3] wrap-break-word leading-snug">
                    {doc.name}
                  </p>
                  <span
                    className={`inline-block mt-1.5 rounded-[7px] px-2.5 py-0.5 text-[11px] font-semibold ${getFileTypeClasses(doc.type)}`}
                  >
                    {getFileTypeLabel(doc.type)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label="Options"
                className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-aurora/10 hover:text-aurora"
                onClick={(e) => handleMenuToggle(doc, e)}
              >
                <MoreVertical size={18} />
              </button>
            </div>

            <div className="mt-3 pt-3 border-t border-white/4 flex flex-wrap gap-3 text-xs text-gray-500">
              <span>{formatSize(doc.size)}</span>
              <span className="text-white/20">·</span>
              <span>{doc.date}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
