import { useState } from "react";
import { Users } from "lucide-react";
import CreateGroupModal from "../components/groups/CreateGroupModal";
import GroupCard from "../components/groups/GroupCard";
import { useMyGroups, useSharedGroups } from "../hooks/useGroups";
import type { IGroup } from "../types/IGroup";

function EmptyGroupState({ isShared }: { isShared: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 gap-4">
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-aurora/6 border border-aurora/12">
        <Users size={22} className="text-gray-500" />
      </div>
      <div className="text-center">
        <p className="text-gray-400 text-sm font-medium">
          {isShared ? "Aucun groupe partagé" : "Aucun groupe"}
        </p>
        <p className="text-gray-600 text-xs mt-1">
          {isShared
            ? "Vous n'avez pas encore été invité dans un groupe"
            : "Créez votre premier groupe de partage"}
        </p>
      </div>
    </div>
  );
}

function GhostCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-[22px] border-[1.5px] border-dashed border-white/14 flex flex-col items-center justify-center gap-3 p-5.5 text-center hover:border-aurora/30 hover:bg-aurora/02 transition-all duration-200 min-h-40 w-full"
    >
      <div className="w-12 h-12 rounded-[15px] flex items-center justify-center text-[#7DE6F2] bg-aurora/10">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>
      <div>
        <div className="text-[13.5px] font-semibold text-[#C7D2DD]">
          Nouveau groupe
        </div>
        <div className="text-[11.5px] text-[#5E6B78] mt-1">
          Inviter des collaborateurs
        </div>
      </div>
    </button>
  );
}

export default function GroupPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: myGroups = [], isLoading: loadingMine } = useMyGroups();
  const { data: sharedGroups = [], isLoading: loadingShared } =
    useSharedGroups();

  return (
    <main className="min-w-0 bg-surface-primary text-white">
      <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-10">
        {/* Header */}
        <header className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-aurora mb-1.5">
              Collaboration
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl text-[#FBFDFE] font-display">
              Groupes
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-[14px] font-bold text-[13.5px] text-[#02141a] transition hover:opacity-90"
            style={{
              background: "linear-gradient(135deg,#5BE6F0,#2c80e6)",
              boxShadow: "0 12px 30px -10px rgba(52,214,232,0.7)",
            }}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Créer un groupe
          </button>
        </header>

        <div className="flex flex-col gap-10">
          {/* Mes groupes */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <h2 className="font-semibold text-[16px] text-[#EAF0F5] font-display">
                Mes groupes
              </h2>
              <span
                className="text-[11.5px] font-bold px-2.25 py-0.75 rounded-full"
                style={{
                  color: "#9DECF6",
                  background: "rgba(52,214,232,0.12)",
                }}
              >
                {myGroups.length}
              </span>
            </div>

            {loadingMine ? (
              <p className="text-sm text-gray-500 py-8 text-center">
                Chargement…
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 xl:grid-cols-3">
                {myGroups.map((group) => (
                  <GroupCard
                    key={group.id}
                    id={group.id}
                    name={group.name}
                    description={group.description}
                    members={group.users}
                    creatorId={group.creatorId}
                  />
                ))}
                <GhostCard onClick={() => setIsModalOpen(true)} />
              </div>
            )}
          </div>

          {/* Partagés avec moi */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <h2 className="font-semibold text-[16px] text-[#EAF0F5] font-display">
                Partagés avec moi
              </h2>
              <span
                className="text-[11.5px] font-bold px-2.25 py-0.75 rounded-full"
                style={{
                  color: "#a892f5",
                  background: "rgba(124,92,240,0.14)",
                }}
              >
                {sharedGroups.length}
              </span>
            </div>

            {loadingShared ? (
              <p className="text-sm text-gray-500 py-8 text-center">
                Chargement…
              </p>
            ) : sharedGroups.length === 0 ? (
              <EmptyGroupState isShared={true} />
            ) : (
              <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 xl:grid-cols-3">
                {sharedGroups.map((group: IGroup) => (
                  <GroupCard
                    key={group.id}
                    id={group.id}
                    name={group.name}
                    description={group.description}
                    members={group.users}
                    creatorId={group.creatorId}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FAB mobile */}
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        title="Créer un groupe"
        className="sm:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full text-[#02141a] flex items-center justify-center shadow-lg shadow-aurora/25 hover:opacity-80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora/50"
        style={{ background: "linear-gradient(135deg,#5BE6F0,#2c80e6)" }}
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

      <CreateGroupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </main>
  );
}
