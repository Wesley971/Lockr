import { useState } from "react";
import {
    Lock,
    Mail,
    Pencil,
    Phone,
    ShieldCheck,
    Trash2,
    Download,
    Calendar,
} from "lucide-react";
import EditProfileModal from "./ModalProfile";
import ChangePasswordModal from "./ModalPassword";
import ChangePhotoModal from "./ModalPhoto";
import ConfirmAlert from "./ModalDelete";
import { useAuthStore } from "../../stores/useAuthStore";
import { useUpdateUser, useDeleteUser, useUploadPhoto } from "../../hooks/useUser";
import { useMyDocuments } from "../../hooks/useDocuments";

const STORAGE_LIMIT_BYTES = 15 * 1024 * 1024 * 1024; // 15 Go

function formatJoinDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} o`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} Go`;
}

function InfoCell({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div
            className="rounded-[16px] border p-4.5"
            style={{
                background: "rgba(255,255,255,0.03)",
                borderColor: "rgba(255,255,255,0.07)",
            }}
        >
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#5E6B78] uppercase mb-2">
                {label}
            </p>
            <div className="text-[14px] text-[#DDEAF4] font-medium">{children}</div>
        </div>
    );
}

export default function Account() {
    const user = useAuthStore((state) => state.user);
    const isInitialized = useAuthStore((state) => state.isInitialized);
    const updateUser = useUpdateUser();
    const uploadPhoto = useUploadPhoto();
    const deleteUser = useDeleteUser();
    const { data: documents = [] } = useMyDocuments();

    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isPasswordOpen, setIsPasswordOpen] = useState(false);
    const [isPhotoOpen, setIsPhotoOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);

    if (!isInitialized) {
        return (
            <div
                className="w-full rounded-[22px] border p-6 md:p-8 animate-pulse"
                style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(91,230,240,0.08)" }}
            >
                <div className="flex gap-5 pb-6 border-b border-white/4 mb-6">
                    <div className="w-23 h-23 rounded-[24px] bg-white/10 shrink-0" />
                    <div className="flex-1 space-y-3 pt-2">
                        <div className="h-6 w-40 bg-white/10 rounded-lg" />
                        <div className="h-4 w-56 bg-white/5 rounded" />
                        <div className="h-5 w-20 bg-white/5 rounded-full" />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="rounded-[16px] border border-white/5 p-4 h-20 bg-white/3" />
                    ))}
                </div>
            </div>
        );
    }

    if (!user) return null;

    const firstName = user.profile?.firstName ?? "";
    const lastName = user.profile?.lastName ?? "";
    const fullName = [firstName, lastName].filter(Boolean).join(" ") || "—";
    const phone = user.profile?.phoneNumber ?? "";
    const avatarSrc = (() => {
        const u = user.profile?.imgUrl;
        return u ? (u.startsWith("http") ? u : `${import.meta.env.VITE_API_URL}/${u}`) : null;
    })();
    const initials = [firstName[0], lastName[0]].filter(Boolean).join("").toUpperCase() || user.email[0].toUpperCase();

    const totalBytes = documents.reduce((sum, doc) => sum + (parseInt(doc.size, 10) || 0), 0);
    const storagePct = Math.min((totalBytes / STORAGE_LIMIT_BYTES) * 100, 100);

    return (
        <section className="w-full flex flex-col gap-5">

            {/* ── HERO CARD ── */}
            <div
                className="rounded-[22px] border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-6"
                style={{
                    background: "linear-gradient(160deg,rgba(255,255,255,0.055),rgba(255,255,255,0.015))",
                    borderColor: "rgba(91,230,240,0.11)",
                    backdropFilter: "blur(24px)",
                    boxShadow: "0 0 50px rgba(91,230,240,0.06)",
                }}
            >
                {/* Avatar */}
                <div className="relative shrink-0 self-center sm:self-start">
                    <div
                        className="w-23 h-23 rounded-[24px] flex items-center justify-center overflow-hidden"
                        style={{
                            background: avatarSrc ? undefined : "linear-gradient(135deg,#5BE6F0,#2c80e6)",
                            boxShadow: "0 0 0 3px rgba(91,230,240,0.30), 0 0 30px rgba(91,230,240,0.18)",
                        }}
                    >
                        {avatarSrc ? (
                            <img src={avatarSrc} alt={initials} className="w-full h-full object-cover" />
                        ) : (
                            <span
                                className="font-bold text-[28px] text-[#02141a] font-display"
                            >
                                {initials}
                            </span>
                        )}
                    </div>
                    <button type="button"
                        onClick={() => setIsPhotoOpen(true)}
                        className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-[#02141a] text-sm font-bold hover:opacity-80 transition"
                        style={{ background: "#5BE6F0", boxShadow: "0 2px 8px rgba(91,230,240,0.40)" }}
                    >
                        +
                    </button>
                </div>

                {/* Identity */}
                <div className="flex-1 min-w-0 text-center sm:text-left">
                    <h2
                        className="text-2xl sm:text-3xl font-bold text-[#FBFDFE] leading-tight font-display"
                    >
                        {fullName}
                    </h2>
                    <p className="mt-1 text-[13px] text-[#7B8896]">{user.email}</p>
                    <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
                        <span
                            className="inline-flex items-center gap-1.5 px-2.75 py-1 rounded-full text-[11.5px] font-semibold border"
                            style={{
                                background: "rgba(52,214,232,0.12)",
                                borderColor: "rgba(52,214,232,0.25)",
                                color: "#9DECF6",
                            }}
                        >
                            <ShieldCheck size={12} />
                            Plan Pro
                        </span>
                        <span
                            className="inline-flex items-center gap-1.5 px-2.75 py-1 rounded-full text-[11px] border"
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                borderColor: "rgba(255,255,255,0.08)",
                                color: "#5E6B78",
                            }}
                        >
                            <Calendar size={10} />
                            Membre depuis {formatJoinDate(user.createdAt)}
                        </span>
                    </div>
                </div>
            </div>

            {/* ── INFO + ACTIONS ROW ── */}
            <div className="flex flex-col lg:flex-row gap-5">

                {/* Info grid */}
                <div
                    className="flex-1 rounded-[22px] border p-5 sm:p-6 flex flex-col gap-5"
                    style={{
                        background: "linear-gradient(160deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))",
                        borderColor: "rgba(255,255,255,0.07)",
                        backdropFilter: "blur(20px)",
                    }}
                >
                    <p className="text-[11px] font-semibold tracking-[0.20em] text-[#5E6B78] uppercase">
                        Informations personnelles
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                        <InfoCell label="Nom complet">
                            <span className="text-[#EAF0F5]">{fullName}</span>
                        </InfoCell>
                        <InfoCell label="Adresse e-mail">
                            <span className="flex items-center gap-1.5 break-all">
                                <Mail size={13} className="shrink-0 text-[#5E6B78]" />
                                {user.email}
                            </span>
                        </InfoCell>
                        <InfoCell label="Téléphone">
                            <span className="flex items-center gap-1.5">
                                <Phone size={13} className="shrink-0 text-[#5E6B78]" />
                                {phone || "—"}
                            </span>
                        </InfoCell>
                        <InfoCell label="Membre depuis">
                            {formatJoinDate(user.createdAt)}
                        </InfoCell>
                        <InfoCell label="Plan">
                            <span style={{ color: "#9DECF6" }}>Pro</span>
                        </InfoCell>
                        <InfoCell label="Stockage utilisé">
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center justify-between text-[12px]">
                                    <span>{formatBytes(totalBytes)}</span>
                                    <span className="text-[#5E6B78]">/ 15 Go</span>
                                </div>
                                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{
                                            width: `${storagePct}%`,
                                            background: "linear-gradient(90deg,#5BE6F0,#2c80e6)",
                                            boxShadow: "0 0 8px rgba(91,230,240,0.5)",
                                        }}
                                    />
                                </div>
                                <span className="text-[11px] text-[#5E6B78]">{storagePct.toFixed(1)}% utilisé</span>
                            </div>
                        </InfoCell>
                    </div>
                </div>

                {/* Right: Security + Actions */}
                <div className="flex flex-col gap-5 lg:w-70 shrink-0">

                    {/* Security card */}
                    <div
                        className="rounded-[22px] border p-5 flex flex-col gap-4"
                        style={{
                            background: "linear-gradient(160deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))",
                            borderColor: "rgba(255,255,255,0.07)",
                            backdropFilter: "blur(20px)",
                        }}
                    >
                        <p className="text-[11px] font-semibold tracking-[0.20em] text-[#5E6B78] uppercase">
                            Sécurité
                        </p>

                        {/* Password row */}
                        <div
                            className="flex items-center justify-between rounded-[14px] border px-4 py-3"
                            style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.06)" }}
                        >
                            <div className="flex items-center gap-2.5">
                                <div
                                    className="w-8 h-8 rounded-[10px] flex items-center justify-center"
                                    style={{ background: "rgba(52,214,232,0.12)", color: "#7DE6F2" }}
                                >
                                    <Lock size={14} />
                                </div>
                                <div>
                                    <p className="text-[12.5px] font-medium text-[#C7D2DD]">Mot de passe</p>
                                    <p className="text-[10.5px] text-[#5E6B78] tracking-widest">••••••••</p>
                                </div>
                            </div>
                            <button type="button"
                                onClick={() => setIsPasswordOpen(true)}
                                className="flex items-center gap-1 text-[11.5px] text-[#5E6B78] hover:text-aurora transition"
                            >
                                <Pencil size={12} />
                            </button>
                        </div>

                        {/* 2FA row */}
                        <div
                            className="flex items-center justify-between rounded-[14px] border px-4 py-3"
                            style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.06)" }}
                        >
                            <div className="flex items-center gap-2.5">
                                <div
                                    className="w-8 h-8 rounded-[10px] flex items-center justify-center"
                                    style={{ background: "rgba(255,255,255,0.05)", color: "#5E6B78" }}
                                >
                                    <ShieldCheck size={14} />
                                </div>
                                <div>
                                    <p className="text-[12.5px] font-medium text-[#C7D2DD]">Authentification 2FA</p>
                                    <p className="text-[10.5px] text-[#5E6B78]">Non activée</p>
                                </div>
                            </div>
                            {/* Visual toggle (display only) */}
                            <div
                                className="w-9.5 h-5.5 rounded-full flex items-center px-0.75 transition-all"
                                style={{ background: "rgba(255,255,255,0.10)" }}
                            >
                                <div className="w-4 h-4 rounded-full bg-[#5E6B78]" />
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col gap-2.5">
                        <button type="button"
                            onClick={() => setIsEditOpen(true)}
                            disabled={updateUser.isPending || deleteUser.isPending}
                            className="flex items-center gap-2.5 rounded-[14px] px-4 py-3 text-[13px] font-semibold text-[#C7D2DD] hover:text-white transition-all duration-150 disabled:opacity-50 bg-white/4 border border-white/7"
                        >
                            <Pencil size={15} className="text-aurora" />
                            Modifier le profil
                        </button>
                        <button type="button"
                            onClick={() => setIsPasswordOpen(true)}
                            disabled={updateUser.isPending || deleteUser.isPending}
                            className="flex items-center gap-2.5 rounded-[14px] px-4 py-3 text-[13px] font-semibold text-[#C7D2DD] hover:text-white transition-all duration-150 disabled:opacity-50 bg-white/4 border border-white/7"
                        >
                            <Lock size={15} className="text-aurora" />
                            Changer le mot de passe
                            {updateUser.isPending && <span className="ml-auto text-[11px] text-aurora animate-pulse">…</span>}
                        </button>
                        <button type="button"
                            disabled={updateUser.isPending || deleteUser.isPending}
                            className="flex items-center gap-2.5 rounded-[14px] px-4 py-3 text-[13px] font-semibold text-[#C7D2DD] hover:text-white transition-all duration-150 disabled:opacity-50 bg-white/4 border border-white/7"
                            onClick={() => {}}
                        >
                            <Download size={15} className="text-aurora" />
                            Exporter les données
                        </button>
                        <button type="button"
                            onClick={() => setConfirmOpen(true)}
                            disabled={deleteUser.isPending}
                            className="flex items-center gap-2.5 rounded-[14px] px-4 py-3 text-[13px] font-semibold transition-all duration-150 disabled:opacity-50"
                            style={{
                                background: "rgba(214,90,90,0.08)",
                                border: "1px solid rgba(214,90,90,0.16)",
                                color: "#ee8585",
                            }}
                        >
                            <Trash2 size={15} />
                            {deleteUser.isPending ? "Suppression…" : "Supprimer le compte"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Modals */}
            <ChangePhotoModal
                isOpen={isPhotoOpen}
                onClose={() => setIsPhotoOpen(false)}
                onSubmit={async (file) => {
                    if (file) await uploadPhoto.mutateAsync(file);
                    setIsPhotoOpen(false);
                }}
            />

            {isEditOpen && (
                <EditProfileModal
                    user={{ firstName, lastName, email: user.email, telephone: phone, adresse: user.profile?.address ?? "" }}
                    onClose={() => setIsEditOpen(false)}
                    onSubmit={async ({ firstName: fn, lastName: ln, email, telephone, adresse }) => {
                        await updateUser.mutateAsync({ firstName: fn, lastName: ln, email, phone: telephone, address: adresse });
                        setIsEditOpen(false);
                    }}
                />
            )}

            <ChangePasswordModal
                isOpen={isPasswordOpen}
                onClose={() => setIsPasswordOpen(false)}
                onSubmit={async ({ currentPassword, newPassword }) => {
                    await updateUser.mutateAsync({ currentPassword, password: newPassword });
                }}
            />

            <ConfirmAlert
                isOpen={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                onConfirm={() => {
                    setConfirmOpen(false);
                    deleteUser.mutate();
                }}
                title="Supprimer le compte"
                message="Cette action est irréversible. Êtes-vous sûr de vouloir supprimer votre compte ?"
            />
        </section>
    );
}
