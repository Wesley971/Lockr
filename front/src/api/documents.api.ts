// src/api/documents.api.ts
import { api } from "../utils/axios-client";
import type { IDocument } from "../types/IDocument";

// ─── RÉCUPÉRER MES DOCUMENTS ────────────────────────────────────────────────
// Le back retourne tous les documents via GET /documents.
// On filtre côté front sur ownerId === userId pour n'afficher que les siens.
export async function getAllDocuments(): Promise<IDocument[]> {
    const { data } = await api.get<IDocument[]>("/documents");
    return data;
}

// ─── UPLOADER UN DOCUMENT ───────────────────────────────────────────────────
export type UploadDocumentData = {
    file: File;
    name: string;
    docTypeName: string;
};

export async function uploadDocument(
    data: UploadDocumentData,
): Promise<IDocument> {
    const formData = new FormData();

    formData.append("file", data.file);
    formData.append("name", data.name);
    formData.append("docTypeName", data.docTypeName);

    const response = await api.post<IDocument>("/documents", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
}

// ─── SUPPRIMER UN DOCUMENT ──────────────────────────────────────────────────
export async function deleteDocument(documentId: string): Promise<void> {
    await api.delete(`/documents/${documentId}`);
}

// ─── RENOMMER UN DOCUMENT ──────────────────────────────────────────────────
export async function renameDocument(
    documentId: string,
    name: string,
): Promise<IDocument> {
    const response = await api.patch<IDocument>(`/documents/${documentId}`, {
        name,
    });

    return response.data;
}

// ─── TÉLÉCHARGER UN DOCUMENT ────────────────────────────────────────────────
export async function downloadDocument(documentId: string): Promise<Blob> {
    const response = await api.get(`/documents/${documentId}/file`, {
        responseType: "blob",
    });
    return response.data;
}

