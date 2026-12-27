import { a as e, un as t, y as n } from "./client-B2Gv39nl.mjs";
import { C as r, D as i, E as a, H as o, J as s, K as c, M as l, O as u, P as d, Q as f, T as p, U as m, W as h, gt as g, j as _, k as v, ot as y, st as b } from "./mjr-primevue-C07IsEdU.mjs";
import { t as x } from "./createVueApp-hsUXPgym.mjs";
// ui/vue/components/panel/NativeModels.vue?vue&type=script&setup=true&lang.ts
var S = ["disabled"], C = { key: 0 }, w = { key: 0 }, T = { key: 1 }, E = { key: 1 }, D = { "aria-live": "polite" }, O = /* @__PURE__ */ d({
	__name: "NativeModels",
	props: {
		french: { type: Boolean },
		close: { type: Function }
	},
	setup(d) {
		let x = d, O = (e, t) => x.french ? e : t, k = t.SETTINGS_VECTOR_SEARCH, A = ["vision", "caption"], j = {
			video: O("Analyser les vidéos par images clés", "Analyse video keyframes"),
			tags: O("Suggérer des tags sans modifier les miens", "Suggest tags without editing mine"),
			prompt: O("Comparer la description au prompt d’origine", "Compare description to the original prompt")
		}, M = y({
			engine: "native",
			mode: "balanced",
			vision: "auto",
			caption: "auto",
			video: !0,
			tags: !0,
			prompt: !1
		}), N = b(), P = b(!1), F = b(""), I = p(() => N.value && Object.entries(M).some(([e, t]) => t !== N.value.prefs[e])), L, R = !1;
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
		async function W(t = !1) {
			let n = await e(k + "?models=1", { cache: "no-store" });
			if (!n.ok) throw Error(n.error || "API");
			N.value = n.data, t || Object.assign(M, n.data.prefs), n.data.test?.running && !R ? (F.value = O("Test en cours… Vous pouvez fermer cette fenêtre.", "Testing… You can close this window."), L = setTimeout(() => void G("poll"), 2500)) : (t || n.data.test?.result) && (F.value = Object.entries(n.data.test?.result || {}).map(([e, t]) => e + " · " + (t === "skipped" ? O("ignoré", "skipped") : String(t))).join("  /  "));
		}
		async function G(e) {
			if (!P.value) {
				P.value = !0, clearTimeout(L);
				try {
					if (e === "save" || e === "test") {
						let t = await n(k, e === "save" ? { ai: { ...M } } : { ai_test: !0 });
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
		return o(() => void G("load")), m(() => {
			R = !0, clearTimeout(L);
		}), (e, t) => {
			let n = s("MButton"), o = s("MSelect"), p = s("MCheckbox");
			return h(), v(r, null, [
				a("header", null, [a("h2", null, g(O("Modèles IA", "AI models")), 1), l(n, {
					type: "button",
					"aria-label": O("Fermer", "Close"),
					onClick: d.close
				}, {
					default: f(() => [...t[5] ||= [_("×", -1)]]),
					_: 1
				}, 8, ["aria-label", "onClick"])]),
				a("p", null, g(O("Réglages partagés par cette installation. Un modèle absent est ignoré.", "Shared by this installation. Missing models are skipped.")), 1),
				N.value ? (h(), v("fieldset", {
					key: 0,
					disabled: P.value || N.value.test?.running
				}, [a("label", null, [_(g(O("Moteur", "Engine")) + " ", 1), l(o, {
					modelValue: M.engine,
					"onUpdate:modelValue": t[0] ||= (e) => M.engine = e,
					"data-field": "engine",
					options: H,
					"option-label": "label",
					"option-value": "value",
					"append-to": "self",
					class: "mjr-ai-select",
					disabled: P.value || N.value.test?.running
				}, null, 8, ["modelValue", "disabled"])]), M.engine === "native" ? (h(), v(r, { key: 0 }, [
					a("label", null, [_(g(O("Mode d’indexation", "Index mode")) + " ", 1), l(o, {
						modelValue: M.mode,
						"onUpdate:modelValue": t[1] ||= (e) => M.mode = e,
						"data-field": "mode",
						options: U,
						"option-label": "label",
						"option-value": "value",
						"append-to": "self",
						class: "mjr-ai-select",
						disabled: P.value || N.value.test?.running
					}, null, 8, ["modelValue", "disabled"])]),
					(h(), v(r, null, c(A, (e) => a("label", { key: e }, [
						_(g(e === "vision" ? O("Similarité visuelle", "Visual similarity") : O("Descriptions et tags", "Descriptions and tags")) + " ", 1),
						l(o, {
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
						!I.value && M[e] !== "off" ? (h(), v("small", C, g(N.value.resolved[e] || O("Indisponible · étape ignorée", "Unavailable · skipped")), 1)) : u("", !0)
					])), 64)),
					(h(), v(r, null, c(j, (e, t) => a("label", {
						key: t,
						class: "mjr-ai-check"
					}, [l(p, {
						modelValue: M[t],
						"onUpdate:modelValue": (e) => M[t] = e,
						binary: "",
						class: "mjr-checkbox",
						name: t
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"name"
					]), _(g(e), 1)])), 64)),
					N.value.enabled ? !N.value.caption_on_index && M.mode !== "fast" ? (h(), v("p", T, g(O("Pour générer les descriptions en lot, activez aussi les descriptions pendant l’indexation.", "For batch descriptions, also enable captions during indexing.")), 1)) : u("", !0) : (h(), v("p", w, g(O("Activez la recherche IA dans les réglages Majoor.", "Enable AI search in Majoor settings.")), 1)),
					a("p", null, g(O("Choisissez un modèle multimodal Gemma 4 ou Qwen3-VL. Les encodeurs de diffusion ordinaires ne décrivent pas les images. Aucun téléchargement automatique.", "Choose a multimodal Gemma 4 or Qwen3-VL model. Ordinary diffusion encoders cannot caption images. No automatic downloads.")), 1)
				], 64)) : (h(), v("p", E, g(O("Réactive l’ancien index et les modèles externes. Des téléchargements sont possibles.", "Uses the original index and external models. May download weights.")), 1))], 8, S)) : u("", !0),
				a("output", D, g(F.value || N.value?.runtime?.last_error), 1),
				a("footer", null, [
					l(n, {
						disabled: P.value || N.value?.test?.running,
						onClick: t[2] ||= (e) => G("load")
					}, {
						default: f(() => [_(g(O("Actualiser", "Refresh")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					M.engine === "native" ? (h(), i(n, {
						key: 0,
						disabled: !N.value?.enabled || I.value || P.value || N.value?.test?.running,
						onClick: t[3] ||= (e) => G("test")
					}, {
						default: f(() => [_(g(O("Tester", "Test models")), 1)]),
						_: 1
					}, 8, ["disabled"])) : u("", !0),
					l(n, {
						class: "mjr-ai-save",
						disabled: !N.value || P.value || N.value?.test?.running,
						onClick: t[4] ||= (e) => G("save")
					}, {
						default: f(() => [_(g(O("Enregistrer", "Save")), 1)]),
						_: 1
					}, 8, ["disabled"])
				])
			], 64);
		};
	}
});
// ui/vue/openNativeModels.ts
function k(e, t) {
	let n = document.createElement("dialog");
	n.className = "mjr-ai-dialog", n.setAttribute("aria-label", e.textContent || "AI"), document.body.appendChild(n);
	let { app: r } = x(O, {
		french: t,
		close: () => n.close()
	});
	n.addEventListener("close", () => {
		r.unmount(), n.remove(), e.focus();
	}, { once: !0 }), r.mount(n), n.showModal();
}
export { k as openNativeModels };
