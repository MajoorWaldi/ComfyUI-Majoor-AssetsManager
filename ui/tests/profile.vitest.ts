// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { fetchProfileResource } from "../api/profile.js";

const api = vi.hoisted(() => ({ user: "first", fetchApi: vi.fn() }));
vi.mock("../app/comfyApiBridge.js", () => ({ getComfyApi: () => api }));
afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
    api.user = "first";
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
