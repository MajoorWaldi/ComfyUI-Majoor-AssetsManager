import { getComfyApi } from "../app/comfyApiBridge.js";

export function activeProfile(): string {
    return String(getComfyApi()?.user || "").trim();
}

export function fetchProfileResource(url: string, init: RequestInit = {}): Promise<Response> {
    const profile = activeProfile();
    const api = getComfyApi();
    if (!profile && !api?.fetchApi) return fetch(url, init);
    const target = new URL(url, location.href);
    if (target.origin !== location.origin || target.username || target.password ||
        !/^\/(?:api\/)?mjr\/am\//.test(target.pathname) || /%2f|%5c/i.test(target.pathname)) {
        return fetch(url, init);
    }
    const headers = new Headers(init.headers);
    // fetchApi adds its own Comfy-User. Duplicate values invalidate the profile.
    headers.delete("Comfy-User");
    if (typeof api?.fetchApi === "function" && url.startsWith("/mjr/am/")) {
        // Comfy merges headers as a plain record and supplies the host API prefix.
        return api.fetchApi(url, {
            ...init, headers: Object.fromEntries(headers.entries()),
            mode: "same-origin", credentials: "same-origin", redirect: "error",
            ...(profile ? { cache: "no-store" } : {}),
        });
    }
    if (profile) headers.set("Comfy-User", profile);
    return fetch(url, { ...init, headers, credentials: "same-origin", mode: "same-origin", redirect: "error", cache: "no-store" });
}
