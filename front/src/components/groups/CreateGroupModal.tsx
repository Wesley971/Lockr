import { useState } from "react";
import { X, Users } from "lucide-react";
import FeedbackMessage from "../ui/FeedbackMessage";
import { feedbackMessages } from "../../types/feedbackMessage";
import { useCreateGroup } from "../../hooks/useGroups";
import type { PrivacyEnum } from "../../types/IGroup";

const COLOR_SWATCHES = [
    { id: "cyan",   gradient: "linear-gradient(135deg,#5BE6F0,#2c80e6)", color: "#02141a" },
    { id: "violet", gradient: "linear-gradient(135deg,#7c5cf0,#2c5fd6)", color: "#fff" },
    { id: "green",  gradient: "linear-gradient(135deg,#4ED49a,#2c80e6)", color: "#02141a" },
    { id: "orange", gradient: "linear-gradient(135deg,#f0a85c,#e2685b)", color: "#fff" },
    { id: "pink",   gradient: "linear-gradient(135deg,#ec5b9e,#7c5cf0)", color: "#fff" },
];

const FIELD_STYLE = {
    background: "rgba(255,255,255,0.03)",
    borderColor: "rgba(91,230,240,0.14)",
    color: "#EAF0F5",
};

interface CreateGroupModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CreateGroupModal({ isOpen, onClose }: CreateGroupModalProps) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [privacy, setPrivacy] = useState<PrivacyEnum>("public");
    const [selectedColor, setSelectedColor] = useState("cyan");
    const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

    const { mutateAsync: createGroup, isPending } = useCreateGroup();

    const handleConfirm = async () => {
        setFeedback(null);

        if (!name.trim()) {
            setFeedback({ type: "error", message: feedbackMessages.group.emptyName });
            return;
        }
        if (!description.trim()) {
            setFeedback({ type: "error", message: feedbackMessages.group.emptyDescription });
            return;
        }
        if (!category.trim()) {
            setFeedback({ type: "error", message: feedbackMessages.group.emptyCategory });
            return;
        }

        try {
            await createGroup({ name, description, category, privacy, color: selectedColor });
            setFeedback({ type: "success", message: feedbackMessages.group.createSuccess });
            setTimeout(() => { handleClose(); }, 1200);
        } catch {
            setFeedback({ type: "error", message: feedbackMessages.group.createError });
        }
    };

    const handleClose = () => {
        setName("");
        setDescription("");
        setCategory("");
        setPrivacy("public");
        setSelectedColor("cyan");
        setFeedback(null);
        onClose();
    };

    if (!isOpen) return null;

    const chosenSwatch = COLOR_SWATCHES.find((s) => s.id === selectedColor) ?? COLOR_SWATCHES[0];
    const nameInitials = name.slice(0, 2).toUpperCase() || "GR";

    return (
        <dialog open className="modal backdrop-blur-sm">
            <div className="modal-backdrop" onClick={onClose} />
            <div
                className="modal-box w-full max-w-lg max-h-[90vh] overflow-y-auto text-white rounded-[24px] border flex flex-col gap-6"
                style={{
                    background: "linear-gradient(160deg,rgba(10,13,18,0.97),rgba(6,9,14,0.99))",
                    borderColor: "rgba(91,230,240,0.12)",
                    boxShadow: "0 0 60px rgba(91,230,240,0.08)",
                    padding: "28px",
                }}
            >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div
                            className="w-11.5 h-11.5 rounded-[14px] flex items-center justify-center"
                            style={{ background: "rgba(52,214,232,0.12)", color: "#7DE6F2" }}
                        >
                            <Users size={20} />
                        </div>
                        <div>
                            <h2
                                className="text-[19px] font-bold text-[#FBFDFE] font-display"
                            >
                                Créer un groupe
                            </h2>
                            <p className="text-[12px] text-[#5E6B78] mt-0.5">Invitez des collaborateurs</p>
                        </div>
                    </div>
                    <button type="button"
                        onClick={handleClose}
                        className="rounded-xl p-2 text-gray-500 hover:text-white hover:bg-white/5 transition"
                    >
                        <X size={17} />
                    </button>
                </div>

                {feedback && (
                    <FeedbackMessage type={feedback.type} message={feedback.message} />
                )}

                {/* Color + Preview */}
                <div className="flex items-center gap-5">
                    {/* Initials preview */}
                    <div
                        className="w-13 h-13 rounded-[16px] shrink-0 flex items-center justify-center font-bold text-[19px] transition-all duration-300"
                        style={{ background: chosenSwatch.gradient, color: chosenSwatch.color, fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                        {nameInitials}
                    </div>
                    {/* Swatches */}
                    <div className="flex flex-col gap-1.5">
                        <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#5E6B78] uppercase">Couleur</p>
                        <div className="flex gap-2">
                            {COLOR_SWATCHES.map((swatch) => (
                                <button
                                    key={swatch.id}
                                    type="button"
                                    onClick={() => setSelectedColor(swatch.id)}
                                    className="relative w-7 h-7 rounded-full transition-transform hover:scale-110"
                                    style={{
                                        background: swatch.gradient,
                                        outline: selectedColor === swatch.id
                                            ? "2px solid rgba(91,230,240,0.70)"
                                            : "2px solid transparent",
                                        outlineOffset: "2px",
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    {/* Nom */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="group-name" className="text-[10.5px] font-semibold tracking-[0.16em] text-[#5E6B78] uppercase">
                            Nom du groupe
                        </label>
                        <input
                            id="group-name"
                            type="text"
                            placeholder="Ex : Projet S6"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-[13px] border px-4 py-3 text-[14px] outline-none transition placeholder:text-gray-600"
                            style={FIELD_STYLE}
                        />
                    </div>

                    {/* Description */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="group-description" className="text-[10.5px] font-semibold tracking-[0.16em] text-[#5E6B78] uppercase">
                            Description
                        </label>
                        <textarea
                            id="group-description"
                            placeholder="Ex : Groupe de travail pour le projet S6"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full rounded-[13px] border px-4 py-3 text-[14px] outline-none transition placeholder:text-gray-600 resize-none h-24"
                            style={FIELD_STYLE}
                        />
                    </div>

                    {/* Catégorie */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="group-category" className="text-[10.5px] font-semibold tracking-[0.16em] text-[#5E6B78] uppercase">
                            Catégorie
                        </label>
                        <input
                            id="group-category"
                            type="text"
                            placeholder="Ex : Travail, Personnel, Études…"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full rounded-[13px] border px-4 py-3 text-[14px] outline-none transition placeholder:text-gray-600"
                            style={FIELD_STYLE}
                        />
                    </div>

                    {/* Confidentialité */}
                    <div className="flex flex-col gap-2">
                        <label className="text-[10.5px] font-semibold tracking-[0.16em] text-[#5E6B78] uppercase">
                            Confidentialité
                        </label>
                        <div className="flex gap-3">
                            {(["public", "private"] as PrivacyEnum[]).map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => setPrivacy(option)}
                                    className="flex-1 py-3 rounded-[13px] border transition-all duration-200 text-[13.5px] font-semibold"
                                    style={
                                        privacy === option
                                            ? {
                                                background: "rgba(52,214,232,0.12)",
                                                borderColor: "rgba(52,214,232,0.28)",
                                                color: "#9DECF6",
                                            }
                                            : {
                                                background: "rgba(255,255,255,0.03)",
                                                borderColor: "rgba(255,255,255,0.08)",
                                                color: "#5E6B78",
                                            }
                                    }
                                >
                                    {option === "public" ? "🌐 Public" : "🔒 Privé"}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end pt-2 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                    <button type="button"
                        onClick={handleClose}
                        className="w-full sm:w-auto rounded-[14px] border px-5 py-2.5 text-[13.5px] font-semibold text-[#7B8896] hover:text-white hover:bg-white/5 transition"
                        style={{ borderColor: "rgba(255,255,255,0.09)" }}
                    >
                        Annuler
                    </button>
                    <button type="button"
                        onClick={handleConfirm}
                        disabled={isPending}
                        className="w-full sm:w-auto rounded-[14px] px-6 py-2.5 text-[13.5px] font-bold text-[#02141a] transition hover:opacity-90 disabled:opacity-50"
                        style={{
                            background: "linear-gradient(135deg,#5BE6F0,#2c80e6)",
                            boxShadow: "0 8px 24px -8px rgba(91,230,240,0.55)",
                        }}
                    >
                        {isPending ? "Création…" : "Créer le groupe"}
                    </button>
                </div>
            </div>
        </dialog>
    );
}
