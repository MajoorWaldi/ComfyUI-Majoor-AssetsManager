import { expect, test, type Page } from "@playwright/test";

async function openAssets(page: Page) {
    await page.goto("/");
    const tab = page.getByTestId("majoor-assets-tab-button");
    await expect(tab).toBeVisible({ timeout: 30_000 });
    await page.keyboard.press("Escape");
    const search = page.locator("#mjr-search-input");
    if (!(await search.isVisible())) await tab.click();
    await expect(search).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-mjr-theme-comfy", "1");
}

test("compact sidebar fits narrow and wide Comfy panels", async ({ page }, testInfo) => {
    await openAssets(page);
    const header = page.locator(".mjr-am-header:visible").first();
    for (const width of [280, 313, 380, 550]) {
        const dimensions = await header.evaluate((el, width) => {
            const panel = el.closest<HTMLElement>(".mjr-assets-manager")!;
            for (const key of ["min-width", "width", "max-width"]) {
                panel.style.setProperty(key, width + "px", "important");
            }
            return [el.clientWidth, el.scrollWidth];
        }, width);
        expect(dimensions).toEqual([width, width]);
        if (width === 313) await testInfo.attach("sidebar", {
            body: await header.screenshot(), contentType: "image/png",
        });
    }
});

test("indexed image opens in Studio and Escape restores selection and focus", async ({ page }) => {
    test.skip(process.env.MAJOOR_E2E_MEDIA !== "1", "Requires an indexed PNG fixture");
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    const list = page.waitForResponse(r => new URL(r.url()).pathname.endsWith("/mjr/am/list"));
    await openAssets(page);
    expect((await (await list).json()).ok).toBe(true);
    const card = page.locator(".mjr-asset-card:visible").first();
    const image = card.locator("img").first();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const filename = await image.getAttribute("alt");
    expect(filename).toBeTruthy();
    await card.dblclick();
    await expect(page.locator(".mjr-studio__filename")).toHaveText(filename!);
    const original = page.locator(".mjr-studio-stage__img").first();
    await expect.poll(() => original.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await expect(page.locator(".mjr-studio__header")).toBeHidden();
    await expect(card).toHaveClass(/is-selected/);
    await expect(card).toBeFocused();
    expect(errors).toEqual([]);
});

test("the Comfy command mounts the generated feed", async ({ page }) => {
    await openAssets(page);
    await page.evaluate(() => (window as any).app.extensionManager.command.execute("mjr.openGeneratedFeed"));
    await expect(page.locator(".mjr-vue-feed-root")).toBeVisible();
});

test("drop targets the existing LoadImage inside the active subgraph", async ({ page }) => {
    test.skip(process.env.MAJOOR_E2E_SUBGRAPH !== "1", "Requires disposable graph and input directories");
    await openAssets(page);
    const card = page.locator(".mjr-asset-card:visible").first();
    await expect(card).toBeVisible();
    const filename = await card.locator("img").first().getAttribute("alt");
    expect(filename).toBeTruthy();
    await page.evaluate(() => {
        const { app, LiteGraph } = window as any;
        const loader = LiteGraph.createNode("LoadImage");
        app.graph.add(loader);
        const { node } = app.graph.convertToSubgraph(new Set([loader]));
        app.canvas.openSubgraph(node.subgraph, node);
    });
    await page.waitForFunction(() => !!(window as any).app.canvas.graph._nodes.find(
        (n: any) => n.type === "LoadImage" && n.graph !== (window as any).app.graph,
    ));
    const stage = page.waitForResponse(r => r.url().endsWith("/mjr/am/stage-to-input"));
    await card.evaluate(async el => {
        const { canvas } = (window as any).app;
        const loader = canvas.graph._nodes.find((n: any) => n.type === "LoadImage");
        loader.widgets.find((w: any) => w.name === "image").value = "";
        canvas.centerOnNode(loader);
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const rect = canvas.canvas.getBoundingClientRect();
        const { offset, scale } = canvas.ds;
        const dataTransfer = new DataTransfer();
        const event = { bubbles: true, cancelable: true, dataTransfer };
        el.dispatchEvent(new DragEvent("dragstart", event));
        for (const type of ["dragover", "drop"]) {
            canvas.canvas.dispatchEvent(new DragEvent(type, {
                ...event,
                clientX: rect.left + (loader.pos[0] + loader.size[0] / 2 + offset[0]) * scale,
                clientY: rect.top + (loader.pos[1] + 35 + offset[1]) * scale,
            }));
        }
        el.dispatchEvent(new DragEvent("dragend", event));
    });
    const result = await (await stage).json();
    expect(result.ok).toBe(true);
    await expect.poll(() => page.evaluate(() => {
        const nodes = (window as any).app.canvas.graph._nodes;
        return [nodes.length, nodes[0].widgets.find((w: any) => w.name === "image").value];
    })).toEqual([1, expect.stringContaining(result.data.staged[0].name)]);
});
