import { ref, watch } from "vue";
import type { ObjectDirective } from "vue";
import { getComfyApi } from "../../app/comfyApiBridge.js";
import { activeProfile } from "../../api/profile.js";
import { MediaBlobCache } from "../../features/grid/MediaBlobCache.js";

function bindSource(src: string, apply: (url: string) => void) {
    if (!src || !src.startsWith("/mjr/am/")) {
        apply(src);
        return () => {};
    }
    const owner = activeProfile();
    if (!owner && !src.startsWith("/mjr/am/thumbnail?")) {
        // Keep Range streaming for unprofiled originals.
        apply(getComfyApi()?.apiURL?.(src) || src);
        return () => {};
    }
    const controller = new AbortController();
    let acquired = false;
    apply("");
    void MediaBlobCache.acquireUrl(src, { signal: controller.signal }).then((url: string | null) => {
        if (!url || owner !== activeProfile()) return;
        if (controller.signal.aborted) {
            MediaBlobCache.releaseUrl(src);
            return;
        }
        acquired = true;
        apply(url);
    });
    return () => {
        controller.abort();
        if (acquired && owner === activeProfile()) MediaBlobCache.releaseUrl(src);
    };
}

export function useProfileMedia(source: () => string) {
    const url = ref("");
    watch(source, (src, _, cleanup) => {
        cleanup(bindSource(src, value => { url.value = value; }));
    }, { immediate: true });
    return url;
}

const releases = new WeakMap<HTMLImageElement, () => void>();
function bindImage(el: HTMLImageElement, src: string) {
    releases.get(el)?.();
    releases.set(el, bindSource(src, value => {
        if (value) el.src = value;
        else el.removeAttribute("src");
    }));
}
export const vProfileImage: ObjectDirective<HTMLImageElement, string> = {
    mounted(el, binding) { bindImage(el, binding.value); },
    updated(el, binding) {
        if (binding.oldValue !== binding.value) bindImage(el, binding.value);
    },
    beforeUnmount(el) { releases.get(el)?.(); releases.delete(el); },
};
