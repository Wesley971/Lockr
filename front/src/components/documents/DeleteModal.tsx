import { Trash2, X } from "lucide-react";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDoc: { name: string } | null;
  confirmDelete: () => void;
}

export function DeleteModal({ isOpen, onClose, selectedDoc, confirmDelete }: DeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/50"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-md rounded-3xl border p-6 sm:p-8 text-white flex flex-col items-center text-center"
        style={{
          background:
            "linear-gradient(160deg,rgba(30,10,10,0.95),rgba(20,8,8,0.98))",
          borderColor: "rgba(214,90,90,0.18)",
          boxShadow: "0 0 50px rgba(214,90,90,0.10)",
        }}
      >
        {/* Close */}
        <button
          type="button"
          aria-label="Fermer"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-xl p-2 text-gray-500 hover:text-white hover:bg-white/5 transition"
        >
          <X size={17} />
        </button>

        {/* Red icon */}
        <div
          className="w-15 h-15 rounded-[18px] flex items-center justify-center mb-5"
          style={{
            background: "rgba(214,90,90,0.14)",
            boxShadow: "0 0 24px rgba(214,90,90,0.18)",
          }}
        >
          <Trash2 size={26} style={{ color: "#ee8585" }} />
        </div>

        <h3 className="text-[20px] font-bold text-[#FBFDFE] mb-2 font-display">
          Supprimer le document
        </h3>

        <p className="text-[13.5px] text-[#7B8896] leading-relaxed max-w-xs">
          Êtes-vous sûr de vouloir supprimer{" "}
          <span className="font-semibold text-[#C7D2DD] break-all">
            {selectedDoc?.name}
          </span>{" "}
          ? Cette action est irréversible.
        </p>

        <div className="mt-7 flex flex-col-reverse sm:flex-row gap-3 w-full">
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
            onClick={confirmDelete}
            className="w-full sm:flex-1 rounded-[14px] px-5 py-2.5 text-[13.5px] font-bold text-white transition hover:opacity-90"
            style={{
              background: "linear-gradient(135deg,#d65a5a,#b83232)",
              boxShadow: "0 8px 24px -8px rgba(214,90,90,0.55)",
            }}
          >
            Supprimer définitivement
          </button>
        </div>
      </div>
    </div>
  );
}
