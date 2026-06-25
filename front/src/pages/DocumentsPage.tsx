import { useEffect, useRef, useState } from "react";
import { FileX, Search } from "lucide-react";
import { useMyDocuments } from "../hooks/useDocuments";
import { useDocumentActions } from "../hooks/useDocumentActions";
import { DocumentContextMenu } from "../components/documents/DocumentContextMenu";
import { DocumentMobile } from "../components/documents/MobileDocument";
import { DocumentDesktop } from "../components/documents/DesktopDocument";
import { UploadModal } from "../components/documents/UploadModal";
import { DeleteModal } from "../components/documents/DeleteModal";
import { RenameModal } from "../components/documents/RenameModal";
import type { DocumentFile } from "../types/documentFiles";

const TABS = ["Tous", "PDF", "Images", "Partagés"] as const;
type Tab = (typeof TABS)[number];

const IMAGE_TYPES = ["PNG", "JPG", "JPEG", "WEBP", "GIF"];

export default function DocumentsPage() {
  const { data: documents = [], isLoading } = useMyDocuments();

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const [activeTab, setActiveTab] = useState<Tab>("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortKey, setSortKey] = useState<"name" | "date" | "size">("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [sortOpen, setSortOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  const {
    selectedDoc,
    newName,
    setNewName,
    isUploadOpen,
    setIsUploadOpen,
    isDeleteOpen,
    setIsDeleteOpen,
    isRenameOpen,
    setIsRenameOpen,
    handleUpload,
    handleDeleteClick,
    handleRenameClick,
    handleDownload,
    confirmDelete,
    confirmRename,
  } = useDocumentActions(() => setOpenMenuId(null));

  const tabCount = (tab: Tab): number | null => {
    if (tab === "Tous") return documents.length;
    if (tab === "PDF") return documents.filter((d) => d.type === "PDF").length;
    if (tab === "Images")
      return documents.filter((d) => IMAGE_TYPES.includes(d.type)).length;
    return null;
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesTab =
      activeTab === "Tous"
        ? true
        : activeTab === "PDF"
          ? doc.type === "PDF"
          : activeTab === "Images"
            ? IMAGE_TYPES.includes(doc.type)
            : activeTab === "Partagés"
              ? doc.isShared === true
              : false;
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const toMs = (s: string) => {
    const [d, m, y] = s.split("/").map(Number);
    return new Date(y, m - 1, d).getTime();
  };

  const sortedDocuments = [...filteredDocuments].sort((a, b) => {
    let cmp = 0;
    if (sortKey === "name") cmp = a.name.localeCompare(b.name, "fr");
    else if (sortKey === "date") cmp = toMs(a.date) - toMs(b.date);
    else if (sortKey === "size")
      cmp = (parseInt(a.size) || 0) - (parseInt(b.size) || 0);
    return sortDir === "asc" ? cmp : -cmp;
  });

  const currentMenuDoc = documents.find((d) => d.id === openMenuId) ?? null;

  useEffect(() => {
    if (!sortOpen) return;
    const handler = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [sortOpen]);

  useEffect(() => {
    if (openMenuId === null) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openMenuId]);

  const handleMenuToggle = (
    doc: DocumentFile,
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (openMenuId === doc.id) {
      setOpenMenuId(null);
      return;
    }
    const btnRect = e.currentTarget.getBoundingClientRect();
    const menuWidth = 224;
    const menuHeight = 180;
    const padding = 8;
    let left = btnRect.right - menuWidth;
    let top = btnRect.bottom + 6;
    if (left < padding) left = padding;
    if (left + menuWidth > window.innerWidth - padding)
      left = window.innerWidth - menuWidth - padding;
    if (top + menuHeight > window.innerHeight - padding)
      top = btnRect.top - menuHeight - 6;
    if (top < padding) top = padding;
    setMenuPosition({ top, left });
    setOpenMenuId(doc.id);
  };

  if (isLoading)
    return (
      <main className="min-w-0 bg-surface-primary text-white px-4 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-10">
        <p className="text-gray-500 text-sm">Chargement des documents…</p>
      </main>
    );

  return (
    <main className="min-w-0 bg-surface-primary text-white">
      <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-10">
        {/* Header */}
        <header className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-aurora mb-1.5">
              Coffre-fort
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl font-display">
              Mes <span className="text-aurora">documents</span>
            </h1>
            <p className="mt-1.5 text-sm text-gray-500">
              {documents.length} fichier{documents.length !== 1 ? "s" : ""}{" "}
              sécurisé{documents.length !== 1 ? "s" : ""} dans votre espace
              Lockr
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Rechercher…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-55 rounded-2xl border border-white/8 bg-white/4.5 pl-9 pr-4 py-2.5 text-[13.5px] text-white placeholder-gray-600 outline-none transition focus:border-aurora/40 focus:ring-1 focus:ring-aurora/20 backdrop-blur-md"
              />
            </div>
            <button
              type="button"
              onClick={() => setIsUploadOpen(true)}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-[14px] bg-aurora text-[#02141a] font-bold text-[13.5px] shadow-lg shadow-aurora/25 hover:bg-aurora/85 transition"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              Importer un fichier
            </button>
          </div>
        </header>

        {/* Filter tabs */}
        <div className="mb-5 flex items-center gap-2 flex-wrap">
          {TABS.map((tab) => {
            const count = tabCount(tab);
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl border px-4 py-2 text-[13px] font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-aurora/16 border-aurora/30 text-aurora font-semibold"
                    : "bg-white/[0.035] border-white/[0.07] text-gray-500 hover:border-aurora/20 hover:text-gray-300"
                }`}
              >
                {tab}
                {count !== null && isActive && (
                  <span className="ml-2 opacity-70">· {count}</span>
                )}
              </button>
            );
          })}

          <div className="relative ml-auto" ref={sortRef}>
            <button
              type="button"
              onClick={() => setSortOpen((o) => !o)}
              className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.035] px-4 py-2 text-[13px] font-medium text-gray-500 hover:text-gray-300 transition"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18M6 12h12M10 18h4" />
              </svg>
              Trier
              {sortKey !== "name" || sortDir !== "asc"
                ? ` · ${sortKey === "name" ? "Nom" : sortKey === "date" ? "Date" : "Taille"} ${sortDir === "asc" ? "↑" : "↓"}`
                : ""}
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1.5 z-20 rounded-[14px] border border-white/9 bg-surface-card shadow-lg shadow-black/40 overflow-hidden min-w-40">
                {(["name", "date", "size"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      if (sortKey === key)
                        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
                      else {
                        setSortKey(key);
                        setSortDir("asc");
                      }
                      setSortOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-[13px] transition hover:bg-aurora/4 ${sortKey === key ? "text-aurora font-semibold" : "text-gray-400"}`}
                  >
                    {key === "name"
                      ? "Nom"
                      : key === "date"
                        ? "Date"
                        : "Taille"}
                    {sortKey === key && (
                      <span className="text-xs">
                        {sortDir === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Document list */}
        {sortedDocuments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 rounded-2xl border border-aurora/[0.07] bg-surface-card aurora-card-glow">
            <div className="w-14 h-14 rounded-2xl bg-aurora/4 border border-aurora/10 flex items-center justify-center">
              <FileX size={24} className="text-gray-500" />
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm font-medium">
                Aucun document
              </p>
              <p className="text-gray-600 text-xs mt-1">
                {searchQuery
                  ? "Aucun résultat pour cette recherche"
                  : activeTab === "Partagés"
                    ? "Vous n'avez pas encore partagé de document"
                    : "Importez votre premier fichier pour commencer"}
              </p>
            </div>
          </div>
        ) : (
          <>
            <DocumentMobile
              documents={sortedDocuments}
              handleMenuToggle={handleMenuToggle}
            />
            <DocumentDesktop
              documents={sortedDocuments}
              handleMenuToggle={handleMenuToggle}
            />
          </>
        )}
      </div>

      {currentMenuDoc && (
        <DocumentContextMenu
          doc={currentMenuDoc}
          position={menuPosition}
          menuRef={menuRef}
          onDownload={handleDownload}
          onRename={handleRenameClick}
          onDelete={handleDeleteClick}
        />
      )}

      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} onUpload={handleUpload} />
      <DeleteModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} selectedDoc={selectedDoc} confirmDelete={confirmDelete} />
      <RenameModal
        isOpen={isRenameOpen}
        onClose={() => setIsRenameOpen(false)}
        newName={newName}
        setNewName={setNewName}
        confirmRename={confirmRename}
      />

      {/* FAB mobile */}
      <button
        type="button"
        onClick={() => setIsUploadOpen(true)}
        title="Ajouter un document"
        className="sm:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-aurora text-[#02141a] flex items-center justify-center shadow-lg shadow-aurora/25 hover:bg-aurora/80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora/50"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </main>
  );
}
