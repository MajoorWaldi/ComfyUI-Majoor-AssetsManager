import { t } from "../app/i18n.js";
import { comfyToast } from "../app/toast.js";

/** Folder holding a file, in the path's own separator style ("" when unknown). */
export function parentFolder(filepath: unknown): string {
    const path = String(filepath ?? "").trim();
    const cut = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
    if (cut < 0) return "";
    // Keep the separator of a root: "/a.png" -> "/", "C:\\a.png" -> "C:\\".
    const head = path.slice(0, cut);
    return head === "" || /^[a-zA-Z]:$/.test(head) ? path.slice(0, cut + 1) : head;
}

/**
 * Copy the folder of a file, ready to paste in Explorer, Finder or a terminal.
 * The server never launches a desktop program on the user's behalf.
 */
export async function copyFolderPath(filepath: unknown): Promise<boolean> {
    const folder = parentFolder(filepath);
    if (!folder) {
        comfyToast(t("toast.noFilePath", "No file path available for this asset."), "error");
        return false;
    }
    try {
        await navigator.clipboard.writeText(folder);
        comfyToast(t("toast.folderPathCopied", "Folder path copied to clipboard"), "success", 2000);
        return true;
    } catch (e) {
        console.debug?.(e);
        comfyToast(t("toast.pathCopyFailed", "Failed to copy path"), "error");
        return false;
    }
}
