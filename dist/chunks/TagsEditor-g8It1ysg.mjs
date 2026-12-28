import { C as e, Dn as t, En as n, Gn as r, It as i, Lt as a, Mn as o, O as s, Pn as c, T as l, Tn as u, Wt as d, c as f, cn as p, f as m, h, in as g, ln as _, m as v, r as y, sn as b, v as x, w as S, y as C, zn as w } from "./client-DC0Ns4U9.mjs";
import { t as T } from "./floatingViewerManager-DJO8yV4C.mjs";
import { A as E, N as ee, a as D, d as O, i as k, k as te, m as ne, n as A, o as j, p as M, r as N, t as re, v as ie, y as ae } from "./generationSectionState-s-nt-d2t.mjs";
import { n as oe, t as se } from "./events-1iwo5blr.mjs";
import { $ as ce, B as le, C as P, D as ue, E as F, H as de, J as fe, K as I, M as L, O as R, P as pe, Q as z, S as me, T as B, V as he, W as V, X as H, b as ge, gt as U, ht as W, j as G, k as K, mt as _e, ot as ve, pt as q, st as J, y as ye } from "./mjr-primevue-DsQqTbK4.mjs";
import { n as be, r as Y } from "./mjr-vue-vendor-A1Iry7-T.mjs";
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
var Te = be("mjr-runtime", () => {
	let e = J(null), t = J(null), n = J(!1), r = J(0), i = J(null), a = J(null), o = J(null), s = J(null), c = J(null), l = J([]), u = B(() => !!i.value), d = B(() => {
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
		return Y() ? Te() : null;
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
// ui/utils/copyFolderPath.ts
function qe(e) {
	let t = String(e ?? "").trim(), n = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
	if (n < 0) return "";
	let r = t.slice(0, n);
	return r === "" || /^[a-zA-Z]:$/.test(r) ? t.slice(0, n + 1) : r;
}
async function Je(e) {
	let t = qe(e);
	if (!t) return d(g("toast.noFilePath", "No file path available for this asset."), "error"), !1;
	try {
		return await navigator.clipboard.writeText(t), d(g("toast.folderPathCopied", "Folder path copied to clipboard"), "success", 2e3), !0;
	} catch (e) {
		return console.debug?.(e), d(g("toast.pathCopyFailed", "Failed to copy path"), "error"), !1;
	}
}
// ui/features/contextmenu/gridContextMenuState.ts
function Ye() {
	return {
		open: !1,
		x: 0,
		y: 0,
		items: [],
		title: ""
	};
}
var X = ve({
	portalOwnerId: "",
	mountedPortalIds: [],
	main: Ye(),
	submenu: Ye(),
	tags: {
		open: !1,
		x: 0,
		y: 0,
		asset: null,
		assets: null,
		onChanged: null
	}
}), Xe = 1;
function Z(e) {
	e && (e.open = !1, e.x = 0, e.y = 0, e.items = [], e.title = "");
}
function Ze(e = "") {
	try {
		window.dispatchEvent(new CustomEvent("mjr-close-all-menus", { detail: { source: String(e || "") } }));
	} catch (e) {
		console.debug?.(e);
	}
}
function Qe() {
	let e = `mjr-grid-context-menu-portal-${Xe++}`;
	return X.mountedPortalIds.push(e), X.portalOwnerId ||= e, e;
}
function $e(e) {
	let t = X.mountedPortalIds.filter((t) => t !== e);
	X.mountedPortalIds.splice(0, X.mountedPortalIds.length, ...t), X.portalOwnerId === e && (X.portalOwnerId = X.mountedPortalIds[0] || "");
}
function et(e) {
	return String(X.portalOwnerId || "") === String(e || "");
}
function tt({ x: e = 0, y: t = 0, items: n = [], title: r = "" } = {}) {
	Ze("grid"), ot(), it(), X.main.open = !0, X.main.x = Number(e) || 0, X.main.y = Number(t) || 0, X.main.items = Array.isArray(n) ? n.filter(Boolean) : [], X.main.title = String(r || "");
}
function nt() {
	Z(X.main), it();
}
function rt({ x: e = 0, y: t = 0, items: n = [], title: r = "" } = {}) {
	X.submenu.open = !0, X.submenu.x = Number(e) || 0, X.submenu.y = Number(t) || 0, X.submenu.items = Array.isArray(n) ? n.filter(Boolean) : [], X.submenu.title = String(r || "");
}
function it() {
	Z(X.submenu);
}
function at({ x: e = 0, y: t = 0, asset: n = null, assets: r = null, onChanged: i = null } = {}) {
	nt();
	let a = Array.isArray(r) && r.length > 1 ? r : null;
	X.tags.open = !!(n || a), X.tags.x = Number(e) || 0, X.tags.y = Number(t) || 0, X.tags.asset = a ? a[0] || null : n || null, X.tags.assets = a, X.tags.onChanged = typeof i == "function" ? i : null;
}
function ot() {
	X.tags.open = !1, X.tags.x = 0, X.tags.y = 0, X.tags.asset = null, X.tags.assets = null, X.tags.onChanged = null;
}
function st() {
	nt(), ot();
}
// ui/features/dnd/utils/constants.ts
var ct = "application/x-mjr-asset", lt = "application/x-mjr-assets", ut = "application/x-comfy-asset-info", dt = /* @__PURE__ */ new Set([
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
]), ft = /* @__PURE__ */ new Set([
	".mp4",
	".mov",
	".mkv",
	".webm",
	".avi",
	".m4v"
]), Q = /* @__PURE__ */ new Set([
	".wav",
	".mp3",
	".flac",
	".ogg",
	".m4a",
	".aac",
	".opus"
]), pt = /* @__PURE__ */ new Set([
	".obj",
	".fbx",
	".glb",
	".gltf",
	".stl",
	".ply",
	".splat",
	".ksplat",
	".spz"
]), mt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && dt.has(e.slice(t).toLowerCase());
}, ht = (e) => e ? String(e.kind || "").toLowerCase() === "image" || mt(e.filename) : !1, gt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && ft.has(e.slice(t).toLowerCase());
}, _t = (e) => e ? String(e.kind || "").toLowerCase() === "video" || gt(e.filename) : !1, vt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && Q.has(e.slice(t).toLowerCase());
}, yt = (e) => e ? String(e.kind || "").toLowerCase() === "audio" || vt(e.filename) : !1, bt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && pt.has(e.slice(t).toLowerCase());
}, xt = (e) => e ? String(e.kind || "").toLowerCase() === "model3d" || bt(e.filename) : !1, St = (e) => ht(e) || _t(e) || yt(e) || xt(e) || String(e?.kind || "").toLowerCase() === "workflow", Ct = {
	mp4: "video/mp4",
	mov: "video/quicktime",
	webm: "video/webm",
	mkv: "video/x-matroska",
	glb: "model/gltf-binary",
	gltf: "model/gltf+json",
	obj: "model/obj",
	stl: "model/stl",
	ply: "application/ply"
}, wt = (e) => Ct[String(e || "").split(".").pop()?.toLowerCase()] ?? "application/octet-stream", Tt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : ft.has(`.${r}`) : !1;
}, Et = (e, t, n) => {
	if (!e || e.type !== "combo" || !e.options) return !1;
	let r = Array.isArray(e.options.values) && e.options.values || e.options.values && Array.isArray(e.options.values.values) && e.options.values.values || null;
	return Array.isArray(r) ? r.some((e) => n(typeof e == "string" ? e : e?.content ?? e?.value ?? e?.text, t)) : !1;
}, Dt = (e, t) => Et(e, t, Tt), Ot = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : dt.has(`.${r}`) : !1;
}, kt = (e, t) => Et(e, t, Ot), At = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : Q.has(`.${r}`) : !1;
}, jt = (e, t) => Et(e, t, At), Mt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : pt.has(`.${r}`) : !1;
}, Nt = (e, t) => Et(e, t, Mt), Pt = /* @__PURE__ */ new WeakMap(), Ft = (e) => {
	if (!e || typeof e != "object") return {
		node: null,
		prev: null
	};
	let t = Pt.get(e);
	return t || (t = {
		node: null,
		prev: null
	}, Pt.set(e, t)), t;
}, It = (e, t, n) => {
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
}, Lt = (e, t, n) => {
	let r = Ft(e);
	t && r.node !== t && (Rt(e, n), r.node = t, r.prev = {
		color: t.color,
		bgcolor: t.bgcolor
	}, t.bgcolor = "#3355ff", t.color = "#a9c4ff", n(e));
}, Rt = (e, t) => {
	let n = Ft(e);
	if (n.node) {
		try {
			n.prev && (n.node.color = n.prev.color, n.node.bgcolor = n.prev.bgcolor);
		} catch (e) {
			console.debug?.(e);
		}
		n.node = null, n.prev = null, t(e);
	}
}, zt = (e, t) => {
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
}, Bt = /* @__PURE__ */ new Set([
	"number",
	"int",
	"float",
	"boolean",
	"toggle",
	"checkbox",
	"button",
	"hidden"
]), Vt = [
	"output",
	"save",
	"export",
	"folder",
	"dir"
], Ht = ["file", "path"], Ut = [
	"path",
	"file",
	"input",
	"src",
	"source"
], Wt = (e, t, n) => {
	let r = e?.widgets;
	if (!Array.isArray(r) || !r.length) return null;
	let i = String(t || "").toLowerCase().replace(/^\./, ""), a = String(e?.type || "").toLowerCase(), o = n.knownNodeIncludes.some((e) => a.includes(e)), s = [];
	for (let e of r) {
		if (!e) continue;
		let t = String(e?.type || "").toLowerCase(), r = e?.value;
		if (Bt.has(t) || typeof r == "number" || typeof r == "boolean") continue;
		let a = t === "text" || t === "string" || t === "combo", c = typeof e?.callback == "function" && typeof r == "string";
		if (!a && !c) continue;
		let l = String(e?.name || e?.label || "").toLowerCase().trim(), u = 0;
		n.exactNames.has(l) && (u += 100), l === "file" && o && t === "combo" && n.comboChecker(e, i) && (u += 100);
		let d = n.mediaTerms.some((e) => l.includes(e)), f = Ut.some((e) => l.includes(e));
		d && f && (u += 80), Ht.some((e) => l.includes(e)) && (u += 35);
		for (let { terms: e, score: t } of n.extraTerms) e.some((e) => l.includes(e)) && (u += t);
		Vt.some((e) => l.includes(e)) && (u -= 90), n.exactSingleNames.has(l) && (typeof r == "string" && r.trim() === "" || n.looksLikeFn(r, i) ? u += 25 : u -= 10), o && (u += 15);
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
}, Gt = {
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
	looksLikeFn: Tt,
	comboChecker: Dt,
	scoreKey: "__mjrVideoPickScore"
}, Kt = {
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
	looksLikeFn: Ot,
	comboChecker: kt,
	scoreKey: "__mjrImagePickScore"
}, qt = {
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
	looksLikeFn: At,
	comboChecker: jt,
	scoreKey: "__mjrAudioPickScore"
}, Jt = {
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
	looksLikeFn: Mt,
	comboChecker: Nt,
	scoreKey: "__mjrModel3DPickScore"
}, Yt = (e, t, n) => {
	let r = String(t?.kind || "").toLowerCase();
	return Wt(e, n, r === "model3d" ? Jt : r === "audio" ? qt : r === "image" ? Kt : Gt);
}, Xt = (e, t, n, r) => {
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
}, Zt = (e) => {
	let t = e?.canvas?.canvas || document.querySelector("canvas");
	return t ? t.getBoundingClientRect() : null;
}, Qt = (e, t) => {
	let n = Zt(e);
	if (!n) return !1;
	let r = t.clientX, i = t.clientY;
	return r >= n.left && r <= n.right && i >= n.top && i <= n.bottom;
}, $t = (e) => {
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
}, en = (e) => {
	let t = String(e?.filename || ""), n = t.lastIndexOf(".");
	return n >= 0 ? t.slice(n).toLowerCase() : "";
}, tn = (e) => {
	let t = String(e?.kind || "").toLowerCase(), n = en(e);
	return t === "image" || dt.has(n) ? ["LoadImage"] : t === "video" || ft.has(n) ? [
		"LoadVideo",
		"VHS_LoadVideo",
		"VideoLoader"
	] : t === "audio" || Q.has(n) ? [
		"LoadAudio",
		"VHS_LoadAudioUpload",
		"VHS_LoadAudio",
		"AudioLoader"
	] : t === "model3d" || pt.has(n) ? [
		"Load3D",
		"LoadModel",
		"LoadMesh",
		"LoadGLB",
		"LoadOBJ",
		"LoadSTL",
		"LoadPLY"
	] : [];
}, nn = (e, t) => {
	if (e) {
		e.type === "combo" && zt(e, t), e.value = t;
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
}, rn = (e) => {
	let t = e?.canvas?.canvas || document.querySelector("canvas"), n = t?.getBoundingClientRect?.(), r = n ? Number(n.width || n.right - n.left) : 0, i = n ? Number(n.height || n.bottom - n.top) : 0, a = Number(r || t?.width || 800), o = Number(i || t?.height || 600);
	if (!n) return [Math.max(0, a / 2), Math.max(0, o / 2)];
	let s = n && Number(n.left) || 0, c = n && Number(n.top) || 0;
	return an(e, s + Math.max(0, a / 2), c + Math.max(0, o / 2));
}, an = (e, t, n) => {
	let r = (e?.canvas?.canvas || document.querySelector("canvas"))?.getBoundingClientRect?.(), i = e?.canvas?.ds || {}, a = Number(i.scale) || 1, o = i.offset || [0, 0], s = Number(o?.[0] ?? o?.x) || 0, c = Number(o?.[1] ?? o?.y) || 0;
	return !r || !Number.isFinite(Number(t)) || !Number.isFinite(Number(n)) ? rn(e) : [(Number(t) - r.left) / a - s, (Number(n) - r.top) / a - c];
}, on = (e, t = null) => {
	if (Number.isFinite(Number(t?.clientX)) && Number.isFinite(Number(t?.clientY))) return an(e, t.clientX, t.clientY);
	try {
		let n = e?.canvas?.convertEventToCanvasOffset?.(t);
		if (Array.isArray(n)) return [Number(n[0]) || 0, Number(n[1]) || 0];
	} catch (e) {
		console.debug?.(e);
	}
	return an(e, t?.clientX, t?.clientY);
}, sn = ({ app: e, payload: t, relativePath: n, event: r = null, droppedExt: i = "", position: a = null }) => {
	let o = e?.canvas?.subgraph ?? e?.canvas?.graph ?? e?.graph ?? null;
	if (!o || typeof o.add != "function") return !1;
	let s = null;
	for (let n of tn(t)) try {
		if (s = c(n, e), s) break;
	} catch (e) {
		console.debug?.(e);
	}
	if (!s) return !1;
	s.pos = Array.isArray(a) ? [Number(a[0]) || 0, Number(a[1]) || 0] : on(e, r), o.add(s);
	let l = Yt(s, t, i);
	return l && nn(l, n), $t(e), !0;
}, cn = ({ app: e, items: t = [], event: n = null, gap: r = 90 }) => {
	let i = Array.isArray(t) ? t.filter(Boolean) : [];
	if (!i.length) return 0;
	let a = on(e, n), o = 0;
	for (let t of i) sn({
		app: e,
		payload: t.payload,
		relativePath: t.relativePath,
		event: n,
		droppedExt: t.droppedExt,
		position: [a[0] + o * Number(r || 90), a[1]]
	}) && (o += 1);
	return o;
}, ln = nn, un = ({ app: e, payload: t, relativePath: n, targetNode: r, inputSlotIndex: i, event: a = null }) => {
	let o = e?.canvas?.subgraph ?? e?.canvas?.graph ?? e?.graph ?? null;
	if (!o || typeof o.add != "function" || !r) return !1;
	let s = null;
	for (let n of tn(t)) try {
		if (s = c(n, e), s) break;
	} catch (e) {
		console.debug?.(e);
	}
	if (!s) return !1;
	let l = Number(r.pos[0]) || 0, u = Number(r.pos[1]) || 0, d = Array.isArray(s.size) && Number(s.size[0]) || 220;
	s.pos = [l - d - 60, u + Number(i) * 20], o.add(s);
	let f = en(t), p = Yt(s, t, f);
	p && nn(p, n);
	try {
		s.connect(0, r, i);
	} catch (e) {
		console.debug?.(e);
	}
	return $t(e), !0;
}, dn = async ({ post: e, endpoint: t, payload: r, index: i = !0, purpose: a = null }) => {
	let o = {
		index: !!i,
		files: [{
			filename: r.filename,
			subfolder: r.subfolder || "",
			dest_subfolder: "",
			type: r.type || "output",
			root_id: n(r) || void 0
		}]
	};
	return a && (o.purpose = a), e(t, o);
}, fn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => {
	let a = await dn({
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
}, pn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => (await fn({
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
function mn({ title: e = "Select workflow", sourceAsset: t = null } = {}) {
	return gn(null), $.open = !0, $.mode = "workflow", $.title = String(e || "Select workflow"), $.sourceAsset = t || null, $.workflow = null, $.items = [], new Promise((e) => {
		$.resolve = e;
	});
}
function hn({ title: e = "Select asset", workflow: t = null, items: n = [] } = {}) {
	return gn(null), $.open = !0, $.mode = "asset", $.title = String(e || "Select asset"), $.sourceAsset = null, $.workflow = t || null, $.items = Array.isArray(n) ? n.filter(Boolean) : [], new Promise((e) => {
		$.resolve = e;
	});
}
function gn(e = null) {
	let t = $.resolve;
	if ($.open = !1, $.mode = "workflow", $.title = "", $.sourceAsset = null, $.workflow = null, $.items = [], $.resolve = null, typeof t == "function") try {
		t(e || null);
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/grid/MediaBlobCache.ts
var _n = "__MJR_MEDIA_BLOB_CACHE__", vn = 384, yn = 3e5, bn = 3e4, xn = 15e3, Sn = 6, Cn = 192, wn = 3;
function Tn() {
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
		return i() ? Cn : vn;
	}
	function o() {
		return i() ? wn : Sn;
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
		t ||= setInterval(l, xn);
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
	function f(e, t = yn) {
		e.expiresAt = Date.now() + t;
	}
	function m() {
		for (; e.size > a();) {
			let t = e.size;
			if (d(), e.size === t) break;
		}
	}
	let h = "";
	function g(e) {
		h !== b() && (S(), h = b());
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
				expiresAt: Date.now() + bn,
				hasError: !0
			}), m(), c());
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
	async function y(t, n = {}) {
		try {
			let r = g(t);
			if (!r) return null;
			let i = h, o = n?.signal || null;
			if (o?.aborted) return null;
			let l = e.get(r);
			if (l?.hasError) return null;
			if (l?.blobUrl) return l.refcount += 1, f(l), l.blobUrl;
			let u = await s(async () => {
				if (o?.aborted || b() !== i) return null;
				let e = await p(t, {
					credentials: "same-origin",
					...o ? { signal: o } : {}
				});
				return o?.aborted || b() !== i ? null : e.ok ? e.blob() : (_(t), null);
			});
			if (!u || o?.aborted || b() !== i) return null;
			let v = e.get(r);
			if (v?.blobUrl) return v.refcount += 1, v.blobUrl;
			let y = URL.createObjectURL(u);
			return e.size >= a() && d(), e.set(r, {
				blobUrl: y,
				refcount: 1,
				expiresAt: Date.now() + yn,
				hasError: !1
			}), m(), c(), y;
		} catch (e) {
			return String(e?.name || "") === "AbortError" || (console.debug?.(e), _(t)), null;
		}
	}
	function x(t) {
		try {
			let n = g(t);
			if (!n) return;
			let r = e.get(n);
			r && (r.refcount = Math.max(0, r.refcount - 1), r.refcount <= 0 && f(r, bn)), l(), m();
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
		acquireUrl: y,
		releaseUrl: x,
		dispose: S
	};
}
function En() {
	try {
		if (window[_n]) return window[_n];
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window[_n]?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	let e = Tn();
	try {
		window[_n] = e;
	} catch (e) {
		console.debug?.(e);
	}
	return e;
}
var Dn = En();
// ui/vue/composables/useProfileMedia.ts
function On(e, t) {
	if (!e || !e.startsWith("/mjr/am/")) return t(e), () => {};
	let n = b();
	if (!n && !e.startsWith("/mjr/am/thumbnail?")) return t(w(e)), () => {};
	let r = new AbortController(), i = !1;
	return t(""), Dn.acquireUrl(e, { signal: r.signal }).then((a) => {
		a && n === b() && (r.signal.aborted ? Dn.releaseUrl(e) : (i = !0, t(a)));
	}), () => {
		r.abort(), i && n === b() && Dn.releaseUrl(e);
	};
}
function kn(e) {
	let t = J("");
	return H(e, (e, n, r) => {
		r(On(e, (e) => {
			t.value = e;
		}));
	}, { immediate: !0 }), t;
}
var An = /* @__PURE__ */ new WeakMap();
function jn(e, t) {
	An.get(e)?.(), An.set(e, On(t, (t) => {
		t ? e.src = t : e.removeAttribute("src");
	}));
}
var Mn = {
	mounted(e, t) {
		jn(e, t.value);
	},
	updated(e, t) {
		t.oldValue !== t.value && jn(e, t.value);
	},
	beforeUnmount(e) {
		An.get(e)?.(), An.delete(e);
	}
};
// ui/utils/format.ts
function Nn(e) {
	if (!e) return null;
	let t = Number(e);
	if (!isNaN(t)) return /* @__PURE__ */ new Date(t * 1e3);
	let n = new Date(e);
	return isNaN(n.getTime()) ? null : n;
}
function Pn(e) {
	let t = Nn(e);
	return t ? `${t.getDate().toString().padStart(2, "0")}/${(t.getMonth() + 1).toString().padStart(2, "0")}` : "";
}
function Fn(e) {
	let t = Nn(e);
	return t ? `${t.getHours().toString().padStart(2, "0")}:${t.getMinutes().toString().padStart(2, "0")}` : "";
}
function In(e) {
	return e ? e < 60 ? `${Math.round(e)}s` : `${Math.floor(e / 60)}m ${Math.round(e % 60)}s` : "";
}
var Ln = {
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
function Rn() {
	let e = {};
	for (let t of Ln.sections) {
		e[t.key] = t.searchField, e[t.searchField] = t.searchField;
		for (let n of t.aliases || []) e[String(n).toLowerCase()] = t.searchField;
	}
	return e;
}
function zn(e) {
	let t = String(e || "").trim().toLowerCase();
	return Rn()[t] || "";
}
function Bn(e) {
	let t = String(e || "").trim().toLowerCase();
	return t && Ln.sections.find((e) => e.key === t) || null;
}
// ui/vue/components/panel/sidebar/SidebarFileInfoSection.vue?vue&type=script&setup=true&lang.ts
var Vn = {
	key: 0,
	class: "mjr-sidebar-section",
	style: {
		background: "rgba(255, 255, 255, 0.03)",
		border: "1px solid var(--mjr-border, rgba(255, 255, 255, 0.12))",
		"border-radius": "8px",
		padding: "10px"
	}
}, Hn = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "6px"
} }, Un = ["title"], Wn = ["title"], Gn = /* @__PURE__ */ pe({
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
		let c = B(() => {
			let e = t.asset || {}, c = r(e), l = c?.raw_ffprobe && typeof c.raw_ffprobe == "object" ? c.raw_ffprobe : {}, u = l?.video_stream && typeof l.video_stream == "object" ? l.video_stream : {}, d = l?.format && typeof l.format == "object" ? l.format : {}, f = [];
			e.width && e.height && f.push({
				label: "Dimensions",
				value: `${e.width} x ${e.height}`,
				tooltip: "Image/video resolution in pixels"
			}), e.duration && e.duration > 0 && f.push({
				label: "Duration",
				value: In(e.duration),
				tooltip: "Video duration"
			});
			let p = M(e);
			p != null && f.push({
				label: "FPS",
				value: O(p),
				tooltip: "Native frame rate"
			});
			let m = ne(e, p);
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
				let e = Pn(g), t = Fn(g);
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
		return (e, t) => c.value.length ? (V(), K("div", Vn, [t[0] ||= F("div", { style: {
			"font-size": "12px",
			"font-weight": "700",
			color: "#607d8b",
			"margin-bottom": "8px",
			"text-transform": "uppercase",
			"letter-spacing": "0.4px"
		} }, " File Info ", -1), F("div", Hn, [(V(!0), K(P, null, I(c.value, (e) => (V(), K("div", {
			key: e.label,
			style: {
				display: "flex",
				gap: "10px",
				"align-items": "flex-start",
				"justify-content": "space-between"
			}
		}, [F("div", {
			title: e.tooltip || "",
			style: {
				"font-size": "12px",
				opacity: "0.68",
				"min-width": "92px"
			}
		}, U(e.label), 9, Un), F("div", {
			style: W(e.valueStyle || "font-size: 12px; text-align: right; word-break: break-word"),
			title: String(e.value || "")
		}, U(e.value), 13, Wn)]))), 128))])])) : R("", !0);
	}
}), Kn = ["title"], qn = ["src"], Jn = {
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
}, Yn = { style: {
	"font-size": "8px",
	"font-weight": "700",
	"max-width": "54px",
	"white-space": "nowrap",
	overflow: "hidden",
	"text-overflow": "ellipsis"
} }, Xn = ["src"], Zn = {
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
}, Qn = {
	key: 4,
	title: "Video file",
	style: {
		position: "absolute",
		color: "white",
		opacity: "0.7",
		"font-size": "16px",
		"pointer-events": "none"
	}
}, $n = /* @__PURE__ */ pe({
	__name: "GenerationInputThumb",
	props: { inputFile: {} },
	setup(e) {
		let t = e, n = J(0), i = J(!1), a = null;
		function o() {
			return a ||= import("./floatingViewerManager-DJO8yV4C.mjs").then((e) => e.n), a;
		}
		function s() {
			return (Array.isArray(t.inputFile?.previewCandidates) ? t.inputFile.previewCandidates : [])[n.value] || "";
		}
		function c() {
			let e = Array.isArray(t.inputFile?.previewCandidates) ? t.inputFile.previewCandidates : [];
			n.value < e.length - 1 && (n.value += 1);
		}
		async function l(e) {
			e?.stopPropagation?.();
			let n = String(t.inputFile?.filepath || t.inputFile?.filename || "").trim();
			if (n) try {
				await navigator.clipboard.writeText(n), i.value = !0, setTimeout(() => {
					i.value = !1;
				}, 350);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function u(e) {
			e?.stopPropagation?.(), y();
		}
		function f() {
			let e = t.inputFile || {}, n = String(e.filepath || "").trim();
			return {
				filename: e.filename || "",
				name: e.filename || "",
				filepath: n,
				path: n,
				subfolder: e.subfolder || "",
				type: e.type || "input",
				source: e.type || "input",
				kind: p(e),
				root_id: e.root_id || "",
				preview_url: s()
			};
		}
		function p(e = t.inputFile || {}) {
			let n = String(e.kind || "").trim().toLowerCase();
			if (n === "image" || n === "video" || n === "audio" || n === "model3d") return n;
			if (e.isVideo) return "video";
			if (e.isAudio) return "audio";
			let r = String(e.filename || "").toLowerCase();
			return /\.(mp4|mov|webm|mkv|avi|m4v)$/i.test(r) ? "video" : /\.(wav|mp3|flac|ogg|m4a|aac|opus)$/i.test(r) ? "audio" : /\.(glb|gltf|obj|stl|ply|fbx)$/i.test(r) ? "model3d" : "image";
		}
		function m(e, t, n, { disabled: r = !1 } = {}) {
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
		function h() {
			return {
				id: "mjr-generation-source-separator",
				type: "separator"
			};
		}
		function v() {
			return D(s()) || !!t.inputFile?.filename || !!t.inputFile?.filepath;
		}
		function y() {
			let e = f();
			if (xe({
				asset: e,
				index: 0
			})) return;
			let t = s();
			if (D(t)) try {
				window.open(t, "_blank", "noopener,noreferrer");
			} catch (e) {
				console.debug?.(e);
			}
		}
		async function b() {
			try {
				let { floatingViewerManager: e } = await o();
				await e.openAssets({
					assets: [f()],
					index: 0
				});
			} catch (e) {
				console.debug?.(e), d(g("toast.viewerOpenFailed", "Failed to open viewer."), "error");
			}
		}
		async function x() {
			let e = f(), t = {
				filename: e.filename,
				subfolder: e.subfolder,
				type: e.type || "input",
				root_id: e.root_id || void 0,
				kind: e.kind
			}, n = await fn({
				post: C,
				endpoint: _.STAGE_TO_INPUT,
				payload: t,
				index: !1
			});
			if (!n?.relativePath || !cn({
				app: r(),
				items: [{
					payload: t,
					relativePath: n.relativePath,
					droppedExt: String(t.filename || "").split(".").pop() || ""
				}],
				event: null
			})) {
				d(g("toast.loadAssetFailed", "Failed to load asset."), "error");
				return;
			}
			let i = e.kind ? e.kind.charAt(0).toUpperCase() + e.kind.slice(1) : "Asset";
			d(g("toast.assetLoadedToCanvas", "{kind} loader added to canvas.", { kind: i }), "success", 1800);
		}
		function S(e) {
			e?.preventDefault?.(), e?.stopPropagation?.();
			let n = p(), r = n === "video" ? g("ctx.loadVideo", "Load video") : n === "audio" ? g("ctx.loadAudio", "Load audio") : n === "model3d" ? g("ctx.loadModel3d", "Load 3D model") : g("ctx.loadImage", "Load image");
			tt({
				x: e?.clientX || 0,
				y: e?.clientY || 0,
				items: [
					m(g("ctx.openInViewer", "Open in viewer"), "pi pi-eye", y, { disabled: !v() }),
					m(g("ctx.openInFloatingViewer", "Open in Floating Viewer"), "pi pi-window-maximize", b, { disabled: !v() }),
					m(g("ctx.copyFolderPath", "Copy folder path"), "pi pi-folder", () => Je(t.inputFile?.filepath), { disabled: !t.inputFile?.filepath }),
					h(),
					m(r, "pi pi-plus-circle", x, { disabled: !t.inputFile?.filename }),
					m(g("ctx.copyPath", "Copy path"), "pi pi-copy", l, { disabled: !(t.inputFile?.filepath || t.inputFile?.filename) })
				]
			});
		}
		function w(e) {
			e.target?.play?.().catch?.(() => {});
		}
		function T(e) {
			try {
				e.target?.pause?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function E() {
			return !!t.inputFile?.isAudio;
		}
		return (t, n) => (V(), K("div", {
			title: `${e.inputFile.filename} (click to copy, double-click to open in new tab)`,
			style: W({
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
				outline: i.value ? "2px solid rgba(76, 175, 80, 0.9)" : "",
				outlineOffset: i.value ? "1px" : ""
			}),
			onClick: l,
			onDblclick: u,
			onContextmenu: S
		}, [e.inputFile.isVideo ? (V(), K("video", {
			key: 0,
			src: s(),
			muted: "",
			loop: "",
			playsinline: "",
			preload: "metadata",
			style: {
				width: "100%",
				height: "100%",
				"object-fit": "cover"
			},
			onError: c,
			onMouseover: w,
			onMouseout: T
		}, null, 40, qn)) : E() ? (V(), K("div", Jn, [n[0] ||= F("div", { style: {
			"font-size": "18px",
			"line-height": "1"
		} }, "♪", -1), F("div", Yn, U(e.inputFile.filename), 1)])) : (V(), K("img", {
			key: 2,
			src: s(),
			style: {
				width: "100%",
				height: "100%",
				"object-fit": "cover"
			},
			onError: c
		}, null, 40, Xn)), e.inputFile.role && e.inputFile.role !== "secondary" ? (V(), K("div", Zn, U(e.inputFile.roleLabel), 1)) : e.inputFile.isVideo ? (V(), K("div", Qn, " Play ")) : R("", !0)], 44, Kn));
	}
}), er = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "12px"
	}
}, tr = {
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
}, nr = { style: { opacity: "0.85" } }, rr = { style: {
	display: "flex",
	"align-items": "center",
	gap: "8px",
	"flex-wrap": "wrap",
	"justify-content": "flex-end"
} }, ir = ["title"], ar = ["title"], or = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px"
} }, sr = { style: {
	"font-size": "11px",
	"font-weight": "700",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.6px"
} }, cr = { style: {
	"font-size": "11px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"font-weight": "600"
} }, lr = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#FF9800",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, ur = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, dr = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9E9E9E",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, fr = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, pr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "10px"
} }, mr = { style: {
	"font-size": "11px",
	"font-weight": "800",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px"
} }, hr = {
	key: 0,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit,minmax(92px,1fr))",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, gr = { style: {
	"font-size": "9px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.55)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, _r = { style: {
	"font-size": "12px",
	color: "var(--fg-color,#eee)",
	"font-weight": "650",
	"word-break": "break-word"
} }, vr = {
	key: 1,
	style: {
		border: "1px solid rgba(76,175,80,0.36)",
		"border-radius": "6px",
		background: "rgba(76,175,80,0.10)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, yr = ["title"], br = {
	key: 2,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "8px"
	}
}, xr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Sr = { style: {
	"font-size": "10px",
	"font-weight": "800",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.45px"
} }, Cr = { style: {
	display: "flex",
	"align-items": "center",
	gap: "5px",
	"flex-wrap": "wrap",
	"justify-content": "flex-end"
} }, wr = {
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
}, Tr = {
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
}, Er = { style: {
	display: "flex",
	gap: "10px",
	"align-items": "flex-start",
	"min-width": "0"
} }, Dr = { style: {
	"min-width": "0",
	flex: "1"
} }, Or = ["title", "onClick"], kr = {
	key: 1,
	style: {
		"font-size": "10px",
		color: "rgba(255,255,255,0.58)",
		"margin-top": "7px",
		display: "flex",
		gap: "6px",
		"flex-wrap": "wrap"
	}
}, Ar = { key: 0 }, jr = { key: 1 }, Mr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "10px"
} }, Nr = { style: {
	"font-size": "11px",
	"font-weight": "800",
	color: "#FFB300",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px"
} }, Pr = {
	key: 0,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit,minmax(100px,1fr))",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, Fr = { style: {
	"font-size": "9px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.55)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Ir = { style: {
	"font-size": "12px",
	color: "var(--fg-color,#eee)",
	"font-weight": "650",
	"word-break": "break-word"
} }, Lr = {
	key: 1,
	style: {
		border: "1px solid rgba(76,175,80,0.34)",
		"border-radius": "6px",
		background: "rgba(76,175,80,0.09)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, Rr = ["title"], zr = {
	key: 2,
	style: {
		border: "1px solid rgba(33,150,243,0.32)",
		"border-radius": "6px",
		background: "rgba(33,150,243,0.08)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, Br = ["title"], Vr = {
	key: 3,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, Hr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Ur = { style: {
	"font-size": "10px",
	"font-weight": "800",
	color: "#FFCA28",
	"text-transform": "uppercase",
	"letter-spacing": "0.45px"
} }, Wr = {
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
}, Gr = ["title", "onClick"], Kr = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px",
		"margin-top": "8px"
	}
}, qr = ["title", "onClick"], Jr = { style: {
	border: "1px solid rgba(255,179,0,0.30)",
	"border-radius": "6px",
	background: "rgba(0,0,0,0.16)",
	overflow: "hidden"
} }, Yr = ["title"], Xr = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Zr = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "6px",
	"margin-bottom": "10px"
} }, Qr = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "#4CAF50",
	"letter-spacing": "0.4px"
} }, $r = ["onClick"], ei = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "#F44336",
	"letter-spacing": "0.4px",
	"margin-top": "4px"
} }, ti = ["onClick"], ni = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, ri = ["title"], ii = ["title"], ai = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#F44336",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, oi = ["title"], si = ["title"], ci = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between"
} }, li = ["title"], ui = { style: {
	display: "flex",
	"align-items": "center",
	gap: "10px"
} }, di = { style: {
	flex: "1",
	height: "8px",
	background: "rgba(255,255,255,0.1)",
	"border-radius": "4px",
	overflow: "hidden"
} }, fi = {
	key: 0,
	style: {
		"font-size": "10px",
		color: "rgba(255,255,255,0.65)",
		border: "1px dashed rgba(255,255,255,0.25)",
		"border-radius": "4px",
		padding: "6px 8px",
		background: "rgba(255,255,255,0.04)"
	}
}, pi = { style: {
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
} }, mi = ["title"], hi = { style: {
	display: "flex",
	"align-items": "center",
	gap: "6px"
} }, gi = ["title"], _i = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9C27B0",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, vi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(190px, 1fr))",
	gap: "10px"
} }, yi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, bi = ["onClick"], xi = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "5px"
	}
}, Si = ["onClick"], Ci = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, wi = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, Ti = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#FF9800",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Ei = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(130px, 1fr))",
	gap: "8px"
} }, Di = ["onClick"], Oi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9C27B0",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, ki = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(220px, 1fr))",
	gap: "10px"
} }, Ai = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px"
} }, ji = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "4px"
} }, Mi = ["onClick"], Ni = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "6px"
	}
}, Pi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Fi = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "5px"
} }, Ii = ["onClick"], Li = { style: {
	display: "grid",
	"grid-template-columns": "auto 1fr",
	gap: "8px 12px",
	"align-items": "start"
} }, Ri = ["title"], zi = ["title"], Bi = ["title", "onClick"], Vi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Hi = ["title", "onClick"], Ui = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Wi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(190px, 1fr))",
	gap: "10px"
} }, Gi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Ki = ["title", "onClick"], qi = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#26A69A",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, Ji = ["title"], Yi = { style: {
	"font-size": "11px",
	"font-weight": "700",
	color: "#E91E63",
	"text-transform": "uppercase",
	"letter-spacing": "1px"
} }, Xi = ["title"], Zi = ["title"], Qi = { style: {
	display: "flex",
	gap: "8px",
	"flex-wrap": "wrap"
} }, $i = /* @__PURE__ */ pe({
	__name: "SidebarGenerationSection",
	props: { asset: {} },
	setup(e) {
		let t = e, n = J(0), r = J(0), o = J(""), s = J(g("action.copy", "Copy")), c = J(g("action.generate", "Generate")), l = J(!1), u = J(f()), d = 0;
		function f() {
			return {
				scoreText: "...",
				scoreColor: "#888",
				qualityText: g("status.loading", "Loading"),
				qualityColor: "#888",
				qualityBackground: "rgba(127,127,127,0.3)",
				fillWidth: "0%",
				fillColor: "#666",
				aiStatusVisible: !1,
				aiStatusText: g("sidebar.generation.aiDisabledEnv", "AI features are disabled (enable vector search env var).")
			};
		}
		function p(e, t) {
			let n = String(e || "").trim().replace(/^#/, "");
			return /^[0-9a-fA-F]{6}$/.test(n) ? `rgba(${Number.parseInt(n.slice(0, 2), 16)}, ${Number.parseInt(n.slice(2, 4), 16)}, ${Number.parseInt(n.slice(4, 6), 16)}, ${t})` : `rgba(255,255,255,${t})`;
		}
		function m(e, { emphasis: t = !1, startAlpha: n = .16, endAlpha: r = .08 } = {}) {
			return {
				background: t ? `linear-gradient(135deg, ${p(e, n)} 0%, ${p(e, r)} 100%)` : "var(--comfy-menu-bg, rgba(0,0,0,0.3))",
				borderLeft: `3px solid ${e}`,
				border: t ? `1px solid ${p(e, .45)}` : "1px solid var(--border-color, rgba(255,255,255,0.12))",
				boxShadow: t ? `0 0 0 1px ${p(e, .15)} inset` : "none",
				borderRadius: "6px",
				padding: "12px"
			};
		}
		function h() {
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
		let v = B(() => re(t.asset)), y = B(() => k()), b = B(() => v.value.kind === "full" || v.value.kind === "caption-only"), x = B(() => j(o.value) || v.value.emptyCaptionText), S = B(() => y.value && v.value.isImageAsset && !!t.asset?.id), C = B(() => y.value && !!j(x.value) && x.value !== v.value.emptyCaptionText), w = B(() => v.value.branchCards.filter((e) => e.modelFields.length || e.loras.length)), T = B(() => v.value.branchCards.filter((e) => e.samplingFields.length));
		B(() => v.value.branchCards.filter((e) => e.loras.length));
		let E = B(() => {
			let e = [], t = (e, t) => Bn(e)?.title || t;
			return !w.value.length && v.value.modelFields.length && e.push({
				key: "model",
				title: t("model", g("sidebar.generation.modelLora", "Model & LoRA")),
				accent: "#9C27B0",
				emphasis: !0,
				fields: v.value.modelFields
			}), !T.value.length && v.value.samplingFields.length && e.push({
				key: "sampling",
				title: t("sampler", g("sidebar.generation.sampling", "Sampling")),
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
				title: g("sidebar.generation.audio", "Audio"),
				accent: "#00BCD4",
				emphasis: !1,
				fields: v.value.audioFields
			}), v.value.imageFields.length && e.push({
				key: "image",
				title: g("sidebar.generation.image", "Image"),
				accent: "#2196F3",
				emphasis: !1,
				fields: v.value.imageFields
			}), e;
		});
		function ee(e, t, n = 450) {
			if (!e) return;
			let r = e.style.background;
			e.style.background = t, setTimeout(() => {
				e.style.background = r || "";
			}, n);
		}
		function D(e, t = !0) {
			return {
				background: t ? `linear-gradient(135deg, ${p(e, .16)} 0%, ${p(e, .08)} 100%)` : "var(--comfy-menu-bg, rgba(0,0,0,0.3))",
				border: `1px solid ${p(e, .42)}`,
				boxShadow: `0 0 0 1px ${p(e, .14)} inset`,
				borderRadius: "8px",
				padding: "12px",
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			};
		}
		function O(e) {
			return "#CE6DE0";
		}
		function te(e) {
			let t = String(e?.key || "").toLowerCase();
			return t.includes("high") ? "#FFC107" : t.includes("low") ? "#FFB300" : t.includes("base") ? "#FF9800" : t.includes("upscale") || t.includes("refine") ? "#FFCA28" : t.includes("pass") ? "#FDD835" : "#FF9800";
		}
		function ne(e) {
			return e === "high_noise" ? "#FF7043" : e === "low_noise" ? "#29B6F6" : "#AB47BC";
		}
		async function M(e, t = null, n = "rgba(76, 175, 80, 0.35)") {
			let r = String(e ?? "").trim();
			if (r && r !== "-") try {
				await navigator.clipboard.writeText(r), ee(t, n);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function ie() {
			u.value = {
				scoreText: "AI OFF",
				scoreColor: "#9E9E9E",
				qualityText: g("status.disabled", "Disabled"),
				qualityColor: "#BDBDBD",
				qualityBackground: "rgba(158,158,158,0.25)",
				fillWidth: "0%",
				fillColor: "#777",
				aiStatusVisible: !0,
				aiStatusText: g("sidebar.generation.aiDisabledSettings", "AI features are disabled in settings.")
			};
		}
		function ae() {
			u.value = f();
		}
		async function oe() {
			d += 1;
			let e = d;
			if (!v.value.showAlignment || !t.asset?.id) ae();
			else if (!y.value) ie();
			else {
				ae();
				try {
					let n = await a(t.asset.id);
					if (e !== d) return;
					if (!n?.ok && (String(n?.code || "").toUpperCase() === "SERVICE_UNAVAILABLE" || /vector search is not enabled/i.test(String(n?.error || "")))) {
						ie();
						return;
					}
					let r = n?.ok && n.data != null ? Number(n.data) : null;
					if (!Number.isFinite(r)) {
						u.value = {
							scoreText: "N/A",
							scoreColor: "#888",
							qualityText: g("status.na", "N/A"),
							qualityColor: "#888",
							qualityBackground: "rgba(127,127,127,0.3)",
							fillWidth: "0%",
							fillColor: "#666",
							aiStatusVisible: !1,
							aiStatusText: ""
						};
						return;
					}
					let i = Math.round(r * 100), o = A(r);
					u.value = {
						scoreText: `${i}%`,
						scoreColor: o,
						qualityText: N(r),
						qualityColor: o,
						qualityBackground: `${o}33`,
						fillWidth: `${i}%`,
						fillColor: o,
						aiStatusVisible: !1,
						aiStatusText: ""
					};
				} catch (t) {
					if (console.debug?.(t), e !== d) return;
					u.value = {
						scoreText: "-",
						scoreColor: "#888",
						qualityText: g("status.unavailable", "Unavailable"),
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
		async function se() {
			if (S.value && !l.value) {
				l.value = !0, c.value = g("status.generating", "Generating...");
				try {
					let e = await i(t.asset.id);
					e?.ok && (o.value = String(e?.data || "").trim());
				} catch (e) {
					console.debug?.(e);
				} finally {
					l.value = !1, c.value = g("action.generate", "Generate");
				}
			}
		}
		async function le() {
			if (C.value) try {
				await navigator.clipboard.writeText(x.value), s.value = g("viewer.copySuccessShort", "Copied!"), setTimeout(() => {
					s.value = g("action.copy", "Copy");
				}, 900);
			} catch (e) {
				console.debug?.(e);
			}
		}
		return H(() => t.asset, () => {
			n.value = 0, r.value = 0, o.value = String(t.asset?.enhanced_caption || "").trim(), s.value = g("action.copy", "Copy"), c.value = g("action.generate", "Generate");
		}, { immediate: !0 }), H(() => [
			t.asset?.id,
			v.value.kind,
			v.value.showAlignment,
			y.value
		], () => {
			oe();
		}, { immediate: !0 }), (e, t) => {
			let r = fe("MButton");
			return v.value.kind === "empty" ? R("", !0) : (V(), K("div", er, [
				v.value.workflowType ? (V(), K("div", tr, [F("span", nr, U(q(g)("viewer.workflow", "Workflow")), 1), F("div", rr, [F("span", {
					title: q(g)("sidebar.generation.workflowEngine", "Workflow engine: {value}", { value: v.value.workflowType }),
					style: {
						background: "#2196F3",
						color: "white",
						padding: "2px 8px",
						"border-radius": "999px",
						"font-weight": "bold",
						"font-size": "10px",
						"letter-spacing": "0.2px"
					}
				}, U(v.value.workflowLabel || v.value.workflowType), 9, ir), v.value.workflowBadge ? (V(), K("span", {
					key: 0,
					title: q(g)("sidebar.generation.apiProvider", "API provider: {value}", { value: v.value.workflowBadge }),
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
				}, U(v.value.workflowBadge), 9, ar)) : R("", !0)])])) : R("", !0),
				v.value.isOverride ? (V(), K("div", {
					key: 1,
					style: W(m("#00BCD4", {
						emphasis: !0,
						startAlpha: .14,
						endAlpha: .08
					}))
				}, [F("div", or, [F("span", sr, U(q(g)("sidebar.generation.override", "Override")), 1), F("span", cr, U(v.value.overrideLabel), 1)])], 4)) : R("", !0),
				v.value.isTruncated ? (V(), K("div", {
					key: 2,
					style: W(m("#FF9800", {
						emphasis: !0,
						startAlpha: .12,
						endAlpha: .08
					}))
				}, [F("div", lr, U(q(g)("sidebar.generation.metadataTruncated", "Metadata Truncated")), 1), F("div", ur, U(q(g)("sidebar.generation.metadataTruncatedBody", "Generation data is incomplete because it exceeded the size limit.")), 1)], 4)) : R("", !0),
				v.value.kind === "media-only" ? (V(), K("div", {
					key: 3,
					style: W(m("#9E9E9E", {
						emphasis: !0,
						startAlpha: .1,
						endAlpha: .06
					}))
				}, [F("div", dr, U(q(g)("sidebar.generation.generationData", "Generation Data")), 1), F("div", fr, U(v.value.mediaOnlyMessage), 1)], 4)) : R("", !0),
				v.value.kind === "full" ? (V(), K(P, { key: 4 }, [
					v.value.ltxDirector ? (V(), K("div", {
						key: 0,
						style: W(m("#26C6DA", {
							emphasis: !0,
							startAlpha: .15,
							endAlpha: .08
						}))
					}, [
						F("div", pr, [F("div", mr, U(v.value.ltxDirector.title || "LTX Director"), 1), t[8] ||= F("span", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "#26C6DA",
							background: "rgba(38,198,218,0.14)",
							border: "1px solid rgba(38,198,218,0.32)",
							"border-radius": "999px",
							padding: "2px 8px"
						} }, " Director ", -1)]),
						v.value.ltxDirector.fields.length ? (V(), K("div", hr, [(V(!0), K(P, null, I(v.value.ltxDirector.fields, (e) => (V(), K("div", {
							key: `ltx-field-${e.label}`,
							style: {
								border: "1px solid rgba(255,255,255,0.10)",
								"border-radius": "6px",
								background: "rgba(255,255,255,0.045)",
								padding: "7px 8px",
								"min-width": "0"
							}
						}, [F("div", gr, U(e.label), 1), F("div", _r, U(e.value), 1)]))), 128))])) : R("", !0),
						v.value.ltxDirector.globalPrompt ? (V(), K("div", vr, [t[9] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#66BB6A",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " Global Prompt ", -1), F("div", {
							title: q(g)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[0] ||= (e) => M(v.value.ltxDirector.globalPrompt, e.currentTarget)
						}, U(v.value.ltxDirector.globalPrompt), 9, yr)])) : R("", !0),
						v.value.ltxDirector.segments.length ? (V(), K("div", br, [(V(!0), K(P, null, I(v.value.ltxDirector.segments, (e) => (V(), K("div", {
							key: e.key,
							style: {
								border: "1px solid rgba(38,198,218,0.30)",
								"border-radius": "6px",
								background: "rgba(38,198,218,0.075)",
								padding: "10px"
							}
						}, [F("div", xr, [F("div", Sr, U(e.label), 1), F("div", Cr, [e.inLabel ? (V(), K("span", wr, " in " + U(e.inLabel), 1)) : R("", !0), e.outLabel ? (V(), K("span", Tr, " out " + U(e.outLabel), 1)) : R("", !0)])]), F("div", Er, [e.filename ? (V(), ue($n, {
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
						}, null, 8, ["input-file"])) : R("", !0), F("div", Dr, [e.prompt ? (V(), K("div", {
							key: 0,
							title: q(g)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: (t) => M(e.prompt, t.currentTarget)
						}, U(e.prompt), 9, Or)) : R("", !0), e.filename || e.type ? (V(), K("div", kr, [e.type ? (V(), K("span", Ar, U(e.type), 1)) : R("", !0), e.filename ? (V(), K("span", jr, U(e.filename), 1)) : R("", !0)])) : R("", !0)])])]))), 128))])) : R("", !0)
					], 4)) : R("", !0),
					v.value.ideogram ? (V(), K("div", {
						key: 1,
						style: W(m("#FFB300", {
							emphasis: !0,
							startAlpha: .15,
							endAlpha: .08
						}))
					}, [
						F("div", Mr, [F("div", Nr, U(v.value.ideogram.title || "Ideogram 4"), 1), t[10] ||= F("span", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "#FFCA28",
							background: "rgba(255,179,0,0.14)",
							border: "1px solid rgba(255,179,0,0.32)",
							"border-radius": "999px",
							padding: "2px 8px"
						} }, " Prompt JSON ", -1)]),
						v.value.ideogram.fields.length ? (V(), K("div", Pr, [(V(!0), K(P, null, I(v.value.ideogram.fields, (e) => (V(), K("div", {
							key: `ideogram-field-${e.label}`,
							style: {
								border: "1px solid rgba(255,255,255,0.10)",
								"border-radius": "6px",
								background: "rgba(255,255,255,0.045)",
								padding: "7px 8px",
								"min-width": "0"
							}
						}, [F("div", Fr, U(e.label), 1), F("div", Ir, U(e.value), 1)]))), 128))])) : R("", !0),
						v.value.ideogram.highLevelDescription ? (V(), K("div", Lr, [t[11] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#81C784",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " High Level Description ", -1), F("div", {
							title: q(g)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[1] ||= (e) => M(v.value.ideogram.highLevelDescription, e.currentTarget)
						}, U(v.value.ideogram.highLevelDescription), 9, Rr)])) : R("", !0),
						v.value.ideogram.background ? (V(), K("div", zr, [t[12] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#64B5F6",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " Background ", -1), F("div", {
							title: q(g)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[2] ||= (e) => M(v.value.ideogram.background, e.currentTarget)
						}, U(v.value.ideogram.background), 9, Br)])) : R("", !0),
						v.value.ideogram.elements.length ? (V(), K("div", Vr, [(V(!0), K(P, null, I(v.value.ideogram.elements, (e) => (V(), K("div", {
							key: e.key,
							style: {
								border: "1px solid rgba(255,179,0,0.30)",
								"border-radius": "6px",
								background: "rgba(255,179,0,0.075)",
								padding: "10px"
							}
						}, [
							F("div", Hr, [F("div", Ur, U(e.label), 1), e.bbox ? (V(), K("span", Wr, " bbox " + U(e.bbox), 1)) : R("", !0)]),
							e.description ? (V(), K("div", {
								key: 0,
								title: q(g)("action.clickToCopy", "Click to copy"),
								style: {
									"font-size": "12px",
									color: "var(--fg-color,#eee)",
									"line-height": "1.45",
									"white-space": "pre-wrap",
									"word-break": "break-word",
									cursor: "pointer"
								},
								onClick: (t) => M(e.description, t.currentTarget)
							}, U(e.description), 9, Gr)) : R("", !0),
							e.palette.length ? (V(), K("div", Kr, [(V(!0), K(P, null, I(e.palette, (t) => (V(), K("span", {
								key: `${e.key}-${t}`,
								title: t,
								style: W({
									width: "18px",
									height: "18px",
									borderRadius: "4px",
									border: "1px solid rgba(255,255,255,0.28)",
									background: t
								}),
								onClick: (e) => M(t, e.currentTarget)
							}, null, 12, qr))), 128))])) : R("", !0)
						]))), 128))])) : R("", !0),
						F("details", Jr, [t[13] ||= F("summary", { style: {
							cursor: "pointer",
							padding: "8px 10px",
							"font-size": "10px",
							"font-weight": "800",
							color: "#FFCA28",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px"
						} }, " JSON sent to text encoder ", -1), F("pre", {
							title: q(g)("action.clickToCopy", "Click to copy"),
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
							onClick: t[3] ||= (e) => M(v.value.ideogram.json, e.currentTarget)
						}, U(v.value.ideogram.json), 9, Yr)])
					], 4)) : R("", !0),
					!v.value.ltxDirector && !v.value.ideogram && v.value.promptTabs.length ? (V(), K("div", {
						key: 2,
						style: W(m("#4CAF50", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [
						F("div", Xr, U(q(g)("sidebar.generation.promptPipeline", "Prompt Pipeline ({count} variants)", { count: v.value.promptTabs.length })), 1),
						F("div", Zr, [(V(!0), K(P, null, I(v.value.promptTabs, (e, t) => (V(), ue(r, {
							key: e.label,
							type: "button",
							severity: "secondary",
							text: "",
							rounded: "",
							style: W({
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
							default: z(() => [G(U(e.label), 1)]),
							_: 2
						}, 1032, ["style", "onClick"]))), 128))]),
						(V(!0), K(P, null, I(v.value.promptTabs, (e, t) => ce((V(), K("div", {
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
							F("div", Qr, U(q(g)("sidebar.generation.positive", "POSITIVE")), 1),
							F("div", {
								style: {
									"font-size": "12px",
									color: "var(--fg-color, #ddd)",
									"white-space": "pre-wrap",
									"line-height": "1.35",
									cursor: "pointer"
								},
								onClick: (t) => M(e.positive, t.currentTarget)
							}, U(e.positive), 9, $r),
							e.negative ? (V(), K(P, { key: 0 }, [F("div", ei, U(q(g)("sidebar.generation.negative", "NEGATIVE")), 1), F("div", {
								style: {
									"font-size": "12px",
									color: "var(--fg-color, #ddd)",
									"white-space": "pre-wrap",
									"line-height": "1.35",
									cursor: "pointer"
								},
								onClick: (t) => M(e.negative, t.currentTarget)
							}, U(e.negative), 9, ti)], 64)) : R("", !0)
						])), [[ge, n.value === t]])), 128))
					], 4)) : !v.value.ltxDirector && !v.value.ideogram && v.value.positivePrompt ? (V(), K("div", {
						key: 3,
						style: W(m("#4CAF50", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", ni, [F("span", null, U(q(g)("sidebar.generation.positivePrompt", "Positive Prompt")), 1), v.value.positivePromptOverride ? (V(), K("span", {
						key: 0,
						style: W(_()),
						title: q(g)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
					}, U(q(g)("sidebar.generation.override", "override")), 13, ri)) : R("", !0)]), F("div", {
						title: q(g)("action.clickToCopy", "Click to copy"),
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.9))",
							"line-height": "1.5",
							"white-space": "pre-wrap",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: t[4] ||= (e) => M(v.value.positivePrompt, e.currentTarget)
					}, U(v.value.positivePrompt), 9, ii)], 4)) : R("", !0),
					!v.value.ltxDirector && !v.value.ideogram && !v.value.promptTabs.length && v.value.negativePrompt ? (V(), K("div", {
						key: 4,
						style: W(m("#F44336", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", ai, [F("span", null, U(q(g)("sidebar.generation.negativePrompt", "Negative Prompt")), 1), v.value.negativePromptOverride ? (V(), K("span", {
						key: 0,
						style: W(_()),
						title: q(g)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
					}, U(q(g)("sidebar.generation.override", "override")), 13, oi)) : R("", !0)]), F("div", {
						title: q(g)("action.clickToCopy", "Click to copy"),
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.9))",
							"line-height": "1.5",
							"white-space": "pre-wrap",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: t[5] ||= (e) => M(v.value.negativePrompt, e.currentTarget)
					}, U(v.value.negativePrompt), 9, si)], 4)) : R("", !0)
				], 64)) : R("", !0),
				b.value ? (V(), K("div", {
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
					v.value.showAlignment ? (V(), K(P, { key: 0 }, [
						F("div", ci, [F("span", { title: q(g)("sidebar.generation.promptAlignmentTooltip", "How closely the generated image matches the prompt (SigLIP2 score)") }, U(q(g)("sidebar.generation.promptAlignment", "Prompt Alignment")), 9, li)]),
						F("div", ui, [
							F("div", di, [F("div", { style: W({
								height: "100%",
								width: u.value.fillWidth,
								background: u.value.fillColor,
								borderRadius: "4px",
								transition: "width 0.6s ease, background 0.4s ease"
							}) }, null, 4)]),
							F("span", { style: W({
								fontSize: "13px",
								fontWeight: "700",
								color: u.value.scoreColor,
								minWidth: "60px",
								textAlign: "right",
								fontFamily: "'Consolas', 'Monaco', monospace"
							}) }, U(u.value.scoreText), 5),
							F("span", { style: W({
								fontSize: "9px",
								fontWeight: "700",
								padding: "2px 6px",
								borderRadius: "3px",
								background: u.value.qualityBackground,
								color: u.value.qualityColor,
								textTransform: "uppercase",
								letterSpacing: "0.5px"
							}) }, U(u.value.qualityText), 5)
						]),
						u.value.aiStatusVisible ? (V(), K("div", fi, U(u.value.aiStatusText), 1)) : R("", !0)
					], 64)) : R("", !0),
					F("div", pi, [F("span", { title: q(g)("sidebar.generation.aiCaptionTooltip", "AI caption generated by Florence-2") }, U(v.value.captionLabel), 9, mi), F("div", hi, [L(r, {
						type: "button",
						class: "mjr-ai-control",
						severity: "secondary",
						text: "",
						disabled: !S.value || l.value,
						style: W([{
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
						onClick: me(se, ["stop"])
					}, {
						default: z(() => [G(U(c.value), 1)]),
						_: 1
					}, 8, ["disabled", "style"]), L(r, {
						type: "button",
						class: "mjr-ai-control",
						severity: "secondary",
						text: "",
						disabled: !C.value,
						style: W([{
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
						onClick: me(le, ["stop"])
					}, {
						default: z(() => [G(U(s.value), 1)]),
						_: 1
					}, 8, ["disabled", "style"])])]),
					F("div", {
						title: y.value ? q(g)("sidebar.generation.copyCaptionTooltip", "Click to copy caption") : q(g)("sidebar.generation.aiCaptionDisabled", "AI caption controls are disabled"),
						style: W({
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
						onClick: le
					}, U(x.value), 13, gi)
				], 2)) : R("", !0),
				w.value.length ? (V(), K("div", {
					key: 6,
					style: W(m("#9C27B0", {
						emphasis: !0,
						startAlpha: .18,
						endAlpha: .1
					}))
				}, [F("div", _i, U(q(g)("sidebar.generation.models", "Models")), 1), F("div", vi, [(V(!0), K(P, null, I(w.value, (e) => (V(), K("div", {
					key: `models-top-${e.key}`,
					style: W(D(O(e), !0))
				}, [
					F("div", { style: W({
						fontSize: "10px",
						fontWeight: "800",
						color: O(e),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, U(e.label), 5),
					(V(!0), K(P, null, I(e.modelFields, (t) => (V(), K("div", {
						key: `model-top-${e.key}-${t.label}`,
						style: {
							display: "flex",
							"flex-direction": "column",
							gap: "3px",
							"min-width": "0"
						}
					}, [F("span", yi, U(t.label), 1), F("span", {
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.96))",
							"line-height": "1.35",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: (e) => M(t.value, e.currentTarget)
					}, U(t.value || "-"), 9, bi)]))), 128)),
					e.loras.length ? (V(), K("div", xi, [t[14] ||= F("span", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.58)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "LoRA", -1), (V(!0), K(P, null, I(e.loras, (t, n) => (V(), K("span", {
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
						onClick: (e) => M(t, e.currentTarget)
					}, U(t), 9, Si))), 128))])) : R("", !0)
				], 4))), 128))])], 4)) : R("", !0),
				v.value.lyrics ? (V(), K("div", {
					key: 7,
					style: W(m("#00BCD4", { emphasis: !1 }))
				}, [F("div", Ci, [F("span", null, U(q(g)("sidebar.generation.lyrics", "Lyrics")), 1)]), F("div", wi, U(v.value.lyrics), 1)], 4)) : R("", !0),
				v.value.branchCards.length ? (V(), K(P, { key: 8 }, [
					R("", !0),
					T.value.length ? (V(), K("div", {
						key: 1,
						style: W(m("#FF9800", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", Ti, U(q(g)("sidebar.generation.sampling", "Sampling")), 1), F("div", Ei, [(V(!0), K(P, null, I(T.value, (e) => (V(), K("div", {
						key: `sampling-${e.key}`,
						style: W(D(te(e), !0))
					}, [F("div", { style: W({
						fontSize: "10px",
						fontWeight: "800",
						color: te(e),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, U(e.label), 5), (V(!0), K(P, null, I(e.samplingFields, (t) => (V(), K("div", {
						key: `sampling-row-${e.key}-${t.label}`,
						style: {
							display: "grid",
							"grid-template-columns": "minmax(48px,0.8fr) minmax(0,1fr)",
							gap: "8px",
							"font-size": "11px",
							color: "rgba(255,255,255,0.72)",
							"align-items": "start"
						}
					}, [F("span", null, U(t.label), 1), F("span", {
						style: {
							color: "var(--fg-color, #ddd)",
							"word-break": "break-word",
							"text-align": "right",
							cursor: "pointer"
						},
						onClick: (e) => M(t.value, e.currentTarget)
					}, U(t.value), 9, Di)]))), 128))], 4))), 128))])], 4)) : R("", !0),
					R("", !0)
				], 64)) : v.value.modelGroups.length ? (V(), K("div", {
					key: 9,
					style: W(m("#9C27B0", {
						emphasis: !0,
						startAlpha: .18,
						endAlpha: .1
					}))
				}, [F("div", Oi, U(q(g)("sidebar.generation.models", "Models")), 1), F("div", ki, [(V(!0), K(P, null, I(v.value.modelGroups, (e) => (V(), K("div", {
					key: `model-group-${e.key}`,
					style: W(D(ne(e.key), !0))
				}, [
					F("div", Ai, [F("div", { style: W({
						fontSize: "10px",
						fontWeight: "800",
						color: ne(e.key),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, U(e.label), 5), F("span", { style: W({
						fontSize: "9px",
						fontWeight: "700",
						color: "#fff",
						background: p(ne(e.key), .22),
						border: `1px solid ${p(ne(e.key), .48)}`,
						borderRadius: "999px",
						padding: "2px 8px",
						letterSpacing: "0.4px",
						textTransform: "uppercase"
					}) }, U(e.loras?.length || 0) + " LoRA ", 5)]),
					F("div", ji, [t[15] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.58)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, " UNet ", -1), F("div", {
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.96))",
							"line-height": "1.45",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: (t) => M(e.model, t.currentTarget)
					}, U(e.model || "-"), 9, Mi)]),
					e.loras?.length ? (V(), K("div", Ni, [F("div", Pi, U(q(g)("sidebar.generation.loraStack", "LoRA Stack")), 1), F("div", Fi, [(V(!0), K(P, null, I(e.loras, (t, n) => (V(), K("div", {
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
						onClick: (e) => M(t, e.currentTarget)
					}, U(t), 9, Ii))), 128))])])) : R("", !0)
				], 4))), 128))])], 4)) : R("", !0),
				(V(!0), K(P, null, I(E.value, (e) => (V(), K("div", {
					key: e.key,
					style: W(m(e.accent, { emphasis: e.emphasis }))
				}, [F("div", { style: W({
					fontSize: "11px",
					fontWeight: "600",
					color: e.accent,
					textTransform: "uppercase",
					letterSpacing: "0.5px",
					marginBottom: "10px"
				}) }, U(e.title), 5), F("div", Li, [(V(!0), K(P, null, I(e.fields, (t) => (V(), K(P, { key: `${e.key}-${t.label}` }, [F("div", {
					title: t.label,
					style: {
						"font-size": "11px",
						color: "var(--mjr-muted, rgba(127,127,127,0.9))",
						"font-weight": "500",
						display: "flex",
						"align-items": "center",
						gap: "6px"
					}
				}, [F("span", null, U(t.label) + ":", 1), t.override ? (V(), K("span", {
					key: 0,
					style: W(_()),
					title: q(g)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
				}, U(q(g)("sidebar.generation.override", "override")), 13, zi)) : R("", !0)], 8, Ri), F("div", {
					title: `${t.label}: ${t.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.95))",
						"word-break": "break-word",
						"white-space": "pre-wrap",
						cursor: "pointer"
					},
					onClick: (e) => M(t.value, e.currentTarget)
				}, U(t.value), 9, Bi)], 64))), 128))])], 4))), 128)),
				v.value.notesFields.length ? (V(), K("div", {
					key: 10,
					style: W(m("#4CAF50", { emphasis: !1 }))
				}, [F("div", Vi, U(q(g)("sidebar.generation.notes", "Notes")), 1), (V(!0), K(P, null, I(v.value.notesFields, (e) => (V(), K("div", {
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
					onClick: (t) => M(e.value, t.currentTarget)
				}, U(e.value), 9, Hi))), 128))], 4)) : R("", !0),
				v.value.moduleBlocks.length ? (V(), K("div", {
					key: 11,
					style: W(m("#26C6DA", {
						emphasis: !0,
						startAlpha: .14,
						endAlpha: .08
					}))
				}, [F("div", Ui, U(q(g)("sidebar.generation.modules", "Modules")), 1), F("div", Wi, [(V(!0), K(P, null, I(v.value.moduleBlocks, (e) => (V(), K("div", {
					key: `module-${e.key}-${e.title}`,
					style: W(D(e.accent, !1))
				}, [F("div", { style: W({
					fontSize: "10px",
					fontWeight: "800",
					color: e.accent,
					letterSpacing: "0.6px",
					textTransform: "uppercase"
				}) }, U(e.title), 5), (V(!0), K(P, null, I(e.fields, (t) => (V(), K("div", {
					key: `module-${e.key}-${t.label}`,
					style: {
						display: "flex",
						"flex-direction": "column",
						gap: "3px",
						"min-width": "0"
					}
				}, [F("span", Gi, U(t.label), 1), F("span", {
					title: `${t.label}: ${t.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.35",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: (e) => M(t.value, e.currentTarget)
				}, U(t.value), 9, Ki)]))), 128))], 4))), 128))])], 4)) : R("", !0),
				v.value.ttsInstruction ? (V(), K("div", {
					key: 12,
					style: W(m("#26A69A", { emphasis: !1 }))
				}, [F("div", qi, [F("span", null, U(q(g)("sidebar.generation.ttsInstruction", "TTS Instruction")), 1)]), F("div", {
					title: q(g)("action.clickToCopy", "Click to copy"),
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.5",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: t[6] ||= (e) => M(v.value.ttsInstruction, e.currentTarget)
				}, U(v.value.ttsInstruction), 9, Ji)], 4)) : R("", !0),
				v.value.seed !== null && v.value.seed !== void 0 && v.value.seed !== "" ? (V(), K("div", {
					key: 13,
					style: W(h())
				}, [F("div", Yi, U(q(g)("sidebar.generation.seed", "SEED")), 1), F("div", {
					title: q(g)("sidebar.generation.copySeedTooltip", "Click to copy seed: {seed}", { seed: v.value.seed }),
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
					onClick: t[7] ||= (e) => M(v.value.seed, e.currentTarget, "rgba(76, 175, 80, 0.4)")
				}, U(v.value.seed), 9, Xi)], 4)) : R("", !0),
				v.value.inputFiles.length ? (V(), K("div", {
					key: 14,
					style: W(m("#4CAF50", {
						emphasis: !0,
						startAlpha: .16,
						endAlpha: .1
					}))
				}, [F("div", {
					title: q(g)("tooltip.generationInputs", "Input files used in generation"),
					style: {
						"font-size": "11px",
						"font-weight": "600",
						color: "#4CAF50",
						"text-transform": "uppercase",
						"letter-spacing": "0.5px",
						"margin-bottom": "8px"
					}
				}, U(q(g)("sidebar.generation.sourceFiles", "Source Files")), 9, Zi), F("div", Qi, [(V(!0), K(P, null, I(v.value.inputFiles, (e) => (V(), ue($n, {
					key: e.id,
					"input-file": e
				}, null, 8, ["input-file"]))), 128))])], 4)) : R("", !0)
			]));
		};
	}
}), ea = {
	key: 0,
	class: "mjr-sidebar-section",
	style: {
		background: "var(--comfy-menu-bg, rgba(0,0,0,0.2))",
		border: "1px solid var(--border-color, rgba(255,255,255,0.14))",
		"border-radius": "8px",
		padding: "12px",
		"min-width": "300px"
	}
}, ta = { style: { "margin-bottom": "12px" } }, na = { style: {
	"font-size": "16px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.94)",
	"line-height": "1.25",
	overflow: "hidden",
	"text-overflow": "ellipsis"
} }, ra = ["title"], ia = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "6px",
		"margin-top": "8px",
		"min-width": "0"
	},
	"aria-label": "Workflow metadata badges"
}, aa = ["title"], oa = { style: {
	overflow: "hidden",
	"text-overflow": "ellipsis",
	"white-space": "nowrap"
} }, sa = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "8px",
	"margin-bottom": "10px"
} }, ca = { style: {
	padding: "4px 9px",
	"border-radius": "999px",
	background: "rgba(33,150,243,0.14)",
	border: "1px solid rgba(33,150,243,0.30)",
	"font-size": "11px",
	"font-weight": "700",
	color: "#90CAF9",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, la = {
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
}, ua = { style: {
	display: "grid",
	"grid-template-columns": "repeat(2, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, da = {
	key: 0,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, fa = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, pa = {
	key: 1,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, ma = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, ha = {
	key: 2,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, ga = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, _a = {
	key: 3,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, va = { style: {
	"font-size": "12px",
	"font-weight": "650",
	color: "rgba(255,255,255,0.84)",
	"margin-top": "3px"
} }, ya = {
	key: 0,
	style: {
		"font-size": "11px",
		color: "rgba(255,255,255,0.54)",
		"margin-top": "2px"
	}
}, ba = {
	key: 0,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(244,67,54,0.08)",
		border: "1px solid rgba(244,67,54,0.25)"
	}
}, xa = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, Sa = {
	key: 1,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.035)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, Ca = {
	key: 0,
	style: {
		"font-size": "12px",
		"line-height": "1.45",
		color: "rgba(255,255,255,0.82)",
		"white-space": "pre-wrap"
	}
}, wa = { style: {
	display: "grid",
	"grid-template-columns": "repeat(3, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, Ta = {
	key: 2,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(76,175,80,0.07)",
		border: "1px solid rgba(76,175,80,0.22)"
	}
}, Ea = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Da = { style: {
	"font-size": "11px",
	color: "rgba(255,255,255,0.62)"
} }, Oa = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "6px"
	}
}, ka = {
	key: 0,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, Aa = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, ja = {
	key: 1,
	style: {
		"font-size": "12px",
		color: "rgba(255,255,255,0.78)"
	}
}, Ma = {
	key: 2,
	style: {
		"margin-top": "7px",
		"font-size": "11px",
		color: "rgba(255,255,255,0.58)"
	}
}, Na = {
	key: 3,
	style: {
		"margin-top": "8px",
		"font-size": "11px",
		color: "rgba(255,255,255,0.62)"
	}
}, Pa = { key: 0 }, Fa = { style: {
	display: "grid",
	"grid-template-columns": "repeat(3, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, Ia = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, La = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Ra = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, za = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Ba = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, Va = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Ha = {
	key: 3,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.03)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, Ua = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px",
	"margin-bottom": "8px",
	"min-width": "0"
} }, Wa = { style: {
	"min-width": "0",
	flex: "1 1 auto"
} }, Ga = ["title"], Ka = ["title"], qa = { style: {
	display: "flex",
	gap: "8px",
	"align-items": "center"
} }, Ja = ["placeholder"], Ya = {
	key: 4,
	class: "mjr-workflow-tree-wrap"
}, Xa = { class: "mjr-workflow-tree-node" }, Za = { class: "mjr-workflow-tree-node-name" }, Qa = {
	key: 0,
	class: "mjr-workflow-tree-node-type"
}, $a = { class: "mjr-menu-item-hint" }, eo = {
	key: 0,
	class: "mjr-section-hint"
}, to = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px",
	"margin-top": "8px"
} }, no = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "6px",
	"align-items": "center"
} }, ro = {
	key: 5,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit, minmax(180px, 1fr))",
		gap: "8px",
		"align-items": "stretch",
		"margin-top": "10px",
		"margin-bottom": "10px"
	}
}, io = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "2px",
	"min-width": "0"
} }, ao = { style: {
	"font-size": "13px",
	"font-weight": "600"
} }, oo = { style: {
	"font-size": "11px",
	color: "rgba(255,255,255,0.58)"
} }, so = { style: {
	display: "flex",
	gap: "10px",
	"align-items": "stretch",
	"margin-top": "10px"
} }, co = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	gap: "10px",
	"margin-top": "8px",
	"font-size": "11px",
	color: "rgba(255,255,255,0.58)"
} }, lo = ["open"], uo = { style: {
	background: "rgba(0,0,0,0.5)",
	padding: "10px",
	"border-radius": "6px",
	"font-size": "11px",
	overflow: "auto",
	"max-height": "180px",
	margin: "10px 0 0 0",
	color: "#90CAF9",
	"font-family": "'Consolas', 'Monaco', monospace"
} }, fo = 1, po = 8, mo = 250, ho = /* @__PURE__ */ pe({
	__name: "SidebarWorkflowSection",
	props: { asset: {} },
	setup(n) {
		let r = n, i = Object.freeze({
			nodeColors: !0,
			showLinks: !0,
			showGroups: !0,
			renderBypassState: !0,
			renderErrorState: !0,
			showViewport: !0,
			showNodeLabels: !1,
			size: "comfortable"
		}), a = Object.freeze({
			zoom: 1,
			centerX: null,
			centerY: null,
			hoveredNodeId: null
		}), c = Object.freeze([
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
		]), l = J(null), u = J(""), f = J(!1), p = J(!1), _ = J(null), b = J(!1), S = J(null), C = J([]), w = J(null), ee = J(!1), D = J(!1), O = J(ve()), k = J({ ...a }), ne = J("crosshair"), A = J(""), j = null, M = null, N = null;
		function re(e, t, n) {
			let r = Number(e);
			return Number.isFinite(r) ? Math.max(t, Math.min(n, r)) : t;
		}
		function oe(e) {
			e && typeof e == "object" && (k.value = {
				...k.value,
				zoom: re(e.zoom ?? k.value.zoom, fo, po),
				centerX: Number.isFinite(Number(e.centerX)) ? Number(e.centerX) : null,
				centerY: Number.isFinite(Number(e.centerY)) ? Number(e.centerY) : null
			});
		}
		function se() {
			k.value = { ...a }, A.value = "";
		}
		function le(e) {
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
		function pe(e) {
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
		function me(e) {
			let t = le(e), n = e?.workflow || e?.Workflow || e?.comfy_workflow || t?.workflow || t?.Workflow || t?.comfy_workflow || null;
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
		function ge(e) {
			let t = le(e), n = e?.prompt || e?.Prompt || t?.prompt || t?.Prompt || null;
			if (!n) return null;
			if (typeof n == "object") return pe(n) ? n : null;
			if (typeof n == "string") {
				let e = n.trim();
				if (!e) return null;
				try {
					let t = JSON.parse(e);
					return pe(t) ? t : null;
				} catch {
					return null;
				}
			}
			return null;
		}
		function ve() {
			try {
				let e = te?.()?.workflowMinimap;
				if (e && typeof e == "object") return {
					...i,
					...e
				};
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = localStorage?.getItem?.(t);
				if (!e) return { ...i };
				let n = JSON.parse(e);
				if (!n || typeof n != "object") return { ...i };
				let r = {
					...i,
					...n
				};
				try {
					let e = te();
					e.workflowMinimap = {
						...e.workflowMinimap,
						...r
					}, E(e), localStorage?.removeItem?.(t);
				} catch (e) {
					console.debug?.(e);
				}
				return r;
			} catch {
				return { ...i };
			}
		}
		function be(e) {
			try {
				let t = te();
				t.workflowMinimap = {
					...t.workflowMinimap,
					...e
				}, E(t);
			} catch (e) {
				console.debug?.(e);
			}
		}
		let Y = B(() => {
			let e = me(r.asset) || me(_.value), t = ge(r.asset) || ge(_.value);
			return !e && !t ? null : e || ae(t);
		}), xe = B(() => String(r.asset?.filepath || r.asset?.path || r.asset?.file_info?.filepath || "").trim()), Se = B(() => {
			if (xe.value.toLowerCase().endsWith(".json")) return !0;
			let e = String(r.asset?.kind || "").trim().toLowerCase(), t = String(r.asset?.source || "").trim().toLowerCase();
			return e === "workflow" || t === "workflow";
		}), Ce = B(() => String(r.asset?.display_name || r.asset?.name || r.asset?.filename || r.asset?.title || "Workflow").trim()), we = B(() => String(r.asset?.task || r.asset?.workflow_task || "").trim()), Te = B(() => String(r.asset?.model_family || r.asset?.workflow_model_family || "").trim()), Ee = B(() => String(r.asset?.provider || r.asset?.workflow_provider || "").trim()), De = B(() => String(r.asset?.runs_on || r.asset?.runsOn || "").trim().toLowerCase()), Oe = B(() => {
			let e = De.value, t = Ee.value;
			return e === "api" && t ? `API · ${t}` : e ? t && t.toLowerCase() !== e ? `${e} · ${t}` : e : t;
		}), ke = B(() => String(r.asset?.notes || "").trim()), Ae = B(() => [
			r.asset?.detected_task ? `detected: ${r.asset.detected_task}` : "",
			r.asset?.detected_model_family ? r.asset.detected_model_family : "",
			r.asset?.detected_provider ? r.asset.detected_provider : ""
		].filter(Boolean).join(" · ")), je = B(() => qe(r.asset?.missing_nodes || r.asset?.missingNodes)), Me = B(() => qe(r.asset?.missing_models || r.asset?.missingModels)), Ne = B(() => qe(r.asset?.tags || r.asset?.workflow_tags || r.asset?.tags_json)), Pe = B(() => Ne.value.slice(0, 3)), Fe = B(() => Math.max(0, Ne.value.length - Pe.value.length)), Ie = B(() => qe(S.value?.missing_nodes)), Le = B(() => qe(S.value?.missing_models)), Re = B(() => qe(S.value?.warnings)), ze = B(() => {
			let e = S.value;
			return e ? `${Number(e.node_count || 0)} nodes | ${Number(e.subgraph_count || 0)} subgraphs | ${Array.isArray(e.required_nodes) ? e.required_nodes.length : 0} node types` : "";
		}), Be = B(() => {
			let e = C.value?.[0];
			return e ? String(e.filename || "").replace(/\.json$/i, "") : "";
		}), Ve = B(() => {
			let e = w.value;
			return e ? `${Number(e.changed?.length || 0)} changed | ${Number(e.added?.length || 0)} added | ${Number(e.removed?.length || 0)} removed` : "";
		}), He = B(() => {
			let e = Number(r.asset?.usage_count || r.asset?.usageCount || 0);
			return !Number.isFinite(e) || e <= 0 ? "" : `${Math.floor(e)} use${e === 1 ? "" : "s"}`;
		}), Ue = B(() => Je(r.asset?.last_loaded_at || r.asset?.lastLoadedAt)), We = B(() => Je(r.asset?.mtime || r.asset?.modified_at || r.asset?.updated_at)), Ge = B(() => {
			let e = [];
			r.asset?.favorite && e.push({
				key: "favorite",
				label: "Favorite",
				icon: "pi pi-star-fill",
				tone: "favorite"
			}), He.value && e.push({
				key: "usage",
				label: He.value,
				icon: "pi pi-play-circle",
				tone: "usage"
			}), Ue.value && e.push({
				key: "last-loaded",
				label: `Loaded ${Ue.value}`,
				icon: "pi pi-clock",
				tone: "loaded"
			});
			for (let t of Pe.value) e.push({
				key: `tag-${t}`,
				label: t,
				icon: "pi pi-tag",
				tone: "tag"
			});
			return Fe.value && e.push({
				key: "tags-more",
				label: `+${Fe.value} tags`,
				icon: "pi pi-tags",
				tone: "tag"
			}), e;
		});
		function Ke(e) {
			let t = "display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:750;line-height:1.1;overflow:hidden";
			return e === "favorite" ? `${t};background:rgba(255,193,7,0.15);border:1px solid rgba(255,193,7,0.34);color:#ffe082` : e === "usage" ? `${t};background:rgba(33,150,243,0.14);border:1px solid rgba(33,150,243,0.30);color:#90caf9` : e === "loaded" ? `${t};background:rgba(76,175,80,0.13);border:1px solid rgba(76,175,80,0.28);color:#a5d6a7` : `${t};background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);color:rgba(255,255,255,0.82)`;
		}
		function qe(e) {
			if (Array.isArray(e)) return e.map((e) => String(e || "").trim()).filter(Boolean);
			if (typeof e == "string") {
				let t = e.trim();
				if (!t) return [];
				try {
					let e = JSON.parse(t);
					if (Array.isArray(e)) return qe(e);
				} catch {
					return t.split(/[,\n]/).map((e) => e.trim()).filter(Boolean);
				}
			}
			return [];
		}
		function Je(e) {
			let t = Number(e);
			if (!Number.isFinite(t) || t <= 0) return "";
			let n = t > 1e10 ? t : t * 1e3;
			try {
				return new Date(n).toLocaleString();
			} catch {
				return "";
			}
		}
		async function Ye() {
			if (Y.value) return;
			let e = xe.value;
			if (e && !p.value) {
				p.value = !0;
				try {
					let t = await m(e, { timeoutMs: 25e3 });
					if (!t?.ok) return;
					let n = t?.data?.workflow || t?.workflow || null, r = t?.data?.prompt || t?.prompt || null;
					if (!n && !r) return;
					_.value = {
						workflow: n,
						prompt: r
					};
				} catch (e) {
					console.debug?.(e);
				} finally {
					p.value = !1;
				}
			}
		}
		let X = B(() => r.asset?.has_generation_data ? "Complete" : "Partial"), Xe = B(() => Y.value ? JSON.stringify(Y.value, null, 2) : ""), Z = B(() => String(r.asset?.category || r.asset?.subfolder || r.asset?.folder || "").trim().replace(/^\/+|\/+$/g, "")), Ze = B(() => Z.value ? Z.value.split(/[\\/]+/).filter(Boolean) : []), Qe = B(() => Ze.value.at(-1) || Z.value || "Root"), $e = B(() => Ze.value.slice(-1));
		function et(e, t) {
			let n = e?.id ?? e?.key ?? t + 1;
			return String(e?.title || e?._meta?.title || e?.type || e?.class_type || e?.name || `Node ${n}`);
		}
		function tt(e) {
			return String(e?.type || e?.class_type || e?.name || "").trim();
		}
		function nt() {
			u.value = Z.value;
		}
		async function rt() {
			if (!Se.value) return;
			let e = String(r.asset?.filepath || r.asset?.path || r.asset?.file_info?.filepath || "").trim();
			if (!e) {
				d(g("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let t = String(u.value || "").trim();
			if (t !== Z.value) {
				f.value = !0;
				try {
					let n = await x({
						filepath: e,
						category: t
					}, { timeoutMs: 3e4 });
					if (!n?.ok) {
						d(n?.error || g("toast.workflowMoveFailed", "Failed to move workflow."), "error");
						return;
					}
					u.value = String(n?.data?.workflow?.category || t || "").trim(), d(g("toast.workflowCategoryUpdated", "Workflow category updated"), "success", 1800);
				} catch {
					d(g("toast.workflowMoveFailed", "Failed to move workflow."), "error");
				} finally {
					f.value = !1;
				}
			}
		}
		async function it() {
			let t = xe.value;
			if (!t) {
				d(g("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let n = await v({
				filepath: t,
				limit: 12
			}, { timeoutMs: 15e3 });
			if (!n?.ok) {
				d(n?.error || g("toast.workflowLoadFailed", "Failed to load workflow."), "error");
				return;
			}
			let i = Array.isArray(n.data) ? n.data : [];
			if (!i.length) {
				d(g("toast.workflowThumbnailNoCandidates", "No linked outputs are available for this workflow yet."), "warning", 2600);
				return;
			}
			let a = await hn({
				title: g("ctx.setWorkflowThumbnail", "Set workflow thumbnail"),
				workflow: r.asset,
				items: i
			});
			if (!a?.filepath) return;
			let o = await e({
				filepath: t,
				source_filepath: a.filepath
			}, { timeoutMs: 3e4 });
			o?.ok ? (d(g("toast.workflowUpdated", "Workflow updated"), "success", 1800), window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-thumbnail-sidebar" } }))) : d(o?.error || g("toast.workflowSaveFailed", "Failed to save workflow."), "error");
		}
		async function at() {
			if (await Ye(), !Y.value) d(g("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			else try {
				await T.openAssets({
					assets: [{
						...r.asset,
						workflow: Y.value,
						Workflow: Y.value
					}],
					index: 0,
					mode: "graph"
				});
			} catch (e) {
				console.debug?.(e), d(g("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			}
		}
		async function ot() {
			let e = xe.value;
			if (!e) d(g("toast.workflowMissingPath", "Workflow file path is missing."), "error");
			else {
				b.value = !0, S.value = null, C.value = [], w.value = null;
				try {
					let [t, n] = await Promise.all([s(e, { timeoutMs: 2e4 }), h(e, { timeoutMs: 15e3 })]);
					if (!t?.ok) {
						d(t?.error || g("toast.workflowLoadFailed", "Failed to load workflow."), "error");
						return;
					}
					S.value = t.data || {}, C.value = Array.isArray(n?.data?.versions) ? n.data.versions : [];
					let r = C.value[0];
					if (r?.filepath) {
						let t = await y(e, r.filepath, { timeoutMs: 15e3 });
						t?.ok && (w.value = t.data || null);
					}
				} catch (e) {
					console.debug?.(e), d(g("toast.workflowLoadFailed", "Failed to load workflow."), "error");
				} finally {
					b.value = !1;
				}
			}
		}
		let st = B(() => (Array.isArray(Y.value?.nodes) ? Y.value.nodes : []).slice(0, mo).map((e, t) => {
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
		})), ct = B(() => Math.max(0, Number(lt.value.nodes || 0) - st.value.length)), lt = B(() => {
			let e = Y.value;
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
		}), ut = B(() => {
			let e = String(O.value?.size || "comfortable");
			return c.find((t) => t.key === e) || c[1];
		}), dt = B(() => `${ut.value.height}px`), ft = B(() => [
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
			let e = l.value, t = Y.value;
			if (!e || !t) return;
			let n = Math.max(1, e.clientWidth || 320), r = Math.max(1, e.clientHeight || 120), i = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
			e.width = Math.floor(n * i), e.height = Math.floor(r * i);
			let a = e.getContext("2d");
			a && a.setTransform(i, 0, 0, i, 0, 0), M = ie(e, t, {
				...O.value,
				view: k.value
			}) || null, oe(M?.resolvedView);
		}
		function pt(e) {
			o(e);
		}
		function mt(e) {
			let t = l.value;
			if (!t) return null;
			let n = t.getBoundingClientRect?.();
			return n ? {
				x: Number(e?.clientX) - n.left,
				y: Number(e?.clientY) - n.top
			} : null;
		}
		function ht(e) {
			let t = mt(e);
			return !t || !M?.canvasToWorld ? null : {
				local: t,
				world: M.canvasToWorld(t.x, t.y)
			};
		}
		function gt(e) {
			let t = mt(e), n = t && M?.hitTestNode ? M.hitTestNode(t.x, t.y) : null, r = n?.id !== null && n?.id !== void 0 ? String(n.id) : null, i = k.value.hoveredNodeId !== null && k.value.hoveredNodeId !== void 0 ? String(k.value.hoveredNodeId) : null;
			A.value = n?.label || "", r !== i && (k.value = {
				...k.value,
				hoveredNodeId: r
			}, Q());
		}
		function _t(e) {
			e && (pt(e), k.value = {
				...k.value,
				centerX: Number(e.x),
				centerY: Number(e.y)
			}, Q());
		}
		function vt(e) {
			if (Number(e?.button ?? 0) !== 0) return;
			let t = ht(e);
			t && (N = e.pointerId ?? 1, ne.value = "grabbing", l.value?.setPointerCapture?.(N), _t(t.world), gt(e), e.preventDefault?.(), e.stopPropagation?.());
		}
		function yt(e) {
			if (N !== null && e.pointerId === N) {
				let t = ht(e);
				t && _t(t.world), e.preventDefault?.(), e.stopPropagation?.();
			} else gt(e);
		}
		function bt(e) {
			N !== null && e?.pointerId === N && (l.value?.releasePointerCapture?.(N), N = null, ne.value = "crosshair"), e?.type === "pointerleave" && (A.value = "", k.value.hoveredNodeId !== null && (k.value = {
				...k.value,
				hoveredNodeId: null
			}, Q()));
		}
		function xt(e) {
			let t = ht(e), n = M?.resolvedView;
			if (!t || !n) return;
			let r = re(Number(e?.deltaY) || 0, -240, 240), i = Math.exp(-r * .0025), a = re((Number(k.value.zoom) || 1) * i, fo, po);
			if (Math.abs(a - (Number(k.value.zoom) || 1)) < .001) {
				e.preventDefault?.(), e.stopPropagation?.();
				return;
			}
			let o = Math.max(1, Number(M?.bounds?.width || 1) / a), s = Math.max(1, Number(M?.bounds?.height || 1) / a), c = re((Number(t.world.x) - Number(n.viewMinX || 0)) / Math.max(1, Number(n.visibleW || 1)), 0, 1), l = re((Number(t.world.y) - Number(n.viewMinY || 0)) / Math.max(1, Number(n.visibleH || 1)), 0, 1);
			k.value = {
				...k.value,
				zoom: a,
				centerX: Number(t.world.x) + (.5 - c) * o,
				centerY: Number(t.world.y) + (.5 - l) * s
			}, Q(), gt(e), e.preventDefault?.(), e.stopPropagation?.();
		}
		function St(e) {
			let t = ht(e);
			se(), t && pt(t.world), Q(), e.preventDefault?.(), e.stopPropagation?.();
		}
		function Ct(e) {
			O.value = {
				...O.value,
				[e]: !O.value?.[e]
			}, be(O.value);
		}
		function wt(e) {
			c.some((t) => t.key === e) && (O.value = {
				...O.value,
				size: e
			}, be(O.value));
		}
		return de(() => {
			l.value && typeof ResizeObserver == "function" && (j = new ResizeObserver(() => Q()), j.observe(l.value)), nt(), Ye(), Q();
		}), H(Y, () => {
			se(), Q();
		}, { flush: "post" }), H(xe, () => {
			_.value = null, Ye();
		}, { immediate: !0 }), H(Z, () => {
			nt();
		}), H(O, () => {
			Q();
		}, {
			deep: !0,
			flush: "post"
		}), H(ee, () => {
			Q();
		}, { flush: "post" }), he(() => {
			try {
				j?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			j = null, N = null;
		}), (e, t) => {
			let n = fe("MButton"), r = fe("MTree");
			return Y.value ? (V(), K("div", ea, [
				t[18] ||= F("div", { style: {
					"font-size": "13px",
					"font-weight": "600",
					color: "var(--fg-color, #eaeaea)",
					"margin-bottom": "12px",
					"text-transform": "uppercase",
					"letter-spacing": "0.5px"
				} }, " ComfyUI Workflow ", -1),
				F("div", ta, [
					F("div", na, U(Ce.value), 1),
					xe.value ? (V(), K("div", {
						key: 0,
						style: {
							"font-size": "11px",
							color: "rgba(255,255,255,0.48)",
							"margin-top": "4px",
							overflow: "hidden",
							"text-overflow": "ellipsis",
							"white-space": "nowrap"
						},
						title: xe.value
					}, U(xe.value), 9, ra)) : R("", !0),
					Ge.value.length ? (V(), K("div", ia, [(V(!0), K(P, null, I(Ge.value, (e) => (V(), K("span", {
						key: e.key,
						style: W(Ke(e.tone)),
						title: e.label
					}, [F("i", {
						class: _e(e.icon),
						style: {
							"font-size": "10px",
							flex: "0 0 auto"
						}
					}, null, 2), F("span", oa, U(e.label), 1)], 12, aa))), 128))])) : R("", !0)
				]),
				F("div", sa, [F("div", ca, U(X.value), 1), lt.value.source ? (V(), K("div", la, U(lt.value.source), 1)) : R("", !0)]),
				F("div", ua, [
					we.value ? (V(), K("div", da, [t[3] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Task", -1), F("div", fa, U(we.value), 1)])) : R("", !0),
					Te.value ? (V(), K("div", pa, [t[4] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Model", -1), F("div", ma, U(Te.value), 1)])) : R("", !0),
					Oe.value ? (V(), K("div", ha, [t[5] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Runs on", -1), F("div", ga, U(Oe.value), 1)])) : R("", !0),
					He.value || We.value ? (V(), K("div", _a, [
						t[6] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "rgba(255,255,255,0.55)",
							"text-transform": "uppercase",
							"letter-spacing": "0.4px"
						} }, "Library", -1),
						F("div", va, U(He.value || We.value), 1),
						He.value && We.value ? (V(), K("div", ya, U(We.value), 1)) : R("", !0)
					])) : R("", !0)
				]),
				je.value.length || Me.value.length ? (V(), K("div", ba, [
					t[7] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "800",
						color: "#ef9a9a",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px",
						"margin-bottom": "6px"
					} }, "Missing dependencies", -1),
					je.value.length ? (V(), K("div", {
						key: 0,
						style: W({
							display: "flex",
							flexWrap: "wrap",
							gap: "5px",
							marginBottom: Me.value.length ? "7px" : "0"
						})
					}, [(V(!0), K(P, null, I(je.value, (e) => (V(), K("span", {
						key: `node-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(244,67,54,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffcdd2"
						}
					}, U(e), 1))), 128))], 4)) : R("", !0),
					Me.value.length ? (V(), K("div", xa, [(V(!0), K(P, null, I(Me.value, (e) => (V(), K("span", {
						key: `model-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(255,152,0,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffe0b2"
						}
					}, U(e), 1))), 128))])) : R("", !0)
				])) : R("", !0),
				ke.value || Ae.value ? (V(), K("div", Sa, [ke.value ? (V(), K("div", Ca, U(ke.value), 1)) : R("", !0), Ae.value ? (V(), K("div", {
					key: 1,
					style: W({
						fontSize: "11px",
						color: "rgba(255,255,255,0.48)",
						marginTop: ke.value ? "7px" : "0"
					})
				}, U(Ae.value), 5)) : R("", !0)])) : R("", !0),
				F("div", wa, [
					L(n, {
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
						default: z(() => [t[8] ||= F("i", { class: "pi pi-image" }, null, -1), F("span", null, U(q(g)("ctx.setWorkflowThumbnail", "Set workflow thumbnail")), 1)]),
						_: 1
					}),
					L(n, {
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
						default: z(() => [t[9] ||= F("i", { class: "pi pi-search" }, null, -1), F("span", null, U(q(g)("ctx.inspect", "Inspect")), 1)]),
						_: 1
					}),
					L(n, {
						type: "button",
						severity: "secondary",
						text: "",
						rounded: "",
						disabled: b.value,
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
						default: z(() => [F("i", { class: _e(b.value ? "pi pi-spin pi-spinner" : "pi pi-check-circle") }, null, 2), F("span", null, U(b.value ? "Checking" : "Validate"), 1)]),
						_: 1
					}, 8, ["disabled"])
				]),
				S.value ? (V(), K("div", Ta, [
					F("div", Ea, [t[10] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "800",
						color: "#a5d6a7",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Workflow diagnostics", -1), F("div", Da, U(ze.value), 1)]),
					Ie.value.length || Le.value.length ? (V(), K("div", Oa, [Ie.value.length ? (V(), K("div", ka, [(V(!0), K(P, null, I(Ie.value, (e) => (V(), K("span", {
						key: `diag-node-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(244,67,54,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffcdd2"
						}
					}, " Missing node: " + U(e), 1))), 128))])) : R("", !0), Le.value.length ? (V(), K("div", Aa, [(V(!0), K(P, null, I(Le.value, (e) => (V(), K("span", {
						key: `diag-model-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(255,152,0,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffe0b2"
						}
					}, " Missing model: " + U(e), 1))), 128))])) : R("", !0)])) : (V(), K("div", ja, " No missing dependencies detected by the current ComfyUI runtime. ")),
					Re.value.length ? (V(), K("div", Ma, U(Re.value.join(" | ")), 1)) : R("", !0),
					Be.value || Ve.value ? (V(), K("div", Na, [G(" Latest version: " + U(Be.value || "none"), 1), Ve.value ? (V(), K("span", Pa, " | Diff: " + U(Ve.value), 1)) : R("", !0)])) : R("", !0)
				])) : R("", !0),
				F("div", Fa, [
					F("div", Ia, [t[11] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Nodes", -1), F("div", La, U(lt.value.nodes), 1)]),
					F("div", Ra, [t[12] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Links", -1), F("div", za, U(lt.value.links), 1)]),
					F("div", Ba, [t[13] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Groups", -1), F("div", Va, U(lt.value.groups), 1)])
				]),
				Se.value ? (V(), K("div", Ha, [F("div", Ua, [F("div", Wa, [t[14] ||= F("div", { style: {
					"font-size": "10px",
					"font-weight": "700",
					color: "rgba(255,255,255,0.55)",
					"text-transform": "uppercase",
					"letter-spacing": "0.4px"
				} }, "Category", -1), F("div", {
					title: Z.value || "Root",
					style: {
						"font-size": "12px",
						color: "rgba(255,255,255,0.8)",
						"margin-top": "2px",
						overflow: "hidden",
						"text-overflow": "ellipsis",
						"white-space": "nowrap",
						"max-width": "100%"
					}
				}, U(Qe.value), 9, Ga)]), $e.value.length ? (V(), K("div", {
					key: 0,
					title: Z.value,
					style: {
						display: "flex",
						"flex-wrap": "wrap",
						gap: "4px",
						"justify-content": "flex-end",
						"min-width": "0",
						"max-width": "45%"
					}
				}, [(V(!0), K(P, null, I($e.value, (e) => (V(), K("span", {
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
				}, U(e), 1))), 128))], 8, Ka)) : R("", !0)]), F("div", qa, [ce(F("input", {
					"onUpdate:modelValue": t[0] ||= (e) => u.value = e,
					type: "text",
					placeholder: q(g)("dialog.workflowCategory", "Workflow category"),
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
				}, null, 8, Ja), [[ye, u.value]]), L(n, {
					type: "button",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: f.value,
					style: W({
						padding: "8px 12px",
						borderRadius: "8px",
						border: "1px solid rgba(255,255,255,0.12)",
						background: f.value ? "rgba(255,255,255,0.06)" : "rgba(33,150,243,0.16)",
						color: "rgba(255,255,255,0.92)",
						cursor: f.value ? "wait" : "pointer",
						fontSize: "12px",
						fontWeight: "700",
						whiteSpace: "nowrap"
					}),
					onClick: rt
				}, {
					default: z(() => [G(U(f.value ? "Saving..." : "Move"), 1)]),
					_: 1
				}, 8, ["disabled", "style"])])])) : R("", !0),
				st.value.length ? (V(), K("div", Ya, [
					t[15] ||= F("div", { class: "mjr-section-title" }, " Workflow Nodes ", -1),
					L(r, {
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
						default: z(({ node: e }) => [F("span", Xa, [
							F("span", Za, U(e.label), 1),
							e.data?.type ? (V(), K("span", Qa, U(e.data.type), 1)) : R("", !0),
							F("span", $a, "#" + U(e.data?.id), 1)
						])]),
						_: 1
					}, 8, ["value"]),
					ct.value ? (V(), K("div", eo, " +" + U(ct.value) + " more nodes ", 1)) : R("", !0)
				])) : R("", !0),
				F("div", to, [F("div", no, [(V(!0), K(P, null, I(q(c), (e) => (V(), ue(n, {
					key: e.key,
					type: "button",
					severity: "secondary",
					text: "",
					rounded: "",
					title: `${e.label} minimap`,
					style: W({
						appearance: "none",
						border: O.value.size === e.key ? "1px solid rgba(33,150,243,0.55)" : "1px solid rgba(255,255,255,0.12)",
						borderRadius: "999px",
						padding: "4px 10px",
						background: O.value.size === e.key ? "rgba(33,150,243,0.18)" : "rgba(255,255,255,0.04)",
						color: O.value.size === e.key ? "#90CAF9" : "rgba(255,255,255,0.78)",
						fontSize: "11px",
						fontWeight: O.value.size === e.key ? "700" : "600",
						cursor: "pointer"
					}),
					onClick: (t) => wt(e.key)
				}, {
					default: z(() => [G(U(e.label), 1)]),
					_: 2
				}, 1032, [
					"title",
					"style",
					"onClick"
				]))), 128))]), L(n, {
					type: "button",
					class: "mjr-btn mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: q(g)("tooltip.minimapSettings", "Minimap settings"),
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
					onClick: t[1] ||= (e) => ee.value = !ee.value
				}, {
					default: z(() => [...t[16] ||= [F("i", { class: "pi pi-sliders-h" }, null, -1)]]),
					_: 1
				}, 8, ["title"])]),
				ee.value ? (V(), K("div", ro, [(V(!0), K(P, null, I(ft.value, (e) => (V(), ue(n, {
					key: e.key,
					type: "button",
					severity: "secondary",
					text: "",
					style: W({
						display: "flex",
						alignItems: "center",
						gap: "10px",
						padding: "9px 10px",
						borderRadius: "10px",
						border: O.value?.[e.key] ? "1px solid rgba(76,175,80,0.40)" : "1px solid rgba(255,255,255,0.12)",
						background: O.value?.[e.key] ? "rgba(76,175,80,0.10)" : "rgba(255,255,255,0.04)",
						cursor: "pointer",
						color: "rgba(255,255,255,0.92)",
						textAlign: "left"
					}),
					onClick: (t) => Ct(e.key)
				}, {
					default: z(() => [
						F("span", { style: W({
							width: "22px",
							height: "22px",
							borderRadius: "6px",
							display: "inline-flex",
							alignItems: "center",
							justifyContent: "center",
							background: O.value?.[e.key] ? "rgba(76,175,80,0.95)" : "rgba(255,255,255,0.08)",
							border: O.value?.[e.key] ? "1px solid rgba(76,175,80,0.35)" : "1px solid rgba(255,255,255,0.12)",
							flex: "0 0 auto"
						}) }, [F("i", {
							class: "pi pi-check",
							style: W({
								fontSize: "12px",
								opacity: O.value?.[e.key] ? "1" : "0"
							})
						}, null, 4)], 4),
						F("i", {
							class: _e(e.iconClass),
							style: {
								"font-size": "18px",
								opacity: "0.9",
								width: "18px"
							}
						}, null, 2),
						F("div", io, [F("div", ao, U(e.label), 1), F("div", oo, U(O.value?.[e.key] ? "On" : "Off"), 1)])
					]),
					_: 2
				}, 1032, ["style", "onClick"]))), 128))])) : R("", !0),
				F("div", so, [F("canvas", {
					ref_key: "canvasRef",
					ref: l,
					style: W({
						width: "100%",
						height: dt.value,
						cursor: ne.value,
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
				F("div", co, [F("span", null, U(A.value || "Click/drag to navigate | wheel to zoom"), 1), F("span", null, U(Math.round((k.value.zoom || 1) * 100)) + "% | " + U(ut.value.label), 1)]),
				F("details", {
					open: D.value,
					style: { "margin-top": "10px" },
					onToggle: t[2] ||= (e) => D.value = e.target.open
				}, [t[17] ||= F("summary", { style: {
					cursor: "pointer",
					color: "var(--mjr-muted, rgba(255,255,255,0.65))",
					"font-size": "12px",
					"user-select": "none"
				} }, " Show raw JSON ", -1), F("pre", uo, U(Xe.value), 1)], 40, lo)
			])) : R("", !0);
		};
	}
}), go = [
	"aria-busy",
	"aria-disabled",
	"aria-label",
	"aria-valuenow",
	"tabindex"
], _o = /* @__PURE__ */ pe({
	__name: "RatingEditor",
	props: {
		asset: {},
		modelValue: {},
		disabled: { type: Boolean },
		size: {}
	},
	emits: ["update:modelValue", "rating-change"],
	setup(e, { emit: t }) {
		function n(e) {
			return Math.max(0, Math.min(5, Number(e) || 0));
		}
		let r = e, i = t, a = n(r.asset?.rating ?? r.modelValue), o = J(a), s = J(0), c = J(!1), l = a, f = a, p = null, m = B(() => s.value > 0 ? s.value : o.value), h = (e) => e <= m.value ? "#FFD45A" : "#555", _ = (e) => e <= m.value ? "scale(1.1)" : "scale(1)", v = B(() => {
			let e = r.size;
			return typeof e == "number" ? `${Math.max(8, e)}px` : String(e || "").trim() || "16px";
		}), y = (e) => Math.min(100 * 2 ** Math.max(0, e - 1), 2e3), b = (e) => new Promise((t) => setTimeout(t, e));
		function x(e) {
			if (c.value) return;
			let t = n(e);
			l = t, f = t, t !== o.value && (o.value = t);
		}
		function C(e = null) {
			o.value = l, f = l, i("update:modelValue", l), e && d(e, "error");
		}
		async function w() {
			if (c.value) return;
			c.value = !0;
			let e = Date.now();
			try {
				let t = 0;
				for (; t < 10;) {
					if (Date.now() - e > 3e4) {
						C(g("toast.ratingUpdateFailed", "Rating update failed"));
						break;
					}
					t > 0 && await b(y(t)), t += 1;
					let a = n(f), s = typeof AbortController < "u" ? new AbortController() : null;
					p = s;
					let c = null;
					try {
						c = await S(r.asset, a, s ? { signal: s.signal } : {});
					} catch (e) {
						console.error("Failed to update rating:", e);
					}
					if (!c?.ok) {
						if (c?.code === "ABORTED" && f !== a) continue;
						C(c?.error || g("toast.ratingUpdateFailed", "Rating update failed"));
						break;
					}
					try {
						let e = c?.data?.asset_id ?? null;
						e != null && !u(r.asset.id) && (r.asset.id = e);
					} catch (e) {
						console.debug?.(e);
					}
					l = a, o.value = a;
					try {
						r.asset.rating = a;
					} catch (e) {
						console.debug?.(e);
					}
					if (i("update:modelValue", a), i("rating-change", {
						assetId: r.asset?.id,
						rating: a
					}), ee(se, {
						assetId: r.asset?.id == null ? "" : String(r.asset.id),
						rating: a
					}), f === a) {
						d(g("toast.ratingSetN", { n: a }), "success", 1e3);
						break;
					}
				}
				t >= 10 && C(g("toast.ratingUpdateFailed", "Rating update failed"));
			} finally {
				p = null, c.value = !1;
			}
		}
		function T(e) {
			if (r.disabled) return;
			let t = n(e);
			f = t, o.value = t, s.value = 0, i("update:modelValue", t);
			try {
				p?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			w();
		}
		function E(e) {
			T(e);
		}
		function D(e) {
			r.disabled || (s.value = e);
		}
		function O() {
			s.value = 0;
		}
		function k(e) {
			if (r.disabled) return;
			let t = null;
			switch (e.key) {
				case "ArrowRight":
				case "ArrowUp":
					e.preventDefault(), t = Math.min(5, o.value + 1);
					break;
				case "ArrowLeft":
				case "ArrowDown":
					e.preventDefault(), t = Math.max(0, o.value - 1);
					break;
				case "Home":
					e.preventDefault(), t = 0;
					break;
				case "End":
					e.preventDefault(), t = 5;
					break;
				default: e.key >= "0" && e.key <= "5" && (e.preventDefault(), t = parseInt(e.key, 10));
			}
			t !== null && t !== o.value && T(t);
		}
		return he(() => {
			try {
				p?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
		}), H(() => r.modelValue, (e) => {
			x(e);
		}), H(() => r.asset?.rating, (e) => {
			x(e);
		}), (t, n) => {
			let r = fe("MButton");
			return V(), K("div", {
				class: "mjr-rating-editor",
				style: W({
					display: "inline-flex",
					gap: "2px",
					pointerEvents: e.disabled ? "none" : "auto",
					opacity: e.disabled ? .6 : 1
				}),
				"aria-busy": c.value,
				"aria-disabled": e.disabled,
				role: "slider",
				"aria-label": q(g)("rating.label", "Rating"),
				"aria-valuemin": 0,
				"aria-valuemax": 5,
				"aria-valuenow": o.value,
				tabindex: e.disabled ? -1 : 0,
				onKeydown: k
			}, [(V(), K(P, null, I(5, (t) => L(r, {
				key: t,
				type: "button",
				class: "mjr-rating-star",
				severity: "secondary",
				text: "",
				rounded: "",
				style: W({
					color: h(t),
					transform: _(t),
					fontSize: v.value,
					background: "none",
					border: "none",
					cursor: e.disabled ? "default" : "pointer",
					padding: "0",
					transition: "all 0.15s ease"
				}),
				"aria-label": q(g)("rating.setN", { n: t }),
				"aria-pressed": t <= o.value,
				disabled: e.disabled,
				onClick: (e) => E(t),
				onMouseenter: (e) => D(t),
				onMouseleave: O
			}, {
				default: z(() => [...n[0] ||= [G(" ★ ", -1)]]),
				_: 1
			}, 8, [
				"style",
				"aria-label",
				"aria-pressed",
				"disabled",
				"onClick",
				"onMouseenter"
			])), 64))], 44, go);
		};
	}
}), vo = ["aria-busy"], yo = ["aria-label"], bo = {
	key: 0,
	class: "mjr-tags-empty"
}, xo = { class: "mjr-tags-input-wrap" }, So = ["aria-selected", "onMouseenter"], Co = 100, wo = 200, To = /* @__PURE__ */ pe({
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
		function n(e) {
			try {
				let t = String(e ?? "").trim();
				if (!t || t.length > Co) return null;
				for (let e = 0; e < t.length; e += 1) {
					let n = t.charCodeAt(e);
					if (n <= 31 || n === 127) return null;
				}
				return /[;,]/.test(t) ? null : t;
			} catch {
				return null;
			}
		}
		function r(e) {
			try {
				return String(e ?? "").replace(/[\x00-\x1f\x7f]/g, "").trim() || null;
			} catch {
				return null;
			}
		}
		function i(e) {
			let t = r(e);
			return t ? t.toLowerCase() : "";
		}
		function a(e) {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let i of Array.isArray(e) ? e : []) {
				let e = r(i);
				if (!e) continue;
				let a = e.toLowerCase();
				if (!n.has(a) && (n.add(a), t.push(e), t.length >= wo)) break;
			}
			return t;
		}
		function o(e) {
			if (Array.isArray(e)) return a(e);
			if (typeof e == "string") {
				let t = e.trim();
				if (!t) return [];
				try {
					let e = JSON.parse(t);
					if (Array.isArray(e)) return a(e);
				} catch {
					return a(t.split(","));
				}
			}
			return [];
		}
		function s(e, t) {
			if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
			for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
			return !0;
		}
		let c = e, p = t, m = o(c.asset?.tags ?? c.modelValue ?? []), h = J([...m]), _ = J(null), v = J(""), y = J(!1), b = J(-1), x = J(null), S = J([]), C = J(!1), w = (e) => e?.$el || e || null, T = !1, E = !1, D = null, O = [...m], k = (e) => Math.min(100 * 2 ** Math.max(0, e - 1), 2e3), te = (e) => new Promise((t) => setTimeout(t, e)), ne = () => setTimeout(() => y.value = !1, 200), A = B(() => {
			let e = v.value.toLowerCase().trim();
			if (!e) return [];
			let t = new Set(h.value.map((e) => i(e)).filter(Boolean));
			return S.value.filter((n) => {
				let r = i(n);
				return n.toLowerCase().includes(e) && (!r || !t.has(r));
			}).slice(0, 10);
		}), j = B(() => A.value.length > 0);
		function M(e) {
			if (T) return;
			let t = o(e);
			O = [...t], s(t, h.value) || (h.value = [...t]);
		}
		function N(e) {
			let t = [...e], n = c.asset?.id == null ? "" : String(c.asset.id);
			p("update:modelValue", t), p("tags-change", {
				assetId: c.asset?.id,
				tags: t
			}), ee(oe, {
				assetId: n,
				tags: t
			});
		}
		async function re() {
			if (c.disabled) return;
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
				e > 0 && await te(k(e)), e += 1;
				let t = o(h.value), n = typeof AbortController < "u" ? new AbortController() : null;
				D = n;
				let r = null;
				try {
					r = await l(c.asset, t, n ? { signal: n.signal } : {});
				} catch (e) {
					console.error("Failed to update tags:", e);
				}
				if (!r?.ok) {
					if (r?.code === "ABORTED") {
						if (E) {
							E = !1;
							continue;
						}
						break;
					}
					let e = [...O];
					h.value = e, p("update:modelValue", e), d(r?.error || g("toast.tagsUpdateFailed", "Failed to update tags"), "error"), T = !1, D = null, C.value = !1;
					return;
				}
				try {
					let e = r?.data?.asset_id ?? null;
					e != null && !u(c.asset.id) && (c.asset.id = e);
				} catch (e) {
					console.debug?.(e);
				}
				let i = o(Array.isArray(r?.data?.tags) ? r.data.tags : t);
				O = [...i];
				try {
					c.asset.tags = [...i];
				} catch (e) {
					console.debug?.(e);
				}
				if (E || (h.value = [...i]), N(i), d(g("toast.tagsUpdated", "Tags updated"), "success", 1e3), !E) break;
				E = !1;
			}
			if (e >= 10) {
				let e = [...O];
				h.value = e;
				try {
					c.asset.tags = [...e];
				} catch (e) {
					console.debug?.(e);
				}
				p("update:modelValue", e), d(g("toast.tagsUpdateFailed", "Failed to update tags"), "error");
			}
			T = !1, D = null, C.value = !1;
		}
		de(async () => {
			try {
				await le(), c.autofocus && w(_.value)?.focus();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = await f();
				e?.ok && Array.isArray(e?.data) && (S.value = a(e.data));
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
		function ie(e) {
			if (c.disabled) return;
			let t = n(e);
			if (!t) return;
			let r = i(t);
			r && (h.value.some((e) => i(e) === r) || (h.value.length >= wo ? d(g("toast.maxTagsReached", "Maximum number of tags reached"), "warning") : (h.value = [...h.value, t], re())));
		}
		function ae(e) {
			if (c.disabled || e < 0 || e >= h.value.length) return;
			let t = [...h.value];
			t.splice(e, 1), h.value = t, re();
		}
		function se(e) {
			if (e.key === "Enter" || e.key === ",") {
				e.preventDefault();
				let t = (y.value && j.value && b.value >= 0 ? A.value[b.value] : null) || v.value.trim();
				t && (ie(t), v.value = "", y.value = !1, b.value = -1, x.value = null);
			} else if (e.key === "Escape") y.value = !1, b.value = -1, x.value = null;
			else if (e.key === "ArrowDown") e.preventDefault(), j.value && (b.value = Math.min(b.value + 1, A.value.length - 1));
			else if (e.key === "ArrowUp") e.preventDefault(), b.value = Math.max(b.value - 1, 0);
			else if (e.key === "Tab" && j.value) {
				e.preventDefault();
				let t = A.value[b.value] || A.value[0];
				t && (v.value = t);
			}
		}
		function ue(e) {
			ie(e), v.value = "", y.value = !1, b.value = -1, x.value = null, w(_.value)?.focus();
		}
		function R(e) {
			let t = e?.value ?? x.value;
			t && ue(t);
		}
		return H(() => c.modelValue, (e) => {
			M(e);
		}), H(() => c.asset?.tags, (e) => {
			M(e);
		}), (t, n) => {
			let r = fe("MButton"), i = fe("MInputText"), a = fe("MListbox");
			return V(), K("div", {
				class: _e(["mjr-tags-editor", { "is-disabled": e.disabled }]),
				"aria-busy": C.value
			}, [F("div", {
				class: "mjr-tags-display",
				role: "list",
				"aria-label": q(g)("tags.label", "Tags")
			}, [h.value.length === 0 ? (V(), K("span", bo, U(q(g)("msg.noTagsYet", "No tags yet...")), 1)) : (V(!0), K(P, { key: 1 }, I(h.value, (t, i) => (V(), K("div", {
				key: t,
				class: "mjr-tag-chip",
				role: "listitem"
			}, [G(U(t) + " ", 1), L(r, {
				type: "button",
				class: "mjr-tag-chip-remove",
				severity: "secondary",
				text: "",
				rounded: "",
				"aria-label": q(g)("tags.remove", "Remove tag"),
				disabled: e.disabled,
				onClick: (e) => ae(i)
			}, {
				default: z(() => [...n[4] ||= [G(" x ", -1)]]),
				_: 1
			}, 8, [
				"aria-label",
				"disabled",
				"onClick"
			])]))), 128))], 8, yo), F("div", xo, [L(i, {
				ref_key: "inputRef",
				ref: _,
				modelValue: v.value,
				"onUpdate:modelValue": n[0] ||= (e) => v.value = e,
				type: "text",
				class: "mjr-tag-input",
				placeholder: q(g)("sidebar.addTag", "Add tag..."),
				disabled: e.disabled,
				"aria-label": q(g)("tags.addLabel", "Add tag"),
				"aria-autocomplete": j.value ? "list" : "none",
				"aria-expanded": y.value,
				"aria-haspopup": j.value ? "listbox" : void 0,
				onFocus: n[1] ||= (e) => y.value = v.value.length > 0,
				onInput: n[2] ||= (e) => y.value = v.value.length > 0,
				onKeydown: se,
				onBlur: ne
			}, null, 8, [
				"modelValue",
				"placeholder",
				"disabled",
				"aria-label",
				"aria-autocomplete",
				"aria-expanded",
				"aria-haspopup"
			]), ce(L(a, {
				modelValue: x.value,
				"onUpdate:modelValue": n[3] ||= (e) => x.value = e,
				options: A.value,
				class: "mjr-tags-dropdown",
				"scroll-height": "150px",
				"aria-label": q(g)("tags.suggestions", "Tag suggestions"),
				onChange: R
			}, {
				option: z(({ option: e, index: t }) => [F("div", {
					class: _e(["mjr-tag-suggestion", { "is-active": t === b.value }]),
					"aria-selected": t === b.value,
					onMouseenter: (e) => b.value = t
				}, U(e), 43, So)]),
				_: 1
			}, 8, [
				"modelValue",
				"options",
				"aria-label"
			]), [[ge, y.value && j.value]])])], 10, vo);
		};
	}
});
export { je as $, wt as A, tt as B, Qt as C, Xt as D, Rt as E, Qe as F, Be as G, at as H, st as I, ze as J, Ve as K, it as L, ut as M, ct as N, It as O, lt as P, Ne as Q, X as R, ln as S, Lt as T, $e as U, rt as V, Je as W, Ue as X, We as Y, Ge as Z, $ as _, Gn as a, cn as b, Pn as c, kn as d, Ae as et, Mn as f, mn as g, hn as h, $i as i, St as j, Yt as k, In as l, gn as m, _o as n, Rn as o, Dn as p, Ke as q, ho as r, zn as s, To as t, Fn as u, pn as v, $t as w, un as x, fn as y, et as z };
