import { useState, useRef } from "react";
import { Settings2, Users, Trash2, UserPlus } from "lucide-react";
import FeedbackMessage from "../ui/FeedbackMessage";
import { useUpdateGroup, useAddMember, useRemoveMember } from "../../hooks/useGroups";
import { useAllUsers } from "../../hooks/useUser";
import type { IGroupMember } from "../../types/IGroup";

interface GroupManageModalProps {
  groupId: string;
  groupName: string;
  groupDescription: string;
  members: IGroupMember[];
  creatorId: string;
  isOpen: boolean;
  onClose: () => void;
}

type Tab = "infos" | "membres";

export default function GroupManageModal({
  groupId,
  groupName,
  groupDescription,
  members,
  creatorId,
  isOpen,
  onClose,
}: GroupManageModalProps) {
  const [tab, setTab] = useState<Tab>("infos");
  const [name, setName] = useState(groupName);
  const [description, setDescription] = useState(groupDescription);
  const [emailInput, setEmailInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const { data: allUsers = [], isLoading: loadingUsers, isError: errorUsers } = useAllUsers(debouncedSearch);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { mutateAsync: updateGroup, isPending: isUpdating } = useUpdateGroup();
  const { mutateAsync: addMember } = useAddMember();
  const { mutateAsync: removeMember } = useRemoveMember();

  const existingUserIds = new Set(members.map((m) => m.userId));

  const handleEmailChange = (value: string) => {
    setEmailInput(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!value.trim()) {
      setDebouncedSearch("");
      return;
    }
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(value.trim());
    }, 200);
  };

  const handleSaveInfos = async () => {
    setFeedback(null);
    if (!name.trim()) {
      setFeedback({ type: "error", message: "Le nom du groupe est obligatoire." });
      return;
    }
    if (!description.trim()) {
      setFeedback({ type: "error", message: "La description est obligatoire." });
      return;
    }
    try {
      await updateGroup({
        id: groupId,
        data: { name: name.trim(), description: description.trim() },
      });
      setFeedback({ type: "success", message: "Le groupe a été mis à jour." });
    } catch {
      setFeedback({ type: "error", message: "Impossible de mettre à jour le groupe." });
    }
  };

  const handleAddMember = async (user: { id: string; email: string }) => {
    setEmailInput("");
    setDebouncedSearch("");
    setFeedback(null);
    try {
      await addMember({ groupId, member: { userId: user.id, role: "user" } });
      setFeedback({ type: "success", message: `${user.email} a été ajouté au groupe.` });
    } catch {
      setFeedback({ type: "error", message: "Impossible d'ajouter ce membre." });
    }
  };

  const handleRemoveMember = async (userId: string, email: string) => {
    setFeedback(null);
    try {
      await removeMember({ groupId, userId });
      setFeedback({ type: "success", message: `${email} a été retiré du groupe.` });
    } catch {
      setFeedback({ type: "error", message: "Impossible de retirer ce membre." });
    }
  };

  const switchTab = (next: Tab) => {
    setTab(next);
    setFeedback(null);
  };

  const handleClose = () => {
    setTab("infos");
    setName(groupName);
    setDescription(groupDescription);
    setEmailInput("");
    setDebouncedSearch("");
    setFeedback(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <dialog open className="modal">
      <div className="modal-backdrop" onClick={handleClose} />
      <div className="modal-box w-full max-w-lg max-h-[85vh] overflow-y-auto bg-surface-panel text-white border border-aurora/20 shadow-[0_0_50px_rgba(91,230,240,0.08)] rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <h2 className="text-xl font-bold tracking-wide">Gérer le groupe</h2>
          <button type="button"
            onClick={handleClose}
            className="btn btn-sm btn-circle btn-ghost text-gray-400 hover:text-white hover:bg-red-500 transition-all duration-300 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-5 p-1 rounded-xl bg-white/3 border border-white/5">
          <button
            type="button"
            onClick={() => switchTab("infos")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
              tab === "infos"
                ? "bg-aurora/15 text-aurora border border-aurora/30"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Settings2 size={15} />
            Informations
          </button>
          <button
            type="button"
            onClick={() => switchTab("membres")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
              tab === "membres"
                ? "bg-aurora/15 text-aurora border border-aurora/30"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Users size={15} />
            Membres
            <span className="px-2 py-0.5 rounded-full bg-white/5 text-xs">
              {members.length}
            </span>
          </button>
        </div>

        {feedback && (
          <div className="mb-4">
            <FeedbackMessage type={feedback.type} message={feedback.message} />
          </div>
        )}

        {/* ── INFOS TAB ── */}
        {tab === "infos" && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-400 text-xs uppercase tracking-widest">
                Nom du groupe
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered w-full bg-white/3 border-aurora/15 text-white placeholder-gray-600 focus:border-aurora/40 focus:outline-none transition-all duration-200"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-gray-400 text-xs uppercase tracking-widest">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea textarea-bordered w-full bg-white/3 border-aurora/15 text-white placeholder-gray-600 focus:border-aurora/40 focus:outline-none transition-all duration-200 resize-none h-24"
              />
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleSaveInfos}
                disabled={isUpdating}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-aurora text-black font-semibold hover:bg-aurora/80 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUpdating ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </div>
        )}

        {/* ── MEMBRES TAB ── */}
        {tab === "membres" && (
          <div className="flex flex-col gap-5">
            {/* Add member */}
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-400 text-xs uppercase tracking-widest">
                Ajouter un membre
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher par email..."
                  value={emailInput}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  className="input input-bordered w-full bg-white/3 border-aurora/15 text-white placeholder-gray-600 focus:border-aurora/40 focus:outline-none transition-all duration-200"
                />
                {debouncedSearch.trim().length > 0 && (allUsers.length > 0 || loadingUsers || errorUsers) && (
                  <ul className="absolute left-0 top-full z-50 mt-1 w-full max-h-48 overflow-y-auto rounded-xl border border-aurora/10 bg-surface-card shadow-[0_12px_30px_rgba(0,0,0,0.5)]">
                    {loadingUsers ? (
                      <li className="px-4 py-3 text-sm text-gray-400">Chargement...</li>
                    ) : errorUsers ? (
                      <li className="px-4 py-3 text-sm text-gray-500 opacity-70">Impossible de charger les utilisateurs.</li>
                    ) : (
                      allUsers
                        .filter((u) => !existingUserIds.has(u.id))
                        .slice(0, 10)
                        .map((u) => (
                          <li
                            key={u.id}
                            onClick={() => handleAddMember(u)}
                            className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-aurora/5 transition"
                          >
                            <div className="w-8 h-8 rounded-full bg-aurora/10 border border-aurora/20 flex items-center justify-center text-aurora shrink-0">
                              <UserPlus size={14} />
                            </div>
                            <span className="text-sm text-white">{u.email}</span>
                          </li>
                        ))
                    )}
                  </ul>
                )}
              </div>
            </div>

            {/* Members list */}
            <div className="flex flex-col gap-2">
              <p className="text-gray-400 text-xs uppercase tracking-widest">
                Membres actuels
              </p>

              {members.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  Aucun membre.
                </p>
              ) : (
                <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
                  {members.map((m) => {
                    const fullName = m.user.profile
                      ? `${m.user.profile.firstName} ${m.user.profile.lastName}`.trim()
                      : null;
                    const isCreatorMember = m.userId === creatorId;

                    return (
                      <div
                        key={m.userId}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-aurora/10 border border-aurora/20 flex items-center justify-center text-aurora text-xs font-bold shrink-0">
                            {(fullName ?? m.user.email).charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            {fullName && (
                              <p className="text-sm font-medium text-white truncate">
                                {fullName}
                              </p>
                            )}
                            <p className="text-xs text-gray-400 truncate">
                              {m.user.email}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 ml-3 shrink-0">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                              isCreatorMember
                                ? "bg-aurora/10 text-aurora border-aurora/20"
                                : m.role === "moderator"
                                  ? "bg-aurora/10 text-aurora border-aurora/20"
                                  : "bg-white/5 text-gray-400 border-white/10"
                            }`}
                          >
                            {isCreatorMember
                              ? "Créateur"
                              : m.role === "moderator"
                                ? "Modérateur"
                                : "Membre"}
                          </span>

                          {!isCreatorMember && (
                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveMember(m.userId, m.user.email)
                              }
                              title="Retirer du groupe"
                              className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
