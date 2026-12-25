// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { effectScope } from "vue";
import { fetchProfileResource } from "../api/profile.js";
import { getHostApiUrl } from "../app/hostAdapter.js";
import { useProfileMedia } from "../vue/composables/useProfileMedia.js";

const api = vi.hoisted(() => ({ user: "first", fetchApi: vi.fn(), apiURL: vi.fn() }));
vi.mock("../app/comfyApiBridge.js", () => ({ getComfyApi: () => api }));
const cache = vi.hoisted(() => ({ acquireUrl: vi.fn(), releaseUrl: vi.fn() }));
vi.mock("../features/grid/MediaBlobCache.js", () => ({ MediaBlobCache: cache }));
afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetAllMocks();
    api.user = "first";
});

it("resolves host media URLs and falls back when the host does not supply one", () => {
    api.apiURL.mockReturnValueOnce("/api/mjr/am/file");
    expect(getHostApiUrl("/mjr/am/file")).toBe("/api/mjr/am/file");
    expect(getHostApiUrl("/mjr/am/file")).toBe("/mjr/am/file");
    api.apiURL.mockImplementationOnce(() => { throw new Error("unavailable"); });
    expect(getHostApiUrl("/mjr/am/file")).toBe("/mjr/am/file");
});

it("streams unprofiled originals through the host URL without caching", () => {
    api.user = "";
    api.apiURL.mockReturnValue("/api/mjr/am/file");
    const scope = effectScope();
    const url = scope.run(() => useProfileMedia(() => "/mjr/am/file"));
    expect(url?.value).toBe("/api/mjr/am/file");
    expect(api.apiURL).toHaveBeenCalledWith("/mjr/am/file");
    expect(cache.acquireUrl).not.toHaveBeenCalled();
    scope.stop();
});

it("uses the blob cache for thumbnails and profiled originals", () => {
    cache.acquireUrl.mockResolvedValue(null);
    const scope = effectScope();
    scope.run(() => {
        useProfileMedia(() => "/mjr/am/file");
        api.user = "";
        useProfileMedia(() => "/mjr/am/thumbnail?id=1");
    });
    expect(cache.acquireUrl).toHaveBeenCalledTimes(2);
    expect(api.apiURL).not.toHaveBeenCalled();
    scope.stop();
});

it("leaves profile injection to Comfy and preserves write headers", async () => {
    for (const user of ["first", "second"]) {
        api.user = user;
        await fetchProfileResource("/mjr/am/scan", {
            method: "POST", headers: new Headers({ "X-Requested-With": "XMLHttpRequest", "Comfy-User": "stale" }),
        });
        expect(api.fetchApi).toHaveBeenLastCalledWith("/mjr/am/scan", expect.objectContaining({
            redirect: "error", mode: "same-origin", method: "POST",
            headers: { "X-Requested-With": "XMLHttpRequest" },
        }));
    }
});

it("switches profiles on direct local requests", async () => {
    const direct = vi.fn();
    vi.stubGlobal("fetch", direct);
    for (const user of ["first", "second"]) {
        api.user = user;
        await fetchProfileResource("/api/mjr/am/list");
        expect(direct.mock.calls.at(-1)?.[1].headers.get("Comfy-User")).toBe(user);
    }
});

it("never adds a profile to unrelated resources", async () => {
    const direct = vi.fn();
    vi.stubGlobal("fetch", direct);
    for (const url of ["https://example.org/mjr/am/list", "/mjr/am/../../other", "/other"]) {
        await fetchProfileResource(url);
        expect(direct).toHaveBeenLastCalledWith(url, {});
    }
    expect(api.fetchApi).not.toHaveBeenCalled();
});
