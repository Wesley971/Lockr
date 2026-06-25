import { api } from "../utils/axios-client";
import type { IGroup, CreateGroupData } from "../types/IGroup";

// ─── RÉCUPÉRER TOUS LES GROUPES ────────────────────────────────────────────
// Le back retourne tous les groupes. On expose cette fonction brute,
// et c'est le hook qui se chargera de filtrer "mine" vs "shared".
export async function getAllGroups(): Promise<IGroup[]> {
  const { data } = await api.get<IGroup[]>("/groups");
  return data;
}

// ─── CRÉER UN GROUPE ────────────────────────────────────────────────────────
// On envoie uniquement les champs du CreateGroupDto — plus de membres ici.
// Les membres s'ajoutent en deux temps via addMember() après création.
export async function createGroup(group: CreateGroupData): Promise<IGroup> {
  const { data } = await api.post<IGroup>("/groups", group);
  return data;
}

// ─── MODIFIER UN GROUPE ─────────────────────────────────────────────────────
export type UpdateGroupData = {
  name?: string;
  description?: string;
  category?: string;
  privacy?: "public" | "private";
  imgUrl?: string;
};

export async function updateGroup(
  id: string,
  data: UpdateGroupData,
): Promise<IGroup> {
  const { data: updated } = await api.patch<IGroup>(`/groups/${id}`, data);
  return updated;
}

// ─── SUPPRIMER UN MEMBRE ─────────────────────────────────────────────────────
export async function removeMember(
  groupId: string,
  userId: string,
): Promise<void> {
  await api.delete(`/groups/${groupId}/members/${userId}`);
}

// ─── SUPPRIMER UN GROUPE ────────────────────────────────────────────────────
export async function deleteGroup(id: string): Promise<void> {
  await api.delete(`/groups/${id}`);
}

// ─── AJOUTER UN MEMBRE ──────────────────────────────────────────────────────
// Appelé après la création du groupe pour ajouter les membres un par un.
export type AddMemberData = {
  userId: string;
  role: "creator" | "moderator" | "user";
};

export async function addMember(
  groupId: string,
  member: AddMemberData,
): Promise<void> {
  await api.post(`/groups/${groupId}/members`, member);
}
