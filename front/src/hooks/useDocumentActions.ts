import { useState } from "react";
import {
    useDeleteDocument,
    useRenameDocument,
    useUploadDocument,
} from "./useDocuments";
import { downloadDocument } from "../api/documents.api";
import { feedbackMessages } from "../types/feedbackMessage";
import { useToastStore } from "../stores/useToastStore";
import type { DocumentFile } from "../types/documentFiles";

export function useDocumentActions(closeMenu: () => void) {
    const { mutateAsync: uploadDocument } = useUploadDocument();
    const { mutateAsync: deleteDocument } = useDeleteDocument();
    const { mutateAsync: renameDocument } = useRenameDocument();
    const addToast = useToastStore((s) => s.addToast);

    const [selectedDoc, setSelectedDoc] = useState<DocumentFile | null>(null);
    const [newName, setNewName] = useState("");
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isRenameOpen, setIsRenameOpen] = useState(false);

    const handleUpload = async (data: { file: File; doctype: string }) => {
        try {
            await uploadDocument({
                file: data.file,
                name: data.file.name,
                docTypeName: data.doctype,
            });
            setIsUploadOpen(false);
            addToast("Document ajouté avec succès.", "success");
        } catch {
            addToast("Erreur lors de l'ajout du document.", "error");
        }
    };

    const handleDeleteClick = (doc: DocumentFile) => {
        setSelectedDoc(doc);
        closeMenu();
        setIsDeleteOpen(true);
    };

    const handleRenameClick = (doc: DocumentFile) => {
        setSelectedDoc(doc);
        setNewName(doc.name);
        closeMenu();
        setIsRenameOpen(true);
    };

    const handleDownload = async (doc: DocumentFile) => {
        try {
            const blob = await downloadDocument(doc.id);
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${doc.name}.${doc.type.toLowerCase()}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            addToast(feedbackMessages.document.downloadSuccess, "success");
        } catch {
            addToast(feedbackMessages.document.downloadError, "error");
        }
        closeMenu();
    };

    const confirmDelete = async () => {
        if (!selectedDoc) return;
        try {
            await deleteDocument(String(selectedDoc.id));
            setIsDeleteOpen(false);
            setSelectedDoc(null);
            addToast("Document supprimé avec succès.", "success");
        } catch {
            addToast("Erreur lors de la suppression du document.", "error");
        }
    };

    const confirmRename = async () => {
        if (!selectedDoc) return;
        if (!newName.trim()) {
            addToast("Le nom du document ne peut pas être vide.", "error");
            return;
        }
        try {
            await renameDocument({
                documentId: String(selectedDoc.id),
                name: newName.trim(),
            });
            setIsRenameOpen(false);
            setSelectedDoc(null);
            addToast("Document renommé avec succès.", "success");
        } catch {
            addToast("Erreur lors du renommage du document.", "error");
        }
    };

    return {
        selectedDoc,
        newName,
        setNewName,
        isUploadOpen,
        setIsUploadOpen,
        isDeleteOpen,
        setIsDeleteOpen,
        isRenameOpen,
        setIsRenameOpen,
        handleUpload,
        handleDeleteClick,
        handleRenameClick,
        handleDownload,
        confirmDelete,
        confirmRename,
    };
}
