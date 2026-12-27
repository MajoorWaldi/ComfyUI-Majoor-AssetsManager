import { getCurrentLang } from "../i18n.js";

export function mountAISettings(container: HTMLElement) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mjr-ai-configure";
    const french = getCurrentLang().startsWith("fr");
    button.textContent = french ? "Configurer les modèles" : "Configure models";
    button.onclick = async (event) => {
        event.stopPropagation();
        button.disabled = true;
        try {
            const { openNativeModels } = await import("../../vue/openNativeModels.js");
            if (button.isConnected) openNativeModels(button, french);
        } catch (error) {
            console.error("[Majoor] AI settings", error);
            button.textContent = french ? "Réessayer" : "Retry";
        } finally {
            button.disabled = false;
        }
    };
    container.replaceChildren(button);
}
