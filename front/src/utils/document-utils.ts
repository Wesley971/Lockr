export const getFileTypeClasses = (type: string): string => {
    switch (type) {
        case "PDF":
            return "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30";
        case "PNG":
        case "JPG":
        case "JPEG":
        case "WEBP":
        case "SVG":
            return "bg-violet-500/20 text-violet-400 border border-violet-500/30";
        case "GIF":
            return "bg-pink-500/20 text-pink-400 border border-pink-500/30";
        case "DOCX":
        case "DOC":
            return "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30";
        case "PPTX":
            return "bg-orange-500/20 text-orange-400 border border-orange-500/30";
        case "XLSX":
            return "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30";
        case "TXT":
            return "bg-gray-500/20 text-gray-400 border border-gray-500/30";
        case "CSV":
            return "bg-green-500/20 text-green-400 border border-green-500/30";
        case "MP3":
        case "MP4":
            return "bg-pink-500/20 text-pink-400 border border-pink-500/30";
        case "WAV":
        case "AAC":
        case "M4A":
            return "bg-aurora/10 text-aurora border border-aurora/20";
        case "ZIP":
        case "RAR":
            return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30";
        default:
            return "bg-gray-500/20 text-gray-400 border border-gray-500/30";
    }
};

export const getFileTypeLabel = (type: string): string => {
    switch (type) {
        case "PDF":  return "PDF";
        case "PNG":
        case "JPG":
        case "JPEG":
        case "WEBP": return "Image";
        case "GIF":  return "GIF";
        case "SVG":  return "SVG";
        case "DOCX":
        case "DOC":  return "Doc";
        case "PPTX": return "PPT";
        case "XLSX": return "XLS";
        case "TXT":  return "TXT";
        case "CSV":  return "CSV";
        case "MP3":  return "Audio";
        case "WAV":  return "WAV";
        case "AAC":  return "AAC";
        case "M4A":  return "M4A";
        case "MP4":  return "Vidéo";
        case "ZIP":  return "ZIP";
        case "RAR":  return "RAR";
        default:     return type;
    }
};

export const getFileIconClasses = (type: string): { bg: string; text: string } => {
    switch (type) {
        case "PDF":
            return { bg: "bg-cyan-500/14", text: "text-cyan-400" };
        case "PNG":
        case "JPG":
        case "JPEG":
        case "WEBP":
        case "SVG":
            return { bg: "bg-violet-500/16", text: "text-violet-400" };
        case "GIF":
            return { bg: "bg-pink-500/16", text: "text-pink-400" };
        case "DOCX":
        case "DOC":
            return { bg: "bg-indigo-500/16", text: "text-indigo-400" };
        case "PPTX":
            return { bg: "bg-orange-500/14", text: "text-orange-400" };
        case "XLSX":
            return { bg: "bg-emerald-500/14", text: "text-emerald-400" };
        case "TXT":
            return { bg: "bg-gray-500/14", text: "text-gray-400" };
        case "CSV":
            return { bg: "bg-green-500/14", text: "text-green-400" };
        case "MP3":
        case "MP4":
            return { bg: "bg-pink-500/16", text: "text-pink-400" };
        case "WAV":
        case "AAC":
        case "M4A":
            return { bg: "bg-aurora/10", text: "text-aurora" };
        case "ZIP":
        case "RAR":
            return { bg: "bg-yellow-500/14", text: "text-yellow-400" };
        default:
            return { bg: "bg-gray-500/14", text: "text-gray-400" };
    }
};

export const getDocTypeClasses = (doctype: string): string => {
    switch (doctype) {
        case "Contrat":
            return "bg-aurora/10 text-aurora border border-aurora/20";
        case "Facture":
            return "bg-orange-500/10 text-orange-400 border border-orange-500/20";
        case "Identité":
            return "bg-violet-500/10 text-violet-400 border border-violet-500/20";
        case "CV":
            return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
        case "Présentation":
            return "bg-pink-500/10 text-pink-400 border border-pink-500/20";
        default:
            return "bg-gray-500/10 text-gray-300 border border-gray-500/20";
    }
};

export function formatSize(raw: string): string {
    const bytes = parseInt(raw, 10);
    if (Number.isNaN(bytes)) return raw;
    if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1).replace(".", ",")} Mo`;
    if (bytes >= 1_000) return `${Math.round(bytes / 1_000)} Ko`;
    return `${bytes} o`;
}
