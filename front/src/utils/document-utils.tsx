import { FileText, ImageIcon, Music, Video, File } from "lucide-react";

export function FileTypeIcon({ type, className, size = 17 }: { type: string; className?: string; size?: number }) {
    if (["PNG", "JPG", "JPEG", "WEBP", "GIF"].includes(type))
        return <ImageIcon size={size} className={className} />;
    if (type === "MP3")
        return <Music size={size} className={className} />;
    if (type === "MP4")
        return <Video size={size} className={className} />;
    if (["DOCX", "DOC", "PPTX", "XLSX"].includes(type))
        return <FileText size={size} className={className} />;
    if (type === "PDF")
        return <FileText size={size} className={className} />;
    return <File size={size} className={className} />;
}
