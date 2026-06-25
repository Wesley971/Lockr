import { useRef, useState } from "react";
import { FileUp, Upload, X } from "lucide-react";

const ACCEPTED_EXTENSIONS = [
    "pdf", "doc", "docx", "ppt", "pptx", "xls", "xlsx", "txt", "csv",
    "png", "jpg", "jpeg", "webp", "gif", "svg",
    "mp3", "wav", "aac", "m4a", "mp4", "mov",
    "zip", "rar",
];

const MAX_SIZE_MB = 20;

interface UploadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpload: (data: {
        file: File;
        doctype: string;
    }) => void;
}

export function UploadModal({ isOpen, onClose, onUpload }: UploadModalProps) {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const resetForm = () => {
        setSelectedFile(null);
        setIsDragging(false);
        setError(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const handleFileSelection = (file: File | null) => {
        if (!file) return;

        const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

        if (!ACCEPTED_EXTENSIONS.includes(ext)) {
            setError("Format non accepté. Formats autorisés : PDF, DOCX, PPTX, XLSX, TXT, CSV, PNG, JPG, WEBP, GIF, MP3, WAV, MP4, ZIP...");
            setSelectedFile(null);
            return;
        }

        if (file.size > MAX_SIZE_MB * 1024 * 1024) {
            setError(`Fichier trop lourd. Taille maximale : ${MAX_SIZE_MB} Mo.`);
            setSelectedFile(null);
            return;
        }

        setError(null);
        setSelectedFile(file);
    };

    const handleBrowseClick = () => {
        fileInputRef.current?.click();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const file = e.dataTransfer.files?.[0] ?? null;
        handleFileSelection(file);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleSubmit = () => {
        if (!selectedFile) return;
        const ext = selectedFile.name.split(".").pop()?.toUpperCase() ?? "";

        onUpload({
            file: selectedFile,
            doctype: ext,
        });

        handleClose();
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/50"
            onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
        >
            <div className="w-full max-w-md rounded-2xl border border-aurora/15 bg-surface-card p-5 text-white shadow-[0_0_50px_rgba(91,230,240,0.08)] sm:p-8">
                <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <div className="mt-1 text-aurora">
                            <FileUp size={24} />
                        </div>

                        <div>
                            <h3 className="text-xl font-bold">
                                Ajouter un document
                            </h3>
                            <p className="mt-1 text-sm text-gray-400">
                                Importez un fichier puis renseignez ses
                                informations.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        aria-label="Fermer"
                        onClick={handleClose}
                        className="rounded-xl p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                </div>

                <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.csv,.png,.jpg,.jpeg,.webp,.gif,.svg,.mp3,.wav,.aac,.m4a,.mp4,.mov,.zip,.rar"
                    onChange={(e) =>
                        handleFileSelection(e.target.files?.[0] ?? null)
                    }
                />

                <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`rounded-2xl border-2 border-dashed p-6 text-center transition ${
                        isDragging
                            ? "border-aurora/60 bg-aurora/10"
                            : "border-aurora/20 bg-surface-panel"
                    }`}
                >
                    <div className="flex flex-col items-center justify-center">
                        <div className="mb-3 rounded-full border border-aurora/20 bg-aurora/10 p-4 text-aurora">
                            <Upload size={24} />
                        </div>

                        <p className="text-sm font-medium text-white">
                            Glissez-déposez votre fichier ici
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                            ou utilisez le bouton ci-dessous pour parcourir vos
                            fichiers
                        </p>

                        <button
                            type="button"
                            onClick={handleBrowseClick}
                            className="mt-4 rounded-xl bg-aurora px-4 py-2 text-sm font-semibold text-black transition hover:bg-aurora/80"
                        >
                            Parcourir
                        </button>

                        {selectedFile && (
                            <div className="mt-4 rounded-xl border border-aurora/15 bg-surface-card px-4 py-3 text-sm text-aurora">
                                {selectedFile.name}
                            </div>
                        )}
                    </div>
                </div>

                {error && (
                    <p className="text-red-400 text-xs mt-2 text-center">{error}</p>
                )}

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="w-full rounded-xl border border-white/10 px-4 py-2 text-gray-300 transition hover:bg-white/5 sm:w-auto"
                    >
                        Annuler
                    </button>

                    <button
                        type="button"
                        onClick={handleSubmit}
                        className="w-full rounded-xl bg-aurora px-5 py-2 font-semibold text-black transition hover:bg-aurora/80 sm:w-auto"
                    >
                        Ajouter
                    </button>
                </div>
            </div>

        </div>
    );
}
