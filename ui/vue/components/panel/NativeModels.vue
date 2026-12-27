<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from "vue";
import { get, post } from "../../../api/client.js";
import { ENDPOINTS } from "../../../api/endpoints.js";

const props = defineProps<{ french: boolean; close: () => void }>();
const tr = (fr: string, en: string) => props.french ? fr : en;
const url = ENDPOINTS.SETTINGS_VECTOR_SEARCH;
const roles = ["vision", "caption"] as const;
const checks = {
    video: tr("Analyser les vidéos par images clés", "Analyse video keyframes"),
    tags: tr("Suggérer des tags sans modifier les miens", "Suggest tags without editing mine"),
    prompt: tr("Comparer la description au prompt d’origine", "Compare description to the original prompt"),
};
const prefs = reactive({ engine: "native", mode: "balanced", vision: "auto", caption: "auto",
    video: true, tags: true, prompt: false });
const data = ref<any>();
const busy = ref(false);
const message = ref("");
const dirty = computed(() => data.value && Object.entries(prefs).some(([k, v]) => v !== data.value.prefs[k]));
let timer: ReturnType<typeof setTimeout>;
let disposed = false;

function options(role: typeof roles[number]): string[] {
    return data.value?.models?.[role] || [];
}
function missing(role: typeof roles[number]) {
    const value = prefs[role];
    return !["auto", "off"].includes(value) && !options(role).includes(value);
}
function modelOptions(role: typeof roles[number]) {
    const rows = [
        { label: tr("Automatique", "Automatic"), value: "auto" },
        { label: tr("D\u00e9sactiv\u00e9", "Off"), value: "off" },
    ];
    if (missing(role)) rows.push({ label: prefs[role] + tr(" (absent)", " (missing)"), value: prefs[role] });
    return rows.concat(options(role).map(value => ({ label: value, value })));
}
const engines = [
    { label: "ComfyUI (local)", value: "native" },
    { label: tr("Historique", "Legacy") + " (Hugging Face)", value: "legacy" },
];
const modes = [
    { label: tr("Rapide (similarit\u00e9 seule)", "Fast (similarity only)"), value: "fast" },
    { label: tr("\u00c9quilibr\u00e9", "Balanced"), value: "balanced" },
    { label: tr("Qualit\u00e9 (descriptions d\u00e9taill\u00e9es)", "Quality (detailed descriptions)"), value: "quality" },
];
async function refresh(poll = false) {
    const response = await get(url + "?models=1", { cache: "no-store" });
    if (!response.ok) throw new Error(response.error || "API");
    data.value = response.data;
    if (!poll) Object.assign(prefs, response.data.prefs);
    if (response.data.test?.running && !disposed) {
        message.value = tr("Test en cours… Vous pouvez fermer cette fenêtre.", "Testing… You can close this window.");
        timer = setTimeout(() => void run("poll"), 2500);
    } else if (poll || response.data.test?.result) {
        message.value = Object.entries(response.data.test?.result || {}).map(([k, v]) =>
            k + " · " + (v === "skipped" ? tr("ignoré", "skipped") : String(v))).join("  /  ");
    }
}
async function run(action: "save" | "test" | "load" | "poll") {
    if (busy.value) return;
    busy.value = true;
    clearTimeout(timer);
    try {
        if (action === "save" || action === "test") {
            const response = await post(url, action === "save" ? { ai: { ...prefs } } : { ai_test: true });
            if (!response.ok) throw new Error(response.error || "API");
        }
        message.value = action === "save" ? tr("Réglages enregistrés", "Settings saved") : "";
        await refresh(action === "poll" || action === "test");
    } catch (error) {
        message.value = String(error);
    } finally {
        busy.value = false;
    }
}
onMounted(() => void run("load"));
onUnmounted(() => { disposed = true; clearTimeout(timer); });
</script>

<template>
    <header>
        <h2>{{ tr("Modèles IA", "AI models") }}</h2>
        <MButton type="button" :aria-label="tr('Fermer','Close')" @click="close">×</MButton>
    </header>
    <p>{{ tr("Réglages partagés par cette installation. Un modèle absent est ignoré.", "Shared by this installation. Missing models are skipped.") }}</p>
    <fieldset v-if="data" :disabled="busy || data.test?.running">
        <label>{{ tr("Moteur", "Engine") }}
            <MSelect v-model="prefs.engine" data-field="engine" :options="engines" option-label="label"
                    option-value="value" append-to="self" class="mjr-ai-select" :disabled="busy || data.test?.running" />
        </label>
        <template v-if="prefs.engine === 'native'">
            <label>{{ tr("Mode d’indexation", "Index mode") }}
                <MSelect v-model="prefs.mode" data-field="mode" :options="modes" option-label="label"
                    option-value="value" append-to="self" class="mjr-ai-select" :disabled="busy || data.test?.running" />
            </label>
            <label v-for="role in roles" :key="role">
                {{ role === "vision" ? tr("Similarité visuelle", "Visual similarity") : tr("Descriptions et tags", "Descriptions and tags") }}
                <MSelect v-model="prefs[role]" :data-field="role" :options="modelOptions(role)" option-label="label"
                    option-value="value" append-to="self" class="mjr-ai-select" :disabled="busy || data.test?.running" />
                <small v-if="!dirty && prefs[role] !== 'off'">{{ data.resolved[role] || tr("Indisponible · étape ignorée", "Unavailable · skipped") }}</small>
            </label>
            <label v-for="(label, key) in checks" :key="key" class="mjr-ai-check">
                <MCheckbox v-model="prefs[key]" binary class="mjr-checkbox" :name="key" />{{ label }}
            </label>
            <p v-if="!data.enabled">{{ tr("Activez la recherche IA dans les réglages Majoor.", "Enable AI search in Majoor settings.") }}</p>
            <p v-else-if="!data.caption_on_index && prefs.mode !== 'fast'">{{ tr("Pour générer les descriptions en lot, activez aussi les descriptions pendant l’indexation.", "For batch descriptions, also enable captions during indexing.") }}</p>
            <p>{{ tr("Choisissez un modèle multimodal Gemma 4 ou Qwen3-VL. Les encodeurs de diffusion ordinaires ne décrivent pas les images. Aucun téléchargement automatique.", "Choose a multimodal Gemma 4 or Qwen3-VL model. Ordinary diffusion encoders cannot caption images. No automatic downloads.") }}</p>
        </template>
        <p v-else>{{ tr("Réactive l’ancien index et les modèles externes. Des téléchargements sont possibles.", "Uses the original index and external models. May download weights.") }}</p>
    </fieldset>
    <output aria-live="polite">{{ message || data?.runtime?.last_error }}</output>
    <footer>
        <MButton :disabled="busy || data?.test?.running" @click="run('load')">{{ tr("Actualiser", "Refresh") }}</MButton>
        <MButton v-if="prefs.engine === 'native'" :disabled="!data?.enabled || dirty || busy || data?.test?.running" @click="run('test')">{{ tr("Tester", "Test models") }}</MButton>
        <MButton class="mjr-ai-save" :disabled="!data || busy || data?.test?.running" @click="run('save')">{{ tr("Enregistrer", "Save") }}</MButton>
    </footer>
</template>
