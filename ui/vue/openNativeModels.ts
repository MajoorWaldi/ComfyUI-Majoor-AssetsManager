import { createMjrApp } from "./createVueApp.js";
import NativeModels from "./components/panel/NativeModels.vue";

export function openNativeModels(button: HTMLButtonElement, french: boolean) {
    const dialog = document.createElement("dialog");
    dialog.className = "mjr-ai-dialog";
    dialog.setAttribute("aria-label", button.textContent || "AI");
    document.body.appendChild(dialog);
    const { app } = createMjrApp(NativeModels, { french, close: () => dialog.close() });
    dialog.addEventListener("close", () => {
        app.unmount();
        dialog.remove();
        button.focus();
    }, { once: true });
    app.mount(dialog);
    dialog.showModal();
}
