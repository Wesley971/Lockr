import { useState } from "react";
import { History, Settings2, Trash2 } from "lucide-react";
import GroupHistoryModal from "../history/GroupHistoryModal";
import GroupManageModal from "./GroupManageModal";
import ConfirmAlert from "../account/ModalDelete";
import { useAuthStore } from "../../stores/useAuthStore";
import { useDeleteGroup } from "../../hooks/useGroups";
import type { IGroupMember } from "../../types/IGroup";

interface GroupCardProps {
    id: string;
    name: string;
    description: string;
    members: IGroupMember[];
    creatorId: string;
}

const GRADIENTS = [
    { bg: "linear-gradient(135deg,#5BE6F0,#2c80e6)", color: "#02141a" },
    { bg: "linear-gradient(135deg,#7c5cf0,#2c5fd6)", color: "#fff" },
    { bg: "linear-gradient(135deg,#4ED49a,#2c80e6)", color: "#02141a" },
    { bg: "linear-gradient(135deg,#f0a85c,#e2685b)", color: "#fff" },
    { bg: "linear-gradient(135deg,#ec5b9e,#7c5cf0)", color: "#fff" },
];

const AVATAR_GRADS = [
    { bg: "linear-gradient(135deg,#2c80e6,#7c5cf0)", color: "#fff" },
    { bg: "linear-gradient(135deg,#5BE6F0,#2c80e6)", color: "#02141a" },
    { bg: "linear-gradient(135deg,#4ED49a,#2c80e6)", color: "#02141a" },
];

function getGradient(name: string) {
    return GRADIENTS[name.charCodeAt(0) % GRADIENTS.length];
}

function MemberAvatar({ member, index }: { member: IGroupMember; index: number }) {
    const { user } = member;
    const initials = user.profile
        ? `${user.profile.firstName[0]}${user.profile.lastName[0]}`.toUpperCase()
        : user.email[0].toUpperCase();
    const ag = AVATAR_GRADS[index % AVATAR_GRADS.length];

    if (user.profile?.imgUrl) {
        return (
            <img
                src={user.profile.imgUrl}
                alt={initials}
                className="w-7 h-7 rounded-full border-2 border-[#0a0d12] object-cover"
                style={{ marginLeft: index > 0 ? "-9px" : undefined }}
            />
        );
    }
    return (
        <div
            className="w-7 h-7 rounded-full border-2 border-[#0a0d12] flex items-center justify-center text-[10px] font-bold"
            style={{ background: ag.bg, color: ag.color, marginLeft: index > 0 ? "-9px" : undefined }}
        >
            {initials}
        </div>
    );
}

export default function GroupCard({ id, name, description, members, creatorId }: GroupCardProps) {
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [isManageOpen, setIsManageOpen] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const userId = useAuthStore((state) => state.user?.id);
    const { mutate: deleteGroup, isPending } = useDeleteGroup();

    const isCreator = userId === creatorId;
    const gradient = getGradient(name);
    const initials = name.slice(0, 2).toUpperCase();
    const visibleMembers = members.slice(0, 2);
    const extraCount = members.length - 2;

    return (
        <>
            <div
                className="rounded-[22px] border border-white/9 backdrop-blur-xl p-5.5 flex flex-col hover:border-aurora/20 transition-all duration-200"
                style={{ background: "linear-gradient(160deg,rgba(255,255,255,0.06),rgba(255,255,255,0.015))" }}
            >
                {/* Header row: initials + badge */}
                <div className="flex items-start justify-between mb-4">
                    <div
                        className="w-13 h-13 rounded-[16px] flex items-center justify-center shrink-0"
                        style={{ background: gradient.bg }}
                    >
                        <span
                            className="font-bold text-[20px] font-display"
                        >
                            {initials}
                        </span>
                    </div>
                    <span
                        className="text-[11px] font-bold rounded-full px-2.5 py-1 border"
                        style={
                            isCreator
                                ? { background: "rgba(52,214,232,0.12)", borderColor: "rgba(52,214,232,0.22)", color: "#9DECF6" }
                                : { background: "rgba(124,92,240,0.14)", borderColor: "rgba(124,92,240,0.24)", color: "#a892f5" }
                        }
                    >
                        {isCreator ? "Propriétaire" : "Membre"}
                    </span>
                </div>

                <div
                    className="font-semibold text-[17px] text-[#FBFDFE] mb-1 font-display"
                >
                    {name}
                </div>
                <div className="text-[12.5px] text-[#7B8896] mb-4.5">{description}</div>

                {/* Footer: stacked avatars + action buttons */}
                <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center">
                        {visibleMembers.map((m, i) => (
                            <MemberAvatar key={m.userId} member={m} index={i} />
                        ))}
                        {extraCount > 0 && (
                            <div
                                className="w-7 h-7 rounded-full border-2 border-[#0a0d12] flex items-center justify-center text-[9.5px] font-bold text-[#9AA7B4]"
                                style={{ background: "rgba(255,255,255,0.08)", marginLeft: "-9px" }}
                            >
                                +{extraCount}
                            </div>
                        )}
                        <span className="ml-2.5 text-[12px] text-[#6C7884]">
                            {members.length} membre{members.length > 1 ? "s" : ""}
                        </span>
                    </div>

                    <div className="flex items-center gap-1">
                        <button type="button"
                            onClick={() => setIsHistoryOpen(true)}
                            title="Historique"
                            className="p-1.5 rounded-lg text-gray-600 hover:text-aurora hover:bg-aurora/10 transition-all duration-150"
                        >
                            <History size={14} />
                        </button>
                        {isCreator && (
                            <>
                                <button type="button"
                                    onClick={() => setIsManageOpen(true)}
                                    title="Gérer"
                                    className="p-1.5 rounded-lg text-gray-600 hover:text-aurora hover:bg-aurora/10 transition-all duration-150"
                                >
                                    <Settings2 size={14} />
                                </button>
                                <button type="button"
                                    onClick={() => setShowDeleteConfirm(true)}
                                    disabled={isPending}
                                    title="Supprimer"
                                    className="p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150 disabled:opacity-50"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <GroupHistoryModal
                groupId={id}
                groupName={name}
                isOpen={isHistoryOpen}
                onClose={() => setIsHistoryOpen(false)}
            />
            <GroupManageModal
                groupId={id}
                groupName={name}
                groupDescription={description}
                members={members}
                creatorId={creatorId}
                isOpen={isManageOpen}
                onClose={() => setIsManageOpen(false)}
            />
            <ConfirmAlert
                isOpen={showDeleteConfirm}
                onClose={() => setShowDeleteConfirm(false)}
                onConfirm={() => {
                    deleteGroup(id);
                    setShowDeleteConfirm(false);
                }}
                title="Supprimer le groupe"
                message={`Voulez-vous vraiment supprimer le groupe « ${name} » ? Cette action est irréversible.`}
            />
        </>
    );
}
