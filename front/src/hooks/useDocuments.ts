// src/hooks/useDocuments.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllDocuments } from "../api/documents.api";
import { useAuthStore } from "../stores/useAuthStore";
import type { DocumentFile } from "../types/documentFiles";
import {
    deleteDocument,
    renameDocument,
    uploadDocument,
    type UploadDocumentData,
} from "../api/documents.api";

// ─── MES DOCUMENTS ──────────────────────────────────────────────────────────
export const useMyDocuments = () => {
    const userId = useAuthStore((state) => state.user?.id);

    return useQuery({
        queryKey: ["documents", "mine"],
        queryFn: async () => {
            const docs = await getAllDocuments();
            return docs.map(
                (doc): DocumentFile => ({
                    id: doc.id,
                    name: doc.name,
                    size: doc.size,
                    date: new Date(doc.addedDate).toLocaleDateString("fr-FR"),
                    type: doc.extension.toUpperCase(),
                    doctype: doc.docType?.name ?? "",
                    isShared: doc.ownerId !== userId,
                }),
            );
        },
        enabled: !!userId,
    });
};

// ─── UPLOADER UN DOCUMENT ───────────────────────────────────────────────────
export const useUploadDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: UploadDocumentData) => uploadDocument(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["documents"] });
        },
    });
};

// ─── SUPPRIMER UN DOCUMENT ──────────────────────────────────────────────────
export const useDeleteDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (documentId: string) => deleteDocument(documentId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["documents"] });
        },
    });
};

// ─── RENOMMER UN DOCUMENT ───────────────────────────────────────────────────
export const useRenameDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            documentId,
            name,
        }: {
            documentId: string;
            name: string;
        }) => renameDocument(documentId, name),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["documents"] });
        },
    });
};

