import { C as e, Dn as t, En as n, Fn as r, Gn as i, Gt as a, Lt as o, Nn as s, O as c, On as l, Rt as u, T as d, an as f, c as p, cn as m, ct as h, f as g, fr as _, h as v, ln as y, m as b, r as x, un as S, v as C, w, y as T } from "./client-D4e1ehEI.mjs";
import { t as E } from "./floatingViewerManager-RmLmFzhH.mjs";
import { A as D, N as O, a as k, d as A, i as ee, k as te, m as j, n as M, o as N, p as P, r as ne, t as re, v as ie, y as ae } from "./generationSectionState-DJgtADw0.mjs";
import { n as oe, t as se } from "./events-1iwo5blr.mjs";
import { $ as ce, B as le, C as F, D as ue, E as I, H as de, J as fe, K as L, M as R, O as z, P as pe, Q as B, S as me, T as V, V as he, W as H, X as U, b as ge, gt as W, ht as G, j as K, k as q, mt as _e, ot as ve, pt as J, st as Y, y as ye } from "./mjr-primevue-C07IsEdU.mjs";
import { n as X, r as be } from "./mjr-vue-vendor-D8RN6_Nj.mjs";
import { t as xe } from "./viewerOpenRequest-DXmC9c73.mjs";
// ui/features/status/AssetStatusDotTheme.ts
function Se(e) {
	return String(e || "").trim().toLowerCase();
}
function Ce({ dot: e = null, asset: t = null, scope: n = "" } = {}) {
	let r = Se(n);
	if (r) return r === "custom";
	let i = Se(t?.type || t?.scope);
	if (i) return i === "custom";
	try {
		let t = Se(e?.closest?.(".mjr-grid")?.dataset?.mjrScope);
		if (t) return t === "custom";
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}
function we(e, t = {}) {
	let n = Se(e);
	return Ce(t) ? n === "pending" || n === "info" ? "var(--mjr-browser-status-info, #4DB6AC)" : n === "success" ? "var(--mjr-browser-status-success, #2E7D32)" : n === "warning" ? "var(--mjr-browser-status-warning, #FFB74D)" : n === "error" ? "var(--mjr-browser-status-error, #EF5350)" : "var(--mjr-browser-status-neutral, #90A4AE)" : n === "pending" || n === "info" ? "var(--mjr-status-info, #64B5F6)" : n === "success" ? "var(--mjr-status-success, #4CAF50)" : n === "warning" ? "var(--mjr-status-warning, #FFA726)" : n === "error" ? "var(--mjr-status-error, #f44336)" : "var(--mjr-status-neutral, #666)";
}
// ui/stores/useRuntimeStore.ts
var Te = X("mjr-runtime", () => {
	let e = Y(null), t = Y(null), n = Y(!1), r = Y(0), i = Y(null), a = Y(null), o = Y(null), s = Y(null), c = Y(null), l = Y([]), u = V(() => !!i.value), d = V(() => {
		let e = s.value, t = c.value;
		return !t || t <= 0 || e == null ? 0 : Math.round(e / t * 100);
	});
	function f(t) {
		e.value = t;
	}
	function p(e) {
		t.value = e;
	}
	function m(e, t) {
		n.value = !!e, r.value = Math.max(0, Number(t || 0) || 0);
	}
	function h() {
		return {
			active: n.value,
			queueLength: r.value
		};
	}
	function g(e = {}) {
		e.active_prompt_id !== void 0 && (i.value = e.active_prompt_id), e.queue_remaining !== void 0 && (a.value = e.queue_remaining), e.progress_node !== void 0 && (o.value = e.progress_node), e.progress_value !== void 0 && (s.value = e.progress_value), e.progress_max !== void 0 && (c.value = e.progress_max), e.cached_nodes !== void 0 && (l.value = e.cached_nodes ?? []);
	}
	function _() {
		i.value = null, a.value = null, o.value = null, s.value = null, c.value = null, l.value = [];
	}
	return {
		comfyApp: e,
		comfyApi: t,
		enrichmentActive: n,
		enrichmentQueueLength: r,
		activePromptId: i,
		queueRemaining: a,
		progressNode: o,
		progressValue: s,
		progressMax: c,
		cachedNodes: l,
		isExecuting: u,
		progressPercent: d,
		setComfyApp: f,
		setComfyApi: p,
		setEnrichmentState: m,
		getEnrichmentState: h,
		applyExecutionStatus: g,
		resetExecution: _
	};
});
// ui/stores/getOptionalRuntimeStore.ts
function Ee() {
	try {
		return be() ? Te() : null;
	} catch {
		return null;
	}
}
// ui/stores/runtimeEnrichmentState.ts
var De = Symbol.for("majoor.assets_manager.runtime_state");
function Oe() {
	return {
		api: null,
		assetsDeletedHandler: null,
		enrichmentActive: !1,
		enrichmentQueueLength: 0
	};
}
function ke() {
	try {
		let e = typeof globalThis < "u" ? globalThis : {};
		return e[De] && typeof e[De] == "object" || (e[De] = Oe()), e[De];
	} catch {
		return Oe();
	}
}
function Ae(e, t) {
	let n = Ee();
	if (n) {
		n.setEnrichmentState(e, t);
		return;
	}
	let r = ke();
	r.enrichmentActive = !!e, r.enrichmentQueueLength = Math.max(0, Number(t || 0) || 0);
}
function je() {
	let e = Ee();
	if (e) return e.getEnrichmentState();
	let t = ke();
	return {
		active: !!t.enrichmentActive,
		queueLength: Math.max(0, Number(t.enrichmentQueueLength || 0) || 0)
	};
}
// ui/components/Badges.ts
function Me({ ext: e = "", filename: t = "", count: n = 0, paths: r = [] } = {}) {
	let i = String(e || "").trim(), a = String(t || "").trim(), o = Math.max(0, Number(n) || 0), s = Array.isArray(r) ? r.map((e) => String(e || "").trim()).filter(Boolean) : [];
	if (o < 2) return `${i} file`;
	let c = [`${i}+ name collision in current view (${o})`];
	if (a && c.push(`Name: ${a}`), s.length) {
		c.push("Paths:");
		for (let e of s.slice(0, 4)) c.push(`- ${e}`);
		s.length > 4 && c.push(`- ... +${s.length - 4} more`);
	}
	return c.push("Click to select collisions in current view"), c.join("\n");
}
function Ne(e, t, n = null) {
	if (e) try {
		let r = e.dataset?.mjrExt || "", i = e.dataset?.mjrBadgeBg || "var(--mjr-badge-image, #607D8B)";
		e.textContent = String(r || "") + (t ? "+" : ""), e.title = t ? Me({
			ext: r,
			filename: n?.filename || "",
			count: n?.count,
			paths: n?.paths
		}) : `${r} file`, e.style.background = t ? "var(--mjr-badge-duplicate-alert, #ff1744)" : i, e.style.cursor = t ? "pointer" : "default";
	} catch (e) {
		console.debug?.(e);
	}
}
function Pe(e) {
	return e === !0 ? !0 : e === !1 ? !1 : e === 1 || e === "1" ? !0 : e === 0 || e === "0" ? !1 : null;
}
function Fe(e, t = []) {
	if (!e || typeof e != "object") return null;
	for (let n of t) if (e[n] != null) return e[n];
	return null;
}
function Ie(e) {
	return typeof e == "string" && e.trim().length > 0;
}
function Le(e) {
	if (Array.isArray(e)) return e.some((e) => String(e ?? "").trim().length > 0);
	if (e && typeof e == "object") return Object.keys(e).length > 0;
	if (typeof e != "string") return !1;
	let t = e.trim();
	if (!t || t === "[]" || t === "[ ]" || /^(null|none)$/i.test(t)) return !1;
	if (t.startsWith("[") && t.endsWith("]") || t.startsWith("{") && t.endsWith("}")) try {
		let e = JSON.parse(t);
		return Array.isArray(e) ? e.some((e) => String(e ?? "").trim().length > 0) : e && typeof e == "object" ? Object.keys(e).length > 0 : !!e;
	} catch (e) {
		console.debug?.(e);
	}
	return !0;
}
function Re(e) {
	let t = Fe(e, [
		"auto_tags",
		"autoTags",
		"ai_auto_tags",
		"aiAutoTags",
		"suggested_tags",
		"suggestedTags"
	]), n = Fe(e, [
		"enhanced_caption",
		"enhancedCaption",
		"enhanced_prompt",
		"enhancedPrompt",
		"ai_enhanced_prompt",
		"aiEnhancedPrompt"
	]), r = Pe(Fe(e, [
		"has_ai_auto_tags",
		"hasAiAutoTags",
		"ai_has_auto_tags",
		"aiHasAutoTags"
	])), i = Pe(Fe(e, [
		"has_ai_enhanced_caption",
		"hasAiEnhancedCaption",
		"ai_has_enhanced_caption",
		"aiHasEnhancedCaption"
	])), a = Pe(Fe(e, [
		"has_ai_vector",
		"hasAiVector",
		"has_vector_embedding",
		"hasVectorEmbedding",
		"vector_indexed",
		"vectorIndexed"
	])), o = Pe(Fe(e, [
		"has_ai_info",
		"hasAiInfo",
		"ai_indexed",
		"aiIndexed"
	])), s = r === !0 || r === null && Le(t), c = i === !0 || i === null && Ie(n), l = a === !0 || o === !0;
	return {
		hasAiInfo: o === !0 || s || c || l,
		hasAutoTags: s,
		hasEnhancedPrompt: c,
		hasVectorIndexed: l
	};
}
function ze(e) {
	let t = document.createElement("span");
	t.className = "mjr-workflow-dot mjr-asset-status-dot";
	let n = Pe(e?.has_workflow ?? e?.hasWorkflow), r = Pe(e?.has_generation_data ?? e?.hasGenerationData), i = je(), a = i.queueLength, o = i.active || a > 0, s = "Pending: parsing metadata...", c = n === !0 || r === !0, l = n === !1 || r === !1, u = n === null || r === null;
	n === !0 && r === !0 ? s = "Complete: workflow + generation data detected" : c ? s = n === !0 ? "Partial: workflow only (generation data missing)" : "Partial: generation data only (workflow missing)" : l && !c && !u ? s = "None: no workflow or generation data found" : u && (s = "Pending: metadata not parsed yet");
	let d = u ? "pending" : n === !0 && r === !0 ? "success" : c ? "warning" : "error";
	o && d !== "success" && (d = "pending", s = a > 0 ? `Pending: database metadata enrichment in progress (${a} queued)` : "Pending: database metadata enrichment in progress"), Be(t, d, s, { asset: e });
	let f = Re(e);
	if (f.hasAiInfo) {
		let e = [];
		f.hasVectorIndexed && e.push("vector indexed"), f.hasAutoTags && e.push("AI tag suggestions"), f.hasEnhancedPrompt && e.push("enhanced prompt"), t.textContent = "";
		let n = document.createElement("i");
		n.className = "pi pi-sparkles", n.setAttribute("aria-hidden", "true"), n.style.fontSize = "11px", n.style.lineHeight = "1", t.appendChild(n);
		try {
			t.dataset.mjrAi = "1";
		} catch (e) {
			console.debug?.(e);
		}
		t.title = `${s}\nAI: ${e.length ? e.join(", ") : "indexed"}\nClick to rescan this file`;
	} else {
		try {
			t.dataset.mjrAi = "0";
		} catch (e) {
			console.debug?.(e);
		}
		t.textContent = "●", t.title = `${s}\nClick to rescan this file`;
	}
	return t;
}
function Be(e, t, n = "", r = {}) {
	if (!e) return;
	let i = String(t || "").toLowerCase(), a = we(i, {
		dot: e,
		...r || {}
	});
	try {
		e.dataset.mjrStatus = i || "neutral";
	} catch (e) {
		console.debug?.(e);
	}
	if (e.style.cssText = `
        color: ${a};
        margin-left: 4px;
        font-size: 12px;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: color 0.25s ease, opacity 0.25s ease;
    `, n) try {
		e.title = String(n);
	} catch (e) {
		console.debug?.(e);
	}
}
function Ve(e) {
	let t = Math.max(0, Math.min(5, Number(e) || 0));
	if (t <= 0) return null;
	let n = document.createElement("div");
	n.className = "mjr-rating-badge", n.title = `Rating: ${t} star${t > 1 ? "s" : ""}`, n.style.cssText = "\n        position: absolute;\n        top: 6px;\n        right: 6px;\n        background: rgba(0, 0, 0, 0.55);\n        border: 1px solid rgba(255, 255, 255, 0.12);\n        padding: 2px 6px;\n        border-radius: 6px;\n        font-size: 13px;\n        letter-spacing: 1px;\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        pointer-events: none;\n        z-index: 10;\n        text-shadow: 0 2px 6px rgba(0,0,0,0.6);\n        box-shadow: 0 6px 18px rgba(0,0,0,0.25);\n    ";
	for (let e = 1; e <= t; e++) {
		let r = document.createElement("span");
		r.textContent = "★", r.style.color = "var(--mjr-rating-color, var(--mjr-star-active, #FFD45A))", r.style.marginRight = e < t ? "2px" : "0", n.appendChild(r);
	}
	return n;
}
function He(e) {
	if (Array.isArray(e)) return e.map((e) => String(e ?? "").trim()).filter(Boolean);
	if (typeof e == "string") {
		let t = e.trim();
		if (!t) return [];
		try {
			let e = JSON.parse(t);
			if (Array.isArray(e)) return e.map((e) => String(e ?? "").trim()).filter(Boolean);
		} catch {}
		return t.split(",").map((e) => e.trim()).filter(Boolean);
	}
	return [];
}
function Ue(e) {
	let t = Number(e) / 1e3;
	return t >= 60 ? "#FF9800" : t >= 30 ? "#FFC107" : t >= 10 ? "#8BC34A" : "#4CAF50";
}
function We(e) {
	let t = e / 1e3;
	if (t >= 60) {
		let e = (t / 60).toFixed(1);
		return {
			text: `${e}m`,
			title: `Generation time: ${e} minutes (${t.toFixed(1)}s)`
		};
	}
	let n = t.toFixed(1);
	return {
		text: `${n}s`,
		title: `Generation time: ${n} seconds`
	};
}
function Ge(e, { maxMs: t = 864e5 } = {}) {
	let n;
	if (e == null) return 0;
	if (typeof e == "string") {
		let t = e.trim().toLowerCase();
		if (!t) return 0;
		let r = t.match(/^(-?\d+(?:[.,]\d+)?)\s*(s|sec|secs|second|seconds)$/i);
		if (r) n = Number(r[1].replace(",", ".")) * 1e3;
		else {
			let e = t.match(/^(-?\d+(?:[.,]\d+)?)\s*(ms|msec|millisecond|milliseconds)$/i);
			n = Number(e ? e[1].replace(",", ".") : t.replace(",", "."));
		}
	} else n = Number(e);
	return !Number.isFinite(n) || n <= 0 || n >= Number(t) ? 0 : n;
}
function Ke(e) {
	let t = document.createElement("div");
	t.className = "mjr-tags-badge";
	let n = He(e);
	return n.length === 0 ? (t.style.display = "none", t) : (t.textContent = n.join(", "), t.title = `Tags: ${n.join(", ")}`, t.style.cssText = "\n        position: absolute;\n        bottom: 6px;\n        left: 6px;\n        padding: 3px 6px;\n        border-radius: 4px;\n        background: rgba(0,0,0,0.8);\n        color: var(--mjr-tag-color, #90CAF9);\n        font-size: 9px;\n        max-width: 80%;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        pointer-events: none;\n        z-index: 10;\n        box-shadow: 0 2px 4px rgba(0,0,0,0.3);\n    ", t);
}
// ui/features/contextmenu/gridContextMenuState.ts
function qe() {
	return {
		open: !1,
		x: 0,
		y: 0,
		items: [],
		title: ""
	};
}
var Z = ve({
	portalOwnerId: "",
	mountedPortalIds: [],
	main: qe(),
	submenu: qe(),
	tags: {
		open: !1,
		x: 0,
		y: 0,
		asset: null,
		assets: null,
		onChanged: null
	}
}), Je = 1;
function Ye(e) {
	e && (e.open = !1, e.x = 0, e.y = 0, e.items = [], e.title = "");
}
function Xe(e = "") {
	try {
		window.dispatchEvent(new CustomEvent("mjr-close-all-menus", { detail: { source: String(e || "") } }));
	} catch (e) {
		console.debug?.(e);
	}
}
function Ze() {
	let e = `mjr-grid-context-menu-portal-${Je++}`;
	return Z.mountedPortalIds.push(e), Z.portalOwnerId ||= e, e;
}
function Qe(e) {
	let t = Z.mountedPortalIds.filter((t) => t !== e);
	Z.mountedPortalIds.splice(0, Z.mountedPortalIds.length, ...t), Z.portalOwnerId === e && (Z.portalOwnerId = Z.mountedPortalIds[0] || "");
}
function $e(e) {
	return String(Z.portalOwnerId || "") === String(e || "");
}
function et({ x: e = 0, y: t = 0, items: n = [], title: r = "" } = {}) {
	Xe("grid"), at(), rt(), Z.main.open = !0, Z.main.x = Number(e) || 0, Z.main.y = Number(t) || 0, Z.main.items = Array.isArray(n) ? n.filter(Boolean) : [], Z.main.title = String(r || "");
}
function tt() {
	Ye(Z.main), rt();
}
function nt({ x: e = 0, y: t = 0, items: n = [], title: r = "" } = {}) {
	Z.submenu.open = !0, Z.submenu.x = Number(e) || 0, Z.submenu.y = Number(t) || 0, Z.submenu.items = Array.isArray(n) ? n.filter(Boolean) : [], Z.submenu.title = String(r || "");
}
function rt() {
	Ye(Z.submenu);
}
function it({ x: e = 0, y: t = 0, asset: n = null, assets: r = null, onChanged: i = null } = {}) {
	tt();
	let a = Array.isArray(r) && r.length > 1 ? r : null;
	Z.tags.open = !!(n || a), Z.tags.x = Number(e) || 0, Z.tags.y = Number(t) || 0, Z.tags.asset = a ? a[0] || null : n || null, Z.tags.assets = a, Z.tags.onChanged = typeof i == "function" ? i : null;
}
function at() {
	Z.tags.open = !1, Z.tags.x = 0, Z.tags.y = 0, Z.tags.asset = null, Z.tags.assets = null, Z.tags.onChanged = null;
}
function ot() {
	tt(), at();
}
// ui/features/dnd/utils/constants.ts
var st = "application/x-mjr-asset", ct = "application/x-mjr-assets", lt = "application/x-comfy-asset-info", ut = /* @__PURE__ */ new Set([
	".png",
	".jpg",
	".jpeg",
	".webp",
	".gif",
	".bmp",
	".tif",
	".tiff",
	".avif",
	".jxl"
]), dt = /* @__PURE__ */ new Set([
	".mp4",
	".mov",
	".mkv",
	".webm",
	".avi",
	".m4v"
]), ft = /* @__PURE__ */ new Set([
	".wav",
	".mp3",
	".flac",
	".ogg",
	".m4a",
	".aac",
	".opus"
]), Q = /* @__PURE__ */ new Set([
	".obj",
	".fbx",
	".glb",
	".gltf",
	".stl",
	".ply",
	".splat",
	".ksplat",
	".spz"
]), pt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && ut.has(e.slice(t).toLowerCase());
}, mt = (e) => e ? String(e.kind || "").toLowerCase() === "image" || pt(e.filename) : !1, ht = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && dt.has(e.slice(t).toLowerCase());
}, gt = (e) => e ? String(e.kind || "").toLowerCase() === "video" || ht(e.filename) : !1, _t = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && ft.has(e.slice(t).toLowerCase());
}, vt = (e) => e ? String(e.kind || "").toLowerCase() === "audio" || _t(e.filename) : !1, yt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && Q.has(e.slice(t).toLowerCase());
}, bt = (e) => e ? String(e.kind || "").toLowerCase() === "model3d" || yt(e.filename) : !1, xt = (e) => mt(e) || gt(e) || vt(e) || bt(e) || String(e?.kind || "").toLowerCase() === "workflow", St = {
	mp4: "video/mp4",
	mov: "video/quicktime",
	webm: "video/webm",
	mkv: "video/x-matroska",
	glb: "model/gltf-binary",
	gltf: "model/gltf+json",
	obj: "model/obj",
	stl: "model/stl",
	ply: "application/ply"
}, Ct = (e) => St[String(e || "").split(".").pop()?.toLowerCase()] ?? "application/octet-stream", wt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : dt.has(`.${r}`) : !1;
}, Tt = (e, t, n) => {
	if (!e || e.type !== "combo" || !e.options) return !1;
	let r = Array.isArray(e.options.values) && e.options.values || e.options.values && Array.isArray(e.options.values.values) && e.options.values.values || null;
	return Array.isArray(r) ? r.some((e) => n(typeof e == "string" ? e : e?.content ?? e?.value ?? e?.text, t)) : !1;
}, Et = (e, t) => Tt(e, t, wt), Dt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : ut.has(`.${r}`) : !1;
}, Ot = (e, t) => Tt(e, t, Dt), kt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : ft.has(`.${r}`) : !1;
}, At = (e, t) => Tt(e, t, kt), jt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : Q.has(`.${r}`) : !1;
}, Mt = (e, t) => Tt(e, t, jt), Nt = /* @__PURE__ */ new WeakMap(), Pt = (e) => {
	if (!e || typeof e != "object") return {
		node: null,
		prev: null
	};
	let t = Nt.get(e);
	return t || (t = {
		node: null,
		prev: null
	}, Nt.set(e, t)), t;
}, Ft = (e, t, n) => {
	let r = e?.canvas?.canvas || document.querySelector("canvas"), i = e?.canvas?.subgraph ?? e?.canvas?.graph ?? e?.graph ?? null, a = e?.canvas?.ds;
	if (!r || !i || !a) return null;
	let o = r.getBoundingClientRect();
	if (t < o.left || t > o.right || n < o.top || n > o.bottom) return null;
	let s = Number(a.scale) || 1, c = a.offset || [0, 0], l = Number(c?.[0] ?? c?.x) || 0, u = Number(c?.[1] ?? c?.y) || 0, d = (t - o.left) / s - l, f = (n - o.top) / s - u;
	if (typeof i.getNodeOnPos == "function") return i.getNodeOnPos(d, f);
	let p = i._nodes || [];
	for (let e = p.length - 1; e >= 0; e--) {
		let t = p[e];
		if (!t?.pos || !t?.size) continue;
		let n = t.size[0], r = t.size[1];
		if (t.flags && t.flags.collapsed && (r = 30), d >= t.pos[0] && f >= t.pos[1] && d <= t.pos[0] + n && f <= t.pos[1] + r) return t;
	}
	return null;
}, It = (e, t, n) => {
	let r = Pt(e);
	t && r.node !== t && (Lt(e, n), r.node = t, r.prev = {
		color: t.color,
		bgcolor: t.bgcolor
	}, t.bgcolor = "#3355ff", t.color = "#a9c4ff", n(e));
}, Lt = (e, t) => {
	let n = Pt(e);
	if (n.node) {
		try {
			n.prev && (n.node.color = n.prev.color, n.node.bgcolor = n.prev.bgcolor);
		} catch (e) {
			console.debug?.(e);
		}
		n.node = null, n.prev = null, t(e);
	}
}, Rt = (e, t) => {
	if (!e || e.type !== "combo" || !e.options) return;
	let n = e.options.values, r = e.options;
	if (typeof n != "function") {
		if (!Array.isArray(n)) {
			if (n && typeof n == "object" && Array.isArray(n.values)) r = n, n = n.values;
			else return;
		}
		n.some((e) => typeof e == "string" ? e === t : (e?.content ?? e?.value ?? e?.text) === t) || (n.length === 0 || typeof n[0] == "string" ? n.unshift(t) : n.unshift({
			content: t,
			text: t,
			value: t
		}), r.values = n);
	}
}, zt = /* @__PURE__ */ new Set([
	"number",
	"int",
	"float",
	"boolean",
	"toggle",
	"checkbox",
	"button",
	"hidden"
]), Bt = [
	"output",
	"save",
	"export",
	"folder",
	"dir"
], Vt = ["file", "path"], Ht = [
	"path",
	"file",
	"input",
	"src",
	"source"
], Ut = (e, t, n) => {
	let r = e?.widgets;
	if (!Array.isArray(r) || !r.length) return null;
	let i = String(t || "").toLowerCase().replace(/^\./, ""), a = String(e?.type || "").toLowerCase(), o = n.knownNodeIncludes.some((e) => a.includes(e)), s = [];
	for (let e of r) {
		if (!e) continue;
		let t = String(e?.type || "").toLowerCase(), r = e?.value;
		if (zt.has(t) || typeof r == "number" || typeof r == "boolean") continue;
		let a = t === "text" || t === "string" || t === "combo", c = typeof e?.callback == "function" && typeof r == "string";
		if (!a && !c) continue;
		let l = String(e?.name || e?.label || "").toLowerCase().trim(), u = 0;
		n.exactNames.has(l) && (u += 100), l === "file" && o && t === "combo" && n.comboChecker(e, i) && (u += 100);
		let d = n.mediaTerms.some((e) => l.includes(e)), f = Ht.some((e) => l.includes(e));
		d && f && (u += 80), Vt.some((e) => l.includes(e)) && (u += 35);
		for (let { terms: e, score: t } of n.extraTerms) e.some((e) => l.includes(e)) && (u += t);
		Bt.some((e) => l.includes(e)) && (u -= 90), n.exactSingleNames.has(l) && (typeof r == "string" && r.trim() === "" || n.looksLikeFn(r, i) ? u += 25 : u -= 10), o && (u += 15);
		let p = typeof r == "string" && r.trim() === "";
		p && (u += 3), t === "combo" && n.comboChecker(e, i) && (u += 12), s.push({
			w: e,
			score: u,
			emptyValue: p,
			combo: t === "combo"
		});
	}
	if (!s.length) return null;
	s.sort((e, t) => t.score === e.score ? t.emptyValue === e.emptyValue ? t.combo === e.combo ? 0 : t.combo ? 1 : -1 : t.emptyValue ? 1 : -1 : t.score - e.score);
	let c = s[0];
	if (!c || c.score < 20) return null;
	try {
		c.w[n.scoreKey] = c.score;
	} catch (e) {
		console.debug?.(e);
	}
	return c.w;
}, Wt = {
	exactNames: /* @__PURE__ */ new Set([
		"video_path",
		"input_video",
		"source_video",
		"video",
		"driven_video",
		"footage",
		"input_path",
		"directory",
		"folder_path",
		"folder",
		"path",
		"video_directory"
	]),
	knownNodeIncludes: [
		"loadvideo",
		"vhs_loadvideo",
		"videoloader",
		"sadtalker",
		"wav2lip",
		"reactor",
		"multiimageloader",
		"ltxdirector",
		"ltxsequencer",
		"ltxkeyframer"
	],
	mediaTerms: [
		"video",
		"footage",
		"clip",
		"movie"
	],
	extraTerms: [{
		terms: [
			"media",
			"clip",
			"footage",
			"drive"
		],
		score: 45
	}],
	exactSingleNames: /* @__PURE__ */ new Set(["video"]),
	looksLikeFn: wt,
	comboChecker: Et,
	scoreKey: "__mjrVideoPickScore"
}, Gt = {
	exactNames: /* @__PURE__ */ new Set([
		"image",
		"image_path",
		"input_image",
		"source_image",
		"ref_image",
		"pose_image",
		"hint_image",
		"target_image",
		"ipadapter_image",
		"input_path",
		"directory",
		"folder_path",
		"folder",
		"path",
		"image_directory"
	]),
	knownNodeIncludes: [
		"loadimage",
		"loadimagemask",
		"imageloader",
		"reactor",
		"roop",
		"ipadapter",
		"controlnet",
		"instantid",
		"pulid",
		"multiimageloader",
		"ltxdirector",
		"ltxsequencer",
		"ltxkeyframer"
	],
	mediaTerms: [
		"image",
		"img",
		"mask",
		"frame",
		"photo",
		"picture",
		"face",
		"ipadapter"
	],
	extraTerms: [{
		terms: [
			"media",
			"source",
			"first",
			"last",
			"target",
			"reference"
		],
		score: 35
	}],
	exactSingleNames: /* @__PURE__ */ new Set(["image", "face"]),
	looksLikeFn: Dt,
	comboChecker: Ot,
	scoreKey: "__mjrImagePickScore"
}, Kt = {
	exactNames: /* @__PURE__ */ new Set([
		"audio_path",
		"input_audio",
		"source_audio",
		"audio",
		"driven_audio",
		"voice",
		"bgm",
		"soundtrack",
		"input_path",
		"directory",
		"folder_path",
		"folder",
		"path",
		"audio_directory"
	]),
	knownNodeIncludes: [
		"loadaudio",
		"vhs_loadaudioupload",
		"vhs_loadaudio",
		"audioloader",
		"inputaudio",
		"sadtalker",
		"wav2lip",
		"multiimageloader",
		"ltxdirector",
		"ltxsequencer",
		"ltxkeyframer"
	],
	mediaTerms: [
		"audio",
		"sound",
		"music",
		"voice",
		"speech",
		"wav",
		"mp3"
	],
	extraTerms: [{
		terms: [
			"media",
			"track",
			"drive"
		],
		score: 45
	}],
	exactSingleNames: /* @__PURE__ */ new Set(["audio", "voice"]),
	looksLikeFn: kt,
	comboChecker: At,
	scoreKey: "__mjrAudioPickScore"
}, qt = {
	exactNames: /* @__PURE__ */ new Set([
		"model_path",
		"input_model",
		"source_model",
		"mesh_path",
		"input_mesh",
		"geometry_path",
		"scene_path",
		"point_cloud_path",
		"splat_path",
		"model",
		"mesh",
		"geometry",
		"input_path",
		"directory",
		"folder_path",
		"folder",
		"path",
		"model_directory"
	]),
	knownNodeIncludes: [
		"load3d",
		"loadmodel",
		"loadmesh",
		"loadobj",
		"loadgltf",
		"loadglb",
		"loadstl",
		"loadply",
		"pointcloud",
		"meshloader",
		"modelloader",
		"tripo3d",
		"unique3d",
		"multiimageloader",
		"ltxdirector",
		"ltxsequencer",
		"ltxkeyframer"
	],
	mediaTerms: [
		"model",
		"mesh",
		"geometry",
		"scene",
		"object",
		"point",
		"cloud",
		"splat"
	],
	extraTerms: [{
		terms: ["asset", "resource"],
		score: 30
	}],
	exactSingleNames: /* @__PURE__ */ new Set([
		"model",
		"mesh",
		"geometry"
	]),
	looksLikeFn: jt,
	comboChecker: Mt,
	scoreKey: "__mjrModel3DPickScore"
}, Jt = (e, t, n) => {
	let r = String(t?.kind || "").toLowerCase();
	return Ut(e, n, r === "model3d" ? qt : r === "audio" ? Kt : r === "image" ? Gt : Wt);
}, Yt = (e, t, n, r) => {
	if (!t || !t.inputs || !t.inputs.length) return null;
	let i = e?.canvas?.canvas || document.querySelector("canvas"), a = e?.canvas?.ds;
	if (!i || !a) return null;
	let o = i.getBoundingClientRect(), s = Number(a.scale) || 1, c = a.offset || [0, 0], l = Number(c?.[0] ?? c?.x) || 0, u = Number(c?.[1] ?? c?.y) || 0, d = (n - o.left) / s - l, f = (r - o.top) / s - u, p = t.pos[0], m = t.pos[1], h = t.constructor.title_height || 30;
	for (let e = 0; e < t.inputs.length; e++) {
		let n = t.inputs[e], r = m + h + e * 20 + 10, i = d - p, a = f - r;
		if (Math.abs(i) <= 18 && Math.abs(a) <= 12) return {
			index: e,
			input: n
		};
	}
	return null;
}, Xt = (e) => {
	let t = e?.canvas?.canvas || document.querySelector("canvas");
	return t ? t.getBoundingClientRect() : null;
}, Zt = (e, t) => {
	let n = Xt(e);
	if (!n) return !1;
	let r = t.clientX, i = t.clientY;
	return r >= n.left && r <= n.right && i >= n.top && i <= n.bottom;
}, Qt = (e) => {
	try {
		e?.graph?.setDirtyCanvas?.(!0, !0);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e?.canvas?.setDirty?.(!0, !0);
	} catch (e) {
		console.debug?.(e);
	}
}, $t = (e) => {
	let t = String(e?.filename || ""), n = t.lastIndexOf(".");
	return n >= 0 ? t.slice(n).toLowerCase() : "";
}, en = (e) => {
	let t = String(e?.kind || "").toLowerCase(), n = $t(e);
	return t === "image" || ut.has(n) ? ["LoadImage"] : t === "video" || dt.has(n) ? [
		"LoadVideo",
		"VHS_LoadVideo",
		"VideoLoader"
	] : t === "audio" || ft.has(n) ? [
		"LoadAudio",
		"VHS_LoadAudioUpload",
		"VHS_LoadAudio",
		"AudioLoader"
	] : t === "model3d" || Q.has(n) ? [
		"Load3D",
		"LoadModel",
		"LoadMesh",
		"LoadGLB",
		"LoadOBJ",
		"LoadSTL",
		"LoadPLY"
	] : [];
}, tn = (e, t) => {
	if (e) {
		e.type === "combo" && Rt(e, t), e.value = t;
		try {
			e.callback?.(e.value);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			typeof e.onchange == "function" && e.onchange(t);
		} catch (e) {
			console.debug?.(e);
		}
	}
}, nn = (e) => {
	let t = e?.canvas?.canvas || document.querySelector("canvas"), n = t?.getBoundingClientRect?.(), r = n ? Number(n.width || n.right - n.left) : 0, i = n ? Number(n.height || n.bottom - n.top) : 0, a = Number(r || t?.width || 800), o = Number(i || t?.height || 600);
	if (!n) return [Math.max(0, a / 2), Math.max(0, o / 2)];
	let s = n && Number(n.left) || 0, c = n && Number(n.top) || 0;
	return rn(e, s + Math.max(0, a / 2), c + Math.max(0, o / 2));
}, rn = (e, t, n) => {
	let r = (e?.canvas?.canvas || document.querySelector("canvas"))?.getBoundingClientRect?.(), i = e?.canvas?.ds || {}, a = Number(i.scale) || 1, o = i.offset || [0, 0], s = Number(o?.[0] ?? o?.x) || 0, c = Number(o?.[1] ?? o?.y) || 0;
	return !r || !Number.isFinite(Number(t)) || !Number.isFinite(Number(n)) ? nn(e) : [(Number(t) - r.left) / a - s, (Number(n) - r.top) / a - c];
}, an = (e, t = null) => {
	if (Number.isFinite(Number(t?.clientX)) && Number.isFinite(Number(t?.clientY))) return rn(e, t.clientX, t.clientY);
	try {
		let n = e?.canvas?.convertEventToCanvasOffset?.(t);
		if (Array.isArray(n)) return [Number(n[0]) || 0, Number(n[1]) || 0];
	} catch (e) {
		console.debug?.(e);
	}
	return rn(e, t?.clientX, t?.clientY);
}, on = ({ app: e, payload: t, relativePath: n, event: i = null, droppedExt: a = "", position: o = null }) => {
	let s = e?.canvas?.subgraph ?? e?.canvas?.graph ?? e?.graph ?? null;
	if (!s || typeof s.add != "function") return !1;
	let c = null;
	for (let n of en(t)) try {
		if (c = r(n, e), c) break;
	} catch (e) {
		console.debug?.(e);
	}
	if (!c) return !1;
	c.pos = Array.isArray(o) ? [Number(o[0]) || 0, Number(o[1]) || 0] : an(e, i), s.add(c);
	let l = Jt(c, t, a);
	return l && tn(l, n), Qt(e), !0;
}, sn = ({ app: e, items: t = [], event: n = null, gap: r = 90 }) => {
	let i = Array.isArray(t) ? t.filter(Boolean) : [];
	if (!i.length) return 0;
	let a = an(e, n), o = 0;
	for (let t of i) on({
		app: e,
		payload: t.payload,
		relativePath: t.relativePath,
		event: n,
		droppedExt: t.droppedExt,
		position: [a[0] + o * Number(r || 90), a[1]]
	}) && (o += 1);
	return o;
}, cn = tn, ln = ({ app: e, payload: t, relativePath: n, targetNode: i, inputSlotIndex: a, event: o = null }) => {
	let s = e?.canvas?.subgraph ?? e?.canvas?.graph ?? e?.graph ?? null;
	if (!s || typeof s.add != "function" || !i) return !1;
	let c = null;
	for (let n of en(t)) try {
		if (c = r(n, e), c) break;
	} catch (e) {
		console.debug?.(e);
	}
	if (!c) return !1;
	let l = Number(i.pos[0]) || 0, u = Number(i.pos[1]) || 0, d = Array.isArray(c.size) && Number(c.size[0]) || 220;
	c.pos = [l - d - 60, u + Number(a) * 20], s.add(c);
	let f = $t(t), p = Jt(c, t, f);
	p && tn(p, n);
	try {
		c.connect(0, i, a);
	} catch (e) {
		console.debug?.(e);
	}
	return Qt(e), !0;
}, un = async ({ post: e, endpoint: n, payload: r, index: i = !0, purpose: a = null }) => {
	let o = {
		index: !!i,
		files: [{
			filename: r.filename,
			subfolder: r.subfolder || "",
			dest_subfolder: "",
			type: r.type || "output",
			root_id: t(r) || void 0
		}]
	};
	return a && (o.purpose = a), e(n, o);
}, dn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => {
	let a = await un({
		post: e,
		endpoint: t,
		payload: n,
		index: r,
		purpose: i
	});
	if (!a?.ok) return console.warn("Majoor: stage-to-input failed", a?.error || a), null;
	let o = Array.isArray(a.data?.staged) ? a.data.staged[0] : null;
	return o ? {
		relativePath: (o?.subfolder ? `${o.subfolder}/${o.name}` : o?.name) || null,
		absPath: o?.path || null,
		name: o?.name || null,
		subfolder: o?.subfolder || ""
	} : null;
}, fn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => (await dn({
	post: e,
	endpoint: t,
	payload: n,
	index: r,
	purpose: i
}))?.relativePath || null, $ = ve({
	open: !1,
	mode: "workflow",
	title: "",
	sourceAsset: null,
	workflow: null,
	items: [],
	resolve: null
});
function pn({ title: e = "Select workflow", sourceAsset: t = null } = {}) {
	return hn(null), $.open = !0, $.mode = "workflow", $.title = String(e || "Select workflow"), $.sourceAsset = t || null, $.workflow = null, $.items = [], new Promise((e) => {
		$.resolve = e;
	});
}
function mn({ title: e = "Select asset", workflow: t = null, items: n = [] } = {}) {
	return hn(null), $.open = !0, $.mode = "asset", $.title = String(e || "Select asset"), $.sourceAsset = null, $.workflow = t || null, $.items = Array.isArray(n) ? n.filter(Boolean) : [], new Promise((e) => {
		$.resolve = e;
	});
}
function hn(e = null) {
	let t = $.resolve;
	if ($.open = !1, $.mode = "workflow", $.title = "", $.sourceAsset = null, $.workflow = null, $.items = [], $.resolve = null, typeof t == "function") try {
		t(e || null);
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/grid/MediaBlobCache.ts
var gn = "__MJR_MEDIA_BLOB_CACHE__", _n = 384, vn = 3e5, yn = 3e4, bn = 15e3, xn = 6, Sn = 192, Cn = 3;
function wn() {
	let e = /* @__PURE__ */ new Map(), t = null, n = 0, r = [];
	function i() {
		try {
			let e = typeof navigator < "u" ? navigator : null, t = Number(e?.deviceMemory || 0) || 0;
			if (t > 0 && t <= 4 || e?.connection?.saveData === !0) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		return !1;
	}
	function a() {
		return i() ? Sn : _n;
	}
	function o() {
		return i() ? Cn : xn;
	}
	async function s(e) {
		n >= o() && await new Promise((e) => r.push(e)), n += 1;
		try {
			return await e();
		} finally {
			n = Math.max(0, n - 1);
			let e = r.shift();
			e && e();
		}
	}
	function c() {
		t ||= setInterval(l, bn);
	}
	function l() {
		try {
			let t = Date.now();
			for (let [n, r] of e) r.refcount <= 0 && t >= r.expiresAt && (u(r), e.delete(n));
		} catch (e) {
			console.debug?.(e);
		}
	}
	function u(e) {
		try {
			e?.blobUrl?.startsWith("blob:") && URL.revokeObjectURL(e.blobUrl);
		} catch (e) {
			console.debug?.(e);
		}
	}
	function d() {
		let t = null, n = Infinity;
		for (let [r, i] of e) i.refcount > 0 || i.expiresAt < n && (n = i.expiresAt, t = r);
		t && (u(e.get(t)), e.delete(t));
	}
	function f(e, t = vn) {
		e.expiresAt = Date.now() + t;
	}
	function p() {
		for (; e.size > a();) {
			let t = e.size;
			if (d(), e.size === t) break;
		}
	}
	let h = "";
	function g(e) {
		h !== m() && (S(), h = m());
		try {
			return String(e || "").trim();
		} catch {
			return "";
		}
	}
	function _(t) {
		try {
			let n = g(t);
			if (!n) return;
			let r = e.get(n);
			r ? (r.hasError = !0, f(r)) : (e.size >= a() && d(), e.set(n, {
				blobUrl: null,
				refcount: 0,
				expiresAt: Date.now() + yn,
				hasError: !0
			}), p(), c());
		} catch (e) {
			console.debug?.(e);
		}
	}
	function v(t) {
		try {
			let n = g(t);
			return n ? !!e.get(n)?.hasError : !1;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	async function b(t, n = {}) {
		try {
			let r = g(t);
			if (!r) return null;
			let i = h, o = n?.signal || null;
			if (o?.aborted) return null;
			let l = e.get(r);
			if (l?.hasError) return null;
			if (l?.blobUrl) return l.refcount += 1, f(l), l.blobUrl;
			let u = await s(async () => {
				if (o?.aborted || m() !== i) return null;
				let e = await y(t, {
					credentials: "same-origin",
					...o ? { signal: o } : {}
				});
				return o?.aborted || m() !== i ? null : e.ok ? e.blob() : (_(t), null);
			});
			if (!u || o?.aborted || m() !== i) return null;
			let v = e.get(r);
			if (v?.blobUrl) return v.refcount += 1, v.blobUrl;
			let b = URL.createObjectURL(u);
			return e.size >= a() && d(), e.set(r, {
				blobUrl: b,
				refcount: 1,
				expiresAt: Date.now() + vn,
				hasError: !1
			}), p(), c(), b;
		} catch (e) {
			return String(e?.name || "") === "AbortError" || (console.debug?.(e), _(t)), null;
		}
	}
	function x(t) {
		try {
			let n = g(t);
			if (!n) return;
			let r = e.get(n);
			r && (r.refcount = Math.max(0, r.refcount - 1), r.refcount <= 0 && f(r, yn)), l(), p();
		} catch (e) {
			console.debug?.(e);
		}
	}
	function S() {
		try {
			t &&= (clearInterval(t), null);
			for (let t of e.values()) u(t);
			e.clear();
		} catch (e) {
			console.debug?.(e);
		}
	}
	try {
		window.addEventListener("beforeunload", S, { once: !0 });
	} catch (e) {
		console.debug?.(e);
	}
	function C(t) {
		let n = e.get(g(t));
		return !!n?.blobUrl && !n.hasError;
	}
	return {
		markError: _,
		hasError: v,
		hasBlob: C,
		acquireUrl: b,
		releaseUrl: x,
		dispose: S
	};
}
function Tn() {
	try {
		if (window[gn]) return window[gn];
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window[gn]?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	let e = wn();
	try {
		window[gn] = e;
	} catch (e) {
		console.debug?.(e);
	}
	return e;
}
var En = Tn();
// ui/vue/composables/useProfileMedia.ts
function Dn(e, t) {
	if (!e || !e.startsWith("/mjr/am/")) return t(e), () => {};
	let n = m();
	if (!n && !e.startsWith("/mjr/am/thumbnail?")) return t(_()?.apiURL?.(e) || e), () => {};
	let r = new AbortController(), i = !1;
	return t(""), En.acquireUrl(e, { signal: r.signal }).then((a) => {
		a && n === m() && (r.signal.aborted ? En.releaseUrl(e) : (i = !0, t(a)));
	}), () => {
		r.abort(), i && n === m() && En.releaseUrl(e);
	};
}
function On(e) {
	let t = Y("");
	return U(e, (e, n, r) => {
		r(Dn(e, (e) => {
			t.value = e;
		}));
	}, { immediate: !0 }), t;
}
var kn = /* @__PURE__ */ new WeakMap();
function An(e, t) {
	kn.get(e)?.(), kn.set(e, Dn(t, (t) => {
		t ? e.src = t : e.removeAttribute("src");
	}));
}
var jn = {
	mounted(e, t) {
		An(e, t.value);
	},
	updated(e, t) {
		t.oldValue !== t.value && An(e, t.value);
	},
	beforeUnmount(e) {
		kn.get(e)?.(), kn.delete(e);
	}
};
// ui/utils/format.ts
function Mn(e) {
	if (!e) return null;
	let t = Number(e);
	if (!isNaN(t)) return /* @__PURE__ */ new Date(t * 1e3);
	let n = new Date(e);
	return isNaN(n.getTime()) ? null : n;
}
function Nn(e) {
	let t = Mn(e);
	return t ? `${t.getDate().toString().padStart(2, "0")}/${(t.getMonth() + 1).toString().padStart(2, "0")}` : "";
}
function Pn(e) {
	let t = Mn(e);
	return t ? `${t.getHours().toString().padStart(2, "0")}:${t.getMinutes().toString().padStart(2, "0")}` : "";
}
function Fn(e) {
	return e ? e < 60 ? `${Math.round(e)}s` : `${Math.floor(e / 60)}m ${Math.round(e % 60)}s` : "";
}
var In = {
	version: 1,
	parser_family_version: "geninfo-catalog-v1",
	sections: [
		{
			key: "file_info",
			title: "File Info",
			searchField: "file",
			aliases: [
				"filename",
				"path",
				"size",
				"resolution"
			]
		},
		{
			key: "prompt",
			title: "Prompt",
			searchField: "prompt",
			aliases: [
				"positive",
				"negative",
				"text"
			]
		},
		{
			key: "model",
			title: "Models",
			searchField: "model",
			aliases: [
				"checkpoint",
				"ckpt",
				"vae",
				"clip"
			]
		},
		{
			key: "sampler",
			title: "Sampling",
			searchField: "sampler",
			aliases: [
				"sampling",
				"scheduler",
				"steps",
				"cfg",
				"seed",
				"denoise"
			]
		},
		{
			key: "lora",
			title: "LoRAs",
			searchField: "lora",
			aliases: ["loras", "lycoris"]
		},
		{
			key: "control",
			title: "Control",
			searchField: "control",
			aliases: [
				"controlnet",
				"adapter",
				"ipadapter"
			]
		},
		{
			key: "upscale",
			title: "Upscaling",
			searchField: "upscale",
			aliases: [
				"upscaler",
				"upscaling",
				"scale"
			]
		},
		{
			key: "workflow_nodes",
			title: "Workflow Nodes",
			searchField: "node",
			aliases: [
				"nodes",
				"workflow_node",
				"workflow_nodes"
			]
		},
		{
			key: "tags",
			title: "Tags",
			searchField: "tag",
			aliases: ["tags", "rating"]
		}
	]
};
function Ln() {
	let e = {};
	for (let t of In.sections) {
		e[t.key] = t.searchField, e[t.searchField] = t.searchField;
		for (let n of t.aliases || []) e[String(n).toLowerCase()] = t.searchField;
	}
	return e;
}
function Rn(e) {
	let t = String(e || "").trim().toLowerCase();
	return Ln()[t] || "";
}
function zn(e) {
	let t = String(e || "").trim().toLowerCase();
	return t && In.sections.find((e) => e.key === t) || null;
}
// ui/vue/components/panel/sidebar/SidebarFileInfoSection.vue?vue&type=script&setup=true&lang.ts
var Bn = {
	key: 0,
	class: "mjr-sidebar-section",
	style: {
		background: "rgba(255, 255, 255, 0.03)",
		border: "1px solid var(--mjr-border, rgba(255, 255, 255, 0.12))",
		"border-radius": "8px",
		padding: "10px"
	}
}, Vn = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "6px"
} }, Hn = ["title"], Un = ["title"], Wn = /* @__PURE__ */ pe({
	__name: "SidebarFileInfoSection",
	props: { asset: {} },
	setup(e) {
		let t = e;
		function n(e) {
			let t = Number(e);
			if (!Number.isFinite(t) || t < 0) return "N/A";
			if (t === 0) return "0 bytes";
			let n = [
				"B",
				"KB",
				"MB",
				"GB"
			], r = 0, i = t;
			for (; i >= 1024 && r < n.length - 1;) i /= 1024, r += 1;
			return r === 0 ? `${Math.round(i)} bytes` : `${i.toFixed(1)} ${n[r]}`;
		}
		function r(e) {
			let t = e?.metadata_raw;
			if (t && typeof t == "object") return t;
			if (typeof t != "string" || !t.trim()) return {};
			try {
				let e = JSON.parse(t);
				return e && typeof e == "object" ? e : {};
			} catch {
				return {};
			}
		}
		function i(...e) {
			return e.find((e) => e != null && e !== "");
		}
		function a(e) {
			if (e == null) return !1;
			let t = String(e).trim();
			return t !== "" && t.toUpperCase() !== "N/A";
		}
		function o(e, t) {
			let n = i(e.bits_per_raw_sample, e.bits_per_sample, t.bits_per_channel, t.bitsperchannel, t.bit_depth), r = String(i(e.pix_fmt, t.pixel_format, t.pix_fmt) || ""), a = Number(r.match(/(?:p|gray|gbrp)(\d+)(?:le|be)?$/i)?.[1]), o = Number(n) || (a >= 8 ? a : 0), s = String(i(e.sample_fmt, t.sample_format) || "").toLowerCase(), c = s.includes("flt") || s.includes("dbl") || /(?:16|32)f\b/i.test(r);
			return o > 0 ? `${o}-bit ${c ? "float" : "fixed"}` : r ? `8-bit ${c ? "float" : "fixed"}` : c ? "float" : "N/A";
		}
		function s(e, t) {
			let n = e?.[t] ?? e?.file_info?.[t];
			return n != null && n !== "" ? n : t === "workflow_id" ? e?.user_metadata?.workflow?.id ?? e?.metadata?.workflow_id ?? "" : "";
		}
		let c = V(() => {
			let e = t.asset || {}, c = r(e), l = c?.raw_ffprobe && typeof c.raw_ffprobe == "object" ? c.raw_ffprobe : {}, u = l?.video_stream && typeof l.video_stream == "object" ? l.video_stream : {}, d = l?.format && typeof l.format == "object" ? l.format : {}, f = [];
			e.width && e.height && f.push({
				label: "Dimensions",
				value: `${e.width} x ${e.height}`,
				tooltip: "Image/video resolution in pixels"
			}), e.duration && e.duration > 0 && f.push({
				label: "Duration",
				value: Fn(e.duration),
				tooltip: "Video duration"
			});
			let p = P(e);
			p != null && f.push({
				label: "FPS",
				value: A(p),
				tooltip: "Native frame rate"
			});
			let m = j(e, p);
			f.push({
				label: "Frames",
				value: m == null ? "N/A" : String(Math.max(0, Math.floor(m))),
				tooltip: "Total frame count"
			}), f.push({
				label: "Bits / Channel",
				value: o(u, c),
				tooltip: "Channel precision and numeric representation"
			}), f.push({
				label: "Pixel Aspect",
				value: String(i(u.sample_aspect_ratio, c.pixel_aspect_ratio) || "N/A"),
				tooltip: "Pixel sample aspect ratio"
			}), f.push({
				label: "Codec ID",
				value: String(i(u.codec_tag_string, u.codec_tag, c.codec_id) || "N/A"),
				tooltip: "Container codec identifier"
			}), f.push({
				label: "Codec Name",
				value: String(i(u.codec_long_name, u.codec_name, c.codec_name) || "N/A"),
				tooltip: "Video codec name"
			}), f.push({
				label: "Encoder",
				value: String(i(u.tags?.encoder, d.tags?.encoder, c.encoder) || "N/A"),
				tooltip: "Encoder recorded in file metadata"
			}), f.push({
				label: "Pixel Format",
				value: String(i(u.pix_fmt, c.pixel_format, c.pix_fmt) || "N/A"),
				tooltip: "Stored pixel format"
			}), f.push({
				label: "Color Space",
				value: String(i(u.color_space, c.color_space, c.colorspace) || "N/A"),
				tooltip: "Encoded color space"
			});
			let h = Ge(e.generation_time_ms ?? e.metadata?.generation_time_ms ?? 0);
			h > 0 && f.push({
				label: "Generation Time",
				value: `${(Number(h) / 1e3).toFixed(1)}s`,
				tooltip: "Time taken to generate this asset (workflow execution time)",
				valueStyle: `color: ${Ue(h)}; font-weight: 600;`
			});
			let g = e.generation_time || e.file_creation_time || e.mtime || e.created_at;
			if (g) {
				let e = Nn(g), t = Pn(g);
				e && f.push({
					label: "Date",
					value: e,
					tooltip: "File creation/generation date"
				}), t && f.push({
					label: "Time",
					value: t,
					tooltip: "File creation/generation time"
				});
			}
			f.push({
				label: "File Size",
				value: n(i(e.size_bytes, e.size, e.file_info?.size_bytes, e.file_info?.size)),
				tooltip: "File size on disk"
			}), e.id != null && f.push({
				label: "Asset ID",
				value: String(e.id),
				tooltip: "Internal database asset identifier"
			});
			let _ = String(s(e, "job_id") || "").trim();
			_ && f.push({
				label: "Job ID",
				value: _,
				tooltip: "Workflow execution job identifier (prompt_id)"
			});
			let v = String(s(e, "source_node_id") || "").trim();
			v && f.push({
				label: "Source Node",
				value: v,
				tooltip: "ComfyUI node id that produced this file"
			});
			let y = String(s(e, "source_node_type") || "").trim();
			y && f.push({
				label: "Node Type",
				value: y,
				tooltip: "ComfyUI node class that produced this file"
			});
			let b = String(s(e, "workflow_id") || "").trim();
			return b && f.push({
				label: "Workflow ID",
				value: b,
				tooltip: "ComfyUI workflow identifier (from workflow.id in extra_data)"
			}), f.filter((e) => a(e.value));
		});
		return (e, t) => c.value.length ? (H(), q("div", Bn, [t[0] ||= I("div", { style: {
			"font-size": "12px",
			"font-weight": "700",
			color: "#607d8b",
			"margin-bottom": "8px",
			"text-transform": "uppercase",
			"letter-spacing": "0.4px"
		} }, " File Info ", -1), I("div", Vn, [(H(!0), q(F, null, L(c.value, (e) => (H(), q("div", {
			key: e.label,
			style: {
				display: "flex",
				gap: "10px",
				"align-items": "flex-start",
				"justify-content": "space-between"
			}
		}, [I("div", {
			title: e.tooltip || "",
			style: {
				"font-size": "12px",
				opacity: "0.68",
				"min-width": "92px"
			}
		}, W(e.label), 9, Hn), I("div", {
			style: G(e.valueStyle || "font-size: 12px; text-align: right; word-break: break-word"),
			title: String(e.value || "")
		}, W(e.value), 13, Un)]))), 128))])])) : z("", !0);
	}
}), Gn = ["title"], Kn = ["src"], qn = {
	key: 1,
	style: {
		width: "100%",
		height: "100%",
		display: "flex",
		"flex-direction": "column",
		"align-items": "center",
		"justify-content": "center",
		gap: "4px",
		background: "linear-gradient(135deg, rgba(0,188,212,0.28), rgba(156,39,176,0.20))",
		color: "white",
		padding: "6px",
		"text-align": "center"
	}
}, Jn = { style: {
	"font-size": "8px",
	"font-weight": "700",
	"max-width": "54px",
	"white-space": "nowrap",
	overflow: "hidden",
	"text-overflow": "ellipsis"
} }, Yn = ["src"], Xn = {
	key: 3,
	style: {
		position: "absolute",
		bottom: "0",
		left: "0",
		right: "0",
		background: "rgba(0,0,0,0.7)",
		color: "white",
		"font-size": "8px",
		padding: "2px",
		"text-align": "center",
		"white-space": "nowrap",
		overflow: "hidden",
		"text-overflow": "ellipsis"
	}
}, Zn = {
	key: 4,
	title: "Video file",
	style: {
		position: "absolute",
		color: "white",
		opacity: "0.7",
		"font-size": "16px",
		"pointer-events": "none"
	}
}, Qn = /* @__PURE__ */ pe({
	__name: "GenerationInputThumb",
	props: { inputFile: {} },
	setup(e) {
		let t = e, n = Y(0), r = Y(!1), o = null;
		function s() {
			return o ||= import("./floatingViewerManager-RmLmFzhH.mjs").then((e) => e.n), o;
		}
		function c() {
			return (Array.isArray(t.inputFile?.previewCandidates) ? t.inputFile.previewCandidates : [])[n.value] || "";
		}
		function l() {
			let e = Array.isArray(t.inputFile?.previewCandidates) ? t.inputFile.previewCandidates : [];
			n.value < e.length - 1 && (n.value += 1);
		}
		async function u(e) {
			e?.stopPropagation?.();
			let n = String(t.inputFile?.filepath || t.inputFile?.filename || "").trim();
			if (n) try {
				await navigator.clipboard.writeText(n), r.value = !0, setTimeout(() => {
					r.value = !1;
				}, 350);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function d(e) {
			e?.stopPropagation?.(), y();
		}
		function p() {
			let e = t.inputFile || {}, n = String(e.filepath || "").trim();
			return {
				filename: e.filename || "",
				name: e.filename || "",
				filepath: n,
				path: n,
				subfolder: e.subfolder || "",
				type: e.type || "input",
				source: e.type || "input",
				kind: m(e),
				root_id: e.root_id || "",
				preview_url: c()
			};
		}
		function m(e = t.inputFile || {}) {
			let n = String(e.kind || "").trim().toLowerCase();
			if (n === "image" || n === "video" || n === "audio" || n === "model3d") return n;
			if (e.isVideo) return "video";
			if (e.isAudio) return "audio";
			let r = String(e.filename || "").toLowerCase();
			return /\.(mp4|mov|webm|mkv|avi|m4v)$/i.test(r) ? "video" : /\.(wav|mp3|flac|ogg|m4a|aac|opus)$/i.test(r) ? "audio" : /\.(glb|gltf|obj|stl|ply|fbx)$/i.test(r) ? "model3d" : "image";
		}
		function g(e, t, n, { disabled: r = !1 } = {}) {
			return {
				id: `mjr-generation-source-${String(e).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
				type: "item",
				label: e,
				iconClass: t,
				rightHint: "",
				tone: String(e).toLowerCase().includes("floating") ? "floating-viewer" : "",
				disabled: r,
				action: n
			};
		}
		function _() {
			return {
				id: "mjr-generation-source-separator",
				type: "separator"
			};
		}
		function v() {
			return k(c()) || !!t.inputFile?.filename || !!t.inputFile?.filepath;
		}
		function y() {
			let e = p();
			if (xe({
				asset: e,
				index: 0
			})) return;
			let t = c();
			if (k(t)) try {
				window.open(t, "_blank", "noopener,noreferrer");
			} catch (e) {
				console.debug?.(e);
			}
		}
		async function b() {
			try {
				let { floatingViewerManager: e } = await s();
				await e.openAssets({
					assets: [p()],
					index: 0
				});
			} catch (e) {
				console.debug?.(e), a(f("toast.viewerOpenFailed", "Failed to open viewer."), "error");
			}
		}
		async function x() {
			let e = await h(p());
			e?.ok ? a(f("toast.openedInFolder", "Opened in folder"), "info", 1600) : a(e?.error || f("toast.openFolderFailed", "Failed to open folder."), "error");
		}
		async function C() {
			let e = p(), t = {
				filename: e.filename,
				subfolder: e.subfolder,
				type: e.type || "input",
				root_id: e.root_id || void 0,
				kind: e.kind
			}, n = await dn({
				post: T,
				endpoint: S.STAGE_TO_INPUT,
				payload: t,
				index: !1
			});
			if (!n?.relativePath || !sn({
				app: i(),
				items: [{
					payload: t,
					relativePath: n.relativePath,
					droppedExt: String(t.filename || "").split(".").pop() || ""
				}],
				event: null
			})) {
				a(f("toast.loadAssetFailed", "Failed to load asset."), "error");
				return;
			}
			let r = e.kind ? e.kind.charAt(0).toUpperCase() + e.kind.slice(1) : "Asset";
			a(f("toast.assetLoadedToCanvas", "{kind} loader added to canvas.", { kind: r }), "success", 1800);
		}
		function w(e) {
			e?.preventDefault?.(), e?.stopPropagation?.();
			let n = m(), r = n === "video" ? f("ctx.loadVideo", "Load video") : n === "audio" ? f("ctx.loadAudio", "Load audio") : n === "model3d" ? f("ctx.loadModel3d", "Load 3D model") : f("ctx.loadImage", "Load image");
			et({
				x: e?.clientX || 0,
				y: e?.clientY || 0,
				items: [
					g(f("ctx.openInViewer", "Open in viewer"), "pi pi-eye", y, { disabled: !v() }),
					g(f("ctx.openInFloatingViewer", "Open in Floating Viewer"), "pi pi-window-maximize", b, { disabled: !v() }),
					g(f("ctx.openInFolder", "Open in folder"), "pi pi-folder-open", x, { disabled: !t.inputFile?.filepath }),
					_(),
					g(r, "pi pi-plus-circle", C, { disabled: !t.inputFile?.filename }),
					g(f("ctx.copyPath", "Copy path"), "pi pi-copy", u, { disabled: !(t.inputFile?.filepath || t.inputFile?.filename) })
				]
			});
		}
		function E(e) {
			e.target?.play?.().catch?.(() => {});
		}
		function D(e) {
			try {
				e.target?.pause?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function O() {
			return !!t.inputFile?.isAudio;
		}
		return (t, n) => (H(), q("div", {
			title: `${e.inputFile.filename} (click to copy, double-click to open in new tab)`,
			style: G({
				width: "64px",
				height: "64px",
				background: "#222",
				borderRadius: "4px",
				overflow: "hidden",
				position: "relative",
				cursor: "pointer",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				outline: r.value ? "2px solid rgba(76, 175, 80, 0.9)" : "",
				outlineOffset: r.value ? "1px" : ""
			}),
			onClick: u,
			onDblclick: d,
			onContextmenu: w
		}, [e.inputFile.isVideo ? (H(), q("video", {
			key: 0,
			src: c(),
			muted: "",
			loop: "",
			playsinline: "",
			preload: "metadata",
			style: {
				width: "100%",
				height: "100%",
				"object-fit": "cover"
			},
			onError: l,
			onMouseover: E,
			onMouseout: D
		}, null, 40, Kn)) : O() ? (H(), q("div", qn, [n[0] ||= I("div", { style: {
			"font-size": "18px",
			"line-height": "1"
		} }, "♪", -1), I("div", Jn, W(e.inputFile.filename), 1)])) : (H(), q("img", {
			key: 2,
			src: c(),
			style: {
				width: "100%",
				height: "100%",
				"object-fit": "cover"
			},
			onError: l
		}, null, 40, Yn)), e.inputFile.role && e.inputFile.role !== "secondary" ? (H(), q("div", Xn, W(e.inputFile.roleLabel), 1)) : e.inputFile.isVideo ? (H(), q("div", Zn, " Play ")) : z("", !0)], 44, Gn));
	}
}), $n = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "12px"
	}
}, er = {
	key: 0,
	style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		padding: "10px 12px",
		background: "linear-gradient(135deg, rgba(33, 150, 243, 0.18) 0%, rgba(0, 188, 212, 0.10) 100%)",
		borderLeft: "3px solid #2196F3",
		border: "1px solid rgba(33, 150, 243, 0.45)",
		boxShadow: "0 0 0 1px rgba(33, 150, 243, 0.15) inset",
		borderRadius: "6px",
		fontSize: "11px",
		color: "var(--fg-color, #ccc)"
	}
}, tr = { style: { opacity: "0.85" } }, nr = { style: {
	display: "flex",
	"align-items": "center",
	gap: "8px",
	"flex-wrap": "wrap",
	"justify-content": "flex-end"
} }, rr = ["title"], ir = ["title"], ar = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px"
} }, or = { style: {
	"font-size": "11px",
	"font-weight": "700",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.6px"
} }, sr = { style: {
	"font-size": "11px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"font-weight": "600"
} }, cr = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#FF9800",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, lr = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, ur = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9E9E9E",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, dr = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, fr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "10px"
} }, pr = { style: {
	"font-size": "11px",
	"font-weight": "800",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px"
} }, mr = {
	key: 0,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit,minmax(92px,1fr))",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, hr = { style: {
	"font-size": "9px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.55)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, gr = { style: {
	"font-size": "12px",
	color: "var(--fg-color,#eee)",
	"font-weight": "650",
	"word-break": "break-word"
} }, _r = {
	key: 1,
	style: {
		border: "1px solid rgba(76,175,80,0.36)",
		"border-radius": "6px",
		background: "rgba(76,175,80,0.10)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, vr = ["title"], yr = {
	key: 2,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "8px"
	}
}, br = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, xr = { style: {
	"font-size": "10px",
	"font-weight": "800",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.45px"
} }, Sr = { style: {
	display: "flex",
	"align-items": "center",
	gap: "5px",
	"flex-wrap": "wrap",
	"justify-content": "flex-end"
} }, Cr = {
	key: 0,
	style: {
		"font-size": "10px",
		color: "#A7FFEB",
		background: "rgba(0,150,136,0.16)",
		border: "1px solid rgba(0,150,136,0.30)",
		"border-radius": "4px",
		padding: "2px 6px",
		"font-weight": "700"
	}
}, wr = {
	key: 1,
	style: {
		"font-size": "10px",
		color: "#FFE082",
		background: "rgba(255,193,7,0.14)",
		border: "1px solid rgba(255,193,7,0.30)",
		"border-radius": "4px",
		padding: "2px 6px",
		"font-weight": "700"
	}
}, Tr = { style: {
	display: "flex",
	gap: "10px",
	"align-items": "flex-start",
	"min-width": "0"
} }, Er = { style: {
	"min-width": "0",
	flex: "1"
} }, Dr = ["title", "onClick"], Or = {
	key: 1,
	style: {
		"font-size": "10px",
		color: "rgba(255,255,255,0.58)",
		"margin-top": "7px",
		display: "flex",
		gap: "6px",
		"flex-wrap": "wrap"
	}
}, kr = { key: 0 }, Ar = { key: 1 }, jr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "10px"
} }, Mr = { style: {
	"font-size": "11px",
	"font-weight": "800",
	color: "#FFB300",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px"
} }, Nr = {
	key: 0,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit,minmax(100px,1fr))",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, Pr = { style: {
	"font-size": "9px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.55)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Fr = { style: {
	"font-size": "12px",
	color: "var(--fg-color,#eee)",
	"font-weight": "650",
	"word-break": "break-word"
} }, Ir = {
	key: 1,
	style: {
		border: "1px solid rgba(76,175,80,0.34)",
		"border-radius": "6px",
		background: "rgba(76,175,80,0.09)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, Lr = ["title"], Rr = {
	key: 2,
	style: {
		border: "1px solid rgba(33,150,243,0.32)",
		"border-radius": "6px",
		background: "rgba(33,150,243,0.08)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, zr = ["title"], Br = {
	key: 3,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, Vr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Hr = { style: {
	"font-size": "10px",
	"font-weight": "800",
	color: "#FFCA28",
	"text-transform": "uppercase",
	"letter-spacing": "0.45px"
} }, Ur = {
	key: 0,
	style: {
		"font-size": "10px",
		color: "#FFE082",
		background: "rgba(255,193,7,0.14)",
		border: "1px solid rgba(255,193,7,0.30)",
		"border-radius": "4px",
		padding: "2px 6px",
		"font-weight": "700"
	}
}, Wr = ["title", "onClick"], Gr = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px",
		"margin-top": "8px"
	}
}, Kr = ["title", "onClick"], qr = { style: {
	border: "1px solid rgba(255,179,0,0.30)",
	"border-radius": "6px",
	background: "rgba(0,0,0,0.16)",
	overflow: "hidden"
} }, Jr = ["title"], Yr = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Xr = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "6px",
	"margin-bottom": "10px"
} }, Zr = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "#4CAF50",
	"letter-spacing": "0.4px"
} }, Qr = ["onClick"], $r = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "#F44336",
	"letter-spacing": "0.4px",
	"margin-top": "4px"
} }, ei = ["onClick"], ti = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, ni = ["title"], ri = ["title"], ii = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#F44336",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, ai = ["title"], oi = ["title"], si = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between"
} }, ci = ["title"], li = { style: {
	display: "flex",
	"align-items": "center",
	gap: "10px"
} }, ui = { style: {
	flex: "1",
	height: "8px",
	background: "rgba(255,255,255,0.1)",
	"border-radius": "4px",
	overflow: "hidden"
} }, di = {
	key: 0,
	style: {
		"font-size": "10px",
		color: "rgba(255,255,255,0.65)",
		border: "1px dashed rgba(255,255,255,0.25)",
		"border-radius": "4px",
		padding: "6px 8px",
		background: "rgba(255,255,255,0.04)"
	}
}, fi = { style: {
	"font-size": "10px",
	"font-weight": "600",
	color: "rgba(0, 188, 212, 0.75)",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-top": "8px",
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px"
} }, pi = ["title"], mi = { style: {
	display: "flex",
	"align-items": "center",
	gap: "6px"
} }, hi = ["title"], gi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9C27B0",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, _i = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(190px, 1fr))",
	gap: "10px"
} }, vi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, yi = ["onClick"], bi = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "5px"
	}
}, xi = ["onClick"], Si = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, Ci = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, wi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#FF9800",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Ti = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(130px, 1fr))",
	gap: "8px"
} }, Ei = ["onClick"], Di = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9C27B0",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Oi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(220px, 1fr))",
	gap: "10px"
} }, ki = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px"
} }, Ai = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "4px"
} }, ji = ["onClick"], Mi = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "6px"
	}
}, Ni = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Pi = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "5px"
} }, Fi = ["onClick"], Ii = { style: {
	display: "grid",
	"grid-template-columns": "auto 1fr",
	gap: "8px 12px",
	"align-items": "start"
} }, Li = ["title"], Ri = ["title"], zi = ["title", "onClick"], Bi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Vi = ["title", "onClick"], Hi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Ui = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(190px, 1fr))",
	gap: "10px"
} }, Wi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Gi = ["title", "onClick"], Ki = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#26A69A",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, qi = ["title"], Ji = { style: {
	"font-size": "11px",
	"font-weight": "700",
	color: "#E91E63",
	"text-transform": "uppercase",
	"letter-spacing": "1px"
} }, Yi = ["title"], Xi = ["title"], Zi = { style: {
	display: "flex",
	gap: "8px",
	"flex-wrap": "wrap"
} }, Qi = /* @__PURE__ */ pe({
	__name: "SidebarGenerationSection",
	props: { asset: {} },
	setup(e) {
		let t = e, n = Y(0), r = Y(0), i = Y(""), a = Y(f("action.copy", "Copy")), s = Y(f("action.generate", "Generate")), c = Y(!1), l = Y(p()), d = 0;
		function p() {
			return {
				scoreText: "...",
				scoreColor: "#888",
				qualityText: f("status.loading", "Loading"),
				qualityColor: "#888",
				qualityBackground: "rgba(127,127,127,0.3)",
				fillWidth: "0%",
				fillColor: "#666",
				aiStatusVisible: !1,
				aiStatusText: f("sidebar.generation.aiDisabledEnv", "AI features are disabled (enable vector search env var).")
			};
		}
		function m(e, t) {
			let n = String(e || "").trim().replace(/^#/, "");
			return /^[0-9a-fA-F]{6}$/.test(n) ? `rgba(${Number.parseInt(n.slice(0, 2), 16)}, ${Number.parseInt(n.slice(2, 4), 16)}, ${Number.parseInt(n.slice(4, 6), 16)}, ${t})` : `rgba(255,255,255,${t})`;
		}
		function h(e, { emphasis: t = !1, startAlpha: n = .16, endAlpha: r = .08 } = {}) {
			return {
				background: t ? `linear-gradient(135deg, ${m(e, n)} 0%, ${m(e, r)} 100%)` : "var(--comfy-menu-bg, rgba(0,0,0,0.3))",
				borderLeft: `3px solid ${e}`,
				border: t ? `1px solid ${m(e, .45)}` : "1px solid var(--border-color, rgba(255,255,255,0.12))",
				boxShadow: t ? `0 0 0 1px ${m(e, .15)} inset` : "none",
				borderRadius: "6px",
				padding: "12px"
			};
		}
		function g() {
			return {
				background: "linear-gradient(135deg, rgba(233, 30, 99, 0.15) 0%, rgba(156, 39, 176, 0.15) 100%)",
				border: "2px solid #E91E63",
				borderRadius: "8px",
				padding: "12px 16px",
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "12px"
			};
		}
		function _() {
			return {
				display: "inline-flex",
				alignItems: "center",
				borderRadius: "999px",
				border: "1px solid rgba(0, 188, 212, 0.55)",
				background: "rgba(0, 188, 212, 0.16)",
				color: "#4DD0E1",
				fontSize: "9px",
				fontWeight: "700",
				lineHeight: "1",
				padding: "2px 6px",
				letterSpacing: "0.2px",
				textTransform: "uppercase",
				whiteSpace: "nowrap"
			};
		}
		let v = V(() => re(t.asset)), y = V(() => ee()), b = V(() => v.value.kind === "full" || v.value.kind === "caption-only"), x = V(() => N(i.value) || v.value.emptyCaptionText), S = V(() => y.value && v.value.isImageAsset && !!t.asset?.id), C = V(() => y.value && !!N(x.value) && x.value !== v.value.emptyCaptionText), w = V(() => v.value.branchCards.filter((e) => e.modelFields.length || e.loras.length)), T = V(() => v.value.branchCards.filter((e) => e.samplingFields.length));
		V(() => v.value.branchCards.filter((e) => e.loras.length));
		let E = V(() => {
			let e = [], t = (e, t) => zn(e)?.title || t;
			return !w.value.length && v.value.modelFields.length && e.push({
				key: "model",
				title: t("model", f("sidebar.generation.modelLora", "Model & LoRA")),
				accent: "#9C27B0",
				emphasis: !0,
				fields: v.value.modelFields
			}), !T.value.length && v.value.samplingFields.length && e.push({
				key: "sampling",
				title: t("sampler", f("sidebar.generation.sampling", "Sampling")),
				accent: "#FF9800",
				emphasis: !0,
				fields: v.value.samplingFields
			}), (v.value.ttsFields.length || v.value.workflowType.toLowerCase() === "tts") && e.push({
				key: "tts",
				title: "TTS",
				accent: "#26A69A",
				emphasis: !0,
				fields: v.value.ttsFields
			}), v.value.ttsEngineFields.length && e.push({
				key: "tts-engine",
				title: "TTS Engine",
				accent: "#00897B",
				emphasis: !1,
				fields: v.value.ttsEngineFields
			}), v.value.ttsRuntimeFields.length && e.push({
				key: "tts-runtime",
				title: "TTS Runtime",
				accent: "#00796B",
				emphasis: !1,
				fields: v.value.ttsRuntimeFields
			}), v.value.audioFields.length && e.push({
				key: "audio",
				title: f("sidebar.generation.audio", "Audio"),
				accent: "#00BCD4",
				emphasis: !1,
				fields: v.value.audioFields
			}), v.value.imageFields.length && e.push({
				key: "image",
				title: f("sidebar.generation.image", "Image"),
				accent: "#2196F3",
				emphasis: !1,
				fields: v.value.imageFields
			}), e;
		});
		function D(e, t, n = 450) {
			if (!e) return;
			let r = e.style.background;
			e.style.background = t, setTimeout(() => {
				e.style.background = r || "";
			}, n);
		}
		function O(e, t = !0) {
			return {
				background: t ? `linear-gradient(135deg, ${m(e, .16)} 0%, ${m(e, .08)} 100%)` : "var(--comfy-menu-bg, rgba(0,0,0,0.3))",
				border: `1px solid ${m(e, .42)}`,
				boxShadow: `0 0 0 1px ${m(e, .14)} inset`,
				borderRadius: "8px",
				padding: "12px",
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			};
		}
		function k(e) {
			return "#CE6DE0";
		}
		function A(e) {
			let t = String(e?.key || "").toLowerCase();
			return t.includes("high") ? "#FFC107" : t.includes("low") ? "#FFB300" : t.includes("base") ? "#FF9800" : t.includes("upscale") || t.includes("refine") ? "#FFCA28" : t.includes("pass") ? "#FDD835" : "#FF9800";
		}
		function te(e) {
			return e === "high_noise" ? "#FF7043" : e === "low_noise" ? "#29B6F6" : "#AB47BC";
		}
		async function j(e, t = null, n = "rgba(76, 175, 80, 0.35)") {
			let r = String(e ?? "").trim();
			if (r && r !== "-") try {
				await navigator.clipboard.writeText(r), D(t, n);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function P() {
			l.value = {
				scoreText: "AI OFF",
				scoreColor: "#9E9E9E",
				qualityText: f("status.disabled", "Disabled"),
				qualityColor: "#BDBDBD",
				qualityBackground: "rgba(158,158,158,0.25)",
				fillWidth: "0%",
				fillColor: "#777",
				aiStatusVisible: !0,
				aiStatusText: f("sidebar.generation.aiDisabledSettings", "AI features are disabled in settings.")
			};
		}
		function ie() {
			l.value = p();
		}
		async function ae() {
			d += 1;
			let e = d;
			if (!v.value.showAlignment || !t.asset?.id) ie();
			else if (!y.value) P();
			else {
				ie();
				try {
					let n = await u(t.asset.id);
					if (e !== d) return;
					if (!n?.ok && (String(n?.code || "").toUpperCase() === "SERVICE_UNAVAILABLE" || /vector search is not enabled/i.test(String(n?.error || "")))) {
						P();
						return;
					}
					let r = n?.ok && n.data != null ? Number(n.data) : null;
					if (!Number.isFinite(r)) {
						l.value = {
							scoreText: "N/A",
							scoreColor: "#888",
							qualityText: f("status.na", "N/A"),
							qualityColor: "#888",
							qualityBackground: "rgba(127,127,127,0.3)",
							fillWidth: "0%",
							fillColor: "#666",
							aiStatusVisible: !1,
							aiStatusText: ""
						};
						return;
					}
					let i = Math.round(r * 100), a = M(r);
					l.value = {
						scoreText: `${i}%`,
						scoreColor: a,
						qualityText: ne(r),
						qualityColor: a,
						qualityBackground: `${a}33`,
						fillWidth: `${i}%`,
						fillColor: a,
						aiStatusVisible: !1,
						aiStatusText: ""
					};
				} catch (t) {
					if (console.debug?.(t), e !== d) return;
					l.value = {
						scoreText: "-",
						scoreColor: "#888",
						qualityText: f("status.unavailable", "Unavailable"),
						qualityColor: "#888",
						qualityBackground: "rgba(127,127,127,0.3)",
						fillWidth: "0%",
						fillColor: "#666",
						aiStatusVisible: !1,
						aiStatusText: ""
					};
				}
			}
		}
		async function oe() {
			if (S.value && !c.value) {
				c.value = !0, s.value = f("status.generating", "Generating...");
				try {
					let e = await o(t.asset.id);
					e?.ok && (i.value = String(e?.data || "").trim());
				} catch (e) {
					console.debug?.(e);
				} finally {
					c.value = !1, s.value = f("action.generate", "Generate");
				}
			}
		}
		async function se() {
			if (C.value) try {
				await navigator.clipboard.writeText(x.value), a.value = f("viewer.copySuccessShort", "Copied!"), setTimeout(() => {
					a.value = f("action.copy", "Copy");
				}, 900);
			} catch (e) {
				console.debug?.(e);
			}
		}
		return U(() => t.asset, () => {
			n.value = 0, r.value = 0, i.value = String(t.asset?.enhanced_caption || "").trim(), a.value = f("action.copy", "Copy"), s.value = f("action.generate", "Generate");
		}, { immediate: !0 }), U(() => [
			t.asset?.id,
			v.value.kind,
			v.value.showAlignment,
			y.value
		], () => {
			ae();
		}, { immediate: !0 }), (e, t) => {
			let r = fe("MButton");
			return v.value.kind === "empty" ? z("", !0) : (H(), q("div", $n, [
				v.value.workflowType ? (H(), q("div", er, [I("span", tr, W(J(f)("viewer.workflow", "Workflow")), 1), I("div", nr, [I("span", {
					title: J(f)("sidebar.generation.workflowEngine", "Workflow engine: {value}", { value: v.value.workflowType }),
					style: {
						background: "#2196F3",
						color: "white",
						padding: "2px 8px",
						"border-radius": "999px",
						"font-weight": "bold",
						"font-size": "10px",
						"letter-spacing": "0.2px"
					}
				}, W(v.value.workflowLabel || v.value.workflowType), 9, rr), v.value.workflowBadge ? (H(), q("span", {
					key: 0,
					title: J(f)("sidebar.generation.apiProvider", "API provider: {value}", { value: v.value.workflowBadge }),
					style: {
						background: "rgba(255,255,255,0.08)",
						color: "var(--fg-color, #eee)",
						padding: "2px 8px",
						"border-radius": "999px",
						border: "1px solid rgba(255,255,255,0.14)",
						"font-weight": "600",
						"font-size": "10px",
						"letter-spacing": "0.2px"
					}
				}, W(v.value.workflowBadge), 9, ir)) : z("", !0)])])) : z("", !0),
				v.value.isOverride ? (H(), q("div", {
					key: 1,
					style: G(h("#00BCD4", {
						emphasis: !0,
						startAlpha: .14,
						endAlpha: .08
					}))
				}, [I("div", ar, [I("span", or, W(J(f)("sidebar.generation.override", "Override")), 1), I("span", sr, W(v.value.overrideLabel), 1)])], 4)) : z("", !0),
				v.value.isTruncated ? (H(), q("div", {
					key: 2,
					style: G(h("#FF9800", {
						emphasis: !0,
						startAlpha: .12,
						endAlpha: .08
					}))
				}, [I("div", cr, W(J(f)("sidebar.generation.metadataTruncated", "Metadata Truncated")), 1), I("div", lr, W(J(f)("sidebar.generation.metadataTruncatedBody", "Generation data is incomplete because it exceeded the size limit.")), 1)], 4)) : z("", !0),
				v.value.kind === "media-only" ? (H(), q("div", {
					key: 3,
					style: G(h("#9E9E9E", {
						emphasis: !0,
						startAlpha: .1,
						endAlpha: .06
					}))
				}, [I("div", ur, W(J(f)("sidebar.generation.generationData", "Generation Data")), 1), I("div", dr, W(v.value.mediaOnlyMessage), 1)], 4)) : z("", !0),
				v.value.kind === "full" ? (H(), q(F, { key: 4 }, [
					v.value.ltxDirector ? (H(), q("div", {
						key: 0,
						style: G(h("#26C6DA", {
							emphasis: !0,
							startAlpha: .15,
							endAlpha: .08
						}))
					}, [
						I("div", fr, [I("div", pr, W(v.value.ltxDirector.title || "LTX Director"), 1), t[8] ||= I("span", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "#26C6DA",
							background: "rgba(38,198,218,0.14)",
							border: "1px solid rgba(38,198,218,0.32)",
							"border-radius": "999px",
							padding: "2px 8px"
						} }, " Director ", -1)]),
						v.value.ltxDirector.fields.length ? (H(), q("div", mr, [(H(!0), q(F, null, L(v.value.ltxDirector.fields, (e) => (H(), q("div", {
							key: `ltx-field-${e.label}`,
							style: {
								border: "1px solid rgba(255,255,255,0.10)",
								"border-radius": "6px",
								background: "rgba(255,255,255,0.045)",
								padding: "7px 8px",
								"min-width": "0"
							}
						}, [I("div", hr, W(e.label), 1), I("div", gr, W(e.value), 1)]))), 128))])) : z("", !0),
						v.value.ltxDirector.globalPrompt ? (H(), q("div", _r, [t[9] ||= I("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#66BB6A",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " Global Prompt ", -1), I("div", {
							title: J(f)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[0] ||= (e) => j(v.value.ltxDirector.globalPrompt, e.currentTarget)
						}, W(v.value.ltxDirector.globalPrompt), 9, vr)])) : z("", !0),
						v.value.ltxDirector.segments.length ? (H(), q("div", yr, [(H(!0), q(F, null, L(v.value.ltxDirector.segments, (e) => (H(), q("div", {
							key: e.key,
							style: {
								border: "1px solid rgba(38,198,218,0.30)",
								"border-radius": "6px",
								background: "rgba(38,198,218,0.075)",
								padding: "10px"
							}
						}, [I("div", br, [I("div", xr, W(e.label), 1), I("div", Sr, [e.inLabel ? (H(), q("span", Cr, " in " + W(e.inLabel), 1)) : z("", !0), e.outLabel ? (H(), q("span", wr, " out " + W(e.outLabel), 1)) : z("", !0)])]), I("div", Tr, [e.filename ? (H(), ue(Qn, {
							key: 0,
							"input-file": {
								filename: e.filename,
								filepath: e.filepath || e.filename,
								role: e.type || "segment",
								roleLabel: e.type || "segment",
								isVideo: e.isVideo,
								isAudio: e.isAudio,
								previewCandidates: e.previewCandidates
							}
						}, null, 8, ["input-file"])) : z("", !0), I("div", Er, [e.prompt ? (H(), q("div", {
							key: 0,
							title: J(f)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: (t) => j(e.prompt, t.currentTarget)
						}, W(e.prompt), 9, Dr)) : z("", !0), e.filename || e.type ? (H(), q("div", Or, [e.type ? (H(), q("span", kr, W(e.type), 1)) : z("", !0), e.filename ? (H(), q("span", Ar, W(e.filename), 1)) : z("", !0)])) : z("", !0)])])]))), 128))])) : z("", !0)
					], 4)) : z("", !0),
					v.value.ideogram ? (H(), q("div", {
						key: 1,
						style: G(h("#FFB300", {
							emphasis: !0,
							startAlpha: .15,
							endAlpha: .08
						}))
					}, [
						I("div", jr, [I("div", Mr, W(v.value.ideogram.title || "Ideogram 4"), 1), t[10] ||= I("span", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "#FFCA28",
							background: "rgba(255,179,0,0.14)",
							border: "1px solid rgba(255,179,0,0.32)",
							"border-radius": "999px",
							padding: "2px 8px"
						} }, " Prompt JSON ", -1)]),
						v.value.ideogram.fields.length ? (H(), q("div", Nr, [(H(!0), q(F, null, L(v.value.ideogram.fields, (e) => (H(), q("div", {
							key: `ideogram-field-${e.label}`,
							style: {
								border: "1px solid rgba(255,255,255,0.10)",
								"border-radius": "6px",
								background: "rgba(255,255,255,0.045)",
								padding: "7px 8px",
								"min-width": "0"
							}
						}, [I("div", Pr, W(e.label), 1), I("div", Fr, W(e.value), 1)]))), 128))])) : z("", !0),
						v.value.ideogram.highLevelDescription ? (H(), q("div", Ir, [t[11] ||= I("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#81C784",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " High Level Description ", -1), I("div", {
							title: J(f)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[1] ||= (e) => j(v.value.ideogram.highLevelDescription, e.currentTarget)
						}, W(v.value.ideogram.highLevelDescription), 9, Lr)])) : z("", !0),
						v.value.ideogram.background ? (H(), q("div", Rr, [t[12] ||= I("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#64B5F6",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " Background ", -1), I("div", {
							title: J(f)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[2] ||= (e) => j(v.value.ideogram.background, e.currentTarget)
						}, W(v.value.ideogram.background), 9, zr)])) : z("", !0),
						v.value.ideogram.elements.length ? (H(), q("div", Br, [(H(!0), q(F, null, L(v.value.ideogram.elements, (e) => (H(), q("div", {
							key: e.key,
							style: {
								border: "1px solid rgba(255,179,0,0.30)",
								"border-radius": "6px",
								background: "rgba(255,179,0,0.075)",
								padding: "10px"
							}
						}, [
							I("div", Vr, [I("div", Hr, W(e.label), 1), e.bbox ? (H(), q("span", Ur, " bbox " + W(e.bbox), 1)) : z("", !0)]),
							e.description ? (H(), q("div", {
								key: 0,
								title: J(f)("action.clickToCopy", "Click to copy"),
								style: {
									"font-size": "12px",
									color: "var(--fg-color,#eee)",
									"line-height": "1.45",
									"white-space": "pre-wrap",
									"word-break": "break-word",
									cursor: "pointer"
								},
								onClick: (t) => j(e.description, t.currentTarget)
							}, W(e.description), 9, Wr)) : z("", !0),
							e.palette.length ? (H(), q("div", Gr, [(H(!0), q(F, null, L(e.palette, (t) => (H(), q("span", {
								key: `${e.key}-${t}`,
								title: t,
								style: G({
									width: "18px",
									height: "18px",
									borderRadius: "4px",
									border: "1px solid rgba(255,255,255,0.28)",
									background: t
								}),
								onClick: (e) => j(t, e.currentTarget)
							}, null, 12, Kr))), 128))])) : z("", !0)
						]))), 128))])) : z("", !0),
						I("details", qr, [t[13] ||= I("summary", { style: {
							cursor: "pointer",
							padding: "8px 10px",
							"font-size": "10px",
							"font-weight": "800",
							color: "#FFCA28",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px"
						} }, " JSON sent to text encoder ", -1), I("pre", {
							title: J(f)("action.clickToCopy", "Click to copy"),
							style: {
								margin: "0",
								padding: "10px",
								"max-height": "260px",
								overflow: "auto",
								"font-size": "11px",
								"line-height": "1.35",
								color: "rgba(255,255,255,0.9)",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[3] ||= (e) => j(v.value.ideogram.json, e.currentTarget)
						}, W(v.value.ideogram.json), 9, Jr)])
					], 4)) : z("", !0),
					!v.value.ltxDirector && !v.value.ideogram && v.value.promptTabs.length ? (H(), q("div", {
						key: 2,
						style: G(h("#4CAF50", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [
						I("div", Yr, W(J(f)("sidebar.generation.promptPipeline", "Prompt Pipeline ({count} variants)", { count: v.value.promptTabs.length })), 1),
						I("div", Xr, [(H(!0), q(F, null, L(v.value.promptTabs, (e, t) => (H(), ue(r, {
							key: e.label,
							type: "button",
							severity: "secondary",
							text: "",
							rounded: "",
							style: G({
								appearance: "none",
								border: n.value === t ? "1px solid #4CAF50" : "1px solid var(--border-color, rgba(255,255,255,0.12))",
								borderRadius: "999px",
								background: n.value === t ? "#4CAF5033" : "rgba(127,127,127,0.12)",
								color: n.value === t ? "#4CAF50" : "var(--fg-color, #ddd)",
								fontSize: "11px",
								padding: "4px 10px",
								cursor: "pointer",
								fontWeight: n.value === t ? "700" : "500",
								boxShadow: n.value === t ? "0 0 0 1px #4CAF5055 inset" : "none"
							}),
							onClick: (e) => n.value = t
						}, {
							default: B(() => [K(W(e.label), 1)]),
							_: 2
						}, 1032, ["style", "onClick"]))), 128))]),
						(H(!0), q(F, null, L(v.value.promptTabs, (e, t) => ce((H(), q("div", {
							key: `${e.label}-panel`,
							style: {
								display: "flex",
								"flex-direction": "column",
								gap: "8px",
								border: "1px solid rgba(76, 175, 80, 0.35)",
								"border-radius": "6px",
								background: "linear-gradient(135deg, rgba(76, 175, 80, 0.12) 0%, rgba(33, 150, 243, 0.08) 100%)",
								"box-shadow": "0 0 0 1px rgba(76, 175, 80, 0.12) inset",
								padding: "10px"
							}
						}, [
							I("div", Zr, W(J(f)("sidebar.generation.positive", "POSITIVE")), 1),
							I("div", {
								style: {
									"font-size": "12px",
									color: "var(--fg-color, #ddd)",
									"white-space": "pre-wrap",
									"line-height": "1.35",
									cursor: "pointer"
								},
								onClick: (t) => j(e.positive, t.currentTarget)
							}, W(e.positive), 9, Qr),
							e.negative ? (H(), q(F, { key: 0 }, [I("div", $r, W(J(f)("sidebar.generation.negative", "NEGATIVE")), 1), I("div", {
								style: {
									"font-size": "12px",
									color: "var(--fg-color, #ddd)",
									"white-space": "pre-wrap",
									"line-height": "1.35",
									cursor: "pointer"
								},
								onClick: (t) => j(e.negative, t.currentTarget)
							}, W(e.negative), 9, ei)], 64)) : z("", !0)
						])), [[ge, n.value === t]])), 128))
					], 4)) : !v.value.ltxDirector && !v.value.ideogram && v.value.positivePrompt ? (H(), q("div", {
						key: 3,
						style: G(h("#4CAF50", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [I("div", ti, [I("span", null, W(J(f)("sidebar.generation.positivePrompt", "Positive Prompt")), 1), v.value.positivePromptOverride ? (H(), q("span", {
						key: 0,
						style: G(_()),
						title: J(f)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
					}, W(J(f)("sidebar.generation.override", "override")), 13, ni)) : z("", !0)]), I("div", {
						title: J(f)("action.clickToCopy", "Click to copy"),
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.9))",
							"line-height": "1.5",
							"white-space": "pre-wrap",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: t[4] ||= (e) => j(v.value.positivePrompt, e.currentTarget)
					}, W(v.value.positivePrompt), 9, ri)], 4)) : z("", !0),
					!v.value.ltxDirector && !v.value.ideogram && !v.value.promptTabs.length && v.value.negativePrompt ? (H(), q("div", {
						key: 4,
						style: G(h("#F44336", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [I("div", ii, [I("span", null, W(J(f)("sidebar.generation.negativePrompt", "Negative Prompt")), 1), v.value.negativePromptOverride ? (H(), q("span", {
						key: 0,
						style: G(_()),
						title: J(f)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
					}, W(J(f)("sidebar.generation.override", "override")), 13, ai)) : z("", !0)]), I("div", {
						title: J(f)("action.clickToCopy", "Click to copy"),
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.9))",
							"line-height": "1.5",
							"white-space": "pre-wrap",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: t[5] ||= (e) => j(v.value.negativePrompt, e.currentTarget)
					}, W(v.value.negativePrompt), 9, oi)], 4)) : z("", !0)
				], 64)) : z("", !0),
				b.value ? (H(), q("div", {
					key: 5,
					style: {
						background: "linear-gradient(135deg, rgba(0, 188, 212, 0.14) 0%, rgba(33, 150, 243, 0.10) 100%)",
						border: "1px solid rgba(0, 188, 212, 0.40)",
						"border-radius": "6px",
						padding: "12px",
						display: "flex",
						"flex-direction": "column",
						gap: "10px"
					},
					class: _e({ "mjr-ai-disabled-block": !y.value })
				}, [
					v.value.showAlignment ? (H(), q(F, { key: 0 }, [
						I("div", si, [I("span", { title: J(f)("sidebar.generation.promptAlignmentTooltip", "How closely the generated image matches the prompt (SigLIP2 score)") }, W(J(f)("sidebar.generation.promptAlignment", "Prompt Alignment")), 9, ci)]),
						I("div", li, [
							I("div", ui, [I("div", { style: G({
								height: "100%",
								width: l.value.fillWidth,
								background: l.value.fillColor,
								borderRadius: "4px",
								transition: "width 0.6s ease, background 0.4s ease"
							}) }, null, 4)]),
							I("span", { style: G({
								fontSize: "13px",
								fontWeight: "700",
								color: l.value.scoreColor,
								minWidth: "60px",
								textAlign: "right",
								fontFamily: "'Consolas', 'Monaco', monospace"
							}) }, W(l.value.scoreText), 5),
							I("span", { style: G({
								fontSize: "9px",
								fontWeight: "700",
								padding: "2px 6px",
								borderRadius: "3px",
								background: l.value.qualityBackground,
								color: l.value.qualityColor,
								textTransform: "uppercase",
								letterSpacing: "0.5px"
							}) }, W(l.value.qualityText), 5)
						]),
						l.value.aiStatusVisible ? (H(), q("div", di, W(l.value.aiStatusText), 1)) : z("", !0)
					], 64)) : z("", !0),
					I("div", fi, [I("span", { title: J(f)("sidebar.generation.aiCaptionTooltip", "AI caption generated by Florence-2") }, W(v.value.captionLabel), 9, pi), I("div", mi, [R(r, {
						type: "button",
						class: "mjr-ai-control",
						severity: "secondary",
						text: "",
						disabled: !S.value || c.value,
						style: G([{
							border: "1px solid rgba(0,188,212,0.45)",
							background: "rgba(0,188,212,0.12)",
							color: "#00BCD4",
							"border-radius": "4px",
							"font-size": "10px",
							"font-weight": "600",
							padding: "2px 8px",
							cursor: "pointer"
						}, {
							opacity: S.value ? "1" : "0.6",
							cursor: S.value ? "pointer" : "default"
						}]),
						onClick: me(oe, ["stop"])
					}, {
						default: B(() => [K(W(s.value), 1)]),
						_: 1
					}, 8, ["disabled", "style"]), R(r, {
						type: "button",
						class: "mjr-ai-control",
						severity: "secondary",
						text: "",
						disabled: !C.value,
						style: G([{
							border: "1px solid rgba(0,188,212,0.45)",
							background: "rgba(0,188,212,0.12)",
							color: "#00BCD4",
							"border-radius": "4px",
							"font-size": "10px",
							"font-weight": "600",
							padding: "2px 8px",
							cursor: "pointer"
						}, {
							opacity: C.value ? "1" : "0.6",
							cursor: C.value ? "pointer" : "default"
						}]),
						onClick: me(se, ["stop"])
					}, {
						default: B(() => [K(W(a.value), 1)]),
						_: 1
					}, 8, ["disabled", "style"])])]),
					I("div", {
						title: y.value ? J(f)("sidebar.generation.copyCaptionTooltip", "Click to copy caption") : J(f)("sidebar.generation.aiCaptionDisabled", "AI caption controls are disabled"),
						style: G({
							marginTop: "4px",
							padding: "8px",
							borderRadius: "6px",
							border: "1px solid rgba(0, 188, 212, 0.30)",
							background: "rgba(0, 188, 212, 0.08)",
							color: "rgba(230, 250, 255, 0.95)",
							fontSize: "11px",
							lineHeight: "1.45",
							whiteSpace: "pre-wrap",
							wordBreak: "break-word",
							cursor: C.value ? "copy" : "default"
						}),
						onClick: se
					}, W(x.value), 13, hi)
				], 2)) : z("", !0),
				w.value.length ? (H(), q("div", {
					key: 6,
					style: G(h("#9C27B0", {
						emphasis: !0,
						startAlpha: .18,
						endAlpha: .1
					}))
				}, [I("div", gi, W(J(f)("sidebar.generation.models", "Models")), 1), I("div", _i, [(H(!0), q(F, null, L(w.value, (e) => (H(), q("div", {
					key: `models-top-${e.key}`,
					style: G(O(k(e), !0))
				}, [
					I("div", { style: G({
						fontSize: "10px",
						fontWeight: "800",
						color: k(e),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, W(e.label), 5),
					(H(!0), q(F, null, L(e.modelFields, (t) => (H(), q("div", {
						key: `model-top-${e.key}-${t.label}`,
						style: {
							display: "flex",
							"flex-direction": "column",
							gap: "3px",
							"min-width": "0"
						}
					}, [I("span", vi, W(t.label), 1), I("span", {
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.96))",
							"line-height": "1.35",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: (e) => j(t.value, e.currentTarget)
					}, W(t.value || "-"), 9, yi)]))), 128)),
					e.loras.length ? (H(), q("div", bi, [t[14] ||= I("span", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.58)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "LoRA", -1), (H(!0), q(F, null, L(e.loras, (t, n) => (H(), q("span", {
						key: `model-top-${e.key}-lora-${n}`,
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.92))",
							"line-height": "1.35",
							"word-break": "break-word",
							padding: "6px 8px",
							"border-radius": "6px",
							background: "rgba(255,255,255,0.05)",
							border: "1px solid rgba(255,255,255,0.08)",
							cursor: "pointer"
						},
						onClick: (e) => j(t, e.currentTarget)
					}, W(t), 9, xi))), 128))])) : z("", !0)
				], 4))), 128))])], 4)) : z("", !0),
				v.value.lyrics ? (H(), q("div", {
					key: 7,
					style: G(h("#00BCD4", { emphasis: !1 }))
				}, [I("div", Si, [I("span", null, W(J(f)("sidebar.generation.lyrics", "Lyrics")), 1)]), I("div", Ci, W(v.value.lyrics), 1)], 4)) : z("", !0),
				v.value.branchCards.length ? (H(), q(F, { key: 8 }, [
					z("", !0),
					T.value.length ? (H(), q("div", {
						key: 1,
						style: G(h("#FF9800", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [I("div", wi, W(J(f)("sidebar.generation.sampling", "Sampling")), 1), I("div", Ti, [(H(!0), q(F, null, L(T.value, (e) => (H(), q("div", {
						key: `sampling-${e.key}`,
						style: G(O(A(e), !0))
					}, [I("div", { style: G({
						fontSize: "10px",
						fontWeight: "800",
						color: A(e),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, W(e.label), 5), (H(!0), q(F, null, L(e.samplingFields, (t) => (H(), q("div", {
						key: `sampling-row-${e.key}-${t.label}`,
						style: {
							display: "grid",
							"grid-template-columns": "minmax(48px,0.8fr) minmax(0,1fr)",
							gap: "8px",
							"font-size": "11px",
							color: "rgba(255,255,255,0.72)",
							"align-items": "start"
						}
					}, [I("span", null, W(t.label), 1), I("span", {
						style: {
							color: "var(--fg-color, #ddd)",
							"word-break": "break-word",
							"text-align": "right",
							cursor: "pointer"
						},
						onClick: (e) => j(t.value, e.currentTarget)
					}, W(t.value), 9, Ei)]))), 128))], 4))), 128))])], 4)) : z("", !0),
					z("", !0)
				], 64)) : v.value.modelGroups.length ? (H(), q("div", {
					key: 9,
					style: G(h("#9C27B0", {
						emphasis: !0,
						startAlpha: .18,
						endAlpha: .1
					}))
				}, [I("div", Di, W(J(f)("sidebar.generation.models", "Models")), 1), I("div", Oi, [(H(!0), q(F, null, L(v.value.modelGroups, (e) => (H(), q("div", {
					key: `model-group-${e.key}`,
					style: G(O(te(e.key), !0))
				}, [
					I("div", ki, [I("div", { style: G({
						fontSize: "10px",
						fontWeight: "800",
						color: te(e.key),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, W(e.label), 5), I("span", { style: G({
						fontSize: "9px",
						fontWeight: "700",
						color: "#fff",
						background: m(te(e.key), .22),
						border: `1px solid ${m(te(e.key), .48)}`,
						borderRadius: "999px",
						padding: "2px 8px",
						letterSpacing: "0.4px",
						textTransform: "uppercase"
					}) }, W(e.loras?.length || 0) + " LoRA ", 5)]),
					I("div", Ai, [t[15] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.58)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, " UNet ", -1), I("div", {
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.96))",
							"line-height": "1.45",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: (t) => j(e.model, t.currentTarget)
					}, W(e.model || "-"), 9, ji)]),
					e.loras?.length ? (H(), q("div", Mi, [I("div", Ni, W(J(f)("sidebar.generation.loraStack", "LoRA Stack")), 1), I("div", Pi, [(H(!0), q(F, null, L(e.loras, (t, n) => (H(), q("div", {
						key: `${e.key}-lora-${n}`,
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.92))",
							"line-height": "1.4",
							"word-break": "break-word",
							padding: "6px 8px",
							"border-radius": "6px",
							background: "rgba(255,255,255,0.05)",
							border: "1px solid rgba(255,255,255,0.08)",
							cursor: "pointer"
						},
						onClick: (e) => j(t, e.currentTarget)
					}, W(t), 9, Fi))), 128))])])) : z("", !0)
				], 4))), 128))])], 4)) : z("", !0),
				(H(!0), q(F, null, L(E.value, (e) => (H(), q("div", {
					key: e.key,
					style: G(h(e.accent, { emphasis: e.emphasis }))
				}, [I("div", { style: G({
					fontSize: "11px",
					fontWeight: "600",
					color: e.accent,
					textTransform: "uppercase",
					letterSpacing: "0.5px",
					marginBottom: "10px"
				}) }, W(e.title), 5), I("div", Ii, [(H(!0), q(F, null, L(e.fields, (t) => (H(), q(F, { key: `${e.key}-${t.label}` }, [I("div", {
					title: t.label,
					style: {
						"font-size": "11px",
						color: "var(--mjr-muted, rgba(127,127,127,0.9))",
						"font-weight": "500",
						display: "flex",
						"align-items": "center",
						gap: "6px"
					}
				}, [I("span", null, W(t.label) + ":", 1), t.override ? (H(), q("span", {
					key: 0,
					style: G(_()),
					title: J(f)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
				}, W(J(f)("sidebar.generation.override", "override")), 13, Ri)) : z("", !0)], 8, Li), I("div", {
					title: `${t.label}: ${t.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.95))",
						"word-break": "break-word",
						"white-space": "pre-wrap",
						cursor: "pointer"
					},
					onClick: (e) => j(t.value, e.currentTarget)
				}, W(t.value), 9, zi)], 64))), 128))])], 4))), 128)),
				v.value.notesFields.length ? (H(), q("div", {
					key: 10,
					style: G(h("#4CAF50", { emphasis: !1 }))
				}, [I("div", Bi, W(J(f)("sidebar.generation.notes", "Notes")), 1), (H(!0), q(F, null, L(v.value.notesFields, (e) => (H(), q("div", {
					key: e.label,
					title: `${e.label}: ${e.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.5",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: (t) => j(e.value, t.currentTarget)
				}, W(e.value), 9, Vi))), 128))], 4)) : z("", !0),
				v.value.moduleBlocks.length ? (H(), q("div", {
					key: 11,
					style: G(h("#26C6DA", {
						emphasis: !0,
						startAlpha: .14,
						endAlpha: .08
					}))
				}, [I("div", Hi, W(J(f)("sidebar.generation.modules", "Modules")), 1), I("div", Ui, [(H(!0), q(F, null, L(v.value.moduleBlocks, (e) => (H(), q("div", {
					key: `module-${e.key}-${e.title}`,
					style: G(O(e.accent, !1))
				}, [I("div", { style: G({
					fontSize: "10px",
					fontWeight: "800",
					color: e.accent,
					letterSpacing: "0.6px",
					textTransform: "uppercase"
				}) }, W(e.title), 5), (H(!0), q(F, null, L(e.fields, (t) => (H(), q("div", {
					key: `module-${e.key}-${t.label}`,
					style: {
						display: "flex",
						"flex-direction": "column",
						gap: "3px",
						"min-width": "0"
					}
				}, [I("span", Wi, W(t.label), 1), I("span", {
					title: `${t.label}: ${t.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.35",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: (e) => j(t.value, e.currentTarget)
				}, W(t.value), 9, Gi)]))), 128))], 4))), 128))])], 4)) : z("", !0),
				v.value.ttsInstruction ? (H(), q("div", {
					key: 12,
					style: G(h("#26A69A", { emphasis: !1 }))
				}, [I("div", Ki, [I("span", null, W(J(f)("sidebar.generation.ttsInstruction", "TTS Instruction")), 1)]), I("div", {
					title: J(f)("action.clickToCopy", "Click to copy"),
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.5",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: t[6] ||= (e) => j(v.value.ttsInstruction, e.currentTarget)
				}, W(v.value.ttsInstruction), 9, qi)], 4)) : z("", !0),
				v.value.seed !== null && v.value.seed !== void 0 && v.value.seed !== "" ? (H(), q("div", {
					key: 13,
					style: G(g())
				}, [I("div", Ji, W(J(f)("sidebar.generation.seed", "SEED")), 1), I("div", {
					title: J(f)("sidebar.generation.copySeedTooltip", "Click to copy seed: {seed}", { seed: v.value.seed }),
					style: {
						"font-size": "18px",
						"font-weight": "700",
						color: "#fff",
						"font-family": "'Consolas', 'Monaco', monospace",
						"letter-spacing": "1px",
						cursor: "pointer",
						padding: "4px 8px",
						"border-radius": "4px",
						transition: "background 0.2s"
					},
					onClick: t[7] ||= (e) => j(v.value.seed, e.currentTarget, "rgba(76, 175, 80, 0.4)")
				}, W(v.value.seed), 9, Yi)], 4)) : z("", !0),
				v.value.inputFiles.length ? (H(), q("div", {
					key: 14,
					style: G(h("#4CAF50", {
						emphasis: !0,
						startAlpha: .16,
						endAlpha: .1
					}))
				}, [I("div", {
					title: J(f)("tooltip.generationInputs", "Input files used in generation"),
					style: {
						"font-size": "11px",
						"font-weight": "600",
						color: "#4CAF50",
						"text-transform": "uppercase",
						"letter-spacing": "0.5px",
						"margin-bottom": "8px"
					}
				}, W(J(f)("sidebar.generation.sourceFiles", "Source Files")), 9, Xi), I("div", Zi, [(H(!0), q(F, null, L(v.value.inputFiles, (e) => (H(), ue(Qn, {
					key: e.id,
					"input-file": e
				}, null, 8, ["input-file"]))), 128))])], 4)) : z("", !0)
			]));
		};
	}
}), $i = {
	key: 0,
	class: "mjr-sidebar-section",
	style: {
		background: "var(--comfy-menu-bg, rgba(0,0,0,0.2))",
		border: "1px solid var(--border-color, rgba(255,255,255,0.14))",
		"border-radius": "8px",
		padding: "12px",
		"min-width": "300px"
	}
}, ea = { style: { "margin-bottom": "12px" } }, ta = { style: {
	"font-size": "16px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.94)",
	"line-height": "1.25",
	overflow: "hidden",
	"text-overflow": "ellipsis"
} }, na = ["title"], ra = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "6px",
		"margin-top": "8px",
		"min-width": "0"
	},
	"aria-label": "Workflow metadata badges"
}, ia = ["title"], aa = { style: {
	overflow: "hidden",
	"text-overflow": "ellipsis",
	"white-space": "nowrap"
} }, oa = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "8px",
	"margin-bottom": "10px"
} }, sa = { style: {
	padding: "4px 9px",
	"border-radius": "999px",
	background: "rgba(33,150,243,0.14)",
	border: "1px solid rgba(33,150,243,0.30)",
	"font-size": "11px",
	"font-weight": "700",
	color: "#90CAF9",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, ca = {
	key: 0,
	style: {
		padding: "4px 9px",
		"border-radius": "999px",
		background: "rgba(255,255,255,0.06)",
		border: "1px solid rgba(255,255,255,0.12)",
		"font-size": "11px",
		"font-weight": "600",
		color: "rgba(255,255,255,0.82)"
	}
}, la = { style: {
	display: "grid",
	"grid-template-columns": "repeat(2, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, ua = {
	key: 0,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, da = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, fa = {
	key: 1,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, pa = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, ma = {
	key: 2,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, ha = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, ga = {
	key: 3,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, _a = { style: {
	"font-size": "12px",
	"font-weight": "650",
	color: "rgba(255,255,255,0.84)",
	"margin-top": "3px"
} }, va = {
	key: 0,
	style: {
		"font-size": "11px",
		color: "rgba(255,255,255,0.54)",
		"margin-top": "2px"
	}
}, ya = {
	key: 0,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(244,67,54,0.08)",
		border: "1px solid rgba(244,67,54,0.25)"
	}
}, ba = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, xa = {
	key: 1,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.035)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, Sa = {
	key: 0,
	style: {
		"font-size": "12px",
		"line-height": "1.45",
		color: "rgba(255,255,255,0.82)",
		"white-space": "pre-wrap"
	}
}, Ca = { style: {
	display: "grid",
	"grid-template-columns": "repeat(3, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, wa = {
	key: 2,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(76,175,80,0.07)",
		border: "1px solid rgba(76,175,80,0.22)"
	}
}, Ta = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Ea = { style: {
	"font-size": "11px",
	color: "rgba(255,255,255,0.62)"
} }, Da = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "6px"
	}
}, Oa = {
	key: 0,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, ka = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, Aa = {
	key: 1,
	style: {
		"font-size": "12px",
		color: "rgba(255,255,255,0.78)"
	}
}, ja = {
	key: 2,
	style: {
		"margin-top": "7px",
		"font-size": "11px",
		color: "rgba(255,255,255,0.58)"
	}
}, Ma = {
	key: 3,
	style: {
		"margin-top": "8px",
		"font-size": "11px",
		color: "rgba(255,255,255,0.62)"
	}
}, Na = { key: 0 }, Pa = { style: {
	display: "grid",
	"grid-template-columns": "repeat(3, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, Fa = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, Ia = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, La = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, Ra = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, za = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, Ba = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Va = {
	key: 3,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.03)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, Ha = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px",
	"margin-bottom": "8px",
	"min-width": "0"
} }, Ua = { style: {
	"min-width": "0",
	flex: "1 1 auto"
} }, Wa = ["title"], Ga = ["title"], Ka = { style: {
	display: "flex",
	gap: "8px",
	"align-items": "center"
} }, qa = ["placeholder"], Ja = {
	key: 4,
	class: "mjr-workflow-tree-wrap"
}, Ya = { class: "mjr-workflow-tree-node" }, Xa = { class: "mjr-workflow-tree-node-name" }, Za = {
	key: 0,
	class: "mjr-workflow-tree-node-type"
}, Qa = { class: "mjr-menu-item-hint" }, $a = {
	key: 0,
	class: "mjr-section-hint"
}, eo = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px",
	"margin-top": "8px"
} }, to = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "6px",
	"align-items": "center"
} }, no = {
	key: 5,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit, minmax(180px, 1fr))",
		gap: "8px",
		"align-items": "stretch",
		"margin-top": "10px",
		"margin-bottom": "10px"
	}
}, ro = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "2px",
	"min-width": "0"
} }, io = { style: {
	"font-size": "13px",
	"font-weight": "600"
} }, ao = { style: {
	"font-size": "11px",
	color: "rgba(255,255,255,0.58)"
} }, oo = { style: {
	display: "flex",
	gap: "10px",
	"align-items": "stretch",
	"margin-top": "10px"
} }, so = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	gap: "10px",
	"margin-top": "8px",
	"font-size": "11px",
	color: "rgba(255,255,255,0.58)"
} }, co = ["open"], lo = { style: {
	background: "rgba(0,0,0,0.5)",
	padding: "10px",
	"border-radius": "6px",
	"font-size": "11px",
	overflow: "auto",
	"max-height": "180px",
	margin: "10px 0 0 0",
	color: "#90CAF9",
	"font-family": "'Consolas', 'Monaco', monospace"
} }, uo = 1, fo = 8, po = 250, mo = /* @__PURE__ */ pe({
	__name: "SidebarWorkflowSection",
	props: { asset: {} },
	setup(t) {
		let n = t, r = Object.freeze({
			nodeColors: !0,
			showLinks: !0,
			showGroups: !0,
			renderBypassState: !0,
			renderErrorState: !0,
			showViewport: !0,
			showNodeLabels: !1,
			size: "comfortable"
		}), i = Object.freeze({
			zoom: 1,
			centerX: null,
			centerY: null,
			hoveredNodeId: null
		}), o = Object.freeze([
			{
				key: "compact",
				label: "Compact",
				height: 120
			},
			{
				key: "comfortable",
				label: "Comfort",
				height: 160
			},
			{
				key: "expanded",
				label: "Expanded",
				height: 220
			}
		]), u = Y(null), d = Y(""), p = Y(!1), m = Y(!1), h = Y(null), _ = Y(!1), y = Y(null), S = Y([]), w = Y(null), T = Y(!1), O = Y(!1), k = Y(ge()), A = Y({ ...i }), ee = Y("crosshair"), j = Y(""), M = null, N = null, P = null;
		function ne(e, t, n) {
			let r = Number(e);
			return Number.isFinite(r) ? Math.max(t, Math.min(n, r)) : t;
		}
		function re(e) {
			e && typeof e == "object" && (A.value = {
				...A.value,
				zoom: ne(e.zoom ?? A.value.zoom, uo, fo),
				centerX: Number.isFinite(Number(e.centerX)) ? Number(e.centerX) : null,
				centerY: Number.isFinite(Number(e.centerY)) ? Number(e.centerY) : null
			});
		}
		function oe() {
			A.value = { ...i }, j.value = "";
		}
		function se(e) {
			let t = e?.metadata_raw ?? null;
			if (!t) return null;
			if (typeof t == "object") return t;
			if (typeof t == "string") {
				let e = t.trim();
				if (!e) return null;
				try {
					let t = JSON.parse(e);
					return t && typeof t == "object" ? t : null;
				} catch {
					return null;
				}
			}
			return null;
		}
		function le(e) {
			try {
				let t = Object.entries(e || {});
				if (!t.length) return !1;
				let n = 0;
				for (let [, e] of t.slice(0, 50)) if (e && typeof e == "object" && (e.inputs && typeof e.inputs == "object" && (n += 1), n >= 2)) return !0;
			} catch {
				return !1;
			}
			return !1;
		}
		function pe(e) {
			let t = se(e), n = e?.workflow || e?.Workflow || e?.comfy_workflow || t?.workflow || t?.Workflow || t?.comfy_workflow || null;
			if (!n) return null;
			if (typeof n == "object") return n;
			if (typeof n == "string") {
				let e = n.trim();
				if (!e) return null;
				try {
					return JSON.parse(e);
				} catch {
					return null;
				}
			}
			return null;
		}
		function me(e) {
			let t = se(e), n = e?.prompt || e?.Prompt || t?.prompt || t?.Prompt || null;
			if (!n) return null;
			if (typeof n == "object") return le(n) ? n : null;
			if (typeof n == "string") {
				let e = n.trim();
				if (!e) return null;
				try {
					let t = JSON.parse(e);
					return le(t) ? t : null;
				} catch {
					return null;
				}
			}
			return null;
		}
		function ge() {
			try {
				let e = te?.()?.workflowMinimap;
				if (e && typeof e == "object") return {
					...r,
					...e
				};
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = localStorage?.getItem?.(l);
				if (!e) return { ...r };
				let t = JSON.parse(e);
				if (!t || typeof t != "object") return { ...r };
				let n = {
					...r,
					...t
				};
				try {
					let e = te();
					e.workflowMinimap = {
						...e.workflowMinimap,
						...n
					}, D(e), localStorage?.removeItem?.(l);
				} catch (e) {
					console.debug?.(e);
				}
				return n;
			} catch {
				return { ...r };
			}
		}
		function ve(e) {
			try {
				let t = te();
				t.workflowMinimap = {
					...t.workflowMinimap,
					...e
				}, D(t);
			} catch (e) {
				console.debug?.(e);
			}
		}
		let X = V(() => {
			let e = pe(n.asset) || pe(h.value), t = me(n.asset) || me(h.value);
			return !e && !t ? null : e || ae(t);
		}), be = V(() => String(n.asset?.filepath || n.asset?.path || n.asset?.file_info?.filepath || "").trim()), xe = V(() => {
			if (be.value.toLowerCase().endsWith(".json")) return !0;
			let e = String(n.asset?.kind || "").trim().toLowerCase(), t = String(n.asset?.source || "").trim().toLowerCase();
			return e === "workflow" || t === "workflow";
		}), Se = V(() => String(n.asset?.display_name || n.asset?.name || n.asset?.filename || n.asset?.title || "Workflow").trim()), Ce = V(() => String(n.asset?.task || n.asset?.workflow_task || "").trim()), we = V(() => String(n.asset?.model_family || n.asset?.workflow_model_family || "").trim()), Te = V(() => String(n.asset?.provider || n.asset?.workflow_provider || "").trim()), Ee = V(() => String(n.asset?.runs_on || n.asset?.runsOn || "").trim().toLowerCase()), De = V(() => {
			let e = Ee.value, t = Te.value;
			return e === "api" && t ? `API · ${t}` : e ? t && t.toLowerCase() !== e ? `${e} · ${t}` : e : t;
		}), Oe = V(() => String(n.asset?.notes || "").trim()), ke = V(() => [
			n.asset?.detected_task ? `detected: ${n.asset.detected_task}` : "",
			n.asset?.detected_model_family ? n.asset.detected_model_family : "",
			n.asset?.detected_provider ? n.asset.detected_provider : ""
		].filter(Boolean).join(" · ")), Ae = V(() => Ke(n.asset?.missing_nodes || n.asset?.missingNodes)), je = V(() => Ke(n.asset?.missing_models || n.asset?.missingModels)), Me = V(() => Ke(n.asset?.tags || n.asset?.workflow_tags || n.asset?.tags_json)), Ne = V(() => Me.value.slice(0, 3)), Pe = V(() => Math.max(0, Me.value.length - Ne.value.length)), Fe = V(() => Ke(y.value?.missing_nodes)), Ie = V(() => Ke(y.value?.missing_models)), Le = V(() => Ke(y.value?.warnings)), Re = V(() => {
			let e = y.value;
			return e ? `${Number(e.node_count || 0)} nodes | ${Number(e.subgraph_count || 0)} subgraphs | ${Array.isArray(e.required_nodes) ? e.required_nodes.length : 0} node types` : "";
		}), ze = V(() => {
			let e = S.value?.[0];
			return e ? String(e.filename || "").replace(/\.json$/i, "") : "";
		}), Be = V(() => {
			let e = w.value;
			return e ? `${Number(e.changed?.length || 0)} changed | ${Number(e.added?.length || 0)} added | ${Number(e.removed?.length || 0)} removed` : "";
		}), Ve = V(() => {
			let e = Number(n.asset?.usage_count || n.asset?.usageCount || 0);
			return !Number.isFinite(e) || e <= 0 ? "" : `${Math.floor(e)} use${e === 1 ? "" : "s"}`;
		}), He = V(() => qe(n.asset?.last_loaded_at || n.asset?.lastLoadedAt)), Ue = V(() => qe(n.asset?.mtime || n.asset?.modified_at || n.asset?.updated_at)), We = V(() => {
			let e = [];
			n.asset?.favorite && e.push({
				key: "favorite",
				label: "Favorite",
				icon: "pi pi-star-fill",
				tone: "favorite"
			}), Ve.value && e.push({
				key: "usage",
				label: Ve.value,
				icon: "pi pi-play-circle",
				tone: "usage"
			}), He.value && e.push({
				key: "last-loaded",
				label: `Loaded ${He.value}`,
				icon: "pi pi-clock",
				tone: "loaded"
			});
			for (let t of Ne.value) e.push({
				key: `tag-${t}`,
				label: t,
				icon: "pi pi-tag",
				tone: "tag"
			});
			return Pe.value && e.push({
				key: "tags-more",
				label: `+${Pe.value} tags`,
				icon: "pi pi-tags",
				tone: "tag"
			}), e;
		});
		function Ge(e) {
			let t = "display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:750;line-height:1.1;overflow:hidden";
			return e === "favorite" ? `${t};background:rgba(255,193,7,0.15);border:1px solid rgba(255,193,7,0.34);color:#ffe082` : e === "usage" ? `${t};background:rgba(33,150,243,0.14);border:1px solid rgba(33,150,243,0.30);color:#90caf9` : e === "loaded" ? `${t};background:rgba(76,175,80,0.13);border:1px solid rgba(76,175,80,0.28);color:#a5d6a7` : `${t};background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);color:rgba(255,255,255,0.82)`;
		}
		function Ke(e) {
			if (Array.isArray(e)) return e.map((e) => String(e || "").trim()).filter(Boolean);
			if (typeof e == "string") {
				let t = e.trim();
				if (!t) return [];
				try {
					let e = JSON.parse(t);
					if (Array.isArray(e)) return Ke(e);
				} catch {
					return t.split(/[,\n]/).map((e) => e.trim()).filter(Boolean);
				}
			}
			return [];
		}
		function qe(e) {
			let t = Number(e);
			if (!Number.isFinite(t) || t <= 0) return "";
			let n = t > 1e10 ? t : t * 1e3;
			try {
				return new Date(n).toLocaleString();
			} catch {
				return "";
			}
		}
		async function Z() {
			if (X.value) return;
			let e = be.value;
			if (e && !m.value) {
				m.value = !0;
				try {
					let t = await g(e, { timeoutMs: 25e3 });
					if (!t?.ok) return;
					let n = t?.data?.workflow || t?.workflow || null, r = t?.data?.prompt || t?.prompt || null;
					if (!n && !r) return;
					h.value = {
						workflow: n,
						prompt: r
					};
				} catch (e) {
					console.debug?.(e);
				} finally {
					m.value = !1;
				}
			}
		}
		let Je = V(() => n.asset?.has_generation_data ? "Complete" : "Partial"), Ye = V(() => X.value ? JSON.stringify(X.value, null, 2) : ""), Xe = V(() => String(n.asset?.category || n.asset?.subfolder || n.asset?.folder || "").trim().replace(/^\/+|\/+$/g, "")), Ze = V(() => Xe.value ? Xe.value.split(/[\\/]+/).filter(Boolean) : []), Qe = V(() => Ze.value.at(-1) || Xe.value || "Root"), $e = V(() => Ze.value.slice(-1));
		function et(e, t) {
			let n = e?.id ?? e?.key ?? t + 1;
			return String(e?.title || e?._meta?.title || e?.type || e?.class_type || e?.name || `Node ${n}`);
		}
		function tt(e) {
			return String(e?.type || e?.class_type || e?.name || "").trim();
		}
		function nt() {
			d.value = Xe.value;
		}
		async function rt() {
			if (!xe.value) return;
			let e = String(n.asset?.filepath || n.asset?.path || n.asset?.file_info?.filepath || "").trim();
			if (!e) {
				a(f("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let t = String(d.value || "").trim();
			if (t !== Xe.value) {
				p.value = !0;
				try {
					let n = await C({
						filepath: e,
						category: t
					}, { timeoutMs: 3e4 });
					if (!n?.ok) {
						a(n?.error || f("toast.workflowMoveFailed", "Failed to move workflow."), "error");
						return;
					}
					d.value = String(n?.data?.workflow?.category || t || "").trim(), a(f("toast.workflowCategoryUpdated", "Workflow category updated"), "success", 1800);
				} catch {
					a(f("toast.workflowMoveFailed", "Failed to move workflow."), "error");
				} finally {
					p.value = !1;
				}
			}
		}
		async function it() {
			let t = be.value;
			if (!t) {
				a(f("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let r = await b({
				filepath: t,
				limit: 12
			}, { timeoutMs: 15e3 });
			if (!r?.ok) {
				a(r?.error || f("toast.workflowLoadFailed", "Failed to load workflow."), "error");
				return;
			}
			let i = Array.isArray(r.data) ? r.data : [];
			if (!i.length) {
				a(f("toast.workflowThumbnailNoCandidates", "No linked outputs are available for this workflow yet."), "warning", 2600);
				return;
			}
			let o = await mn({
				title: f("ctx.setWorkflowThumbnail", "Set workflow thumbnail"),
				workflow: n.asset,
				items: i
			});
			if (!o?.filepath) return;
			let s = await e({
				filepath: t,
				source_filepath: o.filepath
			}, { timeoutMs: 3e4 });
			s?.ok ? (a(f("toast.workflowUpdated", "Workflow updated"), "success", 1800), window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-thumbnail-sidebar" } }))) : a(s?.error || f("toast.workflowSaveFailed", "Failed to save workflow."), "error");
		}
		async function at() {
			if (await Z(), !X.value) a(f("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			else try {
				await E.openAssets({
					assets: [{
						...n.asset,
						workflow: X.value,
						Workflow: X.value
					}],
					index: 0,
					mode: "graph"
				});
			} catch (e) {
				console.debug?.(e), a(f("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			}
		}
		async function ot() {
			let e = be.value;
			if (!e) a(f("toast.workflowMissingPath", "Workflow file path is missing."), "error");
			else {
				_.value = !0, y.value = null, S.value = [], w.value = null;
				try {
					let [t, n] = await Promise.all([c(e, { timeoutMs: 2e4 }), v(e, { timeoutMs: 15e3 })]);
					if (!t?.ok) {
						a(t?.error || f("toast.workflowLoadFailed", "Failed to load workflow."), "error");
						return;
					}
					y.value = t.data || {}, S.value = Array.isArray(n?.data?.versions) ? n.data.versions : [];
					let r = S.value[0];
					if (r?.filepath) {
						let t = await x(e, r.filepath, { timeoutMs: 15e3 });
						t?.ok && (w.value = t.data || null);
					}
				} catch (e) {
					console.debug?.(e), a(f("toast.workflowLoadFailed", "Failed to load workflow."), "error");
				} finally {
					_.value = !1;
				}
			}
		}
		let st = V(() => (Array.isArray(X.value?.nodes) ? X.value.nodes : []).slice(0, po).map((e, t) => {
			let n = e?.id ?? e?.key ?? t + 1, r = tt(e);
			return {
				key: String(n),
				label: et(e, t),
				icon: "pi pi-circle-fill",
				data: {
					id: n,
					type: r
				}
			};
		})), ct = V(() => Math.max(0, Number(lt.value.nodes || 0) - st.value.length)), lt = V(() => {
			let e = X.value;
			return e ? {
				nodes: Array.isArray(e?.nodes) ? e.nodes.length : 0,
				links: Array.isArray(e?.links) && e.links.length || Array.isArray(e?.extra?.links) && e.extra.links.length || 0,
				groups: Array.isArray(e?.groups) && e.groups.length || Array.isArray(e?.extra?.groups) && e.extra.groups.length || Array.isArray(e?.extra?.groupNodes) && e.extra.groupNodes.length || Array.isArray(e?.extra?.group_nodes) && e.extra.group_nodes.length || 0,
				source: e?.extra?.synthetic ? "Synthetic" : "Embedded"
			} : {
				nodes: 0,
				links: 0,
				groups: 0,
				source: ""
			};
		}), ut = V(() => {
			let e = String(k.value?.size || "comfortable");
			return o.find((t) => t.key === e) || o[1];
		}), dt = V(() => `${ut.value.height}px`), ft = V(() => [
			{
				key: "showNodeLabels",
				label: "Node Labels",
				iconClass: "pi pi-tag"
			},
			{
				key: "nodeColors",
				label: "Node Colors",
				iconClass: "pi pi-palette"
			},
			{
				key: "showLinks",
				label: "Show Links",
				iconClass: "pi pi-share-alt"
			},
			{
				key: "showGroups",
				label: "Show Frames/Groups",
				iconClass: "pi pi-th-large"
			},
			{
				key: "renderBypassState",
				label: "Render Bypass State",
				iconClass: "pi pi-ban"
			},
			{
				key: "renderErrorState",
				label: "Render Error State",
				iconClass: "pi pi-exclamation-triangle"
			},
			{
				key: "showViewport",
				label: "Show Viewport",
				iconClass: "pi pi-window-maximize"
			}
		]);
		function Q() {
			let e = u.value, t = X.value;
			if (!e || !t) return;
			let n = Math.max(1, e.clientWidth || 320), r = Math.max(1, e.clientHeight || 120), i = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
			e.width = Math.floor(n * i), e.height = Math.floor(r * i);
			let a = e.getContext("2d");
			a && a.setTransform(i, 0, 0, i, 0, 0), N = ie(e, t, {
				...k.value,
				view: A.value
			}) || null, re(N?.resolvedView);
		}
		function pt(e) {
			s(e);
		}
		function mt(e) {
			let t = u.value;
			if (!t) return null;
			let n = t.getBoundingClientRect?.();
			return n ? {
				x: Number(e?.clientX) - n.left,
				y: Number(e?.clientY) - n.top
			} : null;
		}
		function ht(e) {
			let t = mt(e);
			return !t || !N?.canvasToWorld ? null : {
				local: t,
				world: N.canvasToWorld(t.x, t.y)
			};
		}
		function gt(e) {
			let t = mt(e), n = t && N?.hitTestNode ? N.hitTestNode(t.x, t.y) : null, r = n?.id !== null && n?.id !== void 0 ? String(n.id) : null, i = A.value.hoveredNodeId !== null && A.value.hoveredNodeId !== void 0 ? String(A.value.hoveredNodeId) : null;
			j.value = n?.label || "", r !== i && (A.value = {
				...A.value,
				hoveredNodeId: r
			}, Q());
		}
		function _t(e) {
			e && (pt(e), A.value = {
				...A.value,
				centerX: Number(e.x),
				centerY: Number(e.y)
			}, Q());
		}
		function vt(e) {
			if (Number(e?.button ?? 0) !== 0) return;
			let t = ht(e);
			t && (P = e.pointerId ?? 1, ee.value = "grabbing", u.value?.setPointerCapture?.(P), _t(t.world), gt(e), e.preventDefault?.(), e.stopPropagation?.());
		}
		function yt(e) {
			if (P !== null && e.pointerId === P) {
				let t = ht(e);
				t && _t(t.world), e.preventDefault?.(), e.stopPropagation?.();
			} else gt(e);
		}
		function bt(e) {
			P !== null && e?.pointerId === P && (u.value?.releasePointerCapture?.(P), P = null, ee.value = "crosshair"), e?.type === "pointerleave" && (j.value = "", A.value.hoveredNodeId !== null && (A.value = {
				...A.value,
				hoveredNodeId: null
			}, Q()));
		}
		function xt(e) {
			let t = ht(e), n = N?.resolvedView;
			if (!t || !n) return;
			let r = ne(Number(e?.deltaY) || 0, -240, 240), i = Math.exp(-r * .0025), a = ne((Number(A.value.zoom) || 1) * i, uo, fo);
			if (Math.abs(a - (Number(A.value.zoom) || 1)) < .001) {
				e.preventDefault?.(), e.stopPropagation?.();
				return;
			}
			let o = Math.max(1, Number(N?.bounds?.width || 1) / a), s = Math.max(1, Number(N?.bounds?.height || 1) / a), c = ne((Number(t.world.x) - Number(n.viewMinX || 0)) / Math.max(1, Number(n.visibleW || 1)), 0, 1), l = ne((Number(t.world.y) - Number(n.viewMinY || 0)) / Math.max(1, Number(n.visibleH || 1)), 0, 1);
			A.value = {
				...A.value,
				zoom: a,
				centerX: Number(t.world.x) + (.5 - c) * o,
				centerY: Number(t.world.y) + (.5 - l) * s
			}, Q(), gt(e), e.preventDefault?.(), e.stopPropagation?.();
		}
		function St(e) {
			let t = ht(e);
			oe(), t && pt(t.world), Q(), e.preventDefault?.(), e.stopPropagation?.();
		}
		function Ct(e) {
			k.value = {
				...k.value,
				[e]: !k.value?.[e]
			}, ve(k.value);
		}
		function wt(e) {
			o.some((t) => t.key === e) && (k.value = {
				...k.value,
				size: e
			}, ve(k.value));
		}
		return de(() => {
			u.value && typeof ResizeObserver == "function" && (M = new ResizeObserver(() => Q()), M.observe(u.value)), nt(), Z(), Q();
		}), U(X, () => {
			oe(), Q();
		}, { flush: "post" }), U(be, () => {
			h.value = null, Z();
		}, { immediate: !0 }), U(Xe, () => {
			nt();
		}), U(k, () => {
			Q();
		}, {
			deep: !0,
			flush: "post"
		}), U(T, () => {
			Q();
		}, { flush: "post" }), he(() => {
			try {
				M?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			M = null, P = null;
		}), (e, t) => {
			let n = fe("MButton"), r = fe("MTree");
			return X.value ? (H(), q("div", $i, [
				t[18] ||= I("div", { style: {
					"font-size": "13px",
					"font-weight": "600",
					color: "var(--fg-color, #eaeaea)",
					"margin-bottom": "12px",
					"text-transform": "uppercase",
					"letter-spacing": "0.5px"
				} }, " ComfyUI Workflow ", -1),
				I("div", ea, [
					I("div", ta, W(Se.value), 1),
					be.value ? (H(), q("div", {
						key: 0,
						style: {
							"font-size": "11px",
							color: "rgba(255,255,255,0.48)",
							"margin-top": "4px",
							overflow: "hidden",
							"text-overflow": "ellipsis",
							"white-space": "nowrap"
						},
						title: be.value
					}, W(be.value), 9, na)) : z("", !0),
					We.value.length ? (H(), q("div", ra, [(H(!0), q(F, null, L(We.value, (e) => (H(), q("span", {
						key: e.key,
						style: G(Ge(e.tone)),
						title: e.label
					}, [I("i", {
						class: _e(e.icon),
						style: {
							"font-size": "10px",
							flex: "0 0 auto"
						}
					}, null, 2), I("span", aa, W(e.label), 1)], 12, ia))), 128))])) : z("", !0)
				]),
				I("div", oa, [I("div", sa, W(Je.value), 1), lt.value.source ? (H(), q("div", ca, W(lt.value.source), 1)) : z("", !0)]),
				I("div", la, [
					Ce.value ? (H(), q("div", ua, [t[3] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Task", -1), I("div", da, W(Ce.value), 1)])) : z("", !0),
					we.value ? (H(), q("div", fa, [t[4] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Model", -1), I("div", pa, W(we.value), 1)])) : z("", !0),
					De.value ? (H(), q("div", ma, [t[5] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Runs on", -1), I("div", ha, W(De.value), 1)])) : z("", !0),
					Ve.value || Ue.value ? (H(), q("div", ga, [
						t[6] ||= I("div", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "rgba(255,255,255,0.55)",
							"text-transform": "uppercase",
							"letter-spacing": "0.4px"
						} }, "Library", -1),
						I("div", _a, W(Ve.value || Ue.value), 1),
						Ve.value && Ue.value ? (H(), q("div", va, W(Ue.value), 1)) : z("", !0)
					])) : z("", !0)
				]),
				Ae.value.length || je.value.length ? (H(), q("div", ya, [
					t[7] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "800",
						color: "#ef9a9a",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px",
						"margin-bottom": "6px"
					} }, "Missing dependencies", -1),
					Ae.value.length ? (H(), q("div", {
						key: 0,
						style: G({
							display: "flex",
							flexWrap: "wrap",
							gap: "5px",
							marginBottom: je.value.length ? "7px" : "0"
						})
					}, [(H(!0), q(F, null, L(Ae.value, (e) => (H(), q("span", {
						key: `node-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(244,67,54,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffcdd2"
						}
					}, W(e), 1))), 128))], 4)) : z("", !0),
					je.value.length ? (H(), q("div", ba, [(H(!0), q(F, null, L(je.value, (e) => (H(), q("span", {
						key: `model-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(255,152,0,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffe0b2"
						}
					}, W(e), 1))), 128))])) : z("", !0)
				])) : z("", !0),
				Oe.value || ke.value ? (H(), q("div", xa, [Oe.value ? (H(), q("div", Sa, W(Oe.value), 1)) : z("", !0), ke.value ? (H(), q("div", {
					key: 1,
					style: G({
						fontSize: "11px",
						color: "rgba(255,255,255,0.48)",
						marginTop: Oe.value ? "7px" : "0"
					})
				}, W(ke.value), 5)) : z("", !0)])) : z("", !0),
				I("div", Ca, [
					R(n, {
						type: "button",
						severity: "secondary",
						text: "",
						rounded: "",
						style: {
							height: "34px",
							"border-radius": "9px",
							border: "1px solid rgba(255,255,255,0.12)",
							background: "rgba(33,150,243,0.14)",
							color: "rgba(255,255,255,0.92)",
							"font-size": "12px",
							"font-weight": "750",
							display: "inline-flex",
							"align-items": "center",
							"justify-content": "center",
							gap: "7px"
						},
						onClick: it
					}, {
						default: B(() => [t[8] ||= I("i", { class: "pi pi-image" }, null, -1), I("span", null, W(J(f)("ctx.setWorkflowThumbnail", "Set workflow thumbnail")), 1)]),
						_: 1
					}),
					R(n, {
						type: "button",
						severity: "secondary",
						text: "",
						rounded: "",
						style: {
							height: "34px",
							"border-radius": "9px",
							border: "1px solid rgba(255,255,255,0.12)",
							background: "rgba(255,255,255,0.06)",
							color: "rgba(255,255,255,0.92)",
							"font-size": "12px",
							"font-weight": "750",
							display: "inline-flex",
							"align-items": "center",
							"justify-content": "center",
							gap: "7px"
						},
						onClick: at
					}, {
						default: B(() => [t[9] ||= I("i", { class: "pi pi-search" }, null, -1), I("span", null, W(J(f)("ctx.inspect", "Inspect")), 1)]),
						_: 1
					}),
					R(n, {
						type: "button",
						severity: "secondary",
						text: "",
						rounded: "",
						disabled: _.value,
						style: {
							height: "34px",
							"border-radius": "9px",
							border: "1px solid rgba(255,255,255,0.12)",
							background: "rgba(76,175,80,0.12)",
							color: "rgba(255,255,255,0.92)",
							"font-size": "12px",
							"font-weight": "750",
							display: "inline-flex",
							"align-items": "center",
							"justify-content": "center",
							gap: "7px"
						},
						onClick: ot
					}, {
						default: B(() => [I("i", { class: _e(_.value ? "pi pi-spin pi-spinner" : "pi pi-check-circle") }, null, 2), I("span", null, W(_.value ? "Checking" : "Validate"), 1)]),
						_: 1
					}, 8, ["disabled"])
				]),
				y.value ? (H(), q("div", wa, [
					I("div", Ta, [t[10] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "800",
						color: "#a5d6a7",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Workflow diagnostics", -1), I("div", Ea, W(Re.value), 1)]),
					Fe.value.length || Ie.value.length ? (H(), q("div", Da, [Fe.value.length ? (H(), q("div", Oa, [(H(!0), q(F, null, L(Fe.value, (e) => (H(), q("span", {
						key: `diag-node-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(244,67,54,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffcdd2"
						}
					}, " Missing node: " + W(e), 1))), 128))])) : z("", !0), Ie.value.length ? (H(), q("div", ka, [(H(!0), q(F, null, L(Ie.value, (e) => (H(), q("span", {
						key: `diag-model-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(255,152,0,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffe0b2"
						}
					}, " Missing model: " + W(e), 1))), 128))])) : z("", !0)])) : (H(), q("div", Aa, " No missing dependencies detected by the current ComfyUI runtime. ")),
					Le.value.length ? (H(), q("div", ja, W(Le.value.join(" | ")), 1)) : z("", !0),
					ze.value || Be.value ? (H(), q("div", Ma, [K(" Latest version: " + W(ze.value || "none"), 1), Be.value ? (H(), q("span", Na, " | Diff: " + W(Be.value), 1)) : z("", !0)])) : z("", !0)
				])) : z("", !0),
				I("div", Pa, [
					I("div", Fa, [t[11] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Nodes", -1), I("div", Ia, W(lt.value.nodes), 1)]),
					I("div", La, [t[12] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Links", -1), I("div", Ra, W(lt.value.links), 1)]),
					I("div", za, [t[13] ||= I("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Groups", -1), I("div", Ba, W(lt.value.groups), 1)])
				]),
				xe.value ? (H(), q("div", Va, [I("div", Ha, [I("div", Ua, [t[14] ||= I("div", { style: {
					"font-size": "10px",
					"font-weight": "700",
					color: "rgba(255,255,255,0.55)",
					"text-transform": "uppercase",
					"letter-spacing": "0.4px"
				} }, "Category", -1), I("div", {
					title: Xe.value || "Root",
					style: {
						"font-size": "12px",
						color: "rgba(255,255,255,0.8)",
						"margin-top": "2px",
						overflow: "hidden",
						"text-overflow": "ellipsis",
						"white-space": "nowrap",
						"max-width": "100%"
					}
				}, W(Qe.value), 9, Wa)]), $e.value.length ? (H(), q("div", {
					key: 0,
					title: Xe.value,
					style: {
						display: "flex",
						"flex-wrap": "wrap",
						gap: "4px",
						"justify-content": "flex-end",
						"min-width": "0",
						"max-width": "45%"
					}
				}, [(H(!0), q(F, null, L($e.value, (e) => (H(), q("span", {
					key: e,
					style: {
						padding: "3px 7px",
						"border-radius": "999px",
						background: "rgba(33,150,243,0.12)",
						border: "1px solid rgba(33,150,243,0.22)",
						"font-size": "10px",
						"font-weight": "700",
						color: "#90CAF9",
						"text-transform": "uppercase",
						"letter-spacing": "0.3px",
						"max-width": "100%",
						overflow: "hidden",
						"text-overflow": "ellipsis",
						"white-space": "nowrap"
					}
				}, W(e), 1))), 128))], 8, Ga)) : z("", !0)]), I("div", Ka, [ce(I("input", {
					"onUpdate:modelValue": t[0] ||= (e) => d.value = e,
					type: "text",
					placeholder: J(f)("dialog.workflowCategory", "Workflow category"),
					style: {
						flex: "1",
						"min-width": "0",
						padding: "9px 10px",
						"border-radius": "8px",
						border: "1px solid rgba(255,255,255,0.12)",
						background: "rgba(0,0,0,0.22)",
						color: "rgba(255,255,255,0.92)",
						"font-size": "12px"
					}
				}, null, 8, qa), [[ye, d.value]]), R(n, {
					type: "button",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: p.value,
					style: G({
						padding: "8px 12px",
						borderRadius: "8px",
						border: "1px solid rgba(255,255,255,0.12)",
						background: p.value ? "rgba(255,255,255,0.06)" : "rgba(33,150,243,0.16)",
						color: "rgba(255,255,255,0.92)",
						cursor: p.value ? "wait" : "pointer",
						fontSize: "12px",
						fontWeight: "700",
						whiteSpace: "nowrap"
					}),
					onClick: rt
				}, {
					default: B(() => [K(W(p.value ? "Saving..." : "Move"), 1)]),
					_: 1
				}, 8, ["disabled", "style"])])])) : z("", !0),
				st.value.length ? (H(), q("div", Ja, [
					t[15] ||= I("div", { class: "mjr-section-title" }, " Workflow Nodes ", -1),
					R(r, {
						value: st.value,
						class: "mjr-workflow-tree",
						"scroll-height": "180px",
						pt: {
							wrapper: { class: "mjr-workflow-tree-scroll" },
							rootChildren: { class: "mjr-workflow-tree-list" },
							nodeContent: { class: "mjr-workflow-tree-node-content" },
							nodeToggleButton: { class: "mjr-workflow-tree-toggle" },
							nodeIcon: { class: "mjr-workflow-tree-icon" },
							nodeLabel: { class: "mjr-workflow-tree-label" }
						}
					}, {
						default: B(({ node: e }) => [I("span", Ya, [
							I("span", Xa, W(e.label), 1),
							e.data?.type ? (H(), q("span", Za, W(e.data.type), 1)) : z("", !0),
							I("span", Qa, "#" + W(e.data?.id), 1)
						])]),
						_: 1
					}, 8, ["value"]),
					ct.value ? (H(), q("div", $a, " +" + W(ct.value) + " more nodes ", 1)) : z("", !0)
				])) : z("", !0),
				I("div", eo, [I("div", to, [(H(!0), q(F, null, L(J(o), (e) => (H(), ue(n, {
					key: e.key,
					type: "button",
					severity: "secondary",
					text: "",
					rounded: "",
					title: `${e.label} minimap`,
					style: G({
						appearance: "none",
						border: k.value.size === e.key ? "1px solid rgba(33,150,243,0.55)" : "1px solid rgba(255,255,255,0.12)",
						borderRadius: "999px",
						padding: "4px 10px",
						background: k.value.size === e.key ? "rgba(33,150,243,0.18)" : "rgba(255,255,255,0.04)",
						color: k.value.size === e.key ? "#90CAF9" : "rgba(255,255,255,0.78)",
						fontSize: "11px",
						fontWeight: k.value.size === e.key ? "700" : "600",
						cursor: "pointer"
					}),
					onClick: (t) => wt(e.key)
				}, {
					default: B(() => [K(W(e.label), 1)]),
					_: 2
				}, 1032, [
					"title",
					"style",
					"onClick"
				]))), 128))]), R(n, {
					type: "button",
					class: "mjr-btn mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: J(f)("tooltip.minimapSettings", "Minimap settings"),
					style: {
						width: "28px",
						height: "28px",
						"border-radius": "8px",
						display: "inline-flex",
						"align-items": "center",
						"justify-content": "center",
						border: "1px solid var(--mjr-border, rgba(255,255,255,0.12))",
						background: "rgba(255,255,255,0.06)",
						color: "rgba(255,255,255,0.9)",
						cursor: "pointer"
					},
					onClick: t[1] ||= (e) => T.value = !T.value
				}, {
					default: B(() => [...t[16] ||= [I("i", { class: "pi pi-sliders-h" }, null, -1)]]),
					_: 1
				}, 8, ["title"])]),
				T.value ? (H(), q("div", no, [(H(!0), q(F, null, L(ft.value, (e) => (H(), ue(n, {
					key: e.key,
					type: "button",
					severity: "secondary",
					text: "",
					style: G({
						display: "flex",
						alignItems: "center",
						gap: "10px",
						padding: "9px 10px",
						borderRadius: "10px",
						border: k.value?.[e.key] ? "1px solid rgba(76,175,80,0.40)" : "1px solid rgba(255,255,255,0.12)",
						background: k.value?.[e.key] ? "rgba(76,175,80,0.10)" : "rgba(255,255,255,0.04)",
						cursor: "pointer",
						color: "rgba(255,255,255,0.92)",
						textAlign: "left"
					}),
					onClick: (t) => Ct(e.key)
				}, {
					default: B(() => [
						I("span", { style: G({
							width: "22px",
							height: "22px",
							borderRadius: "6px",
							display: "inline-flex",
							alignItems: "center",
							justifyContent: "center",
							background: k.value?.[e.key] ? "rgba(76,175,80,0.95)" : "rgba(255,255,255,0.08)",
							border: k.value?.[e.key] ? "1px solid rgba(76,175,80,0.35)" : "1px solid rgba(255,255,255,0.12)",
							flex: "0 0 auto"
						}) }, [I("i", {
							class: "pi pi-check",
							style: G({
								fontSize: "12px",
								opacity: k.value?.[e.key] ? "1" : "0"
							})
						}, null, 4)], 4),
						I("i", {
							class: _e(e.iconClass),
							style: {
								"font-size": "18px",
								opacity: "0.9",
								width: "18px"
							}
						}, null, 2),
						I("div", ro, [I("div", io, W(e.label), 1), I("div", ao, W(k.value?.[e.key] ? "On" : "Off"), 1)])
					]),
					_: 2
				}, 1032, ["style", "onClick"]))), 128))])) : z("", !0),
				I("div", oo, [I("canvas", {
					ref_key: "canvasRef",
					ref: u,
					style: G({
						width: "100%",
						height: dt.value,
						cursor: ee.value,
						touchAction: "none",
						borderRadius: "10px",
						marginTop: "0",
						background: "linear-gradient(180deg, rgba(7, 12, 18, 0.95) 0%, rgba(10, 16, 24, 0.92) 100%)",
						border: "1px solid var(--mjr-border, rgba(255,255,255,0.12))",
						boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.03)"
					}),
					onPointerdown: vt,
					onPointermove: yt,
					onPointerup: bt,
					onPointercancel: bt,
					onPointerleave: bt,
					onWheel: xt,
					onDblclick: St
				}, null, 36)]),
				I("div", so, [I("span", null, W(j.value || "Click/drag to navigate | wheel to zoom"), 1), I("span", null, W(Math.round((A.value.zoom || 1) * 100)) + "% | " + W(ut.value.label), 1)]),
				I("details", {
					open: O.value,
					style: { "margin-top": "10px" },
					onToggle: t[2] ||= (e) => O.value = e.target.open
				}, [t[17] ||= I("summary", { style: {
					cursor: "pointer",
					color: "var(--mjr-muted, rgba(255,255,255,0.65))",
					"font-size": "12px",
					"user-select": "none"
				} }, " Show raw JSON ", -1), I("pre", lo, W(Ye.value), 1)], 40, co)
			])) : z("", !0);
		};
	}
}), ho = [
	"aria-busy",
	"aria-disabled",
	"aria-label",
	"aria-valuenow",
	"tabindex"
], go = /* @__PURE__ */ pe({
	__name: "RatingEditor",
	props: {
		asset: {},
		modelValue: {},
		disabled: { type: Boolean },
		size: {}
	},
	emits: ["update:modelValue", "rating-change"],
	setup(e, { emit: t }) {
		function r(e) {
			return Math.max(0, Math.min(5, Number(e) || 0));
		}
		let i = e, o = t, s = r(i.asset?.rating ?? i.modelValue), c = Y(s), l = Y(0), u = Y(!1), d = s, p = s, m = null, h = V(() => l.value > 0 ? l.value : c.value), g = (e) => e <= h.value ? "#FFD45A" : "#555", _ = (e) => e <= h.value ? "scale(1.1)" : "scale(1)", v = V(() => {
			let e = i.size;
			return typeof e == "number" ? `${Math.max(8, e)}px` : String(e || "").trim() || "16px";
		}), y = (e) => Math.min(100 * 2 ** Math.max(0, e - 1), 2e3), b = (e) => new Promise((t) => setTimeout(t, e));
		function x(e) {
			if (u.value) return;
			let t = r(e);
			d = t, p = t, t !== c.value && (c.value = t);
		}
		function S(e = null) {
			c.value = d, p = d, o("update:modelValue", d), e && a(e, "error");
		}
		async function C() {
			if (u.value) return;
			u.value = !0;
			let e = Date.now();
			try {
				let t = 0;
				for (; t < 10;) {
					if (Date.now() - e > 3e4) {
						S(f("toast.ratingUpdateFailed", "Rating update failed"));
						break;
					}
					t > 0 && await b(y(t)), t += 1;
					let s = r(p), l = typeof AbortController < "u" ? new AbortController() : null;
					m = l;
					let u = null;
					try {
						u = await w(i.asset, s, l ? { signal: l.signal } : {});
					} catch (e) {
						console.error("Failed to update rating:", e);
					}
					if (!u?.ok) {
						if (u?.code === "ABORTED" && p !== s) continue;
						S(u?.error || f("toast.ratingUpdateFailed", "Rating update failed"));
						break;
					}
					try {
						let e = u?.data?.asset_id ?? null;
						e != null && !n(i.asset.id) && (i.asset.id = e);
					} catch (e) {
						console.debug?.(e);
					}
					d = s, c.value = s;
					try {
						i.asset.rating = s;
					} catch (e) {
						console.debug?.(e);
					}
					if (o("update:modelValue", s), o("rating-change", {
						assetId: i.asset?.id,
						rating: s
					}), O(se, {
						assetId: i.asset?.id == null ? "" : String(i.asset.id),
						rating: s
					}), p === s) {
						a(f("toast.ratingSetN", { n: s }), "success", 1e3);
						break;
					}
				}
				t >= 10 && S(f("toast.ratingUpdateFailed", "Rating update failed"));
			} finally {
				m = null, u.value = !1;
			}
		}
		function T(e) {
			if (i.disabled) return;
			let t = r(e);
			p = t, c.value = t, l.value = 0, o("update:modelValue", t);
			try {
				m?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			C();
		}
		function E(e) {
			T(e);
		}
		function D(e) {
			i.disabled || (l.value = e);
		}
		function k() {
			l.value = 0;
		}
		function A(e) {
			if (i.disabled) return;
			let t = null;
			switch (e.key) {
				case "ArrowRight":
				case "ArrowUp":
					e.preventDefault(), t = Math.min(5, c.value + 1);
					break;
				case "ArrowLeft":
				case "ArrowDown":
					e.preventDefault(), t = Math.max(0, c.value - 1);
					break;
				case "Home":
					e.preventDefault(), t = 0;
					break;
				case "End":
					e.preventDefault(), t = 5;
					break;
				default: e.key >= "0" && e.key <= "5" && (e.preventDefault(), t = parseInt(e.key, 10));
			}
			t !== null && t !== c.value && T(t);
		}
		return he(() => {
			try {
				m?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
		}), U(() => i.modelValue, (e) => {
			x(e);
		}), U(() => i.asset?.rating, (e) => {
			x(e);
		}), (t, n) => {
			let r = fe("MButton");
			return H(), q("div", {
				class: "mjr-rating-editor",
				style: G({
					display: "inline-flex",
					gap: "2px",
					pointerEvents: e.disabled ? "none" : "auto",
					opacity: e.disabled ? .6 : 1
				}),
				"aria-busy": u.value,
				"aria-disabled": e.disabled,
				role: "slider",
				"aria-label": J(f)("rating.label", "Rating"),
				"aria-valuemin": 0,
				"aria-valuemax": 5,
				"aria-valuenow": c.value,
				tabindex: e.disabled ? -1 : 0,
				onKeydown: A
			}, [(H(), q(F, null, L(5, (t) => R(r, {
				key: t,
				type: "button",
				class: "mjr-rating-star",
				severity: "secondary",
				text: "",
				rounded: "",
				style: G({
					color: g(t),
					transform: _(t),
					fontSize: v.value,
					background: "none",
					border: "none",
					cursor: e.disabled ? "default" : "pointer",
					padding: "0",
					transition: "all 0.15s ease"
				}),
				"aria-label": J(f)("rating.setN", { n: t }),
				"aria-pressed": t <= c.value,
				disabled: e.disabled,
				onClick: (e) => E(t),
				onMouseenter: (e) => D(t),
				onMouseleave: k
			}, {
				default: B(() => [...n[0] ||= [K(" ★ ", -1)]]),
				_: 1
			}, 8, [
				"style",
				"aria-label",
				"aria-pressed",
				"disabled",
				"onClick",
				"onMouseenter"
			])), 64))], 44, ho);
		};
	}
}), _o = ["aria-busy"], vo = ["aria-label"], yo = {
	key: 0,
	class: "mjr-tags-empty"
}, bo = { class: "mjr-tags-input-wrap" }, xo = ["aria-selected", "onMouseenter"], So = 100, Co = 200, wo = /* @__PURE__ */ pe({
	__name: "TagsEditor",
	props: {
		asset: {},
		modelValue: { default: void 0 },
		disabled: {
			type: Boolean,
			default: !1
		},
		autofocus: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["update:modelValue", "tags-change"],
	setup(e, { emit: t }) {
		function r(e) {
			try {
				let t = String(e ?? "").trim();
				if (!t || t.length > So) return null;
				for (let e = 0; e < t.length; e += 1) {
					let n = t.charCodeAt(e);
					if (n <= 31 || n === 127) return null;
				}
				return /[;,]/.test(t) ? null : t;
			} catch {
				return null;
			}
		}
		function i(e) {
			try {
				return String(e ?? "").replace(/[\x00-\x1f\x7f]/g, "").trim() || null;
			} catch {
				return null;
			}
		}
		function o(e) {
			let t = i(e);
			return t ? t.toLowerCase() : "";
		}
		function s(e) {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let r of Array.isArray(e) ? e : []) {
				let e = i(r);
				if (!e) continue;
				let a = e.toLowerCase();
				if (!n.has(a) && (n.add(a), t.push(e), t.length >= Co)) break;
			}
			return t;
		}
		function c(e) {
			if (Array.isArray(e)) return s(e);
			if (typeof e == "string") {
				let t = e.trim();
				if (!t) return [];
				try {
					let e = JSON.parse(t);
					if (Array.isArray(e)) return s(e);
				} catch {
					return s(t.split(","));
				}
			}
			return [];
		}
		function l(e, t) {
			if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
			for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
			return !0;
		}
		let u = e, m = t, h = c(u.asset?.tags ?? u.modelValue ?? []), g = Y([...h]), _ = Y(null), v = Y(""), y = Y(!1), b = Y(-1), x = Y(null), S = Y([]), C = Y(!1), w = (e) => e?.$el || e || null, T = !1, E = !1, D = null, k = [...h], A = (e) => Math.min(100 * 2 ** Math.max(0, e - 1), 2e3), ee = (e) => new Promise((t) => setTimeout(t, e)), te = () => setTimeout(() => y.value = !1, 200), j = V(() => {
			let e = v.value.toLowerCase().trim();
			if (!e) return [];
			let t = new Set(g.value.map((e) => o(e)).filter(Boolean));
			return S.value.filter((n) => {
				let r = o(n);
				return n.toLowerCase().includes(e) && (!r || !t.has(r));
			}).slice(0, 10);
		}), M = V(() => j.value.length > 0);
		function N(e) {
			if (T) return;
			let t = c(e);
			k = [...t], l(t, g.value) || (g.value = [...t]);
		}
		function P(e) {
			let t = [...e], n = u.asset?.id == null ? "" : String(u.asset.id);
			m("update:modelValue", t), m("tags-change", {
				assetId: u.asset?.id,
				tags: t
			}), O(oe, {
				assetId: n,
				tags: t
			});
		}
		async function ne() {
			if (u.disabled) return;
			if (T) {
				E = !0;
				try {
					D?.abort?.();
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
			T = !0, C.value = !0;
			let e = 0;
			for (; e < 10;) {
				e > 0 && await ee(A(e)), e += 1;
				let t = c(g.value), r = typeof AbortController < "u" ? new AbortController() : null;
				D = r;
				let i = null;
				try {
					i = await d(u.asset, t, r ? { signal: r.signal } : {});
				} catch (e) {
					console.error("Failed to update tags:", e);
				}
				if (!i?.ok) {
					if (i?.code === "ABORTED") {
						if (E) {
							E = !1;
							continue;
						}
						break;
					}
					let e = [...k];
					g.value = e, m("update:modelValue", e), a(i?.error || f("toast.tagsUpdateFailed", "Failed to update tags"), "error"), T = !1, D = null, C.value = !1;
					return;
				}
				try {
					let e = i?.data?.asset_id ?? null;
					e != null && !n(u.asset.id) && (u.asset.id = e);
				} catch (e) {
					console.debug?.(e);
				}
				let o = c(Array.isArray(i?.data?.tags) ? i.data.tags : t);
				k = [...o];
				try {
					u.asset.tags = [...o];
				} catch (e) {
					console.debug?.(e);
				}
				if (E || (g.value = [...o]), P(o), a(f("toast.tagsUpdated", "Tags updated"), "success", 1e3), !E) break;
				E = !1;
			}
			if (e >= 10) {
				let e = [...k];
				g.value = e;
				try {
					u.asset.tags = [...e];
				} catch (e) {
					console.debug?.(e);
				}
				m("update:modelValue", e), a(f("toast.tagsUpdateFailed", "Failed to update tags"), "error");
			}
			T = !1, D = null, C.value = !1;
		}
		de(async () => {
			try {
				await le(), u.autofocus && w(_.value)?.focus();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = await p();
				e?.ok && Array.isArray(e?.data) && (S.value = s(e.data));
			} catch (e) {
				console.warn("Failed to load available tags:", e);
			}
		}), he(() => {
			try {
				D?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
		});
		function re(e) {
			if (u.disabled) return;
			let t = r(e);
			if (!t) return;
			let n = o(t);
			n && (g.value.some((e) => o(e) === n) || (g.value.length >= Co ? a(f("toast.maxTagsReached", "Maximum number of tags reached"), "warning") : (g.value = [...g.value, t], ne())));
		}
		function ie(e) {
			if (u.disabled || e < 0 || e >= g.value.length) return;
			let t = [...g.value];
			t.splice(e, 1), g.value = t, ne();
		}
		function ae(e) {
			if (e.key === "Enter" || e.key === ",") {
				e.preventDefault();
				let t = (y.value && M.value && b.value >= 0 ? j.value[b.value] : null) || v.value.trim();
				t && (re(t), v.value = "", y.value = !1, b.value = -1, x.value = null);
			} else if (e.key === "Escape") y.value = !1, b.value = -1, x.value = null;
			else if (e.key === "ArrowDown") e.preventDefault(), M.value && (b.value = Math.min(b.value + 1, j.value.length - 1));
			else if (e.key === "ArrowUp") e.preventDefault(), b.value = Math.max(b.value - 1, 0);
			else if (e.key === "Tab" && M.value) {
				e.preventDefault();
				let t = j.value[b.value] || j.value[0];
				t && (v.value = t);
			}
		}
		function se(e) {
			re(e), v.value = "", y.value = !1, b.value = -1, x.value = null, w(_.value)?.focus();
		}
		function ue(e) {
			let t = e?.value ?? x.value;
			t && se(t);
		}
		return U(() => u.modelValue, (e) => {
			N(e);
		}), U(() => u.asset?.tags, (e) => {
			N(e);
		}), (t, n) => {
			let r = fe("MButton"), i = fe("MInputText"), a = fe("MListbox");
			return H(), q("div", {
				class: _e(["mjr-tags-editor", { "is-disabled": e.disabled }]),
				"aria-busy": C.value
			}, [I("div", {
				class: "mjr-tags-display",
				role: "list",
				"aria-label": J(f)("tags.label", "Tags")
			}, [g.value.length === 0 ? (H(), q("span", yo, W(J(f)("msg.noTagsYet", "No tags yet...")), 1)) : (H(!0), q(F, { key: 1 }, L(g.value, (t, i) => (H(), q("div", {
				key: t,
				class: "mjr-tag-chip",
				role: "listitem"
			}, [K(W(t) + " ", 1), R(r, {
				type: "button",
				class: "mjr-tag-chip-remove",
				severity: "secondary",
				text: "",
				rounded: "",
				"aria-label": J(f)("tags.remove", "Remove tag"),
				disabled: e.disabled,
				onClick: (e) => ie(i)
			}, {
				default: B(() => [...n[4] ||= [K(" x ", -1)]]),
				_: 1
			}, 8, [
				"aria-label",
				"disabled",
				"onClick"
			])]))), 128))], 8, vo), I("div", bo, [R(i, {
				ref_key: "inputRef",
				ref: _,
				modelValue: v.value,
				"onUpdate:modelValue": n[0] ||= (e) => v.value = e,
				type: "text",
				class: "mjr-tag-input",
				placeholder: J(f)("sidebar.addTag", "Add tag..."),
				disabled: e.disabled,
				"aria-label": J(f)("tags.addLabel", "Add tag"),
				"aria-autocomplete": M.value ? "list" : "none",
				"aria-expanded": y.value,
				"aria-haspopup": M.value ? "listbox" : void 0,
				onFocus: n[1] ||= (e) => y.value = v.value.length > 0,
				onInput: n[2] ||= (e) => y.value = v.value.length > 0,
				onKeydown: ae,
				onBlur: te
			}, null, 8, [
				"modelValue",
				"placeholder",
				"disabled",
				"aria-label",
				"aria-autocomplete",
				"aria-expanded",
				"aria-haspopup"
			]), ce(R(a, {
				modelValue: x.value,
				"onUpdate:modelValue": n[3] ||= (e) => x.value = e,
				options: j.value,
				class: "mjr-tags-dropdown",
				"scroll-height": "150px",
				"aria-label": J(f)("tags.suggestions", "Tag suggestions"),
				onChange: ue
			}, {
				option: B(({ option: e, index: t }) => [I("div", {
					class: _e(["mjr-tag-suggestion", { "is-active": t === b.value }]),
					"aria-selected": t === b.value,
					onMouseenter: (e) => b.value = t
				}, W(e), 43, xo)]),
				_: 1
			}, 8, [
				"modelValue",
				"options",
				"aria-label"
			]), [[ge, y.value && M.value]])])], 10, _o);
		};
	}
});
export { Ae as $, Ct as A, et as B, Zt as C, Yt as D, Lt as E, Ze as F, Ve as G, it as H, ot as I, We as J, Ke as K, rt as L, lt as M, st as N, Ft as O, ct as P, je as Q, Z as R, cn as S, It as T, Qe as U, nt as V, Be as W, Ge as X, Ue as Y, Ne as Z, $ as _, Wn as a, sn as b, Nn as c, On as d, jn as f, pn as g, mn as h, Qi as i, xt as j, Jt as k, Fn as l, hn as m, go as n, Ln as o, En as p, ze as q, mo as r, Rn as s, wo as t, Pn as u, fn as v, Qt as w, ln as x, dn as y, $e as z };
