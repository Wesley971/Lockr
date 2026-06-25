// src/hooks/useGroups.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAllGroups,
  createGroup,
  updateGroup,
  deleteGroup,
  addMember,
  removeMember,
} from "../api/groups.api";
import type { AddMemberData, UpdateGroupData } from "../api/groups.api";
import { useAuthStore } from "../stores/useAuthStore";

// ─── SOURCE UNIQUE ──────────────────────────────────────────────────────────
const useAllGroups = () => {
  const userId = useAuthStore((state) => state.user?.id);

  return useQuery({
    queryKey: ["groups"],
    queryFn: getAllGroups,
    enabled: !!userId,
  });
};

// ─── MES GROUPES ────────────────────────────────────────────────────────────
export const useMyGroups = () => {
  const userId = useAuthStore((state) => state.user?.id);
  const query = useAllGroups();

  return {
    ...query,
    data: query.data?.filter((g) => g.creatorId === userId),
  };
};

// ─── GROUPES PARTAGÉS ───────────────────────────────────────────────────────
export const useSharedGroups = () => {
  const userId = useAuthStore((state) => state.user?.id);
  const query = useAllGroups();

  return {
    ...query,
    data: query.data?.filter(
      (g) => g.creatorId !== userId && g.users.some((m) => m.userId === userId),
    ),
  };
};

// ─── CRÉER UN GROUPE ────────────────────────────────────────────────────────
export const useCreateGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
    },
  });
};

// ─── MODIFIER UN GROUPE ─────────────────────────────────────────────────────
export const useUpdateGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateGroupData }) =>
      updateGroup(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
    },
  });
};

// ─── SUPPRIMER UN MEMBRE ─────────────────────────────────────────────────────
export const useRemoveMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ groupId, userId }: { groupId: string; userId: string }) =>
      removeMember(groupId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
    },
  });
};

// ─── SUPPRIMER UN GROUPE ────────────────────────────────────────────────────
export const useDeleteGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
    },
  });
};

// ─── AJOUTER UN MEMBRE ──────────────────────────────────────────────────────
export const useAddMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      groupId,
      member,
    }: {
      groupId: string;
      member: AddMemberData;
    }) => addMember(groupId, member),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
    },
  });
};
