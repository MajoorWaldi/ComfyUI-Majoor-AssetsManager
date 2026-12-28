import { t as e } from "./createVueApp-C3FdDUlD.mjs";
import { C as t, D as n, E as r, H as i, J as a, K as o, M as s, O as c, P as l, Q as u, T as d, U as f, W as p, gt as m, j as h, k as g, ot as _, st as v } from "./mjr-primevue-DsQqTbK4.mjs";
import { a as y, ln as b, y as x } from "./client-DC0Ns4U9.mjs";
// ui/vue/components/panel/NativeModels.vue?vue&type=script&setup=true&lang.ts
var S = ["disabled"], C = { key: 0 }, w = { key: 0 }, T = { key: 1 }, E = { key: 1 }, D = { "aria-live": "polite" }, O = /* @__PURE__ */ l({
	__name: "NativeModels",
	props: {
		french: { type: Boolean },
		close: { type: Function }
	},
	setup(e) {
		let l = e, O = (e, t) => l.french ? e : t, k = b.SETTINGS_VECTOR_SEARCH, A = ["vision", "caption"], j = {
			video: O("Analyser les vidéos par images clés", "Analyse video keyframes"),
			tags: O("Suggérer des tags sans modifier les miens", "Suggest tags without editing mine"),
			prompt: O("Comparer la description au prompt d’origine", "Compare description to the original prompt")
		}, M = _({
			engine: "native",
			mode: "balanced",
			vision: "auto",
			caption: "auto",
			video: !0,
			tags: !0,
			prompt: !1
		}), N = v(), P = v(!1), F = v(""), I = d(() => N.value && Object.entries(M).some(([e, t]) => t !== N.value.prefs[e])), L, R = !1;
		function z(e) {
			return N.value?.models?.[e] || [];
		}
		function B(e) {
			let t = M[e];
			return !["auto", "off"].includes(t) && !z(e).includes(t);
		}
		function V(e) {
			let t = [{
				label: O("Automatique", "Automatic"),
				value: "auto"
			}, {
				label: O("Désactivé", "Off"),
				value: "off"
			}];
			return B(e) && t.push({
				label: M[e] + O(" (absent)", " (missing)"),
				value: M[e]
			}), t.concat(z(e).map((e) => ({
				label: e,
				value: e
			})));
		}
		let H = [{
			label: "ComfyUI (local)",
			value: "native"
		}, {
			label: O("Historique", "Legacy") + " (Hugging Face)",
			value: "legacy"
		}], U = [
			{
				label: O("Rapide (similarité seule)", "Fast (similarity only)"),
				value: "fast"
			},
			{
				label: O("Équilibré", "Balanced"),
				value: "balanced"
			},
			{
				label: O("Qualité (descriptions détaillées)", "Quality (detailed descriptions)"),
				value: "quality"
			}
		];
		async function W(e = !1) {
			let t = await y(k + "?models=1", { cache: "no-store" });
			if (!t.ok) throw Error(t.error || "API");
			N.value = t.data, e || Object.assign(M, t.data.prefs), t.data.test?.running && !R ? (F.value = O("Test en cours… Vous pouvez fermer cette fenêtre.", "Testing… You can close this window."), L = setTimeout(() => void G("poll"), 2500)) : (e || t.data.test?.result) && (F.value = Object.entries(t.data.test?.result || {}).map(([e, t]) => e + " · " + (t === "skipped" ? O("ignoré", "skipped") : String(t))).join("  /  "));
		}
		async function G(e) {
			if (!P.value) {
				P.value = !0, clearTimeout(L);
				try {
					if (e === "save" || e === "test") {
						let t = await x(k, e === "save" ? { ai: { ...M } } : { ai_test: !0 });
						if (!t.ok) throw Error(t.error || "API");
					}
					F.value = e === "save" ? O("Réglages enregistrés", "Settings saved") : "", await W(e === "poll" || e === "test");
				} catch (e) {
					F.value = String(e);
				} finally {
					P.value = !1;
				}
			}
		}
		return i(() => void G("load")), f(() => {
			R = !0, clearTimeout(L);
		}), (i, l) => {
			let d = a("MButton"), f = a("MSelect"), _ = a("MCheckbox");
			return p(), g(t, null, [
				r("header", null, [r("h2", null, m(O("Modèles IA", "AI models")), 1), s(d, {
					type: "button",
					"aria-label": O("Fermer", "Close"),
					onClick: e.close
				}, {
					default: u(() => [...l[5] ||= [h("×", -1)]]),
					_: 1
				}, 8, ["aria-label", "onClick"])]),
				r("p", null, m(O("Réglages partagés par cette installation. Un modèle absent est ignoré.", "Shared by this installation. Missing models are skipped.")), 1),
				N.value ? (p(), g("fieldset", {
					key: 0,
					disabled: P.value || N.value.test?.running
				}, [r("label", null, [h(m(O("Moteur", "Engine")) + " ", 1), s(f, {
					modelValue: M.engine,
					"onUpdate:modelValue": l[0] ||= (e) => M.engine = e,
					"data-field": "engine",
					options: H,
					"option-label": "label",
					"option-value": "value",
					"append-to": "self",
					class: "mjr-ai-select",
					disabled: P.value || N.value.test?.running
				}, null, 8, ["modelValue", "disabled"])]), M.engine === "native" ? (p(), g(t, { key: 0 }, [
					r("label", null, [h(m(O("Mode d’indexation", "Index mode")) + " ", 1), s(f, {
						modelValue: M.mode,
						"onUpdate:modelValue": l[1] ||= (e) => M.mode = e,
						"data-field": "mode",
						options: U,
						"option-label": "label",
						"option-value": "value",
						"append-to": "self",
						class: "mjr-ai-select",
						disabled: P.value || N.value.test?.running
					}, null, 8, ["modelValue", "disabled"])]),
					(p(), g(t, null, o(A, (e) => r("label", { key: e }, [
						h(m(e === "vision" ? O("Similarité visuelle", "Visual similarity") : O("Descriptions et tags", "Descriptions and tags")) + " ", 1),
						s(f, {
							modelValue: M[e],
							"onUpdate:modelValue": (t) => M[e] = t,
							"data-field": e,
							options: V(e),
							"option-label": "label",
							"option-value": "value",
							"append-to": "self",
							class: "mjr-ai-select",
							disabled: P.value || N.value.test?.running
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"data-field",
							"options",
							"disabled"
						]),
						!I.value && M[e] !== "off" ? (p(), g("small", C, m(N.value.resolved[e] || O("Indisponible · étape ignorée", "Unavailable · skipped")), 1)) : c("", !0)
					])), 64)),
					(p(), g(t, null, o(j, (e, t) => r("label", {
						key: t,
						class: "mjr-ai-check"
					}, [s(_, {
						modelValue: M[t],
						"onUpdate:modelValue": (e) => M[t] = e,
						binary: "",
						class: "mjr-checkbox",
						name: t
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"name"
					]), h(m(e), 1)])), 64)),
					N.value.enabled ? !N.value.caption_on_index && M.mode !== "fast" ? (p(), g("p", T, m(O("Pour générer les descriptions en lot, activez aussi les descriptions pendant l’indexation.", "For batch descriptions, also enable captions during indexing.")), 1)) : c("", !0) : (p(), g("p", w, m(O("Activez la recherche IA dans les réglages Majoor.", "Enable AI search in Majoor settings.")), 1)),
					r("p", null, m(O("Choisissez un modèle multimodal Gemma 4 ou Qwen3-VL. Les encodeurs de diffusion ordinaires ne décrivent pas les images. Aucun téléchargement automatique.", "Choose a multimodal Gemma 4 or Qwen3-VL model. Ordinary diffusion encoders cannot caption images. No automatic downloads.")), 1)
				], 64)) : (p(), g("p", E, m(O("Réactive l’ancien index et les modèles externes. Des téléchargements sont possibles.", "Uses the original index and external models. May download weights.")), 1))], 8, S)) : c("", !0),
				r("output", D, m(F.value || N.value?.runtime?.last_error), 1),
				r("footer", null, [
					s(d, {
						disabled: P.value || N.value?.test?.running,
						onClick: l[2] ||= (e) => G("load")
					}, {
						default: u(() => [h(m(O("Actualiser", "Refresh")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					M.engine === "native" ? (p(), n(d, {
						key: 0,
						disabled: !N.value?.enabled || I.value || P.value || N.value?.test?.running,
						onClick: l[3] ||= (e) => G("test")
					}, {
						default: u(() => [h(m(O("Tester", "Test models")), 1)]),
						_: 1
					}, 8, ["disabled"])) : c("", !0),
					s(d, {
						class: "mjr-ai-save",
						disabled: !N.value || P.value || N.value?.test?.running,
						onClick: l[4] ||= (e) => G("save")
					}, {
						default: u(() => [h(m(O("Enregistrer", "Save")), 1)]),
						_: 1
					}, 8, ["disabled"])
				])
			], 64);
		};
	}
});
// ui/vue/openNativeModels.ts
function k(t, n) {
	let r = document.createElement("dialog");
	r.className = "mjr-ai-dialog", r.setAttribute("aria-label", t.textContent || "AI"), document.body.appendChild(r);
	let { app: i } = e(O, {
		french: n,
		close: () => r.close()
	});
	r.addEventListener("close", () => {
		i.unmount(), r.remove(), t.focus();
	}, { once: !0 }), i.mount(r), r.showModal();
}
export { k as openNativeModels };
