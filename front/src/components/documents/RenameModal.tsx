import { Pencil, X } from "lucide-react";

interface RenameModalProps {
    isOpen: boolean;
    onClose: () => void;
    newName: string;
    setNewName: (val: string) => void;
    confirmRename: () => void;
}

export function RenameModal({ isOpen, onClose, newName, setNewName, confirmRename }: RenameModalProps) {
    const dotIndex = newName.lastIndexOf(".");
    const ext = dotIndex > 0 ? newName.slice(dotIndex) : "";

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/50"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div
                className="w-full max-w-lg rounded-[24px] border p-6 sm:p-8 text-white flex flex-col gap-5"
                style={{
                    background: "linear-gradient(160deg,rgba(255,255,255,0.055),rgba(255,255,255,0.015))",
                    borderColor: "rgba(91,230,240,0.12)",
                    backdropFilter: "blur(24px)",
                    boxShadow: "0 0 50px rgba(91,230,240,0.07)",
                }}
            >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <div
                            className="w-10.5 h-10.5 rounded-[13px] flex items-center justify-center shrink-0 mt-0.5"
                            style={{ background: "rgba(52,214,232,0.14)", color: "#7DE6F2" }}
                        >
                            <Pencil size={18} />
                        </div>
                        <div>
                            <h3
                                className="text-[19px] font-bold text-[#FBFDFE] font-display"
                            >
                                Renommer le document
                            </h3>
                            <p className="text-[12.5px] text-[#7B8896] mt-0.5">
                                Entrez un nouveau nom pour votre fichier.
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        aria-label="Fermer"
                        onClick={onClose}
                        className="rounded-xl p-2 text-gray-500 hover:text-white hover:bg-white/5 transition"
                    >
                        <X size={17} />
                    </button>
                </div>

                {/* Input */}
                <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-semibold tracking-[0.16em] text-[#5E6B78] uppercase">
                        Nom du fichier
                    </label>
                    <div className="relative flex items-center">
                        <input
                            type="text"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="w-full rounded-[14px] border bg-transparent px-4 py-3 text-[14.5px] text-white outline-none transition placeholder:text-gray-600"
                            placeholder="Nouveau nom"
                            style={{
                                borderColor: "rgba(91,230,240,0.18)",
                                background: "rgba(255,255,255,0.03)",
                            }}
                            onFocus={(e) => {
                                e.currentTarget.style.borderColor = "rgba(91,230,240,0.40)";
                                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(91,230,240,0.10)";
                            }}
                            onBlur={(e) => {
                                e.currentTarget.style.borderColor = "rgba(91,230,240,0.18)";
                                e.currentTarget.style.boxShadow = "none";
                            }}
                        />
                    </div>
                    {ext && (
                        <p className="text-[11.5px] text-[#5E6B78]">
                            L'extension{" "}
                            <span
                                className="font-mono font-semibold px-1.5 py-0.5 rounded-md"
                                style={{ background: "rgba(52,214,232,0.10)", color: "#7DE6F2" }}
                            >
                                {ext}
                            </span>{" "}
                            sera conservée.
                        </p>
                    )}
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full rounded-[14px] border px-5 py-2.5 text-[13.5px] font-semibold text-[#7B8896] hover:text-white hover:bg-white/5 transition sm:w-auto"
                        style={{ borderColor: "rgba(255,255,255,0.09)" }}
                    >
                        Annuler
                    </button>
                    <button
                        type="button"
                        onClick={confirmRename}
                        className="w-full sm:w-auto rounded-[14px] px-6 py-2.5 text-[13.5px] font-bold text-[#02141a] transition hover:opacity-90"
                        style={{
                            background: "linear-gradient(135deg,#5BE6F0,#2c80e6)",
                            boxShadow: "0 8px 24px -8px rgba(91,230,240,0.55)",
                        }}
                    >
                        Enregistrer
                    </button>
                </div>
            </div>
        </div>
    );
}
