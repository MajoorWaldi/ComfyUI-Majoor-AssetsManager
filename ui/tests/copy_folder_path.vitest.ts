// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";

const toast = vi.hoisted(() => vi.fn());
vi.mock("../app/toast.js", () => ({ comfyToast: toast }));

import { copyFolderPath, parentFolder } from "../utils/copyFolderPath.js";

describe("copyFolderPath", () => {
    const writeText = vi.fn();
    beforeEach(() => {
        toast.mockClear();
        writeText.mockReset().mockResolvedValue(undefined);
        vi.stubGlobal("navigator", { clipboard: { writeText } });
    });

    it.each([
        ["C:\\out\\sub\\a.png", "C:\\out\\sub"],
        ["C:\\a.png", "C:\\"],
        ["\\\\nas\\share\\a.png", "\\\\nas\\share"],
        ["/srv/out/a.png", "/srv/out"],
        ["/a.png", "/"],
        ["a.png", ""],
        [null, ""],
    ])("parent of %s", (path, folder) => {
        expect(parentFolder(path)).toBe(folder);
    });

    it("copies the folder and confirms", async () => {
        expect(await copyFolderPath("/srv/out/a.png")).toBe(true);
        expect(writeText).toHaveBeenCalledWith("/srv/out");
        expect(toast.mock.calls[0][1]).toBe("success");
    });

    it("reports a missing path or a refused clipboard", async () => {
        expect(await copyFolderPath("")).toBe(false);
        expect(writeText).not.toHaveBeenCalled();
        writeText.mockRejectedValue(new Error("denied"));
        expect(await copyFolderPath("/srv/a.png")).toBe(false);
        expect(toast.mock.calls.map((c) => c[1])).toEqual(["error", "error"]);
    });
});
