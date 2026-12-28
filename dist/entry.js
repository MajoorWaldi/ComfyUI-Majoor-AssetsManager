import { $ as e, An as t, At as n, B as r, Bt as i, C as a, Cn as o, D as s, E as c, En as l, F as u, Ft as d, Gn as f, Gt as p, I as m, Jt as h, Kt as g, L as _, M as v, Mt as y, N as b, Ot as x, P as S, Pt as C, Rt as w, S as T, Sn as E, St as D, Tn as O, Vt as k, Wn as A, Wt as j, Xt as M, Yn as N, Yt as ee, Zn as te, Zt as ne, _ as P, _n as re, _t as ie, a as ae, at as F, b as oe, bn as se, cn as ce, cr as le, ct as ue, dn as de, dt as fe, en as pe, f as me, fn as he, fr as ge, ft as _e, g as ve, gn as ye, gr as be, hn as xe, hr as Se, i as Ce, in as I, ir as we, it as Te, j as Ee, jt as De, k as Oe, kn as ke, kt as Ae, l as je, ln as L, lr as Me, lt as Ne, m as Pe, mn as Fe, mr as Ie, n as Le, nt as Re, o as ze, on as Be, or as Ve, ot as He, p as Ue, pn as We, pr as Ge, qt as Ke, rr as qe, s as Je, sr as Ye, st as Xe, u as Ze, un as Qe, ut as R, v as $e, vn as et, w as tt, wn as nt, x as rt, y as it, yn as at, z as ot, zt as st } from "./chunks/client-DIZA0ziw.mjs";
import { t as z } from "./chunks/config-BFDzOF1N.mjs";
import { _ as ct, c as lt, d as ut, f as dt, g as ft, h as pt, l as mt, m as ht, o as gt, p as _t, s as vt, u as yt } from "./chunks/floatingViewerManager-CmKW9CHA.mjs";
import { A as bt, C as xt, D as St, E as Ct, M as wt, N as Tt, O as Et, T as Dt, _ as Ot, g as kt, h as At, j as jt, k as Mt, w as Nt } from "./chunks/generationSectionState-vjPiuEYd.mjs";
import { n as Pt, r as B, t as Ft } from "./chunks/events-1iwo5blr.mjs";
import { S as It, _ as Lt, h as Rt, i as zt, n as Bt, o as Vt, r as Ht, t as Ut, v as Wt } from "./chunks/tooltipShortcuts-Dsc9nGWr.mjs";
import { $ as Gt, A as Kt, B as qt, C as Jt, D as Yt, E as Xt, F as Zt, G as Qt, H as $t, I as en, J as tn, K as nn, L as rn, M as an, N as on, O as sn, P as cn, Q as ln, R as un, S as dn, T as fn, U as pn, V as mn, W as hn, X as gn, Y as _n, Z as vn, _ as yn, a as bn, b as xn, c as Sn, d as Cn, et as wn, f as Tn, g as En, h as Dn, i as On, j as kn, k as An, l as jn, m as Mn, n as Nn, o as Pn, p as Fn, q as In, r as Ln, s as Rn, t as zn, u as Bn, v as Vn, w as Hn, x as Un, y as Wn, z as Gn } from "./chunks/TagsEditor-BpP0ApK6.mjs";
import { $ as Kn, B as qn, C as V, D as Jn, E as H, F as Yn, G as Xn, H as Zn, J as Qn, K as $n, M as U, N as er, O as W, P as tr, Q as G, R as nr, S as rr, T as K, U as ir, V as ar, W as q, X as or, Z as sr, at as cr, b as lr, ct as ur, ft as dr, gt as J, ht as fr, j as pr, k as Y, lt as mr, mt as X, ot as hr, pt as Z, q as gr, st as Q, ut as _r, v as vr, w as yr, x as br, y as xr } from "./chunks/mjr-primevue-DsQqTbK4.mjs";
import { n as Sr, r as Cr, t as wr } from "./chunks/createVueApp-C3FdDUlD.mjs";
import { a as Tr, i as Er, n as Dr, t as Or } from "./chunks/graphTraversal-DTdQWkn5.mjs";
import { n as kr, r as Ar } from "./chunks/mjr-vue-vendor-A1Iry7-T.mjs";
import { app as jr } from "../../scripts/app.js";
// ui/integration/comfy_send_to_am.ts
var Mr = "MajoorAssetsManager.SendTo", Nr = "Send to Asset Manager", Pr = /* @__PURE__ */ new Set([
	"SaveImage",
	"PreviewImage",
	"VHS_VideoCombine",
	"VHS_SaveImageSequence",
	"Image Save",
	"SaveAnimatedWEBP",
	"SaveAnimatedPNG",
	"SaveAudio"
]);
function Fr(e) {
	let t = String(e?.comfyClass || e?.type || "").trim();
	return Pr.has(t);
}
function Ir(e) {
	let t = [];
	try {
		let n = e?.imgs && Array.isArray(e.imgs) ? e.imgs : null, r = [];
		if (Array.isArray(e?.images) && r.push(...e.images), Array.isArray(e?.output?.images) && r.push(...e.output.images), Array.isArray(e?.output?.gifs) && r.push(...e.output.gifs), Array.isArray(e?.outputs)) for (let t of e.outputs) t && Array.isArray(t.images) && r.push(...t.images), t && Array.isArray(t.gifs) && r.push(...t.gifs);
		for (let e of r) {
			if (!e || typeof e != "object") continue;
			let n = String(e.filename || "").trim();
			n && t.push({
				filename: n,
				subfolder: String(e.subfolder || ""),
				type: String(e.type || "output")
			});
		}
		if (t.length === 0 && n && n.length) for (let e of n) try {
			let n = e?.src ? new URL(e.src, window.location.origin) : null;
			if (!n) continue;
			let r = n.searchParams.get("filename");
			if (!r) continue;
			t.push({
				filename: r,
				subfolder: n.searchParams.get("subfolder") || "",
				type: n.searchParams.get("type") || "output"
			});
		} catch {}
	} catch {}
	return t;
}
async function Lr(e) {
	let n = f(), r = A(n);
	if (!e.length) Me({
		severity: "warn",
		summary: "Majoor Assets Manager",
		detail: "No output to send (run the node first).",
		life: 3500
	});
	else if (!r || typeof r.fetchApi != "function") Me({
		severity: "error",
		summary: "Majoor Assets Manager",
		detail: "ComfyUI API unavailable.",
		life: 4e3
	});
	else try {
		let i = await r.fetchApi("/mjr/am/integration/send-from-node", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ items: e })
		});
		if (!i.ok && i.status !== 404) throw Error(`HTTP ${i.status}`);
		t(n, "majoor-assets"), Me({
			severity: "success",
			summary: "Majoor Assets Manager",
			detail: `Sent ${e.length} item(s) to the asset grid.`,
			life: 2500
		});
	} catch (e) {
		Me({
			severity: "error",
			summary: "Majoor Assets Manager",
			detail: `Failed to send: ${e?.message || e}`,
			life: 4e3
		});
	}
}
function Rr() {
	let e = f();
	!e || typeof e.registerExtension != "function" ? setTimeout(Rr, 100) : e.registerExtension({
		name: Mr,
		getNodeMenuItems(e) {
			try {
				return Fr(e) ? [{
					content: Nr,
					callback: () => {
						Lr(Ir(e));
					}
				}] : [];
			} catch {
				return [];
			}
		}
	});
}
Rr();
// ui/integration/majoor_save_placeholders.ts
var zr = "MajoorAssetsManager.SavePlaceholders", Br = /* @__PURE__ */ new Set(["MajoorSaveImage", "MajoorSaveVideo"]), Vr = /dd?|MM?|hh?|mm?|ss?|yyy?y?/g;
function Hr(e, t) {
	return e.replace(Vr, (e) => {
		if (e === "yyyy") return String(t.getFullYear());
		if (e === "yy") return String(t.getFullYear()).substring(2, 4);
		let n;
		switch (e[0]) {
			case "d":
				n = t.getDate();
				break;
			case "M":
				n = t.getMonth() + 1;
				break;
			case "h":
				n = t.getHours();
				break;
			case "m":
				n = t.getMinutes();
				break;
			case "s":
				n = t.getSeconds();
				break;
			default: return e;
		}
		return String(n).padStart(e.length, "0");
	});
}
var Ur = /[/?<>\\:*|"\x00-\x1F\x7F]/g;
function Wr(e) {
	let t = e?.nodes ?? e?._nodes;
	return Array.isArray(t) ? t : [];
}
function Gr(e, t) {
	return String(t ?? "").replace(/%([^%]+)%/g, (t, n) => {
		let r = String(n).split(".");
		if (r.length !== 2) return r[0].startsWith("date:") ? Hr(r[0].substring(5), /* @__PURE__ */ new Date()) : t;
		let i = Wr(e), a = i.filter((e) => e?.properties?.["Node name for S&R"] === r[0]);
		a.length || (a = i.filter((e) => e?.title === r[0]));
		let o = a[0];
		if (!o) return t;
		let s = Array.isArray(o.widgets) ? o.widgets.find((e) => e?.name === r[1]) : null;
		return s ? String(s.value ?? "").replace(Ur, "_") : t;
	});
}
function Kr(e, t) {
	try {
		let n = Array.isArray(e?.widgets) ? e.widgets.find((e) => e?.name === "filename_prefix") : null;
		if (!n) return;
		let r = n.serializeValue;
		n.serializeValue = () => {
			let i = typeof r == "function" ? r.call(n) : n.value;
			return Gr(e?.graph || t?.graph, i);
		};
	} catch {}
}
function qr() {
	let e = f();
	!e || typeof e.registerExtension != "function" ? setTimeout(qr, 100) : e.registerExtension({
		name: zr,
		nodeCreated(t) {
			try {
				let n = String(t?.comfyClass || t?.type || "");
				if (!Br.has(n)) return;
				Kr(t, e);
			} catch {}
		}
	});
}
qr();
// ui/app/bootstrap.ts
var Jr = !1, Yr = null, Xr = !1, Zr = null;
function Qr() {
	try {
		let e = window?.__MJR_EXECUTION_RUNTIME__;
		return !String(e?.active_prompt_id || "").trim();
	} catch (e) {
		return console.debug?.(e), !0;
	}
}
async function $r(e = {}) {
	if (!z || typeof z != "object" || !z.AUTO_SCAN_ON_STARTUP || Jr) return;
	let t = Math.max(0, Number(e?.delayMs) || 0), n = e?.idleOnly !== !1;
	if (t > 0) Yr && clearTimeout(Yr), Yr = setTimeout(() => {
		Yr = null, $r({
			...e,
			delayMs: 0
		});
	}, t);
	else if (n && !Qr()) Yr && clearTimeout(Yr), Yr = setTimeout(() => {
		Yr = null, $r({
			...e,
			delayMs: 0
		});
	}, 5e3);
	else {
		Jr = !0;
		try {
			ft("[Majoor] Starting startup scan of output directory...");
			let e = await it(L.SCAN, {
				recursive: !0,
				incremental: !0,
				fast: !0,
				background_metadata: !0
			});
			if (e.ok) {
				let t = e.data;
				ft(`[Majoor] Startup scan complete  -  added: ${t.added}, updated: ${t.updated}, skipped: ${t.skipped}`);
			} else console.warn("[Majoor] Majoor [WARN]: Startup scan failed:", e.error);
		} catch (e) {
			console.error("[Majoor] ERROR: Startup scan error:", e);
		}
	}
}
async function ei() {
	try {
		await Promise.allSettled([
			ae(L.HEALTH),
			ae(`${L.HEALTH_COUNTERS}?scope=output`),
			ae(L.HEALTH_DB)
		]);
	} catch (e) {
		console.debug?.(e);
	}
}
async function ti(e = {}) {
	return Xr ? Zr || Promise.resolve() : (Xr = !0, Zr = (async () => {
		await ni(), await ei(), await $r(e);
	})(), Zr);
}
function ni() {
	return new Promise((e) => {
		try {
			if (typeof window > "u") {
				e();
				return;
			}
			let t = window.requestIdleCallback;
			if (typeof t == "function") {
				t(() => e(), { timeout: 1500 });
				return;
			}
			let n = window.requestAnimationFrame || ((e) => setTimeout(e, 16));
			n(() => n(() => setTimeout(e, 250)));
		} catch {
			e();
		}
	});
}
async function ri() {
	try {
		ft("[Majoor] Testing API connection...");
		let e = await ae(L.HEALTH);
		e?.ok ? ft("[Majoor] API connection successful, health:", e.data.overall) : console.error("[Majoor] ERROR: API health check failed:", e?.error);
	} catch (e) {
		console.error("[Majoor] ERROR: Failed to connect to API:", e);
	}
}
// ui/app/style.ts
function ii() {
	let e = "mjr-feed-selection-override";
	if (typeof document > "u" || document.getElementById(e)) return;
	let t = document.createElement("style");
	t.id = e, t.textContent = "\n        /* Preserve the virtualizer viewport if the external theme fails. */\n        .mjr-assets-manager.mjr-am-container {display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden}\n        .mjr-assets-manager .mjr-am-browse {min-height:0}\n        .mjr-bottom-feed .mjr-asset-card.is-selected,\n        .mjr-bottom-feed .mjr-card.is-selected {\n            box-shadow: 0 0 0 3px color-mix(in srgb, var(--mjr-accent, #5fb3ff) 78%, #ffffff 22%), 0 0 0 6px color-mix(in srgb, var(--mjr-accent, #5fb3ff) 34%, transparent), 0 0 24px color-mix(in srgb, var(--mjr-accent, #5fb3ff) 52%, transparent), 0 10px 28px rgba(0, 0, 0, 0.32) !important;\n            outline: 2px solid color-mix(in srgb, var(--mjr-accent, #5fb3ff) 85%, #ffffff 15%) !important;\n            outline-offset: 0 !important;\n            border-color: color-mix(in srgb, var(--mjr-accent, #5fb3ff) 62%, var(--mjr-border, rgba(255, 255, 255, 0.12))) !important;\n            overflow: visible !important;\n            z-index: 12 !important;\n        }\n    ", document.head.appendChild(t);
}
function ai({ enabled: e = !0 } = {}) {
	if (!e) return;
	let t = "mjr-theme-comfy-css";
	if (document.getElementById(t)) ii();
	else try {
		let e = new URL("./assets/theme-comfy.css", import.meta.url).toString(), n = document.createElement("link");
		n.id = t, n.rel = "stylesheet", n.type = "text/css", n.href = e, n.onerror = () => {
			console.warn("[Majoor] Unable to load theme-comfy.css", e);
			try {
				n.remove();
			} catch (e) {
				console.debug?.(e);
			}
		}, document.head.appendChild(n), n.onload = () => {
			try {
				document.documentElement.dataset.mjrThemeComfy = "1", ii();
			} catch (e) {
				console.debug?.(e);
			}
		};
	} catch (e) {
		console.warn("Majoor: failed to load Comfy theme CSS", e);
	}
}
ii();
// ui/features/grid/gridApi.ts
function oi() {
	let e = "mjr-grid-settings-styles";
	if (document.getElementById(e)) return;
	let t = document.createElement("style");
	t.id = e, t.textContent = "\n        .mjr-grid .mjr-asset-card,\n        .mjr-grid .mjr-card {\n            display: flex;\n            flex-direction: column;\n        }\n        .mjr-grid .mjr-thumb {\n            flex: 0 0 auto;\n            width: 100%;\n            aspect-ratio: 1 / 1;\n            min-height: 0;\n            position: relative;\n            overflow: hidden;\n        }\n        .mjr-grid .mjr-thumb-media {\n            width: 100%;\n            height: 100%;\n            object-fit: cover;\n            display: block;\n        }\n\n        .mjr-grid .mjr-asset-card:hover {\n            background-color: var(--mjr-card-hover-color) !important;\n        }\n\n        .mjr-grid .mjr-asset-card.is-selected {\n            outline: 2px solid var(--mjr-card-selection-color) !important;\n            box-shadow: 0 0 0 2px var(--mjr-card-selection-color) !important;\n        }\n\n        .mjr-grid .mjr-card-filename { display: none; }\n        .mjr-grid.mjr-show-filename .mjr-card-filename { display: block; }\n\n        .mjr-grid .mjr-card-dot-wrapper { display: none; }\n        .mjr-grid.mjr-show-dot .mjr-card-dot-wrapper { display: inline-flex; }\n        .mjr-grid .mjr-asset-status-dot {\n            transition: color 0.3s ease, opacity 0.3s ease;\n        }\n        .mjr-grid .mjr-asset-status-dot.mjr-pulse-animation {\n            animation: mjr-pulse 1.5s infinite;\n        }\n        @keyframes mjr-pulse {\n            0% { opacity: 1; }\n            50% { opacity: 0.4; }\n            100% { opacity: 1; }\n        }\n\n        .mjr-grid .mjr-meta-res { display: none; }\n        .mjr-grid.mjr-show-dimensions .mjr-meta-res { display: inline; }\n\n        .mjr-grid .mjr-meta-duration { display: none; }\n        .mjr-grid.mjr-show-dimensions .mjr-meta-duration { display: inline; }\n\n        .mjr-grid .mjr-meta-date { display: none; }\n        .mjr-grid.mjr-show-date .mjr-meta-date { display: inline; }\n\n        .mjr-grid .mjr-meta-gentime { display: none; }\n        .mjr-grid.mjr-show-gentime .mjr-meta-gentime { display: inline; }\n\n        .mjr-grid .mjr-badge-ext { display: none !important; }\n        .mjr-grid.mjr-show-badges-ext .mjr-badge-ext { display: flex !important; }\n\n        .mjr-grid .mjr-badge-rating { display: none !important; }\n        .mjr-grid.mjr-show-badges-rating .mjr-badge-rating { display: flex !important; }\n\n        .mjr-grid .mjr-badge-tags { display: none !important; }\n        .mjr-grid.mjr-show-badges-tags .mjr-badge-tags { display: flex !important; }\n\n        .mjr-grid .mjr-card-info { display: none !important; }\n        .mjr-grid.mjr-show-details .mjr-card-info { display: block !important; }\n\n        .mjr-card-meta-row > span + span::before {\n            content: \" \"¢ \";\n            opacity: 0.5;\n            margin: 0 4px;\n        }\n        .mjr-card-meta-row > span[style*=\"display: none\"] + span::before {\n            display: none;\n        }\n    ", document.head.appendChild(t);
}
function si(e) {
	if (!e) return;
	oi();
	let t = (t, n) => {
		n ? e.classList.add(t) : e.classList.remove(t);
	};
	t("mjr-show-filename", z.GRID_SHOW_DETAILS_FILENAME), t("mjr-show-dimensions", z.GRID_SHOW_DETAILS_DIMENSIONS), t("mjr-show-date", z.GRID_SHOW_DETAILS_DATE), t("mjr-show-gentime", z.GRID_SHOW_DETAILS_GENTIME), t("mjr-show-hover-info", z.GRID_SHOW_HOVER_INFO), t("mjr-show-dot", z.GRID_SHOW_WORKFLOW_DOT), t("mjr-show-badges-ext", z.GRID_SHOW_BADGES_EXTENSION), t("mjr-show-badges-rating", z.GRID_SHOW_BADGES_RATING), t("mjr-show-badges-tags", z.GRID_SHOW_BADGES_TAGS), t("mjr-show-details", z.GRID_SHOW_DETAILS), e.style.setProperty("--mjr-grid-min-size", `${z.GRID_MIN_SIZE}px`), e.style.setProperty("--mjr-grid-gap", `${z.GRID_GAP}px`), e.style.setProperty("--mjr-star-active", z.BADGE_STAR_COLOR), e.style.setProperty("--mjr-badge-image", z.BADGE_IMAGE_COLOR), e.style.setProperty("--mjr-badge-video", z.BADGE_VIDEO_COLOR), e.style.setProperty("--mjr-badge-audio", z.BADGE_AUDIO_COLOR), e.style.setProperty("--mjr-badge-model3d", z.BADGE_MODEL3D_COLOR), e.style.setProperty("--mjr-badge-duplicate-alert", z.BADGE_DUPLICATE_ALERT_COLOR), e.style.setProperty("--mjr-card-hover-color", z.UI_CARD_HOVER_COLOR), e.style.setProperty("--mjr-card-selection-color", z.UI_CARD_SELECTION_COLOR), e.style.setProperty("--mjr-rating-color", z.UI_RATING_COLOR), e.style.setProperty("--mjr-tag-color", z.UI_TAG_COLOR);
}
function ci(e, { applySettingsClasses: t = !0 } = {}) {
	if (!e) return null;
	if (e.id = "mjr-assets-grid", e.classList.add("mjr-grid"), e.tabIndex = 0, e.setAttribute("role", "grid"), t) {
		si(e);
		let t = () => {
			requestAnimationFrame(() => {
				si(e);
			});
		};
		try {
			e._mjrSettingsChangedCleanup?.();
		} catch (e) {
			console.debug?.(e);
		}
		window.addEventListener("mjr-settings-changed", t), e._mjrSettingsChangedCleanup = () => {
			try {
				window.removeEventListener("mjr-settings-changed", t);
			} catch (e) {
				console.debug?.(e);
			}
		};
	}
	return e;
}
function li(e, t, ...n) {
	let r = {
		_mjrCaptureAnchor: "captureAnchor",
		_mjrDispose: "dispose",
		_mjrHydrateFromSnapshot: "hydrateFromSnapshot",
		_mjrLoadAssets: "reload",
		_mjrLoadAssetsFromList: "loadAssetsFromList",
		_mjrPrepareForScopeSwitch: "prepareForScopeSwitch",
		_mjrRefreshGrid: "refreshGrid",
		_mjrRemoveAssets: "removeAssets",
		_mjrRestoreAnchor: "restoreAnchor",
		_mjrUpsertAsset: "upsertRealtime",
		_mjrUpsertAssetNow: "upsertRealtimeNow"
	};
	try {
		let i = r[t], a = i ? e?._mjrGridApi?.[i] : null;
		if (typeof a == "function") return a(...n);
		let o = e?.[t];
		if (typeof o == "function") return o(...n);
	} catch (e) {
		console.debug?.(e);
	}
}
function ui(e, t = {}, n = {}) {
	return li(e, "_mjrHydrateFromSnapshot", t, n) ?? !1;
}
function di(e, t = "*", n = {}) {
	return li(e, "_mjrLoadAssets", t, n) ?? Promise.resolve({
		ok: !1,
		error: "Grid API unavailable"
	});
}
function fi(e, t, n = {}) {
	return li(e, "_mjrLoadAssetsFromList", t, n) ?? Promise.resolve({
		ok: !1,
		error: "Grid API unavailable"
	});
}
function pi(e) {
	return li(e, "_mjrPrepareForScopeSwitch");
}
function mi(e) {
	try {
		e?._mjrSettingsChangedCleanup?.();
	} catch (e) {
		console.debug?.(e);
	}
	return li(e, "_mjrDispose");
}
function hi(e) {
	return li(e, "_mjrRefreshGrid");
}
function gi(e) {
	return li(e, "_mjrCaptureAnchor") ?? null;
}
function _i(e, t) {
	return li(e, "_mjrRestoreAnchor", t);
}
function vi(e, t, n = {}) {
	return li(e, "_mjrRemoveAssets", t, n) ?? {
		ok: !1,
		removed: 0,
		selectedIds: []
	};
}
function yi(e, t) {
	return !!li(e, "_mjrUpsertAsset", t);
}
function bi(e, t) {
	return !!li(e, "_mjrUpsertAssetNow", t);
}
// ui/features/grid/AssetCardRenderer.ts
function xi(e) {
	try {
		return String(e || "").trim().toLowerCase();
	} catch {
		return "";
	}
}
function Si(e) {
	try {
		return (String(e || "").split(".").pop() || "").toUpperCase();
	} catch {
		return "";
	}
}
function Ci(e) {
	try {
		let t = String(e || ""), n = t.lastIndexOf("."), r = n > 0 ? t.slice(0, n) : t;
		return String(r || "").trim().toLowerCase();
	} catch {
		return "";
	}
}
function wi(e, t) {
	if (!e || !Array.isArray(t) || t.length === 0 || (Number(e?.generation_time_ms ?? e?.metadata?.generation_time_ms ?? 0) || 0) > 0) return e;
	let n = t.find((e) => (Number(e?.generation_time_ms ?? e?.metadata?.generation_time_ms ?? 0) || 0) > 0);
	if (!n) return e;
	let r = Number(n?.generation_time_ms ?? n?.metadata?.generation_time_ms ?? 0) || 0;
	return r <= 0 || (e.generation_time_ms = r, !e.has_generation_data && n?.has_generation_data && (e.has_generation_data = n.has_generation_data)), e;
}
function Ti(e, t) {
	let n = String(e?.kind || "").toLowerCase();
	if (n) return n;
	let r = /* @__PURE__ */ new Set([
		"PNG",
		"JPG",
		"JPEG",
		"WEBP",
		"GIF",
		"BMP",
		"TIF",
		"TIFF"
	]), i = /* @__PURE__ */ new Set([
		"MP4",
		"WEBM",
		"MOV",
		"AVI",
		"MKV"
	]), a = /* @__PURE__ */ new Set([
		"MP3",
		"WAV",
		"OGG",
		"FLAC"
	]), o = /* @__PURE__ */ new Set([
		"OBJ",
		"FBX",
		"GLB",
		"GLTF",
		"STL",
		"PLY",
		"SPLAT",
		"KSPLAT",
		"SPZ"
	]);
	return r.has(t) ? "image" : i.has(t) ? "video" : a.has(t) ? "audio" : o.has(t) ? "model3d" : "unknown";
}
function Ei(e) {
	try {
		return !!e()?.siblings?.hidePngSiblings;
	} catch {
		return !1;
	}
}
function Di(e) {
	return `${String(e?.source || e?.type || "").trim().toLowerCase()}|${String(e?.root_id || e?.custom_root_id || "").trim().toLowerCase()}|${String(e?.subfolder || "").trim().toLowerCase()}`;
}
function Oi(e) {
	let t = xi(e?.filename);
	return t ? `${Di(e)}|${t}` : "";
}
function ki(e, t = Si(e?.filename || "")) {
	let n = Ti(e, t), r = String(e?.filename || "").trim();
	if (!r) return "";
	let i = Di(e);
	if (n === "model3d") return `${i}|model3d|${r.toLowerCase()}`;
	let a = Ci(r);
	return a ? `${i}|media|${a}` : "";
}
function Ai(e) {
	let t = e.nonImageSiblingKeys || /* @__PURE__ */ new Set();
	e.nonImageSiblingKeys = t;
	let n = e.stemMap || /* @__PURE__ */ new Map();
	e.stemMap = n;
	let r = e.assetIdSet || /* @__PURE__ */ new Set();
	e.assetIdSet = r;
	let i = e.seenKeys || /* @__PURE__ */ new Set();
	return e.seenKeys = i, e.hiddenPngSiblings ??= 0, {
		nonImageSiblingKeys: t,
		stemMap: n,
		assetIdSet: r,
		seenKeys: i
	};
}
function ji(e, t = [], { assetKey: n = null, preserveHiddenCount: r = !1 } = {}) {
	let i = Number(e?.hiddenPngSiblings || 0) || 0;
	e.seenKeys = /* @__PURE__ */ new Set(), e.assetIdSet = /* @__PURE__ */ new Set(), e.filenameCounts = /* @__PURE__ */ new Map(), e.nonImageSiblingKeys = /* @__PURE__ */ new Set(), e.stemMap = /* @__PURE__ */ new Map(), e.renderedFilenameMap = /* @__PURE__ */ new Map(), e.hiddenPngSiblings = r ? i : 0, typeof n == "function" && (e.assetKeyFn = n);
	let a = Ai(e);
	for (let r of Array.isArray(t) ? t : []) if (r && typeof r == "object") {
		try {
			let e = r?.id == null ? "" : String(r.id);
			e && a.assetIdSet.add(e);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = typeof n == "function" ? n(r) : e?.assetKeyFn?.(r);
			t && a.seenKeys.add(t);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = Oi(r);
			t && e.filenameCounts.set(t, (Number(e.filenameCounts.get(t) || 0) || 0) + 1);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let e = Si(r?.filename || ""), t = ki(r, e);
			if (!t) continue;
			let n = a.stemMap.get(t);
			n || (n = [], a.stemMap.set(t, n)), n.push(r);
			let i = Ti(r, e);
			(i === "video" || i === "audio" || i === "model3d" || e === "WEBP") && a.nonImageSiblingKeys.add(t);
		} catch (e) {
			console.debug?.(e);
		}
	}
}
function Mi(e, t, n) {
	try {
		t?.id != null && n.assetIdSet.delete(String(t.id));
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let r = e?.assetKeyFn?.(t);
		r && n.seenKeys.delete(r);
	} catch (e) {
		console.debug?.(e);
	}
}
function Ni(e, t, n, r) {
	let i = n.stemMap.get(t);
	if (!i?.length) return [];
	let a = [];
	for (let e = i.length - 1; e >= 0; e--) r(i[e]) && (a.push(i[e]), i.splice(e, 1));
	return i.length || n.stemMap.delete(t), a;
}
function Pi(e, t, n) {
	if (!Ei(n)) return {
		hidden: !1,
		hideEnabled: !1,
		removed: []
	};
	let r = Ai(t), i = String(e?.filename || ""), a = Si(i), o = Ti(e, a), s = ki(e, a);
	if (!s) return {
		hidden: !1,
		hideEnabled: !0,
		removed: []
	};
	if (o === "video" || o === "audio" || o === "model3d" || a === "WEBP") return r.nonImageSiblingKeys.add(s), {
		hidden: !1,
		hideEnabled: !0,
		removed: Ni(t, s, r, (e) => Si(e?.filename || "") === "PNG")
	};
	if (a === "PNG") {
		let t = `${Di(e)}|model3d|${Ci(i)}`;
		if (r.nonImageSiblingKeys.has(s) || r.nonImageSiblingKeys.has(t)) return {
			hidden: !0,
			hideEnabled: !0,
			removed: []
		};
	}
	return {
		hidden: !1,
		hideEnabled: !0,
		removed: []
	};
}
function Fi(e, t, n, r) {
	let i = Ei(r.loadMajoorSettings), a = n.filenameCounts || /* @__PURE__ */ new Map();
	n.filenameCounts = a, r.clearGridMessage(e);
	let o = r.ensureVirtualGrid(e, n);
	if (!o) return 0;
	i || (n.hiddenPngSiblings = 0), n.assetKeyFn = r.assetKey;
	let s = Ai(n), c = /* @__PURE__ */ new Map();
	for (let e of n.assets || []) {
		let t = Oi(e);
		if (!t) continue;
		let n = c.get(t);
		n || (n = [], c.set(t, n)), n.push(e);
	}
	let l = 0, u = !1, d = [], f = /* @__PURE__ */ new Set(), p = () => {
		try {
			let e = new Set((Array.isArray(n.assets) ? n.assets : []).map((e) => String(e?.id || "")).filter(Boolean));
			for (let [t, n] of c.entries()) {
				let r = (Array.isArray(n) ? n : []).filter((t) => {
					let n = String(t?.id || "");
					return n ? e.has(n) : !1;
				}).length;
				a.set(t, r);
			}
		} catch (e) {
			console.debug?.(e);
		}
	};
	for (let e of t || []) {
		try {
			if (e?.id == null || String(e.id).trim() === "") {
				let t = String(e?.kind || "").toLowerCase(), n = String(e?.filepath || "").trim(), r = String(e?.subfolder || "").trim(), i = String(e?.filename || "").trim();
				e.id = `asset:${`${String(e?.type || "").trim().toLowerCase()}|${t}|${n}|${r}|${i}` || "unknown"}`;
			}
		} catch (e) {
			console.debug?.(e);
		}
		let t = Si(String(e?.filename || "")), i = Pi(e, n, r.loadMajoorSettings);
		for (let e of i.removed || []) f.add(e);
		if (i.hidden) {
			n.hiddenPngSiblings += 1;
			continue;
		}
		let a = Oi(e);
		if (a) {
			let t = c.get(a);
			t || (t = [], c.set(a, t)), t.push(e);
		}
		let o = r.assetKey(e);
		if (!o || s.seenKeys.has(o) || e.id != null && s.assetIdSet.has(String(e.id))) continue;
		s.seenKeys.add(o), e.id != null && s.assetIdSet.add(String(e.id)), d.push(e);
		let u = ki(e, t);
		if (u) {
			let t = s.stemMap.get(u);
			t || (t = [], s.stemMap.set(u, t)), t.push(e);
		}
		l++;
	}
	if (f.size > 0) {
		n.hiddenPngSiblings += f.size, n.assets = n.assets.filter((e) => !f.has(e));
		for (let e = d.length - 1; e >= 0; e--) f.has(d[e]) && (d.splice(e, 1), l = Math.max(0, l - 1));
		for (let e of f) Mi(n, e, s);
		try {
			for (let e of f) {
				let t = Oi(e);
				if (!t) continue;
				let n = c.get(t);
				if (!n) continue;
				let r = n.indexOf(e);
				r > -1 && n.splice(r, 1), n.length || c.delete(t);
			}
		} catch (e) {
			console.debug?.(e);
		}
		u = !0;
	}
	d.length > 0 && (n.assets.push(...d), u = !0), u && (p(), o.setItems(n.assets), n.sentinel && e.appendChild(n.sentinel));
	try {
		e.dataset.mjrHidePngSiblingsEnabled = i ? "1" : "0", e.dataset.mjrHiddenPngSiblings = String(Number(n.hiddenPngSiblings || 0) || 0);
	} catch (e) {
		console.debug?.(e);
	}
	return l;
}
// ui/features/panel/views/popoverManager.ts
function Ii(e, t) {
	if (!e || !t?.size) return !1;
	for (let n of t.values()) {
		let t = n?.popover || null;
		if (t) {
			if (e === t) return !0;
			try {
				if (typeof t.contains == "function" && t.contains(e)) return !0;
			} catch (e) {
				console.debug?.(e);
			}
		}
	}
	return !1;
}
function Li(e) {
	if (!e || e === document?.body) return !1;
	try {
		if (typeof e.matches == "function" && e.matches("[data-pc-name],[role='listbox'],[role='dialog'],[role='menu'],[role='tree'],[role='grid']")) return !0;
	} catch (e) {
		console.debug?.(e);
	}
	let t = [
		String(e.id || ""),
		String(e.className || ""),
		String(e.getAttribute?.("data-pc-section") || "")
	].join(" ").toLowerCase();
	return /\b(p-|p_)?(select|listbox|multiselect|datepicker|calendar|overlay|panel|menu|dialog|tooltip|popover)\b/.test(t);
}
function Ri(e) {
	let t = /* @__PURE__ */ new Map(), n = null, r = 0, i = [], a = !1, o = !1, s = !1, c = new AbortController(), l = new AbortController(), u = !1, d = null, f = (e, t = "y") => {
		if (!e) return !1;
		let n = globalThis.getComputedStyle?.(e), r = String(t === "x" ? n?.overflowX || n?.overflow || "" : n?.overflowY || n?.overflow || "");
		return /(auto|scroll|overlay)/i.test(r) ? t === "x" ? Number(e.scrollWidth || 0) > Number(e.clientWidth || 0) + 1 : Number(e.scrollHeight || 0) > Number(e.clientHeight || 0) + 1 : !1;
	}, p = (e, t) => {
		let n = e instanceof HTMLElement ? e : t;
		for (; n && n !== t;) {
			if (f(n, "y") || f(n, "x")) return n;
			n = n.parentElement;
		}
		return f(t, "y") || f(t, "x") ? t : null;
	}, m = (e) => {
		if (!e || e._mjrInteractionGuardsBound) return;
		let t = (e) => {
			try {
				e.stopPropagation();
			} catch (e) {
				console.debug?.(e);
			}
		}, n = (n) => {
			let r = p(n?.target, e), i = Number(n?.deltaX || 0), a = Number(n?.deltaY || 0);
			if (r) try {
				a && (r.scrollTop = Number(r.scrollTop || 0) + a), i && (r.scrollLeft = Number(r.scrollLeft || 0) + i);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n.preventDefault();
			} catch (e) {
				console.debug?.(e);
			}
			t(n);
		};
		try {
			e.addEventListener("wheel", n, {
				passive: !1,
				capture: !0
			}), e.addEventListener("mousedown", t), e.addEventListener("touchmove", t, { passive: !0 }), e._mjrInteractionGuardsBound = !0;
		} catch (e) {
			console.debug?.(e);
		}
	}, h = (e) => {
		if (e && e instanceof HTMLElement) {
			m(e), e._mjrPortal ||= {
				parent: e.parentNode,
				nextSibling: e.nextSibling
			}, e.classList.add("mjr-popover-portal");
			try {
				e.parentNode !== document.body && document.body.appendChild(e);
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, g = (e) => {
		let t = e?._mjrPortal;
		if (t) {
			e.classList.remove("mjr-popover-portal");
			try {
				let n = t.parent;
				n && n instanceof HTMLElement && (t.nextSibling && t.nextSibling.parentNode === n ? n.insertBefore(e, t.nextSibling) : n.appendChild(e));
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, _ = (t, n) => {
		if (t && n) try {
			let r = n.getBoundingClientRect(), i = e.getBoundingClientRect();
			h(t), t.style.position = "fixed", t.style.margin = "0";
			let a = Math.max(200, Math.min(360, i.width - 16, window.innerWidth - 16));
			t.style.maxWidth = `${a}px`;
			let o = t.offsetWidth || Math.min(280, a), s = t.offsetHeight || 1, c = r.left;
			c = Math.max(i.left + 8, Math.min(c, i.right - o - 8));
			let l = r.bottom + 8, u = Math.min(i.bottom, window.innerHeight) - 8, d = Math.max(i.top, 0) + 8;
			l + s > u && r.top - 8 - s >= d && (l = r.top - 8 - s), l = Math.max(d, Math.min(l, u - 80));
			let f = u - l;
			t.style.maxHeight = `${Math.max(140, f)}px`, t.style.overflowX = "hidden", t.style.overflowY = "auto", t.style.overscrollBehavior = "contain", t.style.zIndex = "10020", t.style.left = `${Math.round(c)}px`, t.style.top = `${Math.round(l)}px`;
		} catch (e) {
			console.debug?.(e);
		}
	}, v = () => {
		t.size && (r && cancelAnimationFrame(r), r = requestAnimationFrame(() => {
			r = 0;
			for (let e of t.values()) _(e.popover, e.anchor);
		}));
	}, y = (e) => {
		Ii(e?.target, t) || v();
	}, b = () => {
		if (t.size) {
			try {
				s ||= (window.addEventListener("resize", v, {
					passive: !0,
					signal: c.signal
				}), !0);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				o ||= (window.addEventListener("scroll", y, {
					passive: !0,
					capture: !0,
					signal: c.signal
				}), !0);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n || (n = new ResizeObserver(v), n.observe(e));
			} catch (e) {
				console.debug?.(e);
			}
			try {
				a ||= (e.addEventListener("scroll", y, { passive: !0 }), !0);
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, x = () => {
		if (!t.size) {
			try {
				s && window.removeEventListener("resize", v);
			} catch (e) {
				console.debug?.(e);
			}
			s = !1;
			try {
				o && window.removeEventListener("scroll", y, { capture: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			try {
				o && window.removeEventListener("scroll", y, !0);
			} catch (e) {
				console.debug?.(e);
			}
			o = !1;
			try {
				a && e.removeEventListener("scroll", y);
			} catch (e) {
				console.debug?.(e);
			}
			a = !1;
			try {
				n && n.disconnect();
			} catch (e) {
				console.debug?.(e);
			}
			n = null;
			try {
				c.abort();
			} catch (e) {
				console.debug?.(e);
			}
			u || (c = new AbortController());
		}
	}, S = (e) => {
		if (e) {
			try {
				e.style.display = "none";
			} catch (e) {
				console.debug?.(e);
			}
			try {
				g(e);
			} catch (e) {
				console.debug?.(e);
			}
			t.delete(e), x();
			try {
				d?.({
					type: "close",
					popover: e,
					openPopovers: t
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, C = (e, n) => {
		if (e && n) {
			t.set(e, {
				popover: e,
				anchor: n
			}), b(), _(e, n), v();
			try {
				d?.({
					type: "open",
					popover: e,
					anchor: n,
					openPopovers: t
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, w = (e, n) => {
		if (!e || !n) return;
		let r = t.has(e) || e.style.display === "block" ? "none" : "block";
		e.style.display = r, r === "none" ? S(e) : C(e, n);
	}, T = () => {
		for (let e of t.values()) try {
			g(e.popover);
		} catch (e) {
			console.debug?.(e);
		}
		for (let e of Array.from(t.keys())) S(e);
		t.clear(), x();
	}, E = (e) => {
		i = Array.isArray(e) ? e.filter(Boolean) : [];
	}, D = (e) => {
		d = typeof e == "function" ? e : null;
	}, O = (e) => {
		let n = e.target;
		if (n) {
			for (let e of t.values()) {
				try {
					if (e?.popover && e.popover.contains(n)) return;
				} catch (e) {
					console.debug?.(e);
				}
				try {
					if (e?.anchor && e.anchor.contains(n)) return;
				} catch (e) {
					console.debug?.(e);
				}
			}
			for (let e of i) try {
				if (e && typeof e.contains == "function" && e.contains(n)) return;
			} catch (e) {
				console.debug?.(e);
			}
			try {
				if (t.size) {
					let e = n.closest?.("[data-pc-name]");
					if (e && e.parentElement === document.body) for (let n of t.values()) try {
						if (!n?.popover) continue;
						let t = e.id?.replace(/_list$|_overlay$|_panel$/, "");
						if (t && n.popover.querySelector(`#${CSS.escape(t)}`) || n.popover.querySelector("[data-pc-name][aria-expanded='true']")) return;
					} catch (e) {
						console.debug?.(e);
					}
					try {
						let e = n;
						for (; e && e !== document.body && e.parentNode && e.parentNode !== document.body;) e = e.parentNode;
						if (e && e !== document.body && e.parentNode === document.body && Li(e)) for (let e of t.values()) try {
							if (!e?.popover) continue;
							if (e.popover.querySelector("[data-pc-name][aria-expanded='true']") || e.popover.querySelector("[aria-expanded='true'][role='combobox']")) return;
						} catch (e) {
							console.debug?.(e);
						}
					} catch (e) {
						console.debug?.(e);
					}
				}
			} catch (e) {
				console.debug?.(e);
			}
			T();
		}
	};
	return (() => {
		try {
			l?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		l = new AbortController(), document.addEventListener("mousedown", O, {
			capture: !0,
			signal: l.signal
		});
	})(), {
		open: C,
		close: S,
		toggle: w,
		closeAll: T,
		scheduleReposition: v,
		setDismissWhitelist: E,
		setOnVisibilityChanged: D,
		dispose: () => {
			u = !0;
			try {
				l?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			l = null;
			try {
				x();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				c.abort();
			} catch (e) {
				console.debug?.(e);
			}
			c = null;
			try {
				T();
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
}
// ui/utils/filenames.ts
var zi = /* @__PURE__ */ new Set([
	"CON",
	"PRN",
	"AUX",
	"NUL",
	"COM1",
	"COM2",
	"COM3",
	"COM4",
	"COM5",
	"COM6",
	"COM7",
	"COM8",
	"COM9",
	"LPT1",
	"LPT2",
	"LPT3",
	"LPT4",
	"LPT5",
	"LPT6",
	"LPT7",
	"LPT8",
	"LPT9"
]), Bi = 255;
function Vi(e) {
	try {
		let t = String(e ?? "").trim();
		if (!t) return {
			valid: !1,
			reason: "Filename cannot be empty"
		};
		if (t.length > Bi) return {
			valid: !1,
			reason: `Filename is too long (max ${Bi} characters)`
		};
		if (t.includes("/") || t.includes("\\")) return {
			valid: !1,
			reason: "Filename cannot contain path separators"
		};
		if (t.includes("\0")) return {
			valid: !1,
			reason: "Filename cannot contain null bytes"
		};
		for (let e of t) if (e.charCodeAt(0) < 32) return {
			valid: !1,
			reason: "Filename cannot contain control characters"
		};
		if (t.startsWith(".") || t.startsWith(" ")) return {
			valid: !1,
			reason: "Filename cannot start with a dot or space"
		};
		if (t.endsWith(".") || t.endsWith(" ")) return {
			valid: !1,
			reason: "Filename cannot end with a dot or space"
		};
		let n = t.split(".")[0].toUpperCase();
		return zi.has(n) ? {
			valid: !1,
			reason: "Filename uses a reserved Windows name"
		} : {
			valid: !0,
			reason: ""
		};
	} catch (e) {
		return {
			valid: !1,
			reason: String(e || "Invalid filename")
		};
	}
}
function Hi(e) {
	try {
		return String(e ?? "").trim();
	} catch {
		return "";
	}
}
function Ui(e) {
	let t = Hi(e);
	if (!t) return {
		stem: "",
		ext: ""
	};
	let n = t.lastIndexOf(".");
	return n <= 0 || n === t.length - 1 ? {
		stem: t,
		ext: ""
	} : {
		stem: t.slice(0, n),
		ext: t.slice(n)
	};
}
function Wi(e, t) {
	let n = Hi(e);
	if (!n) return "";
	let r = Ui(t);
	return !Ui(n).ext && r.ext ? `${n}${r.ext}` : n;
}
// ui/utils/deleteGuard.ts
async function Gi(e, t) {
	if (!z.DELETE_CONFIRMATION) return !0;
	let n = e > 1 ? I("dialog.deleteSelectedFiles", "Delete {count} selected files?", { count: e }) : I("dialog.deleteSingleFile", "Delete \"{label}\"?", { label: String(t || I("label.thisFile", "this file")) });
	return !!await jt(n, I("dialog.confirmDeleteTitle", "Majoor: Confirm delete"));
}
// ui/features/grid/bulkDelete.ts
var Ki = 3;
async function qi(e, { chunkSize: t = 500, onProgress: n = null } = {}) {
	let r = Array.isArray(e) ? e.filter((e) => e && typeof e == "object") : [], i = [], a = [], o = /* @__PURE__ */ new Set();
	for (let e of r) {
		let t = O(e?.id);
		t && !o.has(t) ? (o.add(t), i.push({
			asset: e,
			id: t
		})) : t || a.push(e);
	}
	let s = [], c = 0, l = 0;
	for (let e of a) try {
		(await S(e))?.ok ? l += 1 : c += 1;
	} catch {
		c += 1;
	}
	let d = i.length;
	if (!d) return {
		deletedIds: s,
		failedCount: c,
		deletedByFilepath: l
	};
	let f = Math.max(1, Math.floor(Number(t) || 500)), p = 0, m = (e, t) => {
		if (e?.ok) {
			let n = e.data || {};
			if (Array.isArray(n?.deleted_ids)) {
				for (let e of n.deleted_ids) s.push(String(e));
				c += Math.max(0, t.length - n.deleted_ids.length);
			} else {
				let e = Array.isArray(n?.failed_ids) ? n.failed_ids.map((e) => String(e)) : [], r = new Set(e);
				for (let e of t) r.has(e) ? c += 1 : s.push(e);
			}
			return "ok";
		}
		return String(e?.code || "") === "RATE_LIMITED" ? "rate-limited" : "rejected";
	}, h = async (e) => {
		for (let t of e) try {
			(await S(t))?.ok ? s.push(t) : c += 1;
		} catch {
			c += 1;
		}
	}, g = (e, t) => {
		let n = e?.meta || {}, r = new Set([...Array.isArray(n?.missing_ids) ? n.missing_ids : [], ...Array.isArray(n?.rejected_ids) ? n.rejected_ids : []].map((e) => String(e)));
		for (let e of t) if (r.has(e)) return r;
		return null;
	};
	for (let e = 0; e < d; e += f) {
		let t = i.slice(e, e + f).map((e) => e.id), r = t;
		try {
			for (let e = 0; e < Ki && r.length; e++) {
				let e = await u(r), t = m(e, r);
				if (t === "ok") r = [];
				else if (t === "rate-limited") c += r.length, r = [];
				else {
					let t = g(e, r);
					if (!t) await h(r), r = [];
					else {
						for (let e of r) t.has(e) && (c += 1);
						r = r.filter((e) => !t.has(e));
					}
				}
			}
			r.length && await h(r);
		} catch {
			c += r.length;
		}
		p += t.length;
		try {
			n?.({
				done: p,
				total: d,
				deleted: s.length,
				failed: c
			});
		} catch (e) {
			console.debug?.(e);
		}
	}
	return {
		deletedIds: s,
		failedCount: c,
		deletedByFilepath: l
	};
}
// ui/features/collections/contextmenu/addToCollectionMenuState.ts
var Ji = hr({
	open: !1,
	x: 0,
	y: 0,
	assets: []
});
function Yi() {
	try {
		window.dispatchEvent(new CustomEvent("mjr-close-all-menus"));
	} catch (e) {
		console.debug?.(e);
	}
}
function Xi({ x: e = 0, y: t = 0, assets: n = [] } = {}) {
	Yi(), Ji.open = Array.isArray(n) && n.length > 0, Ji.x = Number(e) || 0, Ji.y = Number(t) || 0, Ji.assets = Array.isArray(n) ? [...n] : [];
}
function Zi() {
	Ji.open = !1, Ji.x = 0, Ji.y = 0, Ji.assets = [];
}
// ui/features/collections/contextmenu/addToCollectionMenu.ts
function Qi(e) {
	if (!e || typeof e != "object") return null;
	let t = e.filepath || e.path || e?.file_info?.filepath || "";
	return t ? {
		filepath: t,
		filename: e.filename || "",
		subfolder: e.subfolder || "",
		type: (e.type || "output").toLowerCase(),
		root_id: l(e),
		kind: e.kind || ""
	} : null;
}
async function $i({ x: e, y: t, assets: n }) {
	let r = Array.isArray(n) ? n.map(Qi).filter(Boolean) : [];
	r.length ? Xi({
		x: Number(e) || 0,
		y: Number(t) || 0,
		assets: r
	}) : j(I("toast.noValidAssetsSelected", "No valid assets selected."), "warning");
}
function ea(e, t = 500) {
	let n = Math.max(1, Math.floor(Number(t) || 500)), r = (Array.isArray(e) ? e : []).map((e) => String(e)).filter(Boolean), i = [];
	for (let e = 0; e < r.length; e += n) i.push(r.slice(e, e + n));
	return i;
}
function ta(e, t) {
	try {
		window.dispatchEvent(new CustomEvent(Ft, { detail: {
			assetId: String(e),
			rating: t
		} }));
	} catch (e) {
		console.debug?.(e);
	}
}
var na = Promise.resolve(), ra = 0, ia = 0;
async function aa(e, t) {
	let n = ++ia, r = ra > 0, i = na;
	ra += 1;
	let a = (async () => {
		try {
			if (r) {
				try {
					await i;
				} catch (e) {
					console.debug?.(e);
				}
				if (n !== ia) return {
					rated: [],
					failed: [],
					superseded: !0
				};
			}
			return await oa(e, t);
		} finally {
			--ra;
		}
	})();
	return na = a.catch(() => {}), a;
}
async function oa(e, t) {
	let n = ea(e), r = n.reduce((e, t) => e + t.length, 0), i = [], a = [], o = 0, s = t;
	for (let e of n) {
		let l = null;
		try {
			l = await c(e, t);
		} catch (e) {
			console.debug?.(e);
		}
		if (!l?.ok) a.push(...e), o += e.length;
		else {
			let t = l?.data?.rating;
			typeof t == "number" && Number.isFinite(t) && (s = t);
			let n = Array.isArray(l?.data?.updated_ids) ? l.data.updated_ids : [], r = new Set(n.map((e) => String(e))), c = new Set((Array.isArray(l?.data?.failed) ? l.data.failed : []).map((e) => e?.id == null ? "" : String(e.id)).filter(Boolean));
			for (let e of n) {
				let t = String(e);
				i.push(t), ta(t, s);
			}
			for (let t of e) {
				let e = String(t);
				!r.has(e) && !c.has(e) && c.add(e);
			}
			a.push(...c), o += e.length;
		}
		n.length > 1 && e !== n[n.length - 1] && j(I("toast.ratingBulkProgress", "Rating assets ({done}/{total})...", {
			done: o,
			total: r
		}), "info", 1500);
	}
	return i.length && a.length ? j(I("toast.ratingBulkPartial", "{rated} rated, {failed} failed", {
		rated: i.length,
		failed: a.length
	}), "warning", 2500) : a.length ? j(I("toast.ratingUpdateFailed", "Failed to update rating"), "error") : j(I("toast.ratingSetN", "Rating set to {n} stars", { n: s }), "success", 1500), {
		rated: i,
		failed: a
	};
}
// ui/features/grid/GridKeyboard.ts
var sa = {
	OPEN_VIEWER: {
		key: "Enter",
		description: "Open selected in viewer"
	},
	OPEN_VIEWER_ALT: {
		key: " ",
		description: "Open selected in viewer"
	},
	OPEN_FLOATING_VIEWER: {
		key: "v",
		description: "Open selected in Floating Viewer"
	},
	METADATA_PANEL: {
		key: "d",
		description: "Show metadata panel (Details)"
	},
	COMPARE_AB: {
		key: "c",
		description: "Compare A/B (2 selected)"
	},
	SIDE_BY_SIDE: {
		key: "g",
		description: "Side-by-side Grid view (2-4 selected)"
	},
	RATING_1: {
		key: "1",
		description: "Set rating 1 star"
	},
	RATING_2: {
		key: "2",
		description: "Set rating 2 stars"
	},
	RATING_3: {
		key: "3",
		description: "Set rating 3 stars"
	},
	RATING_4: {
		key: "4",
		description: "Set rating 4 stars"
	},
	RATING_5: {
		key: "5",
		description: "Set rating 5 stars"
	},
	RATING_RESET: {
		key: "0",
		description: "Reset rating"
	},
	EDIT_TAGS: {
		key: "t",
		description: "Edit Tags"
	},
	ADD_TO_COLLECTION: {
		key: "b",
		description: "Add to collection (Bookmark)"
	},
	REMOVE_FROM_COLLECTION: {
		key: "b",
		shift: !0,
		description: "Remove from collection"
	},
	COPY_PATH: {
		key: "c",
		ctrl: !0,
		shift: !0,
		description: "Copy file path"
	},
	DOWNLOAD: {
		key: "s",
		description: "Download file"
	},
	RENAME: {
		key: "F2",
		description: "Rename file"
	},
	DELETE: {
		key: "Delete",
		description: "Delete file"
	},
	DELETE_ALT: {
		key: "Backspace",
		description: "Delete file"
	},
	COPY_FOLDER_PATH: {
		key: "e",
		ctrl: !0,
		shift: !0,
		description: "Copy folder path"
	},
	SELECT_ALL: {
		key: "a",
		ctrl: !0,
		description: "Select all"
	},
	DESELECT_ALL: {
		key: "d",
		ctrl: !0,
		description: "Deselect all"
	},
	NAV_UP: {
		key: "ArrowUp",
		description: "Navigate up"
	},
	NAV_DOWN: {
		key: "ArrowDown",
		description: "Navigate down"
	},
	NAV_LEFT: {
		key: "ArrowLeft",
		description: "Navigate left"
	},
	NAV_RIGHT: {
		key: "ArrowRight",
		description: "Navigate right"
	}
}, ca = null;
function la() {
	return ca ||= import("./chunks/viewerOpenRequest-DXmC9c73.mjs").then((e) => e.n), ca;
}
function ua(e) {
	if (!e) return "";
	let t = [];
	e.ctrl && t.push("Ctrl"), e.shift && t.push("Shift"), e.alt && t.push("Alt");
	let n = e.key;
	return n === " " && (n = "Space"), n === "Delete" && (n = "Del"), n === "ArrowUp" && (n = "<-‘"), n === "ArrowDown" && (n = "<-“"), n === "ArrowLeft" && (n = "<-"), n === "ArrowRight" && (n = "->"), t.push(n.length === 1 ? n.toUpperCase() : n), t.join("+");
}
function da(e, t) {
	if (!t || !e) return !1;
	let n = e.key.toLowerCase() === t.key.toLowerCase() || e.key === t.key, r = !!t.ctrl === (e.ctrlKey || e.metaKey), i = !!t.shift === e.shiftKey, a = !!t.alt === e.altKey;
	return n && r && i && a;
}
var fa = /* @__PURE__ */ new Map();
function pa(e, t, n) {
	let r = e?.id;
	if (!r) return;
	let i = String(r);
	try {
		let e = fa.get(i);
		e && clearTimeout(e);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.rating = t, n?.();
	} catch (e) {
		console.debug?.(e);
	}
	let a = setTimeout(async () => {
		try {
			fa.delete(i);
			let e = await tt(r, t);
			if (!e?.ok) {
				j(e?.error || I("toast.ratingUpdateFailed"), "error");
				return;
			}
			j(I("toast.ratingSetN", { n: t }), "success", 1500), Tt(Ft, {
				assetId: String(r),
				rating: t
			}, { warnPrefix: "[GridKeyboard]" });
		} catch (e) {
			console.error("[GridKeyboard] Rating update failed:", e), j(I("toast.ratingUpdateError"), "error");
		}
	}, 350);
	fa.set(i, a);
}
function ma({ gridContainer: e, getState: t = () => ({}), getSelectedAssets: n = () => [], getActiveAsset: r = () => null, onOpenDetails: i = () => {}, onOpenTagsEditor: a = () => {}, onSelectionChanged: o = () => {}, onAssetChanged: s = () => {} } = {}) {
	if (!e) return {
		bind: () => {},
		unbind: () => {},
		dispose: () => {}
	};
	let c = null, l = null, u = null, d = null, f = !1, p = !1, m = ({ assets: e = [], index: t = 0, mode: n = "" } = {}) => {
		la().then((r) => r.requestViewerOpen({
			assets: e,
			index: t,
			mode: n
		})).catch((e) => console.debug?.(e));
	}, h = () => {
		try {
			pt(e);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			window.__MJR_LAST_SELECTION_GRID__ = e;
		} catch (e) {
			console.debug?.(e);
		}
	}, g = () => {
		try {
			return n() || [];
		} catch {
			return [];
		}
	}, _ = () => {
		try {
			if (typeof e?._mjrGetRenderedCards == "function") {
				let t = e._mjrGetRenderedCards();
				if (Array.isArray(t)) return t;
			}
		} catch (e) {
			console.debug?.(e);
		}
		try {
			return Array.from(e.querySelectorAll(".mjr-asset-card"));
		} catch {
			return [];
		}
	}, v = () => {
		try {
			return r() || g()[0] || null;
		} catch {
			return null;
		}
	}, y = (e) => {
		if (!e?.filepath) return !1;
		let t = xe(e.filepath), n = document.createElement("a");
		return n.href = t, n.download = e.filename || "download", document.body.appendChild(n), n.click(), document.body.removeChild(n), j(I("toast.downloadingFile", "Downloading {filename}...", { filename: e.filename }), "info", 3e3), !0;
	}, b = () => {
		try {
			if (Array.isArray(t?.()?.assets) && t().assets.length) return t().assets;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			if (typeof e?._mjrGetAssets == "function") {
				let t = e._mjrGetAssets();
				if (Array.isArray(t) && t.length) return t;
			}
		} catch (e) {
			console.debug?.(e);
		}
		try {
			return _().map((e) => e?._mjrAsset).filter(Boolean);
		} catch {
			return [];
		}
	}, x = () => {
		try {
			let t = _();
			if (t.length >= 2) {
				let e = Math.round(t[0].getBoundingClientRect().top), n = t.filter((t) => {
					try {
						return Math.abs(Math.round(t.getBoundingClientRect().top) - e) <= 4;
					} catch {
						return !1;
					}
				});
				if (n.length >= 1) return Math.max(1, n.length);
			}
			if (t.length >= 1) {
				let n = t[0].getBoundingClientRect(), r = e.getBoundingClientRect(), i = Math.max(1, Math.round(n.width)), a = Math.max(1, Math.round(r.width));
				return Math.max(1, Math.floor(a / i));
			}
		} catch (e) {
			console.debug?.(e);
		}
		return 1;
	}, S = (t, n) => {
		let r = Array.isArray(t) ? t.map(String).filter(Boolean) : [], i = String(n || r[0] || "");
		try {
			typeof e?._mjrSetSelection == "function" ? e._mjrSetSelection(r, i) : (e.dataset.mjrSelectedAssetIds = JSON.stringify(r), e.dataset.mjrSelectedAssetId = i);
		} catch (e) {
			console.debug?.(e);
		}
	}, C = (t) => {
		let n = String(t || "").trim();
		if (n) {
			try {
				if (typeof e?._mjrScrollToAssetId == "function") {
					e._mjrScrollToAssetId(n);
					return;
				}
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let t = typeof CSS < "u" && CSS?.escape ? CSS.escape(n) : n.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
				e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${t}"]`)?.scrollIntoView?.({
					block: "nearest",
					inline: "nearest"
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, w = (t) => {
		let n = String(t.key || "");
		if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "ArrowUp" && n !== "ArrowDown" && n !== "Home" && n !== "End" || t.ctrlKey || t.altKey || t.metaKey) return !1;
		let r = b();
		if (!Array.isArray(r) || r.length === 0) return !1;
		let i = v(), a = String(i?.id || e?.dataset?.mjrSelectedAssetId || ""), s = r.findIndex((e) => String(e?.id || "") === a), c = s >= 0;
		s < 0 && (s = 0);
		let l = Math.max(1, x()), u = s;
		if (n === "ArrowLeft" ? --u : n === "ArrowRight" ? u += 1 : n === "ArrowUp" ? u -= l : n === "ArrowDown" ? u += l : n === "Home" ? u = 0 : n === "End" && (u = r.length - 1), u = Math.max(0, Math.min(r.length - 1, u)), c && u === s && n !== "Home" && n !== "End") return !1;
		let d = String(r[u]?.id || "");
		if (!d) return !1;
		if (h(), t.shiftKey) {
			let t = String(e?._mjrSelectionAnchorId || "");
			t ||= a || d;
			let n = r.findIndex((e) => String(e?.id || "") === t), i = n >= 0 ? n : s, o = Math.min(i, u), c = Math.max(i, u), l = r.slice(o, c + 1).map((e) => String(e?.id || "")).filter(Boolean);
			S(l, d);
		} else e._mjrSelectionAnchorId = d, S([d], d);
		C(d);
		try {
			o?.();
		} catch (e) {
			console.debug?.(e);
		}
		return !0;
	}, T = async (n) => {
		let r = n.target;
		if (r && (r.tagName === "INPUT" || r.tagName === "TEXTAREA" || r.isContentEditable) || vt() || gt().scope === "viewer") return;
		if (document.activeElement !== document.body) {
			let t = document.activeElement, n = e.contains(t), r = t && t.contains && t.contains(e), i = t?.closest?.(".mjr-asset-card");
			if (!n && !r && !i) return;
		} else {
			let t = ht();
			if (t && t !== e) return;
		}
		let c = () => {
			n.preventDefault(), n.stopPropagation();
		};
		try {
			if (w(n)) {
				c();
				return;
			}
		} catch (e) {
			console.debug?.(e);
		}
		let l = g(), u = v(), d = t();
		if (da(n, sa.DOWNLOAD) && u?.filepath) {
			c(), p = !0;
			return;
		}
		let f = !!gt().ratingHotkeysActive;
		if (!n.ctrlKey && !n.altKey && !n.metaKey && !n.shiftKey) {
			if (!f && da(n, sa.RATING_1) && u?.id) {
				c(), pa(u, 1, s);
				return;
			}
			if (!f && da(n, sa.RATING_2) && u?.id) {
				c(), pa(u, 2, s);
				return;
			}
			if (!f && da(n, sa.RATING_3) && u?.id) {
				c(), pa(u, 3, s);
				return;
			}
			if (!f && da(n, sa.RATING_4) && u?.id) {
				c(), pa(u, 4, s);
				return;
			}
			if (!f && da(n, sa.RATING_5) && u?.id) {
				c(), pa(u, 5, s);
				return;
			}
			if (!f && da(n, sa.RATING_RESET) && u?.id) {
				c(), pa(u, 0, s);
				return;
			}
		}
		if ((da(n, sa.OPEN_VIEWER) || da(n, sa.OPEN_VIEWER_ALT)) && l.length > 0) {
			c();
			try {
				if (l.length >= 2 && l.length <= 4) m({
					assets: l,
					index: 0
				});
				else {
					let t = [];
					if (Array.isArray(d?.assets) && d.assets.length) t = d.assets;
					else if (typeof e?._mjrGetAssets == "function") {
						let n = e._mjrGetAssets();
						Array.isArray(n) && n.length && (t = n);
					} else t = _().map((e) => e._mjrAsset).filter(Boolean);
					let n = t.findIndex((e) => String(e?.id) === String(u?.id));
					m({
						assets: t,
						index: Math.max(0, n)
					});
				}
			} catch (e) {
				console.error("[GridKeyboard] Open viewer failed:", e);
			}
		} else if (da(n, sa.METADATA_PANEL) && u) c(), i(u);
		else if (da(n, sa.COMPARE_AB) && l.length === 2) {
			c();
			try {
				m({
					assets: l,
					index: 0,
					mode: "ab"
				});
			} catch (e) {
				console.debug?.(e);
			}
		} else if (da(n, sa.SIDE_BY_SIDE) && l.length >= 2 && l.length <= 4) {
			c();
			try {
				m({
					assets: l,
					index: 0,
					mode: "sidebyside"
				});
			} catch (e) {
				console.debug?.(e);
			}
		} else if (da(n, sa.EDIT_TAGS) && u?.id) c(), a(u);
		else if (da(n, sa.ADD_TO_COLLECTION) && (l.length > 0 || u)) {
			c();
			let t = l.length > 0 ? l : [u], n = e.getBoundingClientRect();
			await $i({
				x: n.left + n.width / 2,
				y: n.top + n.height / 2,
				assets: t
			});
		} else {
			if (da(n, sa.REMOVE_FROM_COLLECTION)) {
				let e = d?.collectionId;
				if (e && (l.length > 0 || u)) {
					c();
					try {
						let t = (l.length > 0 ? l : [u]).map((e) => String(e?.filepath || e?.path || e?.file_info?.filepath || "").trim()).filter(Boolean);
						if (!t.length) {
							j(I("toast.removeFromCollectionFailed", "No valid files to remove from collection"), "warning");
							return;
						}
						let n = await ue(e, t);
						if (!n?.ok) {
							j(n?.error || I("toast.removeFromCollectionFailed", "Failed to remove from collection"), "error");
							return;
						}
						try {
							window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "remove-from-collection" } }));
						} catch (e) {
							console.debug?.(e);
						}
						j(I("toast.removedFromCollection", "Removed from collection"), "success", 1400);
					} catch (e) {
						j(I("toast.removeFromCollectionError", "Error removing from collection: {error}", { error: e?.message || String(e || "") }), "error");
					}
					return;
				}
			}
			if (da(n, sa.COPY_PATH) && u?.filepath) {
				c();
				try {
					await navigator.clipboard.writeText(u.filepath), j(I("toast.pathCopied"), "success", 2e3);
				} catch {
					j(I("toast.pathCopyFailed"), "error");
				}
			} else if (da(n, sa.COPY_FOLDER_PATH) && u?.filepath) c(), await hn(u.filepath);
			else if (da(n, sa.RENAME) && u?.id) {
				c();
				let e = u.filename || "", t = Wi(await wt(I("dialog.rename.title", "Rename file"), e), e);
				if (t && t !== e) {
					let e = Vi(t);
					if (!e.valid) {
						j(e.reason, "error");
						return;
					}
					try {
						let e = await Ne(u, t);
						if (e?.ok) {
							let n = e?.data?.asset;
							n && typeof n == "object" ? Object.assign(u, n) : (u.filename = t, u.filepath = u.filepath?.replace(/[^\\/]+$/, t), u.path &&= String(u.path).replace(/[^\\/]+$/, t), u.file_info && typeof u.file_info == "object" && (u.file_info.filename = t, u.file_info.filepath && (u.file_info.filepath = String(u.file_info.filepath).replace(/[^\\/]+$/, t)), u.file_info.path && (u.file_info.path = String(u.file_info.path).replace(/[^\\/]+$/, t)))), j(I("toast.fileRenamedSuccess"), "success");
							try {
								window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "rename-keyboard" } }));
							} catch (e) {
								console.debug?.(e);
							}
							s();
						} else j(e?.error || I("toast.fileRenameFailed"), "error");
					} catch (e) {
						j(I("toast.errorRenaming", "Error renaming file: {error}", { error: e?.message || String(e || "") }), "error");
					}
				}
			} else if ((da(n, sa.DELETE) || da(n, sa.DELETE_ALT)) && (u?.id || l.length > 0)) {
				c();
				let { deletedIds: t, failedCount: n } = await qi((l.length > 0 ? l : [u]).filter((e) => e?.id), { onProgress: ({ done: e, total: t }) => {
					e < t && j(I("toast.filesDeletingProgress", "Deleting files... ({done}/{total})", {
						done: e,
						total: t
					}), "info", 1600);
				} }), r = t.length, i = n;
				if (t.length) try {
					let n = e?._mjrRemoveAssets;
					if (typeof n == "function") n(t);
					else for (let n of t) e.querySelector(`[data-mjr-asset-id="${n}"]`)?.remove?.();
				} catch (e) {
					console.debug?.(e);
				}
				i === 0 ? j(I("toast.filesDeletedShort", "{n} files deleted", { n: r }), "success") : j(I("toast.filesDeletedShortPartial", "{success} deleted, {failed} failed", {
					success: r,
					failed: i
				}), "warning");
				try {
					if (typeof e?._mjrSetSelection == "function") {
						let n = l.filter((e) => !t.includes(String(e?.id || ""))).map((e) => String(e?.id || "")).filter(Boolean);
						e._mjrSetSelection(n, n[0] || "");
					}
				} catch (e) {
					console.debug?.(e);
				}
				o();
			} else if (da(n, sa.SELECT_ALL)) {
				c();
				let t = [];
				try {
					if (Array.isArray(d?.assets) && d.assets.length) t = d.assets.map((e) => String(e?.id || "")).filter(Boolean);
					else if (typeof e?._mjrGetAssets == "function") {
						let n = e._mjrGetAssets();
						Array.isArray(n) && (t = n.map((e) => String(e?.id || "")).filter(Boolean));
					}
				} catch (e) {
					console.debug?.(e);
				}
				if (!t.length) try {
					t = _().map((e) => String(e?._mjrAsset?.id || "")).filter(Boolean);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					typeof e?._mjrSetSelection == "function" ? e._mjrSetSelection(t, t[0] || "") : (_().forEach((e) => {
						e.classList.add("is-selected"), e.setAttribute("aria-selected", "true");
					}), e.dataset.mjrSelectedAssetIds = JSON.stringify(t), e.dataset.mjrSelectedAssetId = String(t[0] || ""));
				} catch (e) {
					console.debug?.(e);
				}
				o();
			} else if (da(n, sa.DESELECT_ALL)) {
				c();
				try {
					typeof e?._mjrSetSelection == "function" ? e._mjrSetSelection([], "") : (_().filter((e) => e?.classList?.contains?.("is-selected")).forEach((e) => {
						e.classList.remove("is-selected"), e.setAttribute("aria-selected", "false");
					}), delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId);
				} catch (e) {
					console.debug?.(e);
				}
				o();
			}
		}
	}, E = (e) => {
		if (String(e?.key || "").toLowerCase() !== "s" || !p || (p = !1, vt()) || gt().scope === "viewer") return;
		let t = v();
		t?.filepath && (e.preventDefault?.(), e.stopPropagation?.(), e.stopImmediatePropagation?.(), y(t));
	}, D = () => {
		p = !1;
	}, O = () => {
		f ||= (c = T, l = E, u = D, d = () => h(), document.addEventListener("keydown", c, !0), document.addEventListener("keyup", l, !0), document.addEventListener("dragstart", u, !0), e.addEventListener("pointerdown", d, !0), e.addEventListener("focusin", d, !0), !0);
	}, k = () => {
		if (f && c) {
			document.removeEventListener("keydown", c, !0), l && document.removeEventListener("keyup", l, !0), u && document.removeEventListener("dragstart", u, !0), d && (e.removeEventListener("pointerdown", d, !0), e.removeEventListener("focusin", d, !0)), c = null, l = null, u = null, d = null, p = !1;
			try {
				_t(e);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.__MJR_LAST_SELECTION_GRID__ === e && delete window.__MJR_LAST_SELECTION_GRID__;
			} catch (e) {
				console.debug?.(e);
			}
			f = !1;
			for (let e of fa.values()) try {
				clearTimeout(e);
			} catch (e) {
				console.debug?.(e);
			}
			fa.clear();
		}
	};
	return {
		bind: O,
		unbind: k,
		dispose: () => {
			k();
			for (let e of fa.values()) try {
				clearTimeout(e);
			} catch (e) {
				console.debug?.(e);
			}
			fa.clear();
		}
	};
}
function ha(e) {
	let t = sa[e];
	return t ? ua(t) : "";
}
// ui/features/contextmenu/ratingUpdater.ts
var ga = 350, _a = /* @__PURE__ */ new Map();
function va(e) {
	let t = _a.get(e);
	if (t) {
		try {
			clearTimeout(t.timer);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t.controller?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		_a.delete(e);
	}
}
function ya(e) {
	e && va(String(e));
}
function ba() {
	for (let e of Array.from(_a.keys())) ya(e);
}
function xa(e, t, { onSuccess: n, onFailure: r, successMessage: i = null, errorMessage: a = null, warnPrefix: o = "[RatingUpdater]" } = {}) {
	if (!e) return;
	ya(e);
	let s = new AbortController(), c = setTimeout(async () => {
		_a.delete(String(e));
		try {
			let o = await tt(e, t, { signal: s.signal });
			if (!o?.ok) {
				j(o?.error || a || "Failed to update rating", "error"), r?.(o);
				return;
			}
			i && j(i, "success", 1500), n?.(o);
		} catch (e) {
			ct(e, o, { showToast: !0 }), r?.(e);
		}
	}, ga);
	_a.set(String(e), {
		timer: c,
		controller: s
	});
}
// ui/features/workflows/workflowInfoState.ts
var Sa = hr({
	open: !1,
	workflow: null
});
function Ca(e) {
	Sa.workflow = e || null, Sa.open = !0;
}
function wa() {
	Sa.open = !1, Sa.workflow = null;
}
// ui/features/contextmenu/GridContextMenu.ts
var Ta = 1, Ea = null, Da = null;
function Oa() {
	return Ea ||= import("./chunks/viewerOpenRequest-DXmC9c73.mjs").then((e) => e.n), Ea;
}
function ka() {
	return Da ||= import("./chunks/floatingViewerManager-CmKW9CHA.mjs").then((e) => e.n), Da;
}
function Aa(e) {
	let t = String(e || "").trim().toLowerCase();
	return t ? t.includes("open graph map") ? "graph-map" : t.includes("open in floating viewer") || t.includes("open floating viewer") ? "floating-viewer" : t.includes("rename") ? "rename" : t.includes("delete") ? "delete" : "" : "";
}
function $(e, t, n, r, { disabled: i = !1, closeOnSelect: a = !0, submenu: o = null } = {}) {
	return {
		id: `mjr-grid-menu-item-${Ta++}`,
		type: "item",
		label: String(e || ""),
		iconClass: t ? String(t) : "",
		rightHint: n ? String(n) : "",
		tone: Aa(e),
		disabled: !!i,
		closeOnSelect: a,
		submenu: Array.isArray(o) && o.length ? o : null,
		action: typeof r == "function" ? r : null
	};
}
function ja() {
	return {
		id: `mjr-grid-menu-separator-${Ta++}`,
		type: "separator"
	};
}
var Ma = (e) => {
	let t = /* @__PURE__ */ new Set();
	if (!e) return t;
	try {
		let n = e.dataset?.mjrSelectedAssetIds;
		if (n) {
			let e = JSON.parse(n);
			if (Array.isArray(e)) return e.forEach((e) => t.add(String(e))), t;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = e.querySelectorAll(".mjr-asset-card.is-selected");
		for (let e of n) {
			let n = e.dataset?.mjrAssetId;
			n && t.add(String(n));
		}
	} catch (e) {
		console.debug?.(e);
	}
	return t;
}, Na = (e) => {
	let t = [];
	if (!e) return t;
	try {
		let t = typeof e?._mjrGetSelectedAssets == "function" ? e._mjrGetSelectedAssets() : [];
		if (Array.isArray(t) && t.length) return t.filter((e) => e && typeof e == "object");
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = e.dataset?.mjrSelectedAssetIds;
		if (n) {
			let r = JSON.parse(n);
			if (Array.isArray(r) && r.length) {
				let n = typeof e?._mjrGetAssets == "function" ? e._mjrGetAssets() : [], i = new Set(r.map(String));
				for (let e of n || []) {
					let n = String(e?.id || "");
					n && i.has(n) && t.push(e);
				}
				if (t.length) return t;
			}
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = e.querySelectorAll(".mjr-asset-card.is-selected");
		for (let e of n) {
			let n = e?._mjrAsset;
			n && t.push(n);
		}
	} catch (e) {
		console.debug?.(e);
	}
	return t;
};
async function Pa(e) {
	let t = String(e?.filepath || e?.path || e?.full_path || "").trim();
	if (!t) return e;
	try {
		let n = await me(t, { timeoutMs: 25e3 }), r = n?.data?.workflow || n?.workflow || null, i = n?.data?.prompt || n?.prompt || null;
		return !r && !i ? e : {
			...e,
			workflow: r || e?.workflow,
			prompt: i || e?.prompt,
			metadata_raw: {
				...e?.metadata_raw && typeof e.metadata_raw == "object" ? e.metadata_raw : {},
				...r ? { workflow: r } : {},
				...i ? { prompt: i } : {}
			}
		};
	} catch (t) {
		return console.debug?.(t), e;
	}
}
var Fa = (e) => {
	try {
		let t = e?.filepath || e?.path || e?.file_info?.filepath || "";
		return t ? String(t) : "";
	} catch {
		return "";
	}
}, Ia = (e) => {
	if (!e || typeof e != "object") return null;
	let t = String(e.filename || "").trim();
	return t ? {
		filename: t,
		subfolder: e.subfolder || "",
		type: String(e.type || e.source || "output").toLowerCase(),
		root_id: l(e) || void 0,
		kind: String(e.kind || "").toLowerCase()
	} : null;
}, La = (e) => {
	if (!e || typeof e != "object") return null;
	let t = String(e.filename || e.name || "").trim();
	return t ? {
		filename: t,
		subfolder: e.subfolder || "",
		type: String(e.type || e.source || "output").toLowerCase(),
		root_id: l(e) || void 0
	} : null;
};
function Ra(e, t = "") {
	if (!e) return;
	let n = document.createElement("a");
	n.href = e, t && (n.download = t), document.body.appendChild(n), n.click(), document.body.removeChild(n);
}
async function za(e) {
	let t = (Array.isArray(e) ? e.filter((e) => !$a(e)) : []).map(La).filter(Boolean);
	if (t.length < 2) {
		j("Select at least two files to download a ZIP.", "warning", 2600);
		return;
	}
	let n = "";
	try {
		n = o("mjr_", 24);
	} catch (e) {
		ct(e, "[GridContextMenu] Batch ZIP token", { showToast: z.DEBUG_VERBOSE_ERRORS }), j("Could not create a secure ZIP token.", "error");
		return;
	}
	j(`Preparing ZIP for ${t.length} files...`, "info", 1800);
	let r = await it(L.BATCH_ZIP_CREATE, {
		token: n,
		items: t,
		strip_metadata: !1
	});
	if (!r?.ok) {
		j(r?.error || "Failed to create ZIP.", "error");
		return;
	}
	let i = r?.data?.filename || `Majoor_Batch_${t.length}.zip`;
	Ra(de(n), i), j(`Downloading ${i}...`, "info", 3e3);
}
async function Ba(e) {
	let t = Array.isArray(e) ? e.filter(Boolean) : [], n = await Promise.all(t.map(async (e) => {
		let t = Ia(e);
		if (!t) return null;
		let n = (await Wn({
			post: it,
			endpoint: L.STAGE_TO_INPUT,
			payload: t,
			index: !1
		}))?.relativePath;
		return n ? {
			payload: t,
			relativePath: n,
			droppedExt: String(t.filename || "").split(".").pop() || ""
		} : null;
	}));
	return xn({
		app: f(),
		items: n.filter(Boolean),
		event: null
	});
}
var Va = (e) => {
	if (e) {
		try {
			if (typeof e?._mjrSetSelection == "function") e._mjrSetSelection([], "");
			else {
				let t = e.querySelectorAll(".mjr-asset-card.is-selected");
				for (let e of t) e.classList.remove("is-selected"), e.setAttribute("aria-selected", "false");
				delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId;
			}
		} catch (e) {
			console.debug?.(e);
		}
		Tt("mjr:selection-changed", { selectedIds: [] }, {
			target: e,
			warnPrefix: "[GridContextMenu]"
		});
	}
}, Ha = (e, t, n, r) => {
	if (!e) return;
	try {
		Va(e);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t?.classList?.add?.("is-selected"), t?.setAttribute?.("aria-selected", "true");
	} catch (e) {
		console.debug?.(e);
	}
	let i = n?.id == null ? "" : String(n.id);
	if (i) try {
		typeof e?._mjrSetSelection == "function" ? e._mjrSetSelection([i], i) : (e.dataset.mjrSelectedAssetIds = JSON.stringify([i]), e.dataset.mjrSelectedAssetId = i);
	} catch (e) {
		console.debug?.(e);
	}
	if (r && typeof r == "object") try {
		r.selectedAssetIds = i ? [i] : [], r.activeAssetId = i;
	} catch (e) {
		console.debug?.(e);
	}
}, Ua = (e) => {
	let t = [];
	if (!e) return t;
	try {
		let t = e._mjrGetAssets;
		if (typeof t == "function") {
			let e = t();
			if (Array.isArray(e) && e.length) return e;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = e.querySelectorAll(".mjr-asset-card");
		for (let e of n) {
			let n = e?._mjrAsset;
			n && t.push(n);
		}
	} catch (e) {
		console.debug?.(e);
	}
	return t;
}, Wa = (e, t) => {
	try {
		let n = String(t ?? "");
		return (e || []).findIndex((e) => String(e?.id ?? "") === n);
	} catch {
		return -1;
	}
};
function Ga(e) {
	if (e == null) return null;
	try {
		return document.querySelector(`[data-mjr-asset-id="${Wt(e)}"]`);
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function Ka(e, t = null) {
	let n = Ga(e?.id);
	if (!n || !n._mjrAsset || typeof n._mjrAsset != "object") return n;
	try {
		t && typeof t == "object" ? Object.assign(n._mjrAsset, t) : e && typeof e == "object" && Object.assign(n._mjrAsset, e);
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
var qa = (e) => {
	try {
		let t = e ? "grid-contextmenu" : "grid-contextmenu-global";
		window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: t } }));
	} catch (e) {
		console.debug?.(e);
	}
};
async function Ja(e, t) {
	if (!e) return {
		ok: !1,
		error: "Missing asset"
	};
	let n = {
		filename: String(e.filename || "").trim(),
		subfolder: String(e.subfolder || "").trim(),
		type: String(e.type || e.source || "output").trim().toLowerCase() || "output",
		root_id: String(e.root_id || e.rootId || e?.file_info?.root_id || "").trim() || void 0
	};
	if (!n.filename) return {
		ok: !1,
		error: "Missing filename"
	};
	let r = await it(L.INDEX_FILES, {
		files: [n],
		incremental: !1
	});
	if (!r?.ok) return r || {
		ok: !1,
		error: "Index refresh failed"
	};
	if (e?.id != null) try {
		let t = await ze(e.id);
		if (t?.ok && t?.data && typeof t.data == "object") {
			Object.assign(e, t.data);
			let n = Ka(e, t.data), r = n?.querySelector?.(".mjr-workflow-dot");
			if (r) {
				let e = tn(n._mjrAsset);
				e && r.replaceWith(e);
			}
		}
	} catch (e) {
		console.debug?.(e);
	}
	return qa(t), {
		ok: !0,
		data: { refreshed: !0 }
	};
}
function Ya(e, t, n) {
	let r = e?.id;
	try {
		e.rating = t;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		n?.();
	} catch (e) {
		console.debug?.(e);
	}
	r ? xa(String(r), t, {
		successMessage: t > 0 ? `Rating set to ${t} stars` : "Rating cleared",
		errorMessage: "Failed to update rating",
		warnPrefix: "[GridContextMenu]",
		onSuccess: () => {
			Tt(Ft, {
				assetId: String(r),
				rating: t
			}, { warnPrefix: "[GridContextMenu]" });
		},
		onFailure: (e) => {
			ct(e, "[GridContextMenu] Rating update", { showToast: z.DEBUG_VERBOSE_ERRORS });
		}
	}) : tt(e, t).catch((e) => {
		ct(e, "[GridContextMenu] Rating update", { showToast: z.DEBUG_VERBOSE_ERRORS });
	});
}
function Xa(e) {
	let t = String(e?.scope || "").toLowerCase();
	return t === "custom" || t === "input" || t === "output";
}
function Za() {
	try {
		return !!(Mt()?.browser?.showFolders ?? !1);
	} catch {
		return !1;
	}
}
function Qa(e) {
	return String(e?.scope || "").toLowerCase() === "workflow";
}
function $a(e) {
	return String(e?.kind || "").toLowerCase() === "folder";
}
function eo(e) {
	return String(e?.kind || "").toLowerCase() === "workflow";
}
function to(e) {
	if (!e || $a(e) || eo(e)) return !1;
	let t = Fa(e);
	if (!t) return !1;
	let n = String(e?.kind || "").toLowerCase();
	if (n === "image" || n === "video") return !0;
	let r = String(t.split(".").pop() || "").toLowerCase();
	return [
		"png",
		"jpg",
		"jpeg",
		"webp",
		"gif",
		"mp4",
		"webm",
		"mov",
		"mkv",
		"avi",
		"m4v"
	].includes(r);
}
async function no(e) {
	if (!e || $a(e)) return null;
	let t = Rt(e);
	if (t) return t;
	let n = e?.id;
	if (n == null || n === "") return null;
	try {
		let t = await ze(n, { timeoutMs: 3e4 }), r = t?.data;
		if (t?.ok && r && typeof r == "object") return Object.assign(e, r), Rt(e);
	} catch (e) {
		console.debug?.(e);
	}
	return null;
}
async function ro(e) {
	let t = await no(e);
	if (!t || typeof t != "object") {
		j(I("toast.assetWorkflowMissing", "No embedded ComfyUI workflow was found for this asset."), "warn", 2600);
		return;
	}
	let n = f(), r = N(t, n);
	if (!r.ok) {
		j(I("toast.workflowImportUnavailable", "ComfyUI workflow import is unavailable in this frontend."), "error");
		return;
	}
	let i = r.mode === "new-tab" ? I("toast.workflowLoadedNewTab", "Workflow loaded in a new ComfyUI tab.") : I("toast.workflowLoaded", "Workflow loaded");
	j(i, "success", 1800);
}
async function io(e) {
	let t = String(e?.filepath || e?.path || e?.full_path || "").trim();
	if (!t) {
		j(I("toast.workflowMissingPath", "Workflow file path is missing."), "error");
		return;
	}
	let n = f();
	if (te(n) === !0 && !await jt(I("dialog.workflowLoadReplaceDirty", "Current canvas has unsaved changes. Replace it with this workflow?"), I("tab.workflow", "Workflow"))) return;
	let r = await me(t, { timeoutMs: 3e4 }), i = r?.data?.workflow || r?.workflow || null;
	if (!r?.ok || !i || typeof i != "object") {
		j(r?.error || I("toast.workflowLoadFailed", "Failed to load workflow."), "error");
		return;
	}
	let a = N(i, n);
	if (a.ok) {
		try {
			await P({ filepath: t }, { timeoutMs: 1e4 });
		} catch (e) {
			console.debug?.(e);
		}
		j(I("toast.workflowLoaded", "Workflow loaded"), "success", 1800);
	} else {
		let e = xe(t, { inline: !0 });
		try {
			e && typeof window < "u" && window.open(e, "_blank", "noopener,noreferrer");
		} catch (e) {
			console.debug?.(e);
		}
		j(I("toast.workflowImportFallback", "ComfyUI workflow import is unavailable in this frontend. Opened workflow JSON for manual import."), "warn"), a.mode === "new-tab" && j(I("toast.workflowLoadedNewTab", "Workflow loaded in a new ComfyUI tab."), "success");
	}
}
function ao(e) {
	try {
		window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: e } }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function oo(e) {
	let t = String(e?.filepath || "").trim(), n = await Ce({ filepath: t }, { timeoutMs: 3e4 });
	n?.ok ? (j(I("toast.workflowSaved", "Workflow saved"), "success", 1800), ao("workflow-duplicate")) : j(n?.error || I("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function so(e) {
	let t = String(e?.filepath || "").trim(), n = String(e?.display_name || e?.filename || "").replace(/\.json$/i, ""), r = await wt(I("ctx.renameWorkflow", "Rename workflow"), n, I("tab.workflow", "Workflow")), i = String(r || "").trim();
	if (!i) return;
	let a = await $e({
		filepath: t,
		name: i
	}, { timeoutMs: 3e4 });
	a?.ok ? (j(I("toast.workflowUpdated", "Workflow updated"), "success", 1800), ao("workflow-rename")) : j(a?.error || I("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function co(e) {
	let t = String(e?.filepath || "").trim(), n = String(e?.subfolder || "").trim(), r = await wt(I("dialog.workflowCategory", "Workflow category"), n, I("tab.workflow", "Workflow"));
	if (r == null) return;
	let i = await $e({
		filepath: t,
		category: String(r || "")
	}, { timeoutMs: 3e4 });
	i?.ok ? (j(I("toast.workflowUpdated", "Workflow updated"), "success", 1800), ao("workflow-categorize")) : j(i?.error || I("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function lo(e) {
	let t = String(e?.filepath || "").trim();
	if (!t) {
		j(I("toast.noFilePath"), "error");
		return;
	}
	let n = await Pe({
		filepath: t,
		limit: 12
	}, { timeoutMs: 15e3 });
	if (!n?.ok) {
		j(n?.error || I("toast.workflowLoadFailed", "Failed to load workflow."), "error");
		return;
	}
	let r = Array.isArray(n.data) ? n.data : [];
	if (!r.length) {
		j(I("toast.workflowThumbnailNoCandidates", "No linked outputs are available for this workflow yet."), "warning", 2600);
		return;
	}
	let i = await Dn({
		title: I("ctx.setWorkflowThumbnail", "Set workflow thumbnail"),
		workflow: e,
		items: r
	});
	if (!i?.filepath) return;
	let o = await a({
		filepath: t,
		source_filepath: i.filepath
	}, { timeoutMs: 3e4 });
	o?.ok ? (j(I("toast.workflowUpdated", "Workflow updated"), "success", 1800), ao("workflow-thumbnail")) : j(o?.error || I("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function uo(e) {
	let t = String(e?.filepath || "").trim();
	if (!t) {
		j(I("toast.workflowMissingPath", "Workflow file path is missing."), "error");
		return;
	}
	let n = await me(t, { timeoutMs: 3e4 });
	if (!n?.ok) {
		j(n?.error || I("toast.workflowLoadFailed", "Failed to load workflow."), "error");
		return;
	}
	let r = n?.data?.workflow || n?.workflow || null;
	if (!r || typeof r != "object") {
		j(I("toast.workflowLoadFailed", "Failed to load workflow."), "error");
		return;
	}
	let i = String(e?.filename || e?.display_name || "workflow.json").replace(/[\\/:*?"<>|]+/g, "_").replace(/\.json$/i, "") || "workflow", a = new Blob([`${JSON.stringify(r, null, 2)}\n`], { type: "application/json" }), o = URL.createObjectURL(a);
	try {
		let e = document.createElement("a");
		e.href = o, e.download = `${i}.json`, e.rel = "noopener", document.body.appendChild(e), e.click(), e.remove(), j(I("toast.workflowExported", "Workflow exported"), "success", 1800);
	} finally {
		setTimeout(() => URL.revokeObjectURL(o), 5e3);
	}
}
async function fo(e) {
	let t = Fa(e);
	if (!t) {
		j(I("toast.noFilePath"), "error");
		return;
	}
	let n = await En({
		title: I("ctx.assignAsWorkflowThumbnail", "Use as workflow thumbnail"),
		sourceAsset: e
	}), r = String(n?.filepath || "").trim();
	if (!r) return;
	let i = String(e?.kind || "").toLowerCase() === "video" || /\.(mp4|webm|mov|mkv|avi|m4v)$/i.test(t);
	j(i ? I("toast.workflowThumbnailConverting", "Preparing a 5 second animated workflow thumbnail...") : I("toast.workflowThumbnailApplying", "Applying workflow thumbnail..."), "info", 2200);
	let o = await a({
		filepath: r,
		source_filepath: t
	}, { timeoutMs: i ? 75e3 : 3e4 });
	o?.ok ? (j(I("toast.workflowUpdated", "Workflow updated"), "success", 1800), ao("workflow-thumbnail-assign")) : j(o?.error || I("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function po(e) {
	let t = String(e?.filepath || "").trim();
	if (!await jt(I("dialog.deleteWorkflowConfirm", "Delete this workflow JSON and its adjacent thumbnail files?"), I("ctx.deleteWorkflow", "Delete workflow"))) return;
	let n = await Le({ filepath: t }, { timeoutMs: 3e4 });
	n?.ok ? (j(I("toast.workflowDeleted", "Workflow deleted"), "success", 1800), ao("workflow-delete")) : j(n?.error || I("toast.fileDeleteFailed", "Failed to delete file."), "error");
}
function mo(e) {
	let t = Ma(e), n = Na(e), r = n.length || t.size;
	return {
		selectedIds: t,
		selectedAssetsNow: n,
		effectiveSelectionCount: r,
		isMultiSelected: r > 1,
		hasSelection: r > 0
	};
}
function ho(e, t, n = null) {
	let r = (e) => "*".repeat(e) + "o".repeat(Math.max(0, 5 - e)), i = (t) => {
		Ka(e, { rating: t });
	}, a = Array.isArray(n) && n.length >= 2, o = async (t) => {
		if (a) try {
			await aa(n, t);
		} catch (e) {
			ct(e, "[GridContextMenu] Bulk rating", { showToast: z.DEBUG_VERBOSE_ERRORS });
		}
		else Ya(e, t, () => i(t));
	};
	return [
		$(r(5), "pi pi-star", null, async () => {
			await o(5);
		}, { disabled: !t }),
		$(r(4), "pi pi-star", null, async () => {
			await o(4);
		}, { disabled: !t }),
		$(r(3), "pi pi-star", null, async () => {
			await o(3);
		}, { disabled: !t }),
		$(r(2), "pi pi-star", null, async () => {
			await o(2);
		}, { disabled: !t }),
		$(r(1), "pi pi-star", null, async () => {
			await o(1);
		}, { disabled: !t }),
		ja(),
		$(I("ctx.resetRating", "Reset rating"), "pi pi-star", "0", async () => {
			await o(0);
		}, { disabled: !t })
	];
}
function go(e, t) {
	let n = String(t?.dataset?.mjrScope || "").toLowerCase();
	if (n !== "input" && n !== "output") return e;
	let r = String(e || "").trim().replaceAll("\\", "/");
	return r ? `mjr://${n}/${r}` : `mjr://${n}`;
}
function _o({ currentPath: e, gridContainer: t } = {}) {
	return [$(I("ctx.createFolderHere", "Create folder here..."), "pi pi-plus", null, async () => {
		try {
			let n = await wt(I("dialog.newFolderName", "New folder name"), ""), r = String(n || "").trim();
			if (!r) return;
			let i = await Ee({
				op: "create",
				path: go(e, t),
				name: r
			});
			if (!i?.ok) {
				j(i?.error || "Failed to create folder", "error");
				return;
			}
			qa(t), j(I("toast.folderCreated", "Folder created: {name}", { name: r }), "success");
		} catch (e) {
			j(I("toast.createFolderFailedDetail", "Create folder failed: {error}", { error: e?.message || String(e || "") }), "error");
		}
	})];
}
function vo({ asset: e, gridContainer: t, panelState: n } = {}) {
	let r = String(e?.filepath || "").trim(), i = [$(I("ctx.openFolder", "Open folder"), "pi pi-folder-open", null, () => {
		try {
			t.dispatchEvent(new CustomEvent("mjr:open-folder-asset", {
				bubbles: !0,
				detail: { asset: e }
			}));
		} catch (e) {
			console.debug?.(e);
		}
	}), $(I("ctx.pinAsBrowserRoot"), "pi pi-bookmark", null, async () => {
		if (!r) {
			j(I("toast.unableResolveFolderPath"), "error");
			return;
		}
		let t = await wt(I("dialog.browserRootLabelOptional"), String(e?.filename || "")), n = await it(L.CUSTOM_ROOTS, {
			path: r,
			label: String(t || "").trim() || void 0
		});
		if (!n?.ok) j(n?.error || I("toast.pinFolderFailed"), "error");
		else {
			j(I("toast.folderPinnedAsBrowserRoot"), "success");
			try {
				window.dispatchEvent(new CustomEvent("mjr:custom-roots-changed", { detail: { preferredId: String(n?.data?.id || "") } }));
			} catch (e) {
				console.debug?.(e);
			}
		}
	})];
	return Xa(n) && r && i.push(ja(), $(I("ctx.createFolderHere"), "pi pi-plus", null, async () => {
		try {
			let e = await wt(I("dialog.newFolderName"), ""), n = String(e || "").trim();
			if (!n) return;
			let i = await Ee({
				op: "create",
				path: r,
				name: n
			});
			if (!i?.ok) {
				j(i?.error || I("toast.createFolderFailed"), "error");
				return;
			}
			qa(t), j(I("toast.folderCreated", { name: n }), "success");
		} catch (e) {
			j(I("toast.createFolderFailedDetail", { error: e?.message || String(e || "") }), "error");
		}
	}), $(I("ctx.renameFolder"), "pi pi-pencil", null, async () => {
		try {
			let n = String(e?.filename || "").trim(), i = await wt(I("dialog.renameFolder"), n), a = String(i || "").trim();
			if (!a || a === n) return;
			let o = await Ee({
				op: "rename",
				path: r,
				name: a
			});
			if (!o?.ok) {
				j(o?.error || I("toast.renameFolderFailed"), "error");
				return;
			}
			qa(t), j(I("toast.folderRenamed"), "success");
		} catch (e) {
			j(I("toast.renameFolderFailedDetail", { error: e?.message || String(e || "") }), "error");
		}
	}), $(I("ctx.moveFolder"), "pi pi-arrow-right", null, async () => {
		try {
			let e = await wt(I("dialog.destinationDirectoryPath"), ""), n = String(e || "").trim();
			if (!n) return;
			let i = await Ee({
				op: "move",
				path: r,
				destination: n
			});
			if (!i?.ok) {
				j(i?.error || I("toast.moveFolderFailed"), "error");
				return;
			}
			qa(t), j(I("toast.folderMoved"), "success");
		} catch (e) {
			j(I("toast.moveFolderFailedDetail", { error: e?.message || String(e || "") }), "error");
		}
	}), $(I("ctx.deleteFolder"), "pi pi-trash", null, async () => {
		try {
			let n = String(e?.filename || I("label.thisFolder", "this folder"));
			if (!await jt(I("dialog.deleteFolderRecursive", { name: n }))) return;
			let i = await Ee({
				op: "delete",
				path: r,
				recursive: !0
			});
			if (!i?.ok) {
				j(i?.error || I("toast.deleteFolderFailed"), "error");
				return;
			}
			qa(t), j(I("toast.folderDeleted"), "success");
		} catch (e) {
			j(I("toast.deleteFolderFailedDetail", { error: e?.message || String(e || "") }), "error");
		}
	})), i;
}
function yo({ asset: e, card: t, gridContainer: n, panelState: r, pointerX: i, pointerY: a, selection: o } = {}) {
	let { selectedIds: s, selectedAssetsNow: c, effectiveSelectionCount: l, isMultiSelected: u, hasSelection: d } = o, f = [], p = Qa(r), m = ({ assets: e = [], index: t = 0, mode: n = "" } = {}) => Oa().then((r) => r.requestViewerOpen({
		assets: e,
		index: t,
		mode: n
	})).catch((e) => console.debug?.(e));
	if (eo(e)) {
		if (f.push($(I("ctx.loadWorkflow", "Load workflow"), "pi pi-sitemap", null, () => io(e)), $(I("ctx.duplicateWorkflow", "Duplicate workflow"), "pi pi-copy", null, () => oo(e)), $(I("ctx.renameWorkflow", "Rename workflow"), "pi pi-pencil", null, () => so(e)), $(I("ctx.categorizeWorkflow", "Set workflow category"), "pi pi-folder", null, () => co(e)), $(I("ctx.setWorkflowThumbnail", "Set workflow thumbnail"), "pi pi-image", null, () => lo(e)), $(I("ctx.editWorkflowInfo", "Edit infos"), "pi pi-info-circle", null, () => Ca(e)), $(I("ctx.exportWorkflow", "Export workflow"), "pi pi-download", null, () => uo(e)), $(I("ctx.copyFolderPath", "Copy folder path"), "pi pi-folder", null, () => hn(e?.filepath)), $(I("ctx.deleteWorkflow", "Delete workflow"), "pi pi-trash", null, () => po(e)), ja()), p) return f.push($("Open Graph Map", "pi pi-sitemap", null, async () => {
			try {
				let t = await Pa(e), { floatingViewerManager: n } = await ka();
				await n.openAssets({
					assets: [t],
					index: 0,
					mode: "graph"
				});
			} catch (e) {
				console.debug?.(e);
			}
		})), f;
	} else if (p) return f;
	f.push($("Open As New Tab", "pi pi-external-link", null, () => ro(e)), $("Open Viewer", "pi pi-image", ha("OPEN_VIEWER"), () => {
		try {
			let t = (d ? Na(n) : []).filter((e) => !$a(e)), r = t.length;
			if (r >= 2 && r <= 4) {
				m({
					assets: t,
					index: 0
				});
				return;
			}
			let i = Ua(n).filter((e) => !$a(e)), a = Wa(i, e?.id);
			if (!i.length || a < 0) return;
			m({
				assets: i,
				index: Math.max(0, a)
			});
		} catch (e) {
			console.debug?.(e);
		}
	}), $("Open in Floating Viewer", "pi pi-window-maximize", ha("OPEN_FLOATING_VIEWER"), async () => {
		try {
			let { floatingViewerManager: t } = await ka(), r = (d ? Na(n) : []).filter((e) => !$a(e));
			if (r.length) {
				await t.openAssets({
					assets: r,
					index: Math.max(0, r.findIndex((t) => String(t?.id || "") === String(e?.id || "")))
				});
				return;
			}
			await t.openAssets({
				assets: [e],
				index: 0
			});
		} catch (e) {
			console.debug?.(e);
		}
	}), $("Load Asset", "pi pi-upload", "L / L+Drop", async () => {
		let t = (d ? Na(n) : []).filter((e) => !$a(e));
		await Ba(t.length ? t : [e]) || j("Failed to create a loader node for this asset.", "error");
	}), $("Open Graph Map", "pi pi-sitemap", null, async () => {
		try {
			let t = await Pa(e), { floatingViewerManager: n } = await ka();
			await n.openAssets({
				assets: [t],
				index: 0,
				mode: "graph"
			});
		} catch (e) {
			console.debug?.(e);
		}
	}), $(I("ctx.showMetadataPanel", "Show metadata panel"), "pi pi-info-circle", ha("METADATA_PANEL"), () => {
		try {
			Ha(n, t, e, r);
			let i = n?._mjrOpenDetails;
			typeof i == "function" && i();
		} catch (e) {
			console.debug?.(e);
		}
	})), to(e) && f.push($(I("ctx.assignAsWorkflowThumbnail", "Use as workflow thumbnail"), "pi pi-image", null, () => fo(e)));
	let h = (d ? c : []).filter((e) => !$a(e)), g = h.length;
	g === 2 && f.push($("Compare A/B (2 selected)", "pi pi-clone", ha("COMPARE_AB"), () => {
		try {
			m({
				assets: h,
				index: 0,
				mode: "ab"
			});
		} catch (e) {
			console.debug?.(e);
		}
	})), g >= 2 && g <= 4 && f.push($(`Side-by-side (2x2) (${g} selected)`, "pi pi-table", ha("SIDE_BY_SIDE"), () => {
		try {
			m({
				assets: h,
				index: 0,
				mode: "sidebyside"
			});
		} catch (e) {
			console.debug?.(e);
		}
	})), f.push($(I("ctx.copyFolderPath", "Copy folder path"), "pi pi-folder", ha("COPY_FOLDER_PATH"), () => hn(Fa(e)), { disabled: !Fa(e) }), $(I("ctx.collectFiles", "Collect files"), "pi pi-box", null, async () => {
		j(I("toast.collectingFiles", "Collecting files..."), "info", 2500);
		let t = await v(e);
		if (!t?.ok) {
			j(t?.error || I("toast.collectFilesFailed", "Collect files failed"), "error");
			return;
		}
		let n = t?.data || {}, r = Array.isArray(n.missing) ? n.missing.length : 0, i = n.fallback_used ? I("toast.collectFallbackDir", "output folder (source folder not writable)") : I("toast.collectSameDir", "asset folder"), a = I("toast.collectedFiles", "Collected {name} in {where}", {
			name: String(n.zip_name || "zip"),
			where: i
		});
		r > 0 && (a += ` — ${r} ${I("toast.collectMissingInputs", "input(s) missing")}`), j(a, r > 0 ? "warning" : "success", 6e3);
	}, { disabled: !Fa(e) }), $(I("ctx.copyPath", "Copy path"), "pi pi-copy", ha("COPY_PATH"), async () => {
		let t = e?.filepath ? String(e.filepath) : "";
		if (!t) j(I("toast.noFilePath"), "error");
		else try {
			await navigator.clipboard.writeText(t), j(I("toast.pathCopied"), "success", 2e3);
		} catch (e) {
			console.warn(I("log.clipboardCopyFailed", "Clipboard copy failed"), e), j(I("toast.pathCopyFailed"), "error");
		}
	}), $(I("ctx.download", "Download"), "pi pi-download", ha("DOWNLOAD"), () => {
		if (!e?.filepath) return;
		let t = xe(e.filepath), n = e.filename || "download";
		Ra(t, n), j(I("toast.downloadingFile", "Downloading {filename}...", { filename: n }), "info", 3e3);
	}, { disabled: !e?.filepath }), $(`Download selected as ZIP (${g})`, "pi pi-file-zip", null, async () => {
		await za(h);
	}, { disabled: g < 2 }), $("Add to collection...", "pi pi-bookmark", ha("ADD_TO_COLLECTION"), async () => {
		let t = Na(n);
		await $i({
			x: i,
			y: a,
			assets: t.length ? t : [e]
		});
	}));
	let _ = String(r?.collectionId || "").trim();
	if (_) {
		let t = Na(n), r = (t.length ? t : [e]).map(Fa).filter(Boolean), i = r.length > 1 ? `Remove from collection (${r.length})` : "Remove from collection";
		f.push($(i, "pi pi-bookmark", null, async () => {
			if (!r.length) {
				j(I("toast.noFilePath"), "error");
				return;
			}
			let e = await ue(_, r);
			e?.ok ? qa(n) : j(e?.error || I("toast.removeFromCollectionFailed"), "error");
		}));
	}
	let y = !!(e?.id || Fa(e)), b = String(e?.id ?? ""), x = b && g >= 2 && h.some((e) => e && String(e?.id ?? "") === b) ? h : null, C = e?.id == null ? "" : String(e.id), w = u && s.size >= 2 && C && s.has(C) ? Array.from(s, String) : null, T = w ? I("ctx.setRatingN", "Set rating ({n} selected)", { n: w.length }) : I("ctx.setRating", "Set rating");
	return f.push(ja(), $(x ? I("ctx.editTagsSelected", "Edit tags ({count} selected)", { count: x.length }) : I("ctx.editTags", "Edit tags"), "pi pi-tags", ha("EDIT_TAGS"), () => {
		x ? xo(i + 6, a + 6, x) : bo(i + 6, a + 6, e, () => {
			Ka(e, { tags: Array.isArray(e?.tags) ? [...e.tags] : [] });
		});
	}, { closeOnSelect: !1 }), ja(), $(T, "pi pi-star", "1-5 >", null, {
		disabled: !y,
		closeOnSelect: !1,
		submenu: ho(e, y, w)
	}), ja(), $(I("ctx.resetIndexFile", "Reset index (this file)"), "pi pi-refresh", null, async () => {
		if (e?.filename || e?.id) {
			j(I("toast.rescanningFile", "Rescanning file..."), "info", 1600);
			try {
				let t = await Ja(e, n);
				t?.ok ? j(I("toast.metadataRefreshed", "Metadata refreshed{suffix}", { suffix: "" }), "success", 1800) : j(t?.error || I("toast.resetFailed", "Failed to reset index"), "error");
			} catch (e) {
				j(`${I("toast.resetFailed", "Failed to reset index")}: ${e?.message || String(e || "")}`, "error");
			}
		}
	}, { disabled: !(e?.filename || e?.id) }), $("Rename...", "pi pi-pencil", ha("RENAME"), async () => {
		if (!(e?.id || Fa(e))) return;
		let t = e.filename || "", r = Wi(await wt(I("dialog.rename.title", "Rename file"), t), t);
		if (!r || r === t) return;
		let i = Vi(r);
		if (!i.valid) j(i.reason, "error");
		else try {
			let t = await Ne(e, r);
			if (!t?.ok) {
				j(t?.error || I("toast.fileRenameFailed"), "error");
				return;
			}
			let i = t?.data?.asset;
			i && typeof i == "object" ? (Object.assign(e, i), Ka(e, i)) : (e.filename = r, e.filepath &&= String(e.filepath).replace(/[^\\/]+$/, r), e.path &&= String(e.path).replace(/[^\\/]+$/, r), e.file_info && typeof e.file_info == "object" && (e.file_info.filename = r, e.file_info.filepath && (e.file_info.filepath = String(e.file_info.filepath).replace(/[^\\/]+$/, r)), e.file_info.path && (e.file_info.path = String(e.file_info.path).replace(/[^\\/]+$/, r))), Ka(e, {
				filename: e.filename,
				filepath: e.filepath,
				path: e.path,
				file_info: e.file_info
			}));
			let a = Ga(e.id)?.querySelector?.(".mjr-filename");
			a && (a.textContent = e.filename || r), j(I("toast.fileRenamedSuccess"), "success"), qa(n);
		} catch (e) {
			j(I("toast.errorRenaming", "Error renaming file: {error}", { error: e?.message || String(e || "") }), "error");
		}
	}, { disabled: !(e?.id || Fa(e)) })), u ? f.push($(`Delete ${l} files...`, "pi pi-trash", ha("DELETE"), async () => {
		if (await Gi(Number(l) || 0)) try {
			let { deletedIds: t, failedCount: i, deletedByFilepath: a } = await qi(c.length ? c : [e], { onProgress: ({ done: e, total: t }) => {
				e < t && j(I("toast.filesDeletingProgress", "Deleting files... ({done}/{total})", {
					done: e,
					total: t
				}), "info", 1600);
			} }), o = t.length + a, s = i;
			if (t.length) {
				let e = vi(n, t);
				r && Array.isArray(e?.selectedIds) && (r.selectedAssetIds = e.selectedIds, r.activeAssetId = e.selectedIds[0] || "");
			}
			a > 0 && qa(n), s === 0 ? j(I("toast.filesDeletedSuccessN", "{n} files deleted successfully!", { n: o }), "success") : j(I("toast.filesDeletedPartial", "{success} files deleted, {failed} failed.", {
				success: o,
				failed: s
			}), "warning");
		} catch (e) {
			j(I("toast.errorDeleting", "Error deleting file: {error}", { error: e?.message || String(e || "") }), "error");
		}
	})) : f.push($(I("ctx.delete", "Delete"), "pi pi-trash", ha("DELETE"), async () => {
		if (await Gi(1, e?.filename)) try {
			let t = await S(e);
			if (!t?.ok) {
				j(t?.error || I("toast.fileDeleteFailed"), "error");
				return;
			}
			if (e?.id) {
				let t = vi(n, [String(e.id)]);
				r && Array.isArray(t?.selectedIds) && (r.selectedAssetIds = t.selectedIds, r.activeAssetId = t.selectedIds[0] || "");
			} else qa(n);
			j(I("toast.fileDeletedSuccess"), "success");
		} catch (e) {
			j(I("toast.errorDeleting", "Error deleting file: {error}", { error: e?.message || String(e || "") }), "error");
		}
	}, { disabled: !(e?.id || Fa(e)) })), f;
}
function bo(e, t, n, r) {
	n && $t({
		x: e,
		y: t,
		asset: n,
		onChanged: r
	});
}
function xo(e, t, n) {
	let r = Array.isArray(n) ? n.filter(Boolean) : [];
	r.length < 2 || $t({
		x: e,
		y: t,
		assets: r
	});
}
function So({ gridContainer: e, getState: t = () => ({}) } = {}) {
	if (!e) return;
	if (e._mjrGridContextMenuBound && typeof e._mjrGridContextMenuUnbind == "function") return e._mjrGridContextMenuUnbind;
	let n = async (n) => {
		let r = (() => {
			try {
				return t?.() || {};
			} catch {
				return {};
			}
		})(), i = Lt(n.target, ".mjr-asset-card");
		if (!i) {
			if (!Xa(r)) return;
			let t = String(e?.dataset?.mjrScope || "").toLowerCase(), i = String(e?.dataset?.mjrSubfolder || "").trim(), a = (t === "input" || t === "output") && Za();
			if (!i && !a) return;
			n.preventDefault(), n.stopPropagation(), qt({
				x: n.clientX,
				y: n.clientY,
				items: _o({
					currentPath: i,
					gridContainer: e
				})
			});
			return;
		}
		n.preventDefault(), n.stopPropagation();
		let a = i._mjrAsset;
		if (!a) return;
		let o = mo(e), s = $a(a) ? vo({
			asset: a,
			gridContainer: e,
			panelState: r
		}) : yo({
			asset: a,
			card: i,
			gridContainer: e,
			panelState: r,
			pointerX: n.clientX,
			pointerY: n.clientY,
			selection: o
		});
		qt({
			x: n.clientX,
			y: n.clientY,
			items: s
		});
	};
	try {
		e.addEventListener("contextmenu", n);
	} catch (e) {
		console.error("[GridContextMenu] Failed to bind:", e);
	}
	e._mjrGridContextMenuBound = !0;
	let r = () => {
		try {
			e.removeEventListener("contextmenu", n);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrGridContextMenuBound = !1;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrGridContextMenuUnbind = null;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			ba();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			en();
		} catch (e) {
			console.debug?.(e);
		}
	};
	return e._mjrGridContextMenuUnbind = r, r;
}
// ui/features/panel/controllers/ratingHotkeysController.ts
var Co = Ft;
function wo(e) {
	let t = String(e ?? "");
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(t);
	} catch (e) {
		console.debug?.(e);
	}
	return t.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function To(e, t = null) {
	if (!e) return [];
	try {
		let t = Array.from(yt(e));
		if (t.length) return t;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = t?.closest?.(".mjr-asset-card"), r = n?._mjrAsset?.id ?? n?.dataset?.mjrAssetId;
		if (n && e.contains(n) && r != null) return [String(r)];
	} catch (e) {
		console.debug?.(e);
	}
	return [];
}
function Eo(e, t) {
	try {
		return e?.querySelector?.(`.mjr-asset-card[data-mjr-asset-id="${wo(t)}"]`);
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function Do(e, t, n) {
	if (!e) return;
	let r = e._mjrAsset;
	r && (r.rating = n);
	try {
		let r = e.querySelector(".mjr-thumb");
		if (!r) return;
		let i = e.querySelector(".mjr-rating-badge"), a = t ? t(n || 0) : null;
		i && a ? i.replaceWith(a) : i && !a ? i.remove() : !i && a && r.appendChild(a);
	} catch (e) {
		console.debug?.(e);
	}
}
async function Oo(e, t, n = 5) {
	let r = Math.max(1, Number(n) || 1), i = 0, a = [], o = async () => {
		for (; i < e.length;) {
			let n = i;
			i += 1;
			try {
				await t(e[n], n);
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	for (let t = 0; t < Math.min(r, e.length); t += 1) a.push(o());
	await Promise.all(a);
}
function ko({ gridContainer: e, createRatingBadge: t } = {}) {
	let n = !1, r = null, i = null, a = async (e, t) => {
		if (e != null) {
			try {
				let n = await tt(e, t);
				if (!n?.ok) {
					j(n?.error || I("toast.ratingUpdateFailed"), "error");
					return;
				}
				j(I("toast.ratingSetN", { n: t }), "success", 1500);
			} catch {
				j(I("toast.ratingUpdateError"), "error");
				return;
			}
			try {
				window.dispatchEvent(new CustomEvent(Co, { detail: {
					assetId: String(e),
					rating: t
				} }));
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	return {
		bind: () => {
			if (!n && e) {
				n = !0, mt(!0), r = async (t) => {
					if (vt() || gt().scope === "viewer" || t.defaultPrevented) return;
					let n = (e) => !!(e?.isContentEditable || e?.closest?.("input, textarea, select, [contenteditable]:not([contenteditable='false'])"));
					if (t.isComposing || n(t.target) || n(document.activeElement)) return;
					let r = String(t.key || "");
					if (r !== "0" && r !== "1" && r !== "2" && r !== "3" && r !== "4" && r !== "5" || document.querySelector(".mjr-studio")) return;
					let i = e.contains(t.target) || e === t.target, o = !!t.target?.closest?.(".mjr-mfv"), s = !!document.querySelector(".mjr-mfv.is-visible");
					if (!i && !o && !s) return;
					let c = r === "0" ? 0 : Number(r);
					if (!Number.isFinite(c)) return;
					let l = To(e, t.target);
					l.length && (t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation?.(), l.length >= 2 ? await aa(l, c) : await Oo(l, (e) => a(e, c), 5));
				}, i = (n) => {
					let r = n?.detail || {}, i = r.assetId ?? r.id ?? null, a = Number(r.rating);
					if (!i || !Number.isFinite(a)) return;
					let o = Eo(e, i);
					o && Do(o, t, a);
				};
				try {
					window.addEventListener("keydown", r, { capture: !0 });
				} catch (e) {
					console.debug?.(e);
				}
				try {
					window.addEventListener(Co, i);
				} catch (e) {
					console.debug?.(e);
				}
			}
		},
		dispose: () => {
			if (n) {
				n = !1, mt(!1);
				try {
					window.removeEventListener("keydown", r, { capture: !0 });
				} catch (e) {
					console.debug?.(e);
				}
				try {
					window.removeEventListener(Co, i);
				} catch (e) {
					console.debug?.(e);
				}
				r = null, i = null;
			}
		}
	};
}
// ui/features/grid/StackGroupCards.ts
function Ao(e) {
	if (!e || e.dataset?.mjrOverlayButtonBound === "1") return e;
	try {
		e.dataset.mjrOverlayButtonBound = "1";
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.draggable = !1;
	} catch (e) {
		console.debug?.(e);
	}
	let t = (e) => {
		e.stopPropagation();
	}, n = (e) => {
		e.stopPropagation(), e.preventDefault();
	};
	return e.addEventListener("pointerdown", t), e.addEventListener("mousedown", n), e.addEventListener("touchstart", t, { passive: !0 }), e.addEventListener("dblclick", t), e.addEventListener("keydown", t), e.addEventListener("dragstart", n), e;
}
function jo(e, t, n = null, r = "mjr-stack-group-button-count") {
	e.textContent = "";
	let i = document.createElement("span");
	if (i.className = t, e.appendChild(i), n != null) {
		let t = document.createElement("span");
		t.className = r, t.textContent = String(n), e.appendChild(t);
	}
}
function Mo(e) {
	return String(e?.dataset?.mjrGroupStacks || "") === "1";
}
function No(e) {
	let t = String(e?.stack_id || "").trim();
	return t ? `stack:${t}` : "";
}
function Po(e, t, n) {
	return Mo(e) && No(t) || n;
}
function Fo(e) {
	try {
		e._mjrStackMembersCache?.clear?.();
	} catch (e) {
		console.debug?.(e);
	}
}
function Io(e, t, n) {
	if (!t || !n || t._mjrIsVue) return;
	let r = !!n._mjrDupStack, i = Number(n._mjrDupCount || 0) || 0;
	if (!r || i < 2) {
		let e = t.querySelector(".mjr-dup-stack-button");
		e && e.remove(), delete t.dataset.mjrDupStacked, delete t.dataset.mjrDupCount;
		return;
	}
	t.dataset.mjrDupStacked = "true", t.dataset.mjrDupCount = String(i);
	let a = t.querySelector(".mjr-dup-stack-button");
	a || (a = document.createElement("button"), a.type = "button", a.className = "mjr-dup-stack-button", a.setAttribute("aria-label", "Show all duplicates"), Ao(a), a.addEventListener("click", (e) => {
		if (e.preventDefault(), e.stopPropagation(), a.dataset?.mjrStackOpening !== "1") try {
			a.dataset.mjrStackOpening = "1", a.disabled = !0;
			let e = a?._mjrGridContainer, t = a?._mjrAsset;
			if (!e || !t) return;
			let n = Array.isArray(t._mjrDupMembers) ? t._mjrDupMembers : [t], r = n.length;
			e.dispatchEvent(new CustomEvent(B.OPEN_STACK_GROUP, {
				bubbles: !0,
				detail: {
					asset: t,
					members: n,
					title: `Duplicates - ${r} copies`,
					isDupGroup: !0
				}
			}));
		} catch (e) {
			console.debug?.(e);
		} finally {
			try {
				delete a.dataset.mjrStackOpening, a.disabled = !1;
			} catch (e) {
				console.debug?.(e);
			}
		}
	}), t.appendChild(a)), a._mjrGridContainer = e, a._mjrAsset = n;
	let o = `${i} duplicate${i > 1 ? "s" : ""}`;
	a.title = `${o} - click to compare all copies`, jo(a, "pi pi-copy", i, "mjr-dup-stack-count");
}
// ui/features/dnd/utils/log.ts
var Lo = () => {
	try {
		return !!window?.MJR_DND_DEBUG;
	} catch {
		return !1;
	}
}, Ro = (...e) => {
	Lo() && console.debug("[Majoor.DnD]", ...e);
}, zo = (e, { buildCustomViewURL: t, buildViewURL: n }) => {
	let r = String(e?.type || "output").toLowerCase();
	return r === "custom" ? t(e?.filename || "", e?.subfolder || "", l(e)) : r === "input" ? n(e?.filename || "", e?.subfolder || "", "input") : r === "temp" ? n(e?.filename || "", e?.subfolder || "", "temp") : n(e?.filename || "", e?.subfolder || "", "output");
}, Bo = (e) => {
	if (!e || typeof e != "object") return null;
	let t = String(e.filename || "").trim();
	if (!t || t.includes("/") || t.includes("\\") || t.includes("\0")) return null;
	let n = String(e.subfolder || "").replace(/\x00/g, "").split(/[\\/]/).filter((e) => e !== ".." && e !== ".").join("/").replace(/^\/+/, ""), r = String(e.type || "output").toLowerCase(), i = r === "input" || r === "temp" || r === "custom" ? r : "output", a = e.root_id == null ? void 0 : String(e.root_id).trim(), o = e.kind == null ? void 0 : String(e.kind).toLowerCase(), s = e.filepath == null ? void 0 : String(e.filepath).replace(/\x00/g, "").trim();
	return {
		filename: t,
		subfolder: n,
		type: i,
		root_id: a || void 0,
		kind: o || void 0,
		filepath: o === "workflow" && s ? s : void 0
	};
}, Vo = Bo, Ho = (e, t) => {
	let n = e?.dataTransfer?.getData?.(t);
	if (!n) return null;
	try {
		return Bo(JSON.parse(n));
	} catch {
		return null;
	}
}, Uo = /* @__PURE__ */ new WeakMap(), Wo = !1;
function Go(e) {
	return e && Uo.get(e) || null;
}
function Ko(e, t) {
	return e ? typeof t == "function" ? (Uo.set(e, t), t) : (Uo.delete(e), null) : null;
}
function qo(e) {
	e && Uo.delete(e);
}
function Jo() {
	Wo = !0;
}
function Yo() {
	return Wo ? (Wo = !1, !0) : !1;
}
function Xo() {
	Wo = !1;
}
// ui/features/dnd/out/DragOut.ts
var Zo = (e) => {
	try {
		return new URL(String(e || ""), window.location.href).href;
	} catch {
		return String(e || "");
	}
}, Qo = () => o("mjr_", 24), $o = (e) => {
	let t = e && typeof e == "object" ? e : null;
	if (!t) return null;
	let n = t.filename || t.name;
	return n ? {
		filename: n,
		subfolder: t.subfolder || "",
		type: String(t.type || "output").toLowerCase(),
		root_id: l(t) || void 0
	} : null;
}, es = (e, t) => {
	let n = [];
	if (!e || !t) return n;
	let r = t?.dataset?.mjrAssetId ? String(t.dataset.mjrAssetId) : "";
	try {
		let t = typeof e?._mjrGetSelectedAssets == "function" ? e._mjrGetSelectedAssets() : [];
		if (Array.isArray(t) && t.length) {
			let e = t.filter((e) => e && typeof e == "object");
			if (e.length && r && e.some((e) => String(e?.id || "") === r)) return e;
		}
	} catch (e) {
		console.debug?.(e);
	}
	let i = [];
	try {
		let t = e.dataset?.mjrSelectedAssetIds;
		if (t) {
			let e = JSON.parse(t);
			Array.isArray(e) && (i = e.map(String).filter(Boolean));
		}
	} catch (e) {
		console.debug?.(e);
	}
	if (i.length) try {
		if (!r || !i.includes(r)) return n;
		let t = typeof e?._mjrGetAssets == "function" ? e._mjrGetAssets() : [];
		for (let e of t || []) {
			let t = String(e?.id || "");
			t && i.includes(t) && n.push(e);
		}
		if (n.length) return n;
	} catch (e) {
		console.debug?.(e);
	}
	let a;
	try {
		a = Array.from(e.querySelectorAll(".mjr-asset-card.is-selected")) || [];
	} catch {
		a = [];
	}
	try {
		if (!a.includes(t)) return n;
	} catch {
		return n;
	}
	for (let e of a) {
		let t = e?._mjrAsset;
		t && typeof t == "object" && n.push(t);
	}
	return n;
}, ts = (e) => {
	if (!e || typeof e != "object") return "";
	let t = e.filepath || e.path || e?.file_info?.filepath || "";
	return t ? String(t) : "";
}, ns = ({ dt: e, asset: t, containerEl: n, card: r, viewUrl: i, stripMetadata: a = !1 }) => {
	if (!e || !t) return;
	let o = es(n, r);
	if (Array.isArray(o) && o.length > 1) {
		let t = o.map($o).filter(Boolean);
		if (t.length > 1) {
			let n = "";
			try {
				n = Qo();
			} catch (e) {
				console.warn("[DragOut] failed to create secure batch token", e);
			}
			if (n) {
				try {
					it(L.BATCH_ZIP_CREATE, {
						token: n,
						items: t,
						strip_metadata: !!a
					}).catch(() => {});
				} catch (e) {
					console.debug?.(e);
				}
				let r = Zo(de(n)), i = a ? `Majoor_Clean_Batch_${t.length}.zip` : `Majoor_Batch_${t.length}.zip`;
				try {
					e.setData("text/uri-list", r), e.setData("DownloadURL", `application/zip:${i}:${r}`), e.effectAllowed = "copyMove";
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
		}
	}
	let s = t.filename || t.name;
	if (!s) return;
	let c = a ? ts(t) : "", l = Zo((c ? he(c) : "") || i), u = Kt(s);
	try {
		e.setData("text/uri-list", l), e.setData("DownloadURL", `${u}:${s}:${l}`), e.effectAllowed = "copyMove";
	} catch (e) {
		console.debug?.(e);
	}
}, rs = (e, { asset: t, containerEl: n, card: r }) => {
	if (e && t) try {
		let t = e?.dataTransfer?.dropEffect;
		!t || t === "none" || Yo();
		return;
	} catch (e) {
		console.debug?.(e);
	}
}, is = () => {
	let e = f();
	return e && typeof e == "object" ? e : null;
}, as = (e) => zo(e, {
	buildCustomViewURL: We,
	buildViewURL: se
}), os = !1, ss = !1, cs = (e) => {
	try {
		return !!e?.closest?.("input, textarea, select, [contenteditable='true']");
	} catch {
		return !1;
	}
}, ls = () => os === !0, us = () => ss === !0, ds = (e) => [
	String(e?.type || "output"),
	String(e?.filename || ""),
	String(e?.subfolder || ""),
	String(l(e) || "")
].join("\n"), fs = (e, t) => {
	if (String(e?.type || e?.file_info?.type || "").toLowerCase() === "custom") return null;
	let n = E(String(e?.filepath || e?.path || e?.fullpath || e?.full_path || e?.file_info?.filepath || e?.file_info?.path || "")).trim();
	if (!n || !t) return null;
	let r = n.toLowerCase(), i = t.toLowerCase();
	for (let e of [
		{
			marker: "/output/",
			type: "output"
		},
		{
			marker: "/input/",
			type: "input"
		},
		{
			marker: "/temp/",
			type: "temp"
		}
	]) {
		let t = r.lastIndexOf(e.marker);
		if (t < 0) continue;
		let a = n.slice(t + e.marker.length), o = a.toLowerCase();
		if (o !== i && !o.endsWith(`/${i}`)) continue;
		let s = a.lastIndexOf("/");
		return {
			type: e.type,
			subfolder: s > 0 ? a.slice(0, s) : ""
		};
	}
	return null;
}, ps = (e) => {
	if (!e || typeof e != "object") return null;
	let t = String(e.filename || "").trim();
	if (!t) return null;
	let n = fs(e, t);
	return {
		filename: t,
		subfolder: n?.subfolder ?? e.subfolder ?? "",
		type: n?.type ?? String(e.type || "output").toLowerCase(),
		root_id: l(e) || void 0,
		kind: String(e.kind || "").toLowerCase(),
		filepath: String(e.filepath || e.path || e?.file_info?.filepath || "").trim() || void 0
	};
}, ms = (e, t, n) => {
	if (!e || !t || n == null) return !1;
	let r = String(n);
	try {
		if (typeof e.setData == "function") return e.setData(t, r), !0;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (typeof e.items?.add == "function") return e.items.add(r, t), !0;
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}, hs = ({ dt: e, asset: t, payload: n, viewUrl: r }) => {
	if (!e || !t || !n) return;
	let i = String(n.kind || "").toLowerCase() === "model3d" ? "3D" : n.kind, a = {
		id: t.id == null ? ds(n) : String(t.id),
		name: t.filename || n.filename,
		display_name: t.filename || n.filename,
		filename: n.filename,
		subfolder: n.subfolder || "",
		type: n.type || "output",
		kind: i || void 0,
		preview_url: r || void 0,
		thumbnail_url: t.thumbnail_url || t.thumbnailUrl || t.preview_url || void 0,
		user_metadata: {
			filename: n.filename,
			subfolder: n.subfolder || "",
			type: n.type || "output"
		},
		tags: Array.isArray(t.tags) ? t.tags : []
	};
	ms(e, an, JSON.stringify(a)), r && ms(e, "text/uri-list", r);
}, gs = (e) => {
	let t = e && typeof e == "object" ? e : null;
	if (!t) return [];
	try {
		let e = window?.__MJR_LAST_SELECTION_GRID__, n = typeof e?._mjrGetSelectedAssets == "function" ? e._mjrGetSelectedAssets() : [];
		if (Array.isArray(n) && n.length > 1) {
			let e = n.map(ps).filter(kn), r = ds(t);
			if (e.some((e) => ds(e) === r)) return e;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return [t];
}, _s = (e, t) => {
	try {
		let n = typeof e?._mjrGetSelectedAssets == "function" ? e._mjrGetSelectedAssets() : [];
		if (!Array.isArray(n) || n.length <= 1) return [];
		let r = n.map(ps).filter(kn), i = ds(t);
		return r.some((e) => ds(e) === i) ? r : [];
	} catch (e) {
		return console.debug?.(e), [];
	}
}, vs = (e, t) => {
	try {
		let t = e?.dataTransfer?.getData?.("application/x-mjr-assets") || "";
		if (t) {
			let e = JSON.parse(t), n = (Array.isArray(e?.items) ? e.items : Array.isArray(e) ? e : []).map(Vo).filter(kn);
			if (n.length) return n;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return gs(t);
}, ys = async (e) => {
	let t = Array.isArray(e) ? e.filter(Boolean) : [];
	return t.length ? (await Promise.all(t.map(async (e) => {
		let t = (await Wn({
			post: it,
			endpoint: L.STAGE_TO_INPUT,
			payload: e,
			index: !1
		}))?.relativePath;
		return t ? {
			payload: e,
			relativePath: t,
			droppedExt: String(e?.filename || "").split(".").pop() || ""
		} : null;
	}))).filter(Boolean) : [];
}, bs = /* @__PURE__ */ new Map(), xs = 6e4, Ss = 20, Cs = 5242880, ws = 5e3, Ts = 2e4, Es = 256, Ds = 5e5, Os = /[\u0000-\u001f\u007f]/, ks = /\u0000/, As = (e) => Os.test(String(e || "")), js = (e) => ks.test(String(e || "")), Ms = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Number(e.id);
	if (!Number.isFinite(t)) return !1;
	let n = e.type == null ? "" : String(e.type);
	if (n && (n.length > Es || As(n))) return !1;
	let r = e.widgets_values;
	if (Array.isArray(r)) {
		for (let e of r) if (typeof e == "string" && (e.length > Ds || js(e))) return !1;
	}
	return !0;
}, Ns = (e) => {
	if (Array.isArray(e)) return e.length >= 4;
	if (e && typeof e == "object") {
		let t = Number(e.id);
		return !!Number.isFinite(t);
	}
	return !1;
}, Ps = (e) => {
	if (!e || typeof e != "object" || !Array.isArray(e.nodes) || !Array.isArray(e.links) || e.nodes.length > ws || e.links.length > Ts || !e.nodes.every(Ms) || !e.links.every(Ns)) return !1;
	try {
		let t = JSON.stringify(e).length;
		if (!Number.isFinite(t) || t <= 0 || t > Cs) return !1;
	} catch {
		return !1;
	}
	return !0;
}, Fs = () => {
	let e = Date.now();
	for (let [t, n] of bs.entries()) e - (n?.at || 0) > xs && bs.delete(t);
	bs.size > Ss && Array.from(bs.entries()).sort((e, t) => (e[1]?.at || 0) - (t[1]?.at || 0)).slice(0, bs.size - Ss).forEach(([e]) => bs.delete(e));
}, Is = async (e, t = null) => {
	let n = e && typeof e == "object" ? e : null, r = l(n), i = is(), a = n?.filename ? `${n.type || "output"}:${n.filename}:${n.subfolder || ""}:${r}` : t ? `path:${t}` : null;
	if (a) {
		let e = bs.get(a);
		if (e && Date.now() - (e.at || 0) < xs) {
			if (e.workflow && Ps(e.workflow)) try {
				if (typeof i?.loadGraphData == "function") return i.loadGraphData(e.workflow), !0;
				if (typeof i?.canvas?.graph?.configure == "function") {
					i.canvas.graph.configure(e.workflow);
					try {
						i.canvas.setDirty?.(!0, !0);
					} catch (e) {
						console.debug?.(e);
					}
					return !0;
				}
				if (typeof i?.graph?.configure == "function") return i.graph.configure(e.workflow), !0;
			} catch (e) {
				console.debug?.(e);
			}
			return !1;
		}
	}
	try {
		let e = null, o = null;
		if (String(n?.kind || "").toLowerCase() === "workflow" && n?.filepath) {
			let e = await me(String(n.filepath), { timeoutMs: 3e4 });
			o = e?.ok && (e?.data?.workflow || e?.workflow) || null;
		} else if (n?.filename) {
			let t = `${L.WORKFLOW_QUICK}?type=${encodeURIComponent(n.type || "output")}&filename=${encodeURIComponent(n.filename)}&subfolder=${encodeURIComponent(n.subfolder || "")}` + (r ? `&root_id=${encodeURIComponent(r)}` : ""), i = await ae(t);
			i?.ok && i.workflow && (o = i.workflow), o || (e = `${L.METADATA}?workflow_only=1&type=${encodeURIComponent(n.type || "output")}&filename=${encodeURIComponent(n.filename)}&subfolder=${encodeURIComponent(n.subfolder || "")}&root_id=${encodeURIComponent(r)}`);
		} else t && (e = `${L.METADATA}?workflow_only=1&path=${encodeURIComponent(String(t))}`);
		if (!o && e) {
			let t = await ae(e);
			if (!t?.ok || !t.data) return !1;
			o = t.data?.workflow;
		}
		if (!Ps(o)) return !1;
		if (a && (bs.set(a, {
			workflow: o,
			at: Date.now()
		}), Fs()), typeof i?.loadGraphData == "function") return i.loadGraphData(o), !0;
		if (typeof i?.canvas?.graph?.configure == "function") {
			i.canvas.graph.configure(o);
			try {
				i.canvas.setDirty?.(!0, !0);
			} catch (e) {
				console.debug?.(e);
			}
			return !0;
		}
		if (typeof i?.graph?.configure == "function") return i.graph.configure(o), !0;
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
};
function Ls(e) {
	return (t) => {
		let n = t?.dataTransfer;
		if (!n) return;
		let r = (t?.target)?.closest?.(".mjr-asset-card");
		if (!r) return;
		let i = r._mjrAsset;
		if (!i || typeof i != "object") return;
		let a = String(i?.kind || "").toLowerCase(), o = fs(i, String(i.filename || "")), s = o?.type ?? String(i?.type || "output").toLowerCase(), c = {
			filename: i.filename,
			subfolder: o?.subfolder ?? i.subfolder ?? "",
			type: s,
			root_id: l(i) || void 0,
			kind: a,
			filepath: String(i.filepath || i.path || i?.file_info?.filepath || "").trim() || void 0
		};
		try {
			let t = ls();
			ms(n, on, JSON.stringify(c));
			let o = _s(e, c);
			o.length > 1 && ms(n, cn, JSON.stringify({ items: o })), ms(n, "text/plain", String(i.filename || ""));
			let s = a === "workflow" ? "" : as(c);
			hs({
				dt: n,
				asset: i,
				payload: c,
				viewUrl: s
			}), ns({
				dt: n,
				asset: i,
				containerEl: e,
				card: r,
				viewUrl: s,
				stripMetadata: t
			});
		} catch (e) {
			console.debug?.(e);
		}
		try {
			r.addEventListener("dragend", (t) => {
				rs(t, {
					asset: i,
					containerEl: e,
					card: r
				});
			}, { once: !0 });
		} catch (e) {
			console.debug?.(e);
		}
		let u = r.querySelector("img") || r.querySelector("video") || r.querySelector("canvas");
		if (u && u instanceof HTMLElement) try {
			n.setDragImage(u, 10, 10);
		} catch (e) {
			console.debug?.(e);
		}
	};
}
var Rs = (e) => {
	if (!e) return () => {};
	let t = Go(e);
	if (typeof t == "function") return t;
	let n = Ls(e);
	return e.addEventListener("dragstart", n, !0), Ko(e, () => {
		try {
			e.removeEventListener("dragstart", n, !0);
		} catch (e) {
			console.debug?.(e);
		}
		qo(e);
	});
}, zs = null, Bs = 0;
function Vs() {
	let e = (e) => {
		if (cs(e?.target)) return;
		let t = String(e?.key || "").toLowerCase();
		t === "s" ? os = !0 : t === "l" && (ss = !0);
	}, t = (e) => {
		let t = String(e?.key || "").toLowerCase();
		t === "s" ? os = !1 : t === "l" && (ss = !1);
	}, n = () => {
		os = !1, ss = !1;
	}, r = /* @__PURE__ */ new Set([
		"mp3",
		"wav",
		"ogg",
		"flac",
		"m4a",
		"aac",
		"opus"
	]), i = /* @__PURE__ */ new Set([
		"mp4",
		"webm",
		"mkv",
		"avi",
		"mov",
		"m4v",
		"flv",
		"wmv"
	]), a = (e, t) => String(e?.kind || "").toLowerCase() === "video" || i.has(String(t || "").toLowerCase()), o = (e, t, n, r) => {
		let i = () => {
			let i = Number(n?.duration) || 0;
			if (!Number.isFinite(i) || i <= 0) return;
			let a = Math.max(1, Math.ceil(i * r));
			t.videoDurationFrames = a, t.length = a;
			try {
				e.retakeMode || e.growTimelineIfNeeded?.(t.start + t.length), e.commitChanges?.(!0), e.render?.();
			} catch (e) {
				console.debug?.(e);
			}
		}, a = () => {
			try {
				let r = Math.max(1, Number(n?.videoWidth) || 512), i = Math.max(1, Number(n?.videoHeight) || 512), a = document.createElement("canvas");
				a.width = Math.min(r, 512), a.height = Math.max(1, Math.round(i / r * a.width));
				let o = a.getContext("2d");
				if (!o) return;
				o.drawImage(n, 0, 0, a.width, a.height);
				let s = a.toDataURL("image/jpeg");
				if (!s) return;
				t.imageB64 = s;
				let c = new Image();
				c.onload = () => {
					t.imgObj = c;
					try {
						e.render?.();
					} catch (e) {
						console.debug?.(e);
					}
				}, c.src = s;
			} catch (e) {
				console.debug?.(e);
			}
		};
		n.addEventListener?.("loadedmetadata", i, { once: !0 }), n.addEventListener?.("loadeddata", () => {
			i();
			try {
				let e = Number(n?.duration) || 0;
				e > 0 && Number(n.currentTime || 0) < .001 && (n.currentTime = Math.min(e - .001, .01));
			} catch (e) {
				console.debug?.(e);
			}
			a();
			try {
				e._ensureThumbnails?.(t);
			} catch (e) {
				console.debug?.(e);
			}
		}, { once: !0 }), n.addEventListener?.("seeked", a, { once: !0 });
	}, s = async (e, t, n) => {
		let i = null;
		if (e._ghostSegmentId && e._previewSegments) {
			let t = e._previewSegments.find((t) => t.id === e._ghostSegmentId);
			t && (i = t.resolvedStart === void 0 ? t.start : t.resolvedStart);
		}
		e._ghostSegmentId = null, e._ghostTrack = null, e._ghostInitialTimeline = null, e._previewSegments = null, e.render?.();
		let s = String(n || "").toLowerCase(), c = r.has(s), l = await Wn({
			post: it,
			endpoint: L.STAGE_TO_INPUT,
			payload: t,
			index: !1
		});
		if (!l?.name) {
			j(`Failed to stage: "${t?.filename}"`, "error");
			return;
		}
		let { name: u, subfolder: d = "" } = l, f = d ? `${d}/${u}` : u, p = `/view?filename=${encodeURIComponent(u)}&type=input&subfolder=${encodeURIComponent(d)}`;
		if (c) {
			try {
				let t = await ce(p);
				if (!t.ok) throw Error(`HTTP ${t.status}`);
				let n = await t.arrayBuffer(), r = await new (window.AudioContext || window.webkitAudioContext)().decodeAudioData(n), a = typeof e.getFrameRate == "function" ? e.getFrameRate() : 25, o = Math.max(1, Math.ceil(r.duration * a)), s = r.getChannelData(0), c = Math.max(1, Math.floor(s.length / 200)), l = [];
				for (let e = 0; e < 200; e++) {
					let t = 0;
					for (let n = 0; n < c; n++) {
						let r = Math.abs(s[e * c + n] || 0);
						r > t && (t = r);
					}
					l.push(t);
				}
				let d = i ?? 0;
				if (i === null) {
					let t = Array.isArray(e.timeline?.audioSegments) ? [...e.timeline.audioSegments] : [];
					t.sort((e, t) => e.start - t.start);
					for (let e of t) {
						if (d + o <= e.start) break;
						d = Math.max(d, e.start + e.length);
					}
				}
				let m = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), h = {
					id: m,
					type: "audio",
					start: d,
					length: o,
					trimStart: 0,
					audioDurationFrames: o,
					audioFile: f,
					fileName: u,
					waveformPeaks: l
				};
				if (!e.timeline?.audioSegments) {
					Ro("ltxdirector inject: no audioSegments", {});
					return;
				}
				e.timeline.audioSegments.push(h), e.timeline.audioSegments.sort((e, t) => e.start - t.start), e.selectionType = "audio", e.selectedIndex = e.timeline.audioSegments.findIndex((e) => e.id === m), e.updateUIFromSelection?.(), e.commitChanges?.(!0), e.render?.(), j(`Added audio to LTX Director: ${u}`, "success", 3e3), Ro("drop ltxdirector inject audio", {
					file: u,
					start: d
				});
			} catch (e) {
				console.error("[Majoor] LTX Director audio inject failed", e), j(`Audio decode failed for: ${u}`, "error");
			}
			return;
		}
		let m = typeof e.getFrameRate == "function" ? e.getFrameRate() : 25, h = a(t, s), g = m, _ = i ?? 0;
		if (i === null) {
			let t = Array.isArray(e.timeline?.segments) ? [...e.timeline.segments] : [];
			t.sort((e, t) => e.start - t.start);
			for (let e of t) {
				if (_ + g <= e.start) break;
				_ = Math.max(_, e.start + e.length);
			}
		}
		let v = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), y;
		if (h) {
			let t = document.createElement("video");
			t.crossOrigin = "Anonymous", t.preload = "auto", t.muted = !0, t.playsInline = !0, t.src = p, y = {
				id: `${v}_v`,
				start: _,
				length: g,
				trimStart: 0,
				prompt: "",
				type: "video",
				videoDurationFrames: g,
				imageFile: f,
				fileName: u,
				videoEl: t
			}, o(e, y, t, m);
		} else y = {
			id: v,
			start: _,
			length: g,
			prompt: "",
			type: "image",
			imageFile: f,
			imageB64: p
		};
		if (!e.timeline?.segments) {
			Ro("ltxdirector inject: no timeline", {});
			return;
		}
		if (e.timeline.segments.push(y), e.timeline.segments.sort((e, t) => e.start - t.start), h) try {
			e.retakeMode || e.growTimelineIfNeeded?.(y.start + y.length), e._ensureThumbnails?.(y);
		} catch (e) {
			console.debug?.(e);
		}
		else {
			let t = new Image();
			t.onload = () => {
				y.imgObj = t, e.render?.();
			}, t.src = p;
		}
		let b = e.timeline.segments.findIndex((e) => e.id === v), x = h ? e.timeline.segments.findIndex((e) => e.id === y.id) : b;
		x >= 0 && (e.selectionType = "image", e.selectedIndex = x, e.updateUIFromSelection?.()), e.commitChanges?.(!0), e.render?.(), j(`Added ${h ? "video" : "image"} to LTX Director: ${u}`, "success", 3e3), Ro("drop ltxdirector inject", {
			file: u,
			start: _,
			ext: s,
			isVideo: h
		});
	};
	return {
		onKeyDown: e,
		onKeyUp: t,
		onWindowBlur: n,
		onDragOver: (e) => {
			let t = is();
			if (!Array.from(e?.dataTransfer?.types || []).includes("application/x-mjr-asset")) return;
			let n = Ho(e, on);
			if (!kn(n)) return;
			let r = sn(t, e.clientX, e.clientY), i = r ? Yt(t, r, e.clientX, e.clientY) : null, a = String(n?.filename || "").split(".").pop() || "", o = r && !i ? An(r, n, a) : null, s = r && !i && !o && !!r._timelineEditor;
			r && (i || o || s) ? (e.preventDefault(), s || (e.stopImmediatePropagation?.(), e.stopPropagation()), fn(t, r, Hn), e.dataTransfer.dropEffect = "copy", i ? Ro("dragover slot", {
				node: r?.title,
				slot: i.input?.name
			}) : s ? Ro("dragover ltxdirector", { node: r?.title }) : Ro("dragover widget", {
				node: r?.title,
				widget: o?.name
			})) : (Xt(t, Hn), Jt(t, e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy"));
		},
		onDrop: async (e) => {
			let t = is();
			if (!Array.from(e?.dataTransfer?.types || []).includes("application/x-mjr-asset")) return;
			try {
				if ((e?.target)?.closest?.(".mjr-folder-card")) return;
			} catch {}
			let n = Ho(e, on);
			if (!kn(n) || !Jt(t, e)) return;
			Jo();
			let r = us(), i = r ? vs(e, n) : [n], a = sn(t, e.clientX, e.clientY), o = a ? Yt(t, a, e.clientX, e.clientY) : null, c = String(n?.filename || "").split(".").pop() || "", l = a && !o ? An(a, n, c) : null;
			if (a && o) {
				e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation(), Xt(t, Hn);
				let r = await Vn({
					post: it,
					endpoint: L.STAGE_TO_INPUT,
					payload: n,
					index: !1
				});
				if (!r) return;
				if (Un({
					app: t,
					payload: n,
					relativePath: r,
					targetNode: a,
					inputSlotIndex: o.index,
					event: e
				})) {
					Ro("drop slot created and connected loader", {
						node: a?.title,
						slot: o.input?.name,
						value: r
					});
					return;
				}
				j(`Staged to input: ${r}`, "success", 4e3);
				return;
			}
			if (a && !o && !l && a._timelineEditor && !r) {
				e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation(), Xt(t, Hn), await s(a._timelineEditor, n, c);
				return;
			}
			if (!a || !l) {
				if (Xt(t, Hn), e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation(), r) {
					let r = await ys(i), a = xn({
						app: t,
						items: r,
						event: e
					});
					if (a > 0) {
						Ro("drop canvas created loaders", { count: a });
						return;
					}
					j(`Failed to load file: "${n?.filename}". Staging failed.`, "error");
					return;
				}
				if (String(n?.kind || "").toLowerCase() === "workflow") {
					if (await Is(n)) {
						Ro("drop canvas loaded workflow", { file: n?.filename });
						return;
					}
					j(`Failed to load workflow: "${n?.filename}".`, "error");
					return;
				}
				let o = !a && !r, s = Wn({
					post: it,
					endpoint: L.STAGE_TO_INPUT,
					payload: n,
					index: !1
				}), l = o ? Is(n) : Promise.resolve(!1), [u, d] = await Promise.all([l, s]);
				if (u) {
					Ro("drop canvas loaded workflow", { file: n?.filename });
					return;
				}
				let f = d?.relativePath;
				if (!f) {
					Ro("drop canvas stage failed"), j(`Failed to load file: "${n?.filename}". Staging failed.`, "error");
					return;
				}
				if (Ro("drop canvas staged", { value: f }), xn({
					app: t,
					items: [{
						payload: n,
						relativePath: f,
						droppedExt: c
					}],
					event: e
				})) {
					Ro("drop canvas created loader", { value: f });
					return;
				}
				j(`Staged to input: ${f}`, "success", 4e3);
				return;
			}
			e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation(), Xt(t, Hn);
			let u = await Vn({
				post: it,
				endpoint: L.STAGE_TO_INPUT,
				payload: n,
				index: !1
			});
			u && (dn(l, u), Hn(t), Ro("drop inject", {
				node: a?.title,
				widget: l?.name,
				value: u
			}));
		},
		onDragLeave: () => {
			let e = is();
			Xt(e, Hn), Ro("dragleave");
		}
	};
}
function Hs() {
	if (typeof window > "u" || !window?.addEventListener) return { dispose() {} };
	let { onKeyDown: e, onKeyUp: t, onWindowBlur: n, onDragOver: r, onDrop: i, onDragLeave: a } = Vs();
	return window.addEventListener("keydown", e, !0), window.addEventListener("keyup", t, !0), window.addEventListener("blur", n, !0), window.addEventListener("dragover", r, !0), window.addEventListener("drop", i, !0), window.addEventListener("dragleave", a, !0), { dispose: () => {
		try {
			window.removeEventListener("keydown", e, !0), window.removeEventListener("keyup", t, !0), window.removeEventListener("blur", n, !0), window.removeEventListener("dragover", r, !0), window.removeEventListener("drop", i, !0), window.removeEventListener("dragleave", a, !0);
		} catch (e) {
			console.debug?.(e);
		}
		os = !1, ss = !1;
		try {
			Xt(is(), Hn);
		} catch (e) {
			console.debug?.(e);
		}
	} };
}
function Us() {
	zs || (zs = Hs(), Bs = 0), Bs += 1;
	let e = !1;
	return ({ force: t = !1 } = {}) => {
		e || (e = !0, Ws({ force: t }));
	};
}
function Ws({ force: e = !1 } = {}) {
	if (!zs) Bs = 0, Xo();
	else if (!e && Bs > 1) --Bs;
	else {
		Bs = 0;
		try {
			zs.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		zs = null, Xo();
	}
}
// ui/vue/components/common/RatingBadge.vue?vue&type=script&setup=true&lang.ts
var Gs = ["title"], Ks = /* @__PURE__ */ tr({
	__name: "RatingBadge",
	props: { rating: {
		type: [Number, String],
		default: 0,
		validator: (e) => {
			let t = Number(e);
			return Number.isInteger(t) && t >= 0 && t <= 5;
		}
	} },
	setup(e) {
		let t = e, n = K(() => Math.max(0, Math.min(5, Number(t.rating) || 0))), r = K(() => n.value > 0), i = K(() => I("rating.title", "Rating: {n} star{n, plural, one {} other {s}}", { n: n.value }));
		return (e, t) => r.value ? (q(), Y("div", {
			key: 0,
			class: "mjr-rating-badge",
			title: i.value
		}, [(q(!0), Y(V, null, $n(n.value, (e) => (q(), Y("span", {
			key: e,
			style: fr({
				color: "var(--mjr-rating-color, var(--mjr-star-active, #FFD45A))",
				marginRight: e < n.value ? "2px" : "0"
			})
		}, " ★ ", 4))), 128))], 8, Gs)) : W("", !0);
	}
}), qs = ["title"], Js = /* @__PURE__ */ tr({
	__name: "TagsBadge",
	props: { tags: {
		type: [Array, String],
		default: () => []
	} },
	setup(e) {
		let t = e, n = K(() => {
			if (Array.isArray(t.tags)) return t.tags.map((e) => String(e ?? "").trim()).filter(Boolean).slice(0, 10);
			if (typeof t.tags == "string") {
				let e = t.tags.trim();
				if (!e) return [];
				try {
					let t = JSON.parse(e);
					if (Array.isArray(t)) return t.map((e) => String(e ?? "").trim()).filter(Boolean).slice(0, 10);
				} catch {
					return e.split(",").map((e) => e.trim()).filter(Boolean).slice(0, 10);
				}
			}
			return [];
		}), r = K(() => n.value.length > 0), i = K(() => I("tags.title", "Tags: {tags}", { tags: n.value.join(", ") })), a = K(() => {
			let e = n.value;
			return e.length <= 5 ? e.join(", ") : e.slice(0, 5).join(", ") + ` +${e.length - 5}`;
		});
		return (e, t) => r.value ? (q(), Y("div", {
			key: 0,
			class: "mjr-tags-badge",
			title: i.value,
			style: { color: "var(--mjr-tag-color, #90CAF9)" }
		}, J(a.value), 9, qs)) : W("", !0);
	}
}), Ys = ["title"], Xs = /* @__PURE__ */ tr({
	__name: "GenTimeBadge",
	props: { genTimeMs: { default: 0 } },
	setup(e) {
		let t = e, n = K(() => vn(t.genTimeMs)), r = K(() => n.value > 0), i = K(() => _n(n.value)), a = K(() => gn(n.value));
		return (e, t) => r.value ? (q(), Y("div", {
			key: 0,
			class: "mjr-gentime-badge",
			title: i.value.title,
			style: fr({ color: a.value })
		}, J(i.value.text), 13, Ys)) : W("", !0);
	}
}), Zs = {
	key: 0,
	class: "mjr-live-placeholder-wash",
	"aria-hidden": "true"
}, Qs = ["title", "aria-label"], $s = ["alt"], ec = { class: "mjr-workflow-thumb-title" }, tc = { class: "mjr-workflow-thumb-meta" }, nc = { key: 0 }, rc = { key: 1 }, ic = { key: 2 }, ac = {
	key: 3,
	class: "mjr-workflow-missing-chip"
}, oc = ["alt", "src"], sc = {
	key: 1,
	class: "mjr-media-error-placeholder"
}, cc = ["data-src", "poster"], lc = {
	key: 0,
	class: "mjr-thumb-media",
	draggable: !1,
	alt: ""
}, uc = { class: "mjr-audio-thumb-head" }, dc = { class: "mjr-audio-thumb-kind" }, fc = {
	class: "mjr-audio-thumb-waveform",
	"aria-hidden": "true"
}, pc = { class: "mjr-audio-thumb-meta" }, mc = { class: "mjr-audio-thumb-title" }, hc = { class: "mjr-audio-thumb-subtitle" }, gc = ["alt"], _c = {
	key: 1,
	class: "mjr-model3d-thumb-icon",
	style: {
		position: "absolute",
		inset: "0",
		display: "flex",
		"align-items": "center",
		"justify-content": "center",
		color: "rgba(255,255,255,0.7)"
	}
}, vc = [
	"data-mjr-ext",
	"data-mjr-badge-bg",
	"title"
], yc = ["title"], bc = {
	key: 7,
	class: "mjr-card-hover-info"
}, xc = {
	key: 0,
	class: "mjr-hover-prompt"
}, Sc = {
	key: 1,
	class: "mjr-hover-prompt mjr-hover-workflow-notes"
}, Cc = {
	key: 2,
	class: "mjr-hover-gentime"
}, wc = ["data-mjr-kind"], Tc = ["title"], Ec = {
	class: "mjr-card-meta-row",
	style: {
		"font-size": "0.85em",
		opacity: "0.7",
		"line-height": "1.4",
		"white-space": "nowrap",
		overflow: "hidden",
		"text-overflow": "ellipsis",
		"padding-right": "16px"
	}
}, Dc = ["title"], Oc = ["title"], kc = ["title"], Ac = {
	key: 0,
	class: "mjr-meta-separator",
	"aria-hidden": "true",
	style: {
		opacity: "0.55",
		margin: "0 3px"
	}
}, jc = ["title"], Mc = { class: "mjr-stack-group-button-count" }, Nc = { class: "mjr-dup-stack-count" }, Pc = /* @__PURE__ */ tr({
	__name: "AssetCardInner",
	props: { asset: {} },
	emits: ["workflow-action"],
	setup(e, { emit: t }) {
		function n(e) {
			let t = 2166136261, n = String(e || "");
			for (let e = 0; e < n.length; e += 1) t ^= n.charCodeAt(e), t = Math.imul(t, 16777619);
			return t >>> 0;
		}
		function r(e, t = 34) {
			let r = n(e) || 1, i = [];
			for (let e = 0; e < t; e += 1) {
				r = Math.imul(r ^ r >>> 15, 2246822519) >>> 0;
				let n = Math.sin(e / Math.max(1, t - 1) * Math.PI), a = r % 1e3 / 1e3, o = Math.round(18 + n * 54 + a * 26);
				i.push({
					height: Math.max(14, Math.min(92, o)),
					opacity: (.48 + a * .42).toFixed(2)
				});
			}
			return i;
		}
		async function i(e, t = {}) {
			if (!e) return null;
			try {
				return Fn.hasError(e) ? null : await Fn.acquireUrl(e, t) || null;
			} catch {
				return null;
			}
		}
		function a() {
			return new Promise((e) => setTimeout(e, 120));
		}
		async function o(e) {
			if (e) try {
				let t = String(e.dataset?.src || "").trim();
				if (!t || e.getAttribute("src")) return;
				let n = (Number(e._mjrVideoLoadRequestId || 0) || 0) + 1;
				if (e._mjrVideoLoadRequestId = n, Fn.hasError(t)) {
					e.src = t, e._mjrSourceKey = t;
					return;
				}
				let r = await Fn.acquireUrl(t);
				if (e._mjrVideoLoadRequestId !== n || !e.isConnected) {
					r && Fn.releaseUrl(t);
					return;
				}
				r ? (e.src = r, e._mjrCachedSrc = t, e._mjrSourceKey = t) : (e.src = t, e._mjrSourceKey = t), e.load?.();
			} catch (t) {
				console.debug?.(t);
				try {
					let t = String(e.dataset?.src || "").trim();
					t && !e.getAttribute("src") && (e.src = t, e._mjrSourceKey = t, e.load?.());
				} catch {}
			}
		}
		function s(e) {
			if (e) {
				try {
					e._mjrVideoLoadRequestId = (Number(e._mjrVideoLoadRequestId || 0) || 0) + 1, e.pause?.();
				} catch (e) {
					console.debug?.(e);
				}
				try {
					let t = String(e._mjrCachedSrc || "").trim();
					t && Fn.releaseUrl(t), e._mjrCachedSrc = "", e._mjrSourceKey = "";
				} catch (e) {
					console.debug?.(e);
				}
				try {
					e.getAttribute("src") && (e.removeAttribute("src"), e.load?.());
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		function c(e, t) {
			if (!e || !t) return;
			let n = async () => {
				try {
					if (await o(t), !t.isConnected) return;
					t.play?.().catch?.(() => {});
				} catch (e) {
					console.debug?.(e);
				}
			}, r = () => {
				try {
					t.pause?.(), t.currentTime = 0;
				} catch (e) {
					console.debug?.(e);
				}
			};
			e.addEventListener("mouseenter", n), e.addEventListener("mouseleave", r), t._mjrHoverCleanup = () => {
				try {
					e.removeEventListener("mouseenter", n), e.removeEventListener("mouseleave", r);
				} catch (e) {
					console.debug?.(e);
				}
			};
		}
		function l(e) {
			if (!e) return;
			let t = new IntersectionObserver((t) => {
				for (let n of t) try {
					n.isIntersecting && Number(n.intersectionRatio || 0) >= .25 ? o(e).then(() => {
						try {
							e.isConnected && e.play?.().catch?.(() => {});
						} catch (e) {
							console.debug?.(e);
						}
					}) : (e.pause?.(), e.currentTime = 0);
				} catch (e) {
					console.debug?.(e);
				}
			}, { threshold: .25 });
			t.observe(e), e._mjrAutoplayCleanup = () => {
				try {
					t.unobserve(e), t.disconnect();
				} catch (e) {
					console.debug?.(e);
				}
			};
		}
		function u(e) {
			if (e) try {
				e._mjrHoverCleanup?.(), e._mjrHoverCleanup = null, e._mjrAutoplayCleanup?.(), e._mjrAutoplayCleanup = null, e.pause?.(), e.currentTime = 0;
			} catch (e) {
				console.debug?.(e);
			}
		}
		function d(e, t, n) {
			t && (u(t), n === "hover" ? (o(t), c(e, t)) : n === "always" ? l(t) : o(t));
		}
		function f(e) {
			e && (u(e), s(e));
		}
		let p = e, m = t, h = K(() => String(p.asset.kind || "image").toLowerCase()), g = K(() => h.value === "workflow"), _ = K(() => h.value === "image"), v = K(() => h.value === "video"), y = K(() => h.value === "audio"), b = K(() => h.value === "model3d"), x = K(() => Qe(p.asset) || ""), S = K(() => String(p.asset.thumbnail_url || p.asset.graph_map_thumbnail_url || p.asset.thumb_url || p.asset.poster || "").trim()), C = K(() => !!String(p.asset.thumbnail_url || p.asset.thumb_url || p.asset.poster || "").trim()), w = K(() => g.value && !C.value && !!String(p.asset.graph_map_thumbnail_url || "").trim()), T = K(() => String(p.asset.preview_url || p.asset.previewUrl || p.asset.url || "").trim()), E = Q(""), D = K(() => {
			let e = x.value;
			if (E.value === e) return e;
			let t = Math.min(768, Math.round(320 * (globalThis.devicePixelRatio || 1)));
			return at(p.asset, t) || e;
		}), O = K(() => T.value || x.value), k = K(() => !v.value && !g.value ? "" : at(p.asset, 384)), A = K(() => S.value || k.value), j = K(() => String(p.asset.filename || "")), M = K(() => String(p.asset.display_name || p.asset.displayName || p.asset.name || j.value || "").trim()), N = K(() => {
			let e = j.value;
			return e.includes(".") ? e.split(".").pop().toUpperCase() : "";
		}), ee = K(() => {
			let e = M.value || j.value;
			return e.includes(".") ? e.slice(0, e.lastIndexOf(".")) : e;
		}), te = K(() => String(p.asset.notes || "").trim()), ne = K(() => r(`${p.asset.id || ""}:${j.value}:${p.asset.duration || ""}`)), P = K(() => ee.value || j.value || "Audio"), re = K(() => [he.value, N.value].filter(Boolean).join(" / ") || "Audio"), ie = K(() => {
			let e = [j.value || M.value], t = String(p.asset.subfolder || p.asset.file_info?.subfolder || "").trim(), n = String(p.asset.type || p.asset.source || p.asset.file_info?.type || "").trim();
			return t && e.push(`Subfolder: ${t}`), n && e.push(`Type: ${n}`), te.value && e.push(`Notes: ${te.value}`), e.filter(Boolean).join("\n");
		}), ae = K(() => Number(p.asset.rating) || 0), F = K(() => p.asset.tags || []), oe = K(() => {
			let e = p.asset.generation_time_ms ?? p.asset.metadata?.generation_time_ms ?? 0;
			return vn(e);
		}), se = K(() => oe.value > 0), ce = K(() => _n(oe.value)), le = K(() => gn(oe.value)), ue = K(() => String(p.asset.positive_prompt || "").trim()), de = K(() => p.asset?._mjrLivePlaceholder === !0 || p.asset?.is_live_placeholder === !0 || String(p.asset?.id || "").trim().toLowerCase().startsWith("live:")), fe = K(() => String(p.asset?._mjrLiveLabel || "In progress").trim() || "In progress"), pe = K(() => `${fe.value}: waiting for indexed asset data`), me = K(() => {
			let { width: e, height: t } = p.asset;
			return e && t ? `${e}x${t}` : "";
		}), he = K(() => p.asset.duration ? jn(p.asset.duration) : ""), ge = K(() => String(p.asset.task || p.asset.workflow_task || "").trim()), _e = K(() => String(p.asset.model_family || p.asset.modelFamily || "").trim()), ve = K(() => String(p.asset.runs_on || p.asset.runsOn || "").trim()), ye = K(() => Number(p.asset.node_count || p.asset.nodeCount || 0) || 0), be = K(() => !!p.asset.favorite), xe = K(() => Number(p.asset.subgraph_count || p.asset.subgraphCount || 0) || 0), Se = K(() => Number(p.asset.missing_nodes_count || p.asset.missingNodesCount || 0) || 0), Ce = K(() => Number(p.asset.missing_models_count || p.asset.missingModelsCount || 0) || 0), I = K(() => Se.value > 0 || Ce.value > 0), we = K(() => {
			if (!I.value) return "";
			let e = [];
			return Se.value > 0 && e.push(`${Se.value} node`), Ce.value > 0 && e.push(`${Ce.value} model`), `Missing: ${e.join(" / ")}`;
		}), Te = K(() => p.asset.generation_time || p.asset.file_creation_time || p.asset.mtime || p.asset.created_at), Ee = K(() => Te.value ? Sn(Te.value) : ""), De = K(() => Te.value ? Bn(Te.value) : ""), Oe = K(() => [
			me.value ? {
				key: "resolution",
				className: "mjr-meta-res",
				title: `Resolution: ${me.value}`,
				text: me.value
			} : null,
			he.value ? {
				key: "duration",
				className: "mjr-meta-duration",
				title: `Duration: ${he.value}`,
				text: he.value
			} : null,
			Ee.value ? {
				key: "date",
				className: "mjr-meta-date",
				title: `Date: ${Ee.value}`,
				text: Ee.value
			} : null,
			De.value ? {
				key: "time",
				className: "mjr-meta-date mjr-meta-time-val",
				title: `Time: ${De.value}`,
				text: De.value
			} : null,
			se.value ? {
				key: "gentime",
				className: "mjr-meta-gentime",
				title: ce.value.title,
				text: ce.value.text,
				style: {
					color: le.value,
					fontWeight: "500"
				}
			} : null
		].filter(Boolean)), ke = K(() => !!p.asset._mjrNameCollision && !p.asset._mjrDupStack), Ae = K(() => ke.value ? "var(--mjr-badge-duplicate-alert, #ff1744)" : {
			image: "var(--mjr-badge-image, #2196F3)",
			video: "var(--mjr-badge-video, #F44336)",
			audio: "var(--mjr-badge-audio, #4CAF50)",
			model3d: "var(--mjr-badge-model3d, #9C27B0)"
		}[h.value] || "var(--mjr-badge-image, #888)"), je = nr("mjrStackService", null), L = K(() => !je || !String(p.asset.stack_id || "").trim() ? !1 : Number(p.asset.stack_asset_count || p.asset._mjrFeedGroupCount || 0) > 1), Me = K(() => Number(p.asset.stack_asset_count || p.asset._mjrFeedGroupCount || 0) || 0), Ne = K(() => !!p.asset._mjrDupStack && Number(p.asset._mjrDupCount || 0) >= 2), Pe = K(() => Number(p.asset._mjrDupCount || 0) || 0), Fe = K(() => Ne.value && !L.value), Ie = Q(!1), Le = Q(!1);
		async function Re(e) {
			if (e.preventDefault(), e.stopPropagation(), !Ie.value) {
				Ie.value = !0;
				try {
					await je?.openStackGroup?.(p.asset);
				} catch (e) {
					console.debug?.(e);
				} finally {
					Ie.value = !1;
				}
			}
		}
		function ze(e) {
			if (e.preventDefault(), e.stopPropagation(), !Le.value) {
				Le.value = !0;
				try {
					je?.openDupGroup?.(p.asset);
				} catch (e) {
					console.debug?.(e);
				} finally {
					Le.value = !1;
				}
			}
		}
		let Be = Q(null), Ve = Q(null), He = Q(null), Ue = Q(null), We = Cn(() => v.value ? A.value : ""), Ge = Q(!1), Ke = Q(!1), qe = Q(""), Je = 0, Ye = "", Xe = "", Ze = "";
		function R() {
			try {
				Ye && Fn.releaseUrl(Ye);
			} catch (e) {
				console.debug?.(e);
			}
			Ye = "";
		}
		or(() => g.value ? S.value : _.value ? D.value : "", (e) => {
			let t = String(e || "").trim();
			t && t !== Xe && (Ge.value = !1, Xe = "");
		}, { immediate: !0 }), or(() => b.value ? A.value : "", (e) => {
			let t = String(e || "").trim();
			t && t !== Ze && (Ke.value = !1, Ze = "");
		}, { immediate: !0 }), or(() => [_.value ? He.value : null, _.value ? D.value : ""], async ([e, t], n, r) => {
			if (!e || !t || Ge.value) return;
			let o = Je += 1, s = new AbortController(), c = !1;
			r(() => {
				c = !0, s.abort();
			});
			try {
				let n = Ye || String(e.dataset?.mjrSourceKey || "");
				if (qe.value && n === t || (e.dataset.mjrSourceKey = t, await a(), c || o !== Je || !e.isConnected)) return;
				let r = await i(t, { signal: s.signal });
				if (c || o !== Je || !e.isConnected) {
					r && r !== t && Fn.releaseUrl(t);
					return;
				}
				if (!r && t !== x.value) {
					E.value = x.value;
					return;
				}
				if (!r && t.startsWith("/mjr/am/") && (Ge.value = !0), r && r !== qe.value) {
					let e = Ye;
					qe.value = r, Ye = r === t ? "" : t, e && e !== Ye && Fn.releaseUrl(e);
				} else !r && Ye && Ye !== t && (R(), qe.value = "");
			} catch {}
		}, { immediate: !0 });
		let $e = Q(z.GRID_VIDEO_AUTOPLAY_MODE || "hover");
		function et() {
			$e.value = z.GRID_VIDEO_AUTOPLAY_MODE || "hover";
		}
		Zn(() => {
			window.addEventListener("mjr-settings-changed", et);
		}), or(Ve, (e, t) => {
			if (t) try {
				f(t);
			} catch {}
			if (e && Be.value) try {
				d(Be.value, e, $e.value);
			} catch {}
		}), or($e, (e) => {
			let t = Ve.value, n = Be.value;
			t && n && d(n, t, e);
		}), or(O, (e, t) => {
			if (e === t) return;
			let n = Ve.value, r = Be.value;
			n && r && (f(n), d(r, n, $e.value));
		}, { flush: "post" }), ar(() => {
			window.removeEventListener("mjr-settings-changed", et), Je += 1, R();
			let e = Ve.value;
			if (e) try {
				f(e);
			} catch {}
		}), ir(() => {
			window.removeEventListener("mjr-settings-changed", et);
		}), sr(() => {
			let e = Ue.value;
			if (!e) return;
			let t = p.asset;
			t?.has_workflow ?? t?.hasWorkflow, t?.has_generation_data ?? t?.hasGenerationData, t?.has_ai_info ?? t?.hasAiInfo ?? t?.ai_indexed, t?.has_ai_auto_tags ?? t?.hasAiAutoTags ?? t?.auto_tags ?? t?.autoTags, t?.has_ai_enhanced_caption ?? t?.hasAiEnhancedCaption ?? t?.enhanced_caption ?? t?.enhancedCaption, t?.has_ai_vector ?? t?.hasAiVector ?? t?.vector_indexed ?? t?.vectorIndexed;
			try {
				e.textContent = "";
				let n = tn(t);
				n && e.appendChild(n);
			} catch {}
		});
		function tt(e) {
			Ge.value = !0;
			try {
				let e = g.value ? S.value : D.value;
				Xe = String(e || "").trim(), Fn.markError(e);
			} catch {}
		}
		function nt() {
			Ke.value = !0, Ze = String(A.value || "").trim();
		}
		function rt(e) {
			if (!ke.value) return;
			e.preventDefault(), e.stopPropagation();
			let t = e.target?.closest?.(".mjr-asset-card");
			t && t.dispatchEvent(new CustomEvent("mjr:badge-duplicates-focus", {
				bubbles: !0,
				detail: {
					filename: j.value,
					filenameKey: j.value.toLowerCase(),
					count: Number(p.asset._mjrNameCollisionCount || 0),
					paths: Array.isArray(p.asset._mjrNameCollisionPaths) ? p.asset._mjrNameCollisionPaths : []
				}
			}));
		}
		function it(e, t) {
			try {
				t?.preventDefault?.(), t?.stopPropagation?.();
			} catch (e) {
				console.debug?.(e);
			}
			m("workflow-action", {
				type: String(e || "").trim().toLowerCase(),
				event: t,
				asset: p.asset
			});
		}
		return (t, n) => {
			let r = Qn("MButton");
			return q(), Y(V, null, [
				H("div", {
					class: X(["mjr-thumb", { "mjr-thumb-workflow": g.value }]),
					ref_key: "thumbRef",
					ref: Be
				}, [
					de.value ? (q(), Y("div", Zs)) : W("", !0),
					g.value ? (q(), Y(V, { key: 1 }, [
						H("div", {
							class: "mjr-workflow-card-actions",
							onClick: n[1] ||= rr(() => {}, ["stop"]),
							onDblclick: n[2] ||= rr(() => {}, ["stop"])
						}, [H("button", {
							type: "button",
							class: X(["mjr-workflow-action-btn", { "is-active": be.value }]),
							title: be.value ? "Remove favorite" : "Add favorite",
							"aria-label": be.value ? "Remove favorite" : "Add favorite",
							onClick: n[0] ||= (e) => it("favorite", e)
						}, [H("i", { class: X(be.value ? "pi pi-star-fill" : "pi pi-star") }, null, 2)], 10, Qs)], 32),
						A.value && !Ge.value ? Kn((q(), Y("img", {
							key: 0,
							class: X(["mjr-thumb-media", { "mjr-workflow-graph-map-preview": w.value }]),
							alt: j.value,
							decoding: "async",
							loading: "lazy",
							onError: tt
						}, null, 42, $s)), [[Z(Tn), A.value]]) : W("", !0),
						H("div", { class: X(["mjr-workflow-thumb", {
							"has-thumbnail": A.value && !Ge.value,
							"has-graph-map": w.value && !Ge.value
						}]) }, [
							n[15] ||= H("i", { class: "pi pi-sitemap" }, null, -1),
							H("div", ec, J(ge.value || "Workflow"), 1),
							H("div", tc, [
								_e.value ? (q(), Y("span", nc, J(_e.value), 1)) : W("", !0),
								ve.value ? (q(), Y("span", rc, J(ve.value), 1)) : W("", !0),
								ye.value ? (q(), Y("span", ic, J(ye.value) + " nodes", 1)) : W("", !0),
								I.value ? (q(), Y("span", ac, J(we.value), 1)) : W("", !0)
							])
						], 2)
					], 64)) : _.value ? (q(), Y(V, { key: 2 }, [Ge.value ? W("", !0) : (q(), Y("img", {
						key: 0,
						ref_key: "imgRef",
						ref: He,
						class: "mjr-thumb-media",
						alt: j.value,
						decoding: "async",
						loading: "lazy",
						src: qe.value || (D.value.startsWith("/mjr/am/") ? void 0 : D.value),
						onError: tt
					}, null, 40, oc)), Ge.value ? (q(), Y("div", sc, [...n[16] ||= [H("i", { class: "pi pi-image" }, null, -1)]])) : W("", !0)], 64)) : v.value ? (q(), Y(V, { key: 3 }, [H("video", {
						ref_key: "videoRef",
						ref: Ve,
						class: "mjr-thumb-media",
						"data-src": O.value,
						poster: Z(We) || void 0,
						muted: "",
						loop: "",
						autoplay: !1,
						playsinline: "",
						preload: "none",
						draggable: !1,
						tabindex: -1,
						style: { "pointer-events": "none" }
					}, null, 8, cc), n[17] ||= H("div", { class: "mjr-thumb-play" }, [H("i", { class: "pi pi-play" })], -1)], 64)) : y.value ? (q(), Y(V, { key: 4 }, [A.value ? Kn((q(), Y("img", lc, null, 512)), [[Z(Tn), A.value]]) : W("", !0), H("div", { class: X(["mjr-audio-thumb", { "has-poster": A.value }]) }, [
						H("div", uc, [n[18] ||= H("span", { class: "mjr-audio-thumb-icon" }, [H("i", { class: "pi pi-volume-up" })], -1), H("span", dc, J(N.value || "AUDIO"), 1)]),
						H("div", fc, [(q(!0), Y(V, null, $n(ne.value, (e, t) => (q(), Y("span", {
							key: t,
							style: fr({
								height: `${e.height}%`,
								opacity: e.opacity
							})
						}, null, 4))), 128))]),
						H("div", pc, [H("span", mc, J(P.value), 1), H("span", hc, J(re.value), 1)])
					], 2)], 64)) : b.value ? (q(), Y(V, { key: 5 }, [A.value && !Ke.value ? Kn((q(), Y("img", {
						key: 0,
						class: "mjr-thumb-media",
						draggable: !1,
						alt: j.value,
						onError: nt
					}, null, 40, gc)), [[Z(Tn), A.value]]) : (q(), Y("div", _c, [...n[19] ||= [H("i", {
						class: "pi pi-box",
						style: { "font-size": "2.5rem" }
					}, null, -1)]]))], 64)) : W("", !0),
					H("div", {
						class: "mjr-file-badge mjr-badge-ext",
						"data-mjr-ext": N.value,
						"data-mjr-badge-bg": Ae.value,
						style: fr({
							position: "absolute",
							top: "6px",
							left: "6px",
							zIndex: 10,
							background: Ae.value,
							color: "#fff",
							padding: "2px 5px",
							borderRadius: "4px",
							fontSize: "10px",
							fontWeight: "700",
							pointerEvents: ke.value ? "auto" : "none",
							cursor: ke.value ? "pointer" : "default"
						}),
						title: ke.value ? `${N.value} - duplicate filename (${e.asset._mjrNameCollisionCount || 2} files)` : `${N.value} file`,
						onClick: rt
					}, J(N.value) + J(ke.value ? "+" : ""), 13, vc),
					U(Ks, {
						rating: ae.value,
						class: "mjr-badge-rating"
					}, null, 8, ["rating"]),
					U(Js, {
						tags: F.value,
						class: "mjr-badge-tags"
					}, null, 8, ["tags"]),
					U(Xs, { "gen-time-ms": oe.value }, null, 8, ["gen-time-ms"]),
					de.value ? (q(), Y("div", {
						key: 6,
						class: "mjr-live-pill",
						title: pe.value
					}, [n[20] ||= H("span", {
						class: "mjr-live-pill-dot",
						"aria-hidden": "true"
					}, null, -1), H("span", null, J(fe.value), 1)], 8, yc)) : W("", !0),
					ue.value || g.value && te.value || se.value ? (q(), Y("div", bc, [
						ue.value ? (q(), Y("div", xc, J(ue.value), 1)) : W("", !0),
						g.value && te.value ? (q(), Y("div", Sc, J(te.value), 1)) : W("", !0),
						se.value ? (q(), Y("div", Cc, "Time " + J(ce.value.text), 1)) : W("", !0)
					])) : W("", !0)
				], 2),
				H("div", {
					class: "mjr-card-info mjr-card-meta",
					"data-mjr-kind": g.value ? "workflow" : void 0,
					style: {
						position: "relative",
						padding: "6px 8px",
						"min-width": "0"
					}
				}, [
					H("div", {
						class: "mjr-card-filename",
						title: ie.value,
						style: {
							overflow: "hidden",
							"text-overflow": "ellipsis",
							"white-space": "nowrap",
							"margin-bottom": "4px",
							"padding-right": "12px"
						}
					}, J(ee.value), 9, Tc),
					H("div", Ec, [g.value ? (q(), Y(V, { key: 0 }, [
						ge.value ? (q(), Y("span", {
							key: 0,
							class: "mjr-meta-workflow-task",
							title: `Task: ${ge.value}`
						}, J(ge.value), 9, Dc)) : W("", !0),
						xe.value ? (q(), Y("span", {
							key: 1,
							class: "mjr-meta-workflow-subgraphs",
							title: `${xe.value} subgraph${xe.value > 1 ? "s" : ""}`
						}, J(xe.value) + " sub", 9, Oc)) : W("", !0),
						I.value ? (q(), Y("span", {
							key: 2,
							class: "mjr-meta-workflow-missing",
							title: we.value
						}, J(we.value), 9, kc)) : W("", !0)
					], 64)) : W("", !0), (q(!0), Y(V, null, $n(Oe.value, (e, t) => (q(), Y(V, { key: e.key }, [t > 0 ? (q(), Y("span", Ac, "/")) : W("", !0), H("span", {
						class: X(e.className),
						style: fr(e.style || null),
						title: e.title
					}, J(e.text), 15, jc)], 64))), 128))]),
					H("div", {
						ref_key: "dotWrapperRef",
						ref: Ue,
						class: "mjr-card-dot-wrapper",
						style: {
							position: "absolute",
							right: "8px",
							bottom: "6px",
							"z-index": "2"
						}
					}, null, 512)
				], 8, wc),
				L.value ? (q(), Jn(r, {
					key: 0,
					type: "button",
					class: "mjr-stack-group-button",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: Ie.value,
					"aria-busy": Ie.value ? "true" : "false",
					"aria-label": `Open generation group in grid (${Me.value} assets)`,
					title: `Open generation group in grid (${Me.value} assets)`,
					onClick: Re,
					onPointerdown: n[3] ||= rr(() => {}, ["stop"]),
					onMousedown: n[4] ||= rr(() => {}, ["stop", "prevent"]),
					onTouchstartPassive: n[5] ||= rr(() => {}, ["stop"]),
					onDblclick: n[6] ||= rr(() => {}, ["stop"]),
					onKeydown: n[7] ||= rr(() => {}, ["stop"]),
					onDragstart: n[8] ||= rr(() => {}, ["stop", "prevent"])
				}, {
					default: G(() => [n[21] ||= H("span", { class: "pi pi-clone" }, null, -1), H("span", Mc, J(Me.value), 1)]),
					_: 1
				}, 8, [
					"disabled",
					"aria-busy",
					"aria-label",
					"title"
				])) : W("", !0),
				Fe.value ? (q(), Jn(r, {
					key: 1,
					type: "button",
					class: "mjr-dup-stack-button",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: Le.value,
					"aria-busy": Le.value ? "true" : "false",
					"aria-label": `${Pe.value} duplicate${Pe.value > 1 ? "s" : ""} - click to compare all copies`,
					title: `${Pe.value} duplicate${Pe.value > 1 ? "s" : ""} - click to compare all copies`,
					onClick: ze,
					onPointerdown: n[9] ||= rr(() => {}, ["stop"]),
					onMousedown: n[10] ||= rr(() => {}, ["stop", "prevent"]),
					onTouchstartPassive: n[11] ||= rr(() => {}, ["stop"]),
					onDblclick: n[12] ||= rr(() => {}, ["stop"]),
					onKeydown: n[13] ||= rr(() => {}, ["stop"]),
					onDragstart: n[14] ||= rr(() => {}, ["stop", "prevent"])
				}, {
					default: G(() => [n[22] ||= H("span", { class: "pi pi-copy" }, null, -1), H("span", Nc, J(Pe.value), 1)]),
					_: 1
				}, 8, [
					"disabled",
					"aria-busy",
					"aria-label",
					"title"
				])) : W("", !0)
			], 64);
		};
	}
}), Fc = [
	"data-mjr-asset-id",
	"data-mjr-filename-key",
	"data-mjr-stem",
	"aria-label",
	"aria-selected"
], Ic = {
	class: "mjr-card-info mjr-card-meta",
	style: {
		padding: "6px 8px",
		"min-width": "0"
	}
}, Lc = ["title"], Rc = /*#__PURE__*/ ((e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
})(/* @__PURE__ */ tr({
	__name: "FolderCard",
	props: {
		asset: {},
		selected: { type: Boolean }
	},
	emits: ["drop-asset"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Q(!1);
		function a(e) {
			e.dataTransfer && (e.dataTransfer.dropEffect = "move"), i.value = !0;
		}
		function o() {
			i.value = !1;
		}
		function s(e) {
			if (i.value = !1, !e.dataTransfer || !Array.from(e.dataTransfer.types).includes("application/x-mjr-asset")) return;
			let t = null;
			try {
				let n = e.dataTransfer.getData("application/x-mjr-asset");
				n && (t = JSON.parse(n));
			} catch {}
			if (!t) return;
			let a = String(n.asset.filepath || "").trim();
			a && r("drop-asset", {
				asset: t,
				folderPath: a
			});
		}
		return (t, n) => (q(), Y("div", {
			class: X(["mjr-asset-card mjr-card mjr-folder-card", {
				"is-selected": e.selected,
				"drop-active": i.value
			}]),
			role: "button",
			tabindex: 0,
			draggable: "true",
			onDragover: rr(a, ["prevent"]),
			onDragleave: o,
			onDrop: rr(s, ["stop", "prevent"]),
			"data-mjr-asset-id": String(e.asset.id ?? ""),
			"data-mjr-filename-key": String(e.asset.filename || "").toLowerCase(),
			"data-mjr-ext": "FOLDER",
			"data-mjr-stem": String(e.asset.filename || "").toLowerCase(),
			"data-mjr-kind": "folder",
			"aria-label": `Folder ${e.asset.filename}`,
			"aria-selected": e.selected ? "true" : "false"
		}, [n[1] ||= H("div", {
			class: "mjr-thumb",
			style: {
				display: "flex",
				"align-items": "center",
				"justify-content": "center"
			}
		}, [H("svg", {
			width: "64",
			height: "64",
			viewBox: "0 0 24 24",
			"aria-hidden": "true"
		}, [H("path", {
			fill: "#F4C74A",
			d: "M10 4H4c-1.1 0-2 .9-2 2v1h20V8c0-1.1-.9-2-2-2h-8l-2-2z"
		}), H("path", {
			fill: "#D9A730",
			d: "M20 6H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"
		})])], -1), H("div", Ic, [H("div", {
			class: "mjr-card-filename",
			title: e.asset.filename,
			style: {
				overflow: "hidden",
				"text-overflow": "ellipsis",
				"white-space": "nowrap",
				"margin-bottom": "4px"
			}
		}, J(e.asset.filename), 9, Lc), n[0] ||= H("div", { class: "mjr-card-meta-row" }, null, -1)])], 42, Fc));
	}
}), [["__scopeId", "data-v-252fa951"]]);
// ui/vue/composables/useGridState.ts
function zc(e) {
	return Array.from(e || []).map((e) => String(e || "").trim()).filter(Boolean);
}
function Bc() {
	let e = ur({
		query: "*",
		offset: 0,
		cursor: null,
		total: null,
		loading: !1,
		done: !1,
		seenKeys: /* @__PURE__ */ new Set(),
		assets: [],
		assetIdSet: /* @__PURE__ */ new Set(),
		filenameCounts: /* @__PURE__ */ new Map(),
		nonImageSiblingKeys: /* @__PURE__ */ new Set(),
		stemMap: /* @__PURE__ */ new Map(),
		renderedFilenameMap: /* @__PURE__ */ new Map(),
		hiddenPngSiblings: 0,
		requestId: 0,
		abortController: null,
		loadingMessage: "",
		statusMessage: "",
		statusError: !1,
		selectedIds: [],
		activeId: "",
		selectionAnchorId: "",
		cardElements: /* @__PURE__ */ new Map(),
		virtualGrid: null
	});
	e.virtualGrid = { setItems(t) {
		e.assets = Array.isArray(t) ? t.slice() : [];
	} };
	let t = K(() => new Set(zc(e.selectedIds)));
	function n(t = "", { error: n = !1 } = {}) {
		e.statusMessage = String(t || ""), e.statusError = !!n;
	}
	function r() {
		e.statusMessage = "", e.statusError = !1;
	}
	function i() {
		e.loadingMessage = "";
	}
	function a(t = "") {
		e.loadingMessage = String(t || "");
	}
	function o() {
		e.seenKeys = /* @__PURE__ */ new Set(), e.assetIdSet = /* @__PURE__ */ new Set(), e.filenameCounts = /* @__PURE__ */ new Map(), e.nonImageSiblingKeys = /* @__PURE__ */ new Set(), e.stemMap = /* @__PURE__ */ new Map(), e.renderedFilenameMap = /* @__PURE__ */ new Map(), e.hiddenPngSiblings = 0;
	}
	function s({ query: t = "*", total: n = null, done: r = !1 } = {}) {
		e.query = String(t || "*") || "*", e.offset = 0, e.cursor = null, e.total = n == null ? null : Number(n) || 0, e.done = !!r, e.assets = [], o();
	}
	function c(t, n = "", { preserveAnchor: r = !1 } = {}) {
		let i = Array.from(new Set(zc(t))), a = String(n || i[0] || "").trim();
		return e.selectedIds = i, e.activeId = a, r || (a ? e.selectionAnchorId = a : i.length || (e.selectionAnchorId = "")), {
			selectedIds: i,
			activeId: a
		};
	}
	function l(t, { activeId: n = "" } = {}) {
		let r = new Set(zc(t)), i = zc(e.selectedIds).filter((e) => r.has(e)), a = String(n || e.activeId || i[0] || "").trim();
		return c(i, r.has(a) ? a : i[0] || "", { preserveAnchor: !0 });
	}
	function u() {
		let n = t.value;
		return (Array.isArray(e.assets) ? e.assets : []).filter((e) => n.has(String(e?.id || "")));
	}
	function d() {
		let t = String(e.activeId || "").trim();
		if (t) {
			let n = (Array.isArray(e.assets) ? e.assets : []).find((e) => String(e?.id || "") === t);
			if (n) return n;
		}
		return u()[0] || null;
	}
	return {
		state: e,
		selectedIdSet: t,
		setLoadingMessage: a,
		clearLoadingMessage: i,
		setStatusMessage: n,
		clearStatusMessage: r,
		resetCollections: o,
		resetAssets: s,
		setSelection: c,
		reconcileSelection: l,
		getSelectedAssets: u,
		getActiveAsset: d
	};
}
// ui/vue/composables/gridVisibility.ts
function Vc(e) {
	try {
		return typeof e?.getClientRects != "function" || e.getClientRects().length > 0;
	} catch (e) {
		return console.debug?.(e), !1;
	}
}
function Hc(e, { requireClientRect: t = !0 } = {}) {
	if (!e || typeof e != "object") return !1;
	try {
		if (typeof document < "u" && document.hidden) return !1;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (!e.isConnected) return !1;
	} catch (e) {
		return console.debug?.(e), !1;
	}
	try {
		if (typeof e.closest == "function" && e.closest("[hidden], [aria-hidden='true']")) return !1;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (typeof getComputedStyle == "function") {
			let t = getComputedStyle(e);
			if (!t || t.display === "none" || t.visibility === "hidden") return !1;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return !t || Vc(e);
}
function Uc(e) {
	return Hc(e, { requireClientRect: !0 });
}
function Wc(e, t = null) {
	let n = t || e;
	if (!Uc(n) || e && e !== n && !Hc(e, { requireClientRect: !1 })) return !1;
	try {
		let e = Number(n?.clientWidth || 0) || 0, t = Number(n?.clientHeight || 0) || 0;
		return e > 0 && t > 0;
	} catch (e) {
		return console.debug?.(e), !1;
	}
}
function Gc(e = null) {
	return null;
}
function Kc() {
	return null;
}
try {
	typeof window < "u" && L && L.LIST;
} catch {}
// ui/vue/grid/useGridQuery.ts
function qc(e, t = "") {
	return String(e ?? t).trim() || String(t);
}
function Jc(e, t = 0) {
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
function Yc(e) {
	return e === !0 || e === 1 || String(e || "") === "1";
}
function Xc(e = {}) {
	let t = qc(e.q ?? e.query, "*") || "*", n = Object.prototype.hasOwnProperty.call(e, "resolutionCompare") ? String(e.resolutionCompare ?? "").trim().toLowerCase() : "gte", r = n === "lte" ? "lte" : n ? "gte" : "";
	return Object.freeze({
		scope: qc(e.scope, "output").toLowerCase(),
		q: t,
		query: t,
		customRootId: qc(e.customRootId),
		subfolder: qc(e.subfolder),
		collectionId: qc(e.collectionId),
		viewScope: qc(e.viewScope),
		kind: qc(e.kind).toLowerCase(),
		workflowOnly: Yc(e.workflowOnly),
		minRating: Jc(e.minRating, 0),
		minSizeMB: Jc(e.minSizeMB, 0),
		maxSizeMB: Jc(e.maxSizeMB, 0),
		resolutionCompare: r,
		minWidth: Jc(e.minWidth, 0),
		minHeight: Jc(e.minHeight, 0),
		maxWidth: Jc(e.maxWidth, 0),
		maxHeight: Jc(e.maxHeight, 0),
		workflowType: qc(e.workflowType).toUpperCase(),
		workflowId: qc(e.workflowId),
		workflowModel: qc(e.workflowModel),
		workflowRunsOn: qc(e.workflowRunsOn).toLowerCase(),
		dateRange: qc(e.dateRange).toLowerCase(),
		dateExact: qc(e.dateExact),
		metadataSearchMode: qc(e.metadataSearchMode),
		sort: qc(e.sort, "mtime_desc").toLowerCase(),
		semanticMode: e.semanticMode === void 0 || e.semanticMode === null ? void 0 : Yc(e.semanticMode),
		groupStacks: e.groupStacks === void 0 || e.groupStacks === null ? void 0 : Yc(e.groupStacks)
	});
}
function Zc(e = {}, t = {}) {
	return Xc({
		scope: e.mjrScope,
		q: e.mjrQuery,
		customRootId: e.mjrCustomRootId,
		subfolder: e.mjrSubfolder,
		collectionId: e.mjrCollectionId,
		viewScope: e.mjrViewScope,
		kind: e.mjrFilterKind,
		workflowOnly: e.mjrFilterWorkflowOnly,
		minRating: e.mjrFilterMinRating,
		minSizeMB: e.mjrFilterMinSizeMB,
		maxSizeMB: e.mjrFilterMaxSizeMB,
		resolutionCompare: e.mjrFilterResolutionCompare ?? "gte",
		minWidth: e.mjrFilterMinWidth,
		minHeight: e.mjrFilterMinHeight,
		maxWidth: e.mjrFilterMaxWidth,
		maxHeight: e.mjrFilterMaxHeight,
		workflowType: e.mjrFilterWorkflowType,
		workflowId: e.mjrFilterWorkflowId,
		workflowModel: e.mjrFilterWorkflowModel,
		workflowRunsOn: e.mjrFilterWorkflowRunsOn,
		dateRange: e.mjrFilterDateRange,
		dateExact: e.mjrFilterDateExact,
		metadataSearchMode: e.mjrMetadataMode,
		sort: e.mjrSort,
		semanticMode: e.mjrSemanticMode,
		groupStacks: e.mjrGroupStacks,
		...t
	});
}
function Qc(e = null, t = "*") {
	let n = e?.dataset || {};
	return Zc(n, { q: n.mjrQuery ?? t }).q;
}
function $c(e = null, t = "mtime_desc") {
	let n = e?.dataset || {};
	return Zc(n, { sort: n.mjrSort ?? t }).sort;
}
function el(e = {}) {
	let t = Xc(e);
	return [
		t.scope,
		t.q,
		t.sort,
		t.customRootId,
		t.subfolder,
		t.collectionId,
		t.kind,
		t.workflowOnly ? "1" : "",
		t.minRating || "",
		t.minSizeMB || "",
		t.maxSizeMB || "",
		t.resolutionCompare,
		t.minWidth || "",
		t.minHeight || "",
		t.maxWidth || "",
		t.maxHeight || "",
		t.workflowType,
		t.workflowId,
		t.workflowModel,
		t.workflowRunsOn,
		t.dateRange,
		t.dateExact
	].join("|");
}
function tl(e = {}) {
	let t = Xc(e), n = t.viewScope && t.viewScope !== t.scope ? t.viewScope : "";
	return !!(t.subfolder || t.customRootId || t.collectionId || n || t.kind || t.workflowOnly || t.minRating > 0 || t.minSizeMB > 0 || t.maxSizeMB > 0 || t.minWidth > 0 || t.minHeight > 0 || t.maxWidth > 0 || t.maxHeight > 0 || t.workflowType || t.workflowId || t.workflowModel || t.workflowRunsOn || t.dateRange || t.dateExact);
}
function nl(e = {}) {
	let t = Xc(e);
	return t.scope === "output" && t.q === "*" && t.sort === "mtime_desc" && !tl(t);
}
// ui/features/grid/PersistentAssetCache.ts
var rl = "mjr-asset-cache", il = 1, al = "snapshots", ol = 24, sl = 500, cl = 27e5, ll = null;
function ul() {
	return ll || (ll = new Promise((e) => {
		try {
			let t = indexedDB.open(rl, il);
			t.onupgradeneeded = () => {
				let e = t.result;
				e.objectStoreNames.contains(al) || e.createObjectStore(al, { keyPath: "key" });
			}, t.onsuccess = () => e(t.result), t.onerror = () => e(null);
		} catch {
			e(null);
		}
	}), ll);
}
function dl(e) {
	return !e || typeof e != "object" ? null : {
		id: e.id,
		filename: e.filename,
		filepath: e.filepath || e.path,
		subfolder: e.subfolder || "",
		source: e.source || e.type,
		type: e.type || e.source,
		root_id: e.root_id || e.custom_root_id,
		kind: e.kind,
		ext: e.ext,
		size: e.size,
		mtime: e.mtime,
		width: e.width,
		height: e.height,
		duration: e.duration,
		rating: e.rating,
		tags: Array.isArray(e.tags) ? e.tags.slice(0, 60) : void 0,
		thumbnail_url: e.thumbnail_url || e.thumb_url,
		preview_url: e.preview_url,
		has_workflow: e.has_workflow || e.hasWorkflow,
		workflow_type: e.workflow_type || e.workflowType,
		positive_prompt: e.positive_prompt
	};
}
function fl(e) {
	if (!e || typeof e != "object") return null;
	let t = Number(e.at || 0);
	if (!t || Date.now() - t > cl) return null;
	let n = Array.isArray(e.assets) ? e.assets.map(dl).filter(Boolean) : [];
	return n.length ? {
		...e,
		assets: n
	} : null;
}
async function pl(e) {
	let t = await ul();
	if (!t) return null;
	try {
		return t.transaction(al, e).objectStore(al);
	} catch {
		return null;
	}
}
var ml = {
	async get(e) {
		let t = await pl("readonly");
		return !t || !e ? null : await new Promise((n) => {
			let r = t.get(e);
			r.onsuccess = () => n(fl(r.result)), r.onerror = () => n(null);
		});
	},
	async put(e, t) {
		let n = await pl("readwrite"), r = fl({
			...t,
			key: e,
			at: t?.at || Date.now(),
			assets: Array.isArray(t?.assets) ? t.assets.slice(0, sl) : []
		});
		return !n || !e || !r ? !1 : (await new Promise((e) => {
			let t = n.put(r);
			t.onsuccess = t.onerror = () => e(null);
		}), this.prune(), !0);
	},
	async prune() {
		let e = await pl("readwrite");
		if (!e) return;
		let t = await new Promise((t) => {
			let n = [], r = e.openCursor();
			r.onsuccess = () => {
				let e = r.result;
				if (!e) return t(n);
				n.push(e.value), e.continue();
			}, r.onerror = () => t(n);
		}), n = t.filter((e) => !fl(e)).map((e) => e.key), r = t.filter((e) => !n.includes(e.key)).sort((e, t) => Number(e.at || 0) - Number(t.at || 0)).slice(0, Math.max(0, t.length - ol)).map((e) => e.key);
		for (let t of [...n, ...r]) e.delete(t);
	}
}, hl = /* @__PURE__ */ new Map(), gl = !0, _l = 8, vl = 200, yl = "mjr_grid_snapshot_cache_v2", bl = 18e5, xl = 1500, Sl = !1, Cl = null, wl = !1;
function Tl() {
	return gl;
}
function El() {
	try {
		hl.clear(), Ml()?.removeItem?.(yl), globalThis?.sessionStorage?.removeItem?.(yl);
	} catch (e) {
		console.debug?.(e);
	}
}
var Dl = /* @__PURE__ */ "id.filename.name.display_name.filepath.path.fullpath.full_path.file_info.subfolder.source.type.root_id.custom_root_id.kind.ext.size.mtime.generation_time.file_creation_time.created_at.updated_at.indexed_at.width.height.duration.thumbnail_url.thumb_url.preview_url.poster.url.rating.tags.has_workflow.hasWorkflow.has_generation_data.hasGenerationData.workflow_type.workflowType.workflow_id.workflowId.generation_time_ms.positive_prompt.enhanced_caption.auto_tags.has_ai_info.has_ai_vector.has_ai_auto_tags.has_ai_enhanced_caption.job_id.stack_id.source_node_id.source_node_type.date.date_exact".split(".");
function Ol(e, t = "") {
	try {
		return String(e ?? t).trim();
	} catch {
		return String(t);
	}
}
function kl(e = {}) {
	return JSON.stringify({
		scope: Ol(e.scope || "output", "output"),
		query: Ol(e.query || e.q || "*", "*"),
		customRootId: Ol(e.customRootId || ""),
		subfolder: Ol(e.subfolder || ""),
		collectionId: Ol(e.collectionId || ""),
		viewScope: Ol(e.viewScope || ""),
		kind: Ol(e.kind || ""),
		workflowOnly: Ol(e.workflowOnly ? "1" : ""),
		minRating: Ol(e.minRating || ""),
		minSizeMB: Ol(e.minSizeMB || ""),
		maxSizeMB: Ol(e.maxSizeMB || ""),
		resolutionCompare: Ol(e.resolutionCompare || ""),
		minWidth: Ol(e.minWidth || ""),
		minHeight: Ol(e.minHeight || ""),
		maxWidth: Ol(e.maxWidth || ""),
		maxHeight: Ol(e.maxHeight || ""),
		workflowType: Ol(e.workflowType || "").toUpperCase(),
		workflowId: Ol(e.workflowId || ""),
		workflowModel: Ol(e.workflowModel || ""),
		workflowRunsOn: Ol(e.workflowRunsOn || "").toLowerCase(),
		dateRange: Ol(e.dateRange || ""),
		dateExact: Ol(e.dateExact || ""),
		sort: Ol(e.sort || "mtime_desc", "mtime_desc"),
		semanticMode: Ol(e.semanticMode ? "1" : "")
	});
}
function Al(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	for (let n of Dl) e[n] !== void 0 && (t[n] = e[n]);
	return !t.type && t.source && (t.type = t.source), !t.source && t.type && (t.source = t.type), t.kind ||= e.kind || "image", Array.isArray(t.tags) && (t.tags = t.tags.slice(0, 80)), Array.isArray(t.auto_tags) && (t.auto_tags = t.auto_tags.slice(0, 80)), t;
}
function jl(e) {
	if (!e || typeof e != "object") return null;
	let t = Number(e.at || 0) || 0;
	if (!t || Date.now() - t > bl) return null;
	let n = Array.isArray(e.assets) ? e.assets.map(Al).filter(Boolean) : [];
	if (!n.length) return null;
	let r = Number(e.total ?? n.length), i = Number(e.offset ?? n.length);
	return {
		assets: n,
		title: Ol(e.title || "Cached", "Cached"),
		at: t,
		total: Number.isFinite(r) ? Math.max(0, r) : n.length,
		offset: Number.isFinite(i) ? Math.max(n.length, i) : n.length,
		done: !!e.done,
		query: Ol(e.query || "*", "*")
	};
}
function Ml() {
	try {
		return globalThis?.localStorage || null;
	} catch {
		return null;
	}
}
Tl() || El();
function Nl(e) {
	try {
		let t = globalThis?.sessionStorage;
		if (!t || !e) return;
		let n = t.getItem?.(yl);
		if (!n) return;
		e.getItem?.(yl) || e.setItem(yl, n), t.removeItem(yl);
	} catch (e) {
		console.debug?.(e);
	}
}
function Pl() {
	let e = Date.now();
	for (let [t, n] of hl.entries()) {
		let r = Number(n?.at || 0) || 0;
		(!r || e - r > bl) && hl.delete(t);
	}
	for (; hl.size > _l;) {
		let e = hl.keys().next().value;
		if (!e) break;
		hl.delete(e);
	}
}
function Fl() {
	if (!Tl()) Sl = !0, El();
	else if (!Sl) {
		Sl = !0;
		try {
			let e = Ml();
			Nl(e);
			let t = e?.getItem?.(yl);
			if (!t) return;
			let n = JSON.parse(t), r = Array.isArray(n?.entries) ? n.entries : [];
			for (let e of r) {
				if (!Array.isArray(e) || e.length < 2) continue;
				let t = String(e[0] || ""), n = jl(e[1]);
				t && n && hl.set(t, n);
			}
			Pl();
		} catch (e) {
			console.debug?.(e);
		}
	}
}
function Il() {
	if (!Tl()) El();
	else try {
		Pl();
		let e = Ml();
		if (!e) return;
		let t = Array.from(hl.entries()).map(([e, t]) => [e, {
			...t,
			assets: Array.isArray(t?.assets) ? t.assets.slice(0, vl) : []
		}]);
		e.setItem(yl, JSON.stringify({ entries: t }));
	} catch (e) {
		console.debug?.(e);
	}
}
function Ll() {
	Tl() ? (wl = !0, Cl ||= setTimeout(() => {
		Cl = null, wl && (wl = !1, Il());
	}, xl)) : (El(), wl = !1);
}
function Rl() {
	Cl &&= (clearTimeout(Cl), null), wl && (wl = !1, Il());
}
function zl(e) {
	if (!Tl()) return null;
	Fl();
	let t = jl(hl.get(e));
	return t ? (hl.delete(e), hl.set(e, t), Ll(), t) : (hl.delete(e), Ll(), null);
}
function Bl(e) {
	return Tl() ? (Fl(), !!jl(hl.get(e))) : !1;
}
function Vl(e, t) {
	if (!Tl() || !e || !t || typeof t != "object") return !1;
	let n = jl({
		...t,
		at: t.at || Date.now()
	});
	return n ? (hl.delete(e), hl.set(e, n), Ll(), ml.put(String(e || ""), n).catch((e) => {
		console.debug?.(e);
	}), !0) : !1;
}
// ui/vue/grid/useAssetCollection.ts
function Hl(e) {
	return !e || typeof e != "object" ? "" : [
		e.source || e.type || "output",
		e.root_id || e.custom_root_id || "",
		e.subfolder || "",
		e.filename || e.filepath || e.path || e.fullpath || e.full_path || ""
	].join("|").trim().toLowerCase();
}
function Ul(e = [], { assetKey: t = Hl } = {}) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let i of Array.isArray(e) ? e : []) {
		if (!i || typeof i != "object") continue;
		let e = i.id == null ? "" : String(i.id), a = t(i);
		e && n.set(e, i), a && r.set(a, i);
	}
	return {
		byId: n,
		byKey: r
	};
}
function Wl(e, { assetKey: t = Hl } = {}) {
	if (!e || typeof e != "object") return e;
	let n = Ul(Array.isArray(e.assets) ? e.assets : [], { assetKey: t });
	return e.assetIdSet = new Set(n.byId.keys()), e.seenKeys = new Set(n.byKey.keys()), e;
}
function Gl(e, t = [], { assetKey: n = Hl } = {}) {
	if (!e || typeof e != "object") return 0;
	let r = new Set((Array.isArray(t) ? t : [t]).map((e) => e == null ? "" : typeof e == "object" && e?.id != null ? String(e.id) : String(e)).map((e) => e.trim()).filter(Boolean));
	if (!r.size) return 0;
	let i = 0;
	return e.assets = (Array.isArray(e.assets) ? e.assets : []).filter((e) => {
		let t = e?.id == null ? "" : String(e.id);
		return !t || !r.has(t) || (i += 1, !1);
	}), i > 0 && Wl(e, { assetKey: n }), i;
}
// ui/vue/grid/usePagedAssets.ts
function Kl({ assets: e = [], count: t = null, limit: n = 0, offset: r = 0, total: i = null } = {}) {
	let a = Array.isArray(e) ? e.length : 0, o = t == null ? a : Math.max(0, Number(t) || 0);
	if (o <= 0) return 0;
	let s = Math.max(0, Number(n) || 0), c = Math.max(0, Number(r) || 0), l = i == null ? null : Math.max(0, Number(i) || 0), u = l == null ? null : Math.max(0, l - c);
	if (s <= 0 || l == null) return o;
	if (o >= s) return s;
	let d = Math.min(s, u ?? 0);
	return d <= 0 ? o : Math.max(o, d);
}
async function ql({ fetchPage: e, applyPage: t, getLimit: n, canContinue: r = null, beforeApplyPage: i = null, onEmptyPage: a = null, maxEmptyPages: o = 6 } = {}) {
	if (typeof e != "function" || typeof t != "function") return {
		ok: !1,
		error: /* @__PURE__ */ Error("fetchPage and applyPage are required")
	};
	let s = Math.max(1, Number(o) || 1), c = null, l = null;
	for (let o = 0; o < s; o += 1) {
		if (typeof r == "function" && !r({ emptyPageIndex: o })) return {
			ok: !0,
			skipped: !0,
			hidden: !0
		};
		let s = Math.max(1, Number(typeof n == "function" ? n(o) : n) || 1), u = await e({
			limit: s,
			emptyPageIndex: o
		});
		if (u?.skipped) return u;
		if (!u?.ok) return u || {
			ok: !1,
			error: "Failed to load assets"
		};
		if (typeof i == "function") {
			let e = await i(u, {
				limit: s,
				emptyPageIndex: o
			});
			if (e) return e;
		}
		let d = t(u, {
			limit: s,
			emptyPageIndex: o
		}) || {}, f = {
			ok: !0,
			page: u,
			limit: s,
			emptyPageIndex: o,
			count: Number(d.count ?? u?.count ?? 0) || 0,
			total: d.total,
			added: Number(d.added || 0) || 0,
			advanced: Number(d.advanced || 0) || 0,
			done: !!d.done
		};
		if (c ||= f, l = f, f.done || f.added > 0) return f;
		if (typeof a == "function" && a(f), f.advanced <= 0) break;
	}
	return {
		ok: !0,
		skippedEmpty: !0,
		count: c?.count ?? 0,
		total: l?.total ?? c?.total ?? null,
		added: l?.added ?? 0,
		advanced: l?.advanced ?? 0,
		firstResult: c,
		lastResult: l
	};
}
function Jl({ query: e, collection: t, fetchPage: n, pageSize: r = 80, getPageSize: i = null } = {}) {
	let a = hr({
		offset: 0,
		cursor: null,
		total: null,
		loading: !1,
		error: null,
		done: !1,
		requestId: 0
	}), o = K(() => t?.items?.value || []), s = K(() => !a.loading && !a.done);
	function c() {
		return e && typeof e == "object" && "value" in e ? e.value : e;
	}
	function l() {
		return typeof i == "function" ? Math.max(1, Number(i()) || 1) : r && typeof r == "object" && "value" in r ? Math.max(1, Number(r.value) || 1) : Math.max(1, Number(r) || 1);
	}
	function u(e = {}) {
		return !e || typeof e != "object" || (Object.prototype.hasOwnProperty.call(e, "offset") && (a.offset = Math.max(0, Number(e.offset || 0) || 0)), Object.prototype.hasOwnProperty.call(e, "cursor") && (a.cursor = e.cursor || null), Object.prototype.hasOwnProperty.call(e, "total") && (a.total = e.total == null ? null : Math.max(0, Number(e.total) || 0)), Object.prototype.hasOwnProperty.call(e, "loading") && (a.loading = !!e.loading), Object.prototype.hasOwnProperty.call(e, "error") && (a.error = e.error || null), Object.prototype.hasOwnProperty.call(e, "done") && (a.done = !!e.done), Object.prototype.hasOwnProperty.call(e, "requestId") && (a.requestId = Math.max(0, Number(e.requestId || 0) || 0))), d();
	}
	function d() {
		return {
			offset: a.offset,
			cursor: a.cursor,
			total: a.total,
			loading: a.loading,
			error: a.error,
			done: a.done,
			requestId: a.requestId
		};
	}
	function f(e, { limit: n = l() } = {}) {
		let r = Array.isArray(e?.assets) ? e.assets : [], i = e?.total == null ? null : Number(e.total) || 0, o = Kl({
			assets: r,
			count: e?.count,
			limit: Number(e?.limit || n) || n,
			offset: a.offset,
			total: i
		}), s = Number(t?.append?.(r) || 0) || 0;
		return a.offset += o, (e?.next_cursor != null || e?.nextCursor != null) && (a.cursor = e.next_cursor || e.nextCursor || null), e?.total != null && (a.total = i), (o <= 0 || e?.has_more === !1 || e?.hasMore === !1 || a.total != null && a.total > 0 && a.offset >= a.total) && (a.done = !0), {
			added: s,
			advanced: o
		};
	}
	async function p() {
		if (a.loading || a.done) return {
			ok: !0,
			skipped: !0
		};
		if (typeof n != "function") return a.error = /* @__PURE__ */ Error("fetchPage is required"), {
			ok: !1,
			error: a.error
		};
		let e = a.requestId, t = l();
		a.loading = !0, a.error = null;
		try {
			let r = await n({
				query: c(),
				offset: a.offset,
				cursor: a.cursor,
				limit: t,
				requestId: e
			});
			return e === a.requestId ? r?.ok ? {
				ok: !0,
				...f(r, { limit: t })
			} : (a.error = r?.error || /* @__PURE__ */ Error("Failed to load assets"), {
				ok: !1,
				error: a.error
			}) : {
				ok: !1,
				stale: !0
			};
		} catch (t) {
			return e === a.requestId ? (a.error = t, {
				ok: !1,
				error: t
			}) : {
				ok: !1,
				stale: !0
			};
		} finally {
			e === a.requestId && (a.loading = !1);
		}
	}
	async function m({ getLimit: e = l, canContinue: t = null, beforeApplyPage: r = null, onEmptyPage: i = null, maxEmptyPages: o = 6, fetchPage: s = n } = {}) {
		if (a.loading || a.done) return {
			ok: !0,
			skipped: !0
		};
		if (typeof s != "function") return a.error = /* @__PURE__ */ Error("fetchPage is required"), {
			ok: !1,
			error: a.error
		};
		let u = a.requestId;
		a.loading = !0, a.error = null;
		try {
			let n = await ql({
				maxEmptyPages: o,
				canContinue: t,
				getLimit: e,
				beforeApplyPage: r,
				onEmptyPage: i,
				fetchPage: async ({ limit: e, emptyPageIndex: t }) => {
					let n = await s({
						query: c(),
						offset: a.offset,
						cursor: a.cursor,
						limit: e,
						requestId: u,
						emptyPageIndex: t
					});
					return u === a.requestId ? n : {
						ok: !1,
						stale: !0,
						error: "Stale page"
					};
				},
				applyPage: (e, { limit: t, emptyPageIndex: n }) => ({
					...f(e, {
						limit: t,
						emptyPageIndex: n
					}),
					count: Number(e?.count || 0) || 0,
					total: a.total,
					done: a.done
				})
			});
			return n?.ok || n?.stale || n?.aborted || (a.error = n?.error || /* @__PURE__ */ Error("Failed to load assets")), n;
		} catch (e) {
			return u === a.requestId ? (a.error = e, {
				ok: !1,
				error: e
			}) : {
				ok: !1,
				stale: !0
			};
		} finally {
			u === a.requestId && (a.loading = !1);
		}
	}
	async function h(n = void 0) {
		return a.requestId += 1, a.offset = 0, a.cursor = null, a.total = null, a.loading = !1, a.error = null, a.done = !1, t?.reset?.(), n !== void 0 && e && typeof e == "object" && "value" in e && (e.value = n), p();
	}
	return {
		state: a,
		items: o,
		canLoadMore: s,
		getPageState: d,
		setPageState: u,
		applyPage: f,
		loadMore: p,
		loadUntilVisible: m,
		reset: h
	};
}
// ui/vue/composables/useVirtualGrid.ts
function Yl(e, t) {
	if (!t || typeof t != "object") return !1;
	let n = Zc(e?.dataset || {}), r = n.scope, i = n.subfolder.toLowerCase(), a = n.kind, o = n.workflowOnly, s = n.minRating, c = n.workflowType.toLowerCase(), l = String(n.workflowId || "").trim(), u = n.dateExact, d = String(t?.subfolder || "").trim().toLowerCase(), f = String(t?.type || t?.source || "output").trim().toLowerCase(), p = String(t?.kind || "").trim().toLowerCase(), m = String(t?.workflow_type || t?.workflowType || "").trim().toLowerCase(), h = String(t?.workflow_id || t?.workflowId || t?.metadata?.workflow_id || t?.metadata?.workflow?.id || "").trim(), g = String(t?.date_exact || t?.date || "").trim(), _ = t?.has_workflow ?? t?.hasWorkflow ?? null;
	return !(r && r !== "all" && f && f !== r || i && d !== i || a && p && p !== a || o && _ !== null && !_ || s > 0 && (Number(t?.rating || 0) || 0) < s || c && m !== c || l && h && h !== l || u && g && g !== u);
}
async function Xl(e, t, n, r, i, { requestId: a = 0, signal: o = null, cursor: s = null } = {}) {
	let c = (e) => {
		if (typeof e == "string") return e;
		if (e && typeof e == "object") {
			if (typeof e.value == "string") return e.value;
			if (typeof e.target?.value == "string") return e.target.value;
		}
		return String(e || "");
	}, l = Zc(e?.dataset || {}), { scope: u, customRootId: d, subfolder: f, kind: p, workflowOnly: m, minRating: h, minSizeMB: g, maxSizeMB: _, resolutionCompare: v, minWidth: y, minHeight: b, maxWidth: x, maxHeight: S, workflowType: C, workflowId: w, workflowModel: T, workflowRunsOn: E, dateRange: D, dateExact: O, metadataSearchMode: k } = l, A = l.sort || "mtime_desc", j = c(t).trim() || "*", M = /^\[object\s+HTML.*Element\]$/i.test(j) ? "*" : j, N = i.sanitizeQuery(M) || M;
	try {
		let t = String(u || "").toLowerCase() === "output", c = tl({
			...l,
			q: N
		}), j = t && Number(r ?? 0) === 0 && N === "*" && !c && String(A || "mtime_desc").toLowerCase() === "mtime_desc", M = !(t && (Number(r ?? 0) > 0 || j)), ee = !!l.groupStacks, te = Number(r ?? 0) > 0 ? null : s || null, ne = i.buildListURL({
			q: N,
			limit: n,
			offset: r,
			scope: u,
			subfolder: f,
			customRootId: d || null,
			kind: p || null,
			hasWorkflow: m ? !0 : null,
			minRating: h > 0 ? h : null,
			minSizeMB: g > 0 ? g : null,
			maxSizeMB: _ > 0 ? _ : null,
			resolutionCompare: v,
			minWidth: y > 0 ? y : null,
			minHeight: b > 0 ? b : null,
			maxWidth: x > 0 ? x : null,
			maxHeight: S > 0 ? S : null,
			workflowType: C || null,
			workflowId: w || null,
			workflowModel: T || null,
			runsOn: E || null,
			dateRange: D || null,
			dateExact: O || null,
			sort: A,
			cursor: te,
			includeTotal: M,
			groupStacks: ee,
			metadataMode: k || null
		}), P = await i.get(ne, {
			timeoutMs: 12e4,
			...o ? { signal: o } : {}
		});
		try {
			let t = i.getGridState(e);
			if (t && Number(t.requestId) !== Number(a)) return {
				ok: !1,
				stale: !0,
				error: "Stale response"
			};
		} catch (e) {
			console.debug?.(e);
		}
		if (P.ok) {
			let e = P.data?.assets || [], t = Array.isArray(e) ? e.length : 0, n = P.data?.total;
			return {
				ok: !0,
				assets: e,
				total: n == null ? null : Number(n ?? 0) || 0,
				count: t,
				limit: Math.max(0, Number(P.data?.limit) || 0),
				offset: Math.max(0, Number(P.data?.offset) || 0),
				nextCursor: P.data?.next_cursor || P.data?.nextCursor || null,
				hasMore: typeof P.data?.has_more == "boolean" ? P.data.has_more : null,
				sortKey: A,
				safeQuery: N
			};
		}
		try {
			if (String(P?.code || "") === "ABORTED") return {
				ok: !1,
				aborted: !0,
				error: "Aborted"
			};
		} catch (e) {
			console.debug?.(e);
		}
		return {
			ok: !1,
			error: P.error
		};
	} catch (e) {
		try {
			if (String(e?.name || "") === "AbortError") return {
				ok: !1,
				aborted: !0,
				error: "Aborted"
			};
		} catch (e) {
			console.debug?.(e);
		}
		return {
			ok: !1,
			error: e.message
		};
	}
}
function Zl(e, t) {
	switch (t) {
		case "mtime_desc": return -(Number(e?.mtime) || 0);
		case "mtime_asc": return Number(e?.mtime) || 0;
		case "name_asc":
		case "name_desc": return String(e?.filename || "").toLowerCase();
		default: return -(Number(e?.mtime) || 0);
	}
}
function Ql(e, t, n) {
	if (n === "name_desc") {
		let n = String(e?.filename || "").toLowerCase(), r = String(t?.filename || "").toLowerCase();
		return n > r ? -1 : +(n < r);
	}
	let r = Zl(e, n), i = Zl(t, n);
	return r < i ? -1 : +(r > i);
}
function $l(e, t, n) {
	return n === "name_asc" ? String(e) < String(t) : n === "name_desc" ? String(e) > String(t) : Number(e) < Number(t);
}
function eu(e, t, n) {
	let r = Zl(t, n);
	for (let t = 0; t < e.length; t++) if ($l(r, Zl(e[t], n), n)) return t;
	return e.length;
}
function tu(e, t) {
	let n = t.get(e);
	return n || (n = {
		pending: /* @__PURE__ */ new Map(),
		timer: null,
		flushing: !1
	}, t.set(e, n)), n;
}
function nu(e) {
	return String(e ?? "").trim().toLowerCase();
}
function ru(e) {
	return e?._mjrLivePlaceholder === !0 || e?.is_live_placeholder === !0 || String(e?.id || "").trim().toLowerCase().startsWith("live:");
}
function iu(e) {
	if (!e || typeof e != "object") return e;
	try {
		delete e._mjrLivePlaceholder, delete e._mjrLiveStatus, delete e._mjrLiveLabel, delete e.is_live_placeholder;
	} catch (e) {
		console.debug?.(e);
	}
	return e;
}
function au(e) {
	if (!e || typeof e != "object") return "";
	let t = nu(e?.type || e?.source || "output"), n = nu(e?.root_id || e?.custom_root_id || ""), r = nu(e?.subfolder || ""), i = nu(e?.filename || "");
	if (i) return `${t}|${n}|${r}|${i}`;
	let a = nu(e?.filepath || e?.path || e?.fullpath || e?.full_path || "");
	return a ? `${t}|${n}|path|${a}` : "";
}
function ou(e, t, n) {
	let r = Array.isArray(e?.assets) ? e.assets : [];
	if (t) {
		let e = r.findIndex((e) => String(e?.id || "") === t);
		if (e > -1) return e;
	}
	let i = au(n);
	return i ? r.findIndex((e) => au(e) === i) : -1;
}
function su(e, t) {
	return !t || typeof t != "object" || !e || typeof e != "object" ? !1 : ru(t) ? !0 : ![
		"filename",
		"filepath",
		"path",
		"fullpath",
		"full_path",
		"subfolder",
		"type",
		"source",
		"root_id",
		"custom_root_id",
		"kind",
		"rating",
		"workflow_type",
		"workflowType",
		"date_exact",
		"date"
	].some((t) => Object.prototype.hasOwnProperty.call(e, t));
}
function cu(e, t) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = [], a = !1;
	for (let o of Array.isArray(e?.assets) ? e.assets : []) {
		let e = o?.id == null ? "" : String(o.id), s = t.assetKey(o);
		e && n.has(e) || s && r.has(s) ? a = !0 : (e && n.add(e), s && r.add(s), i.push(o));
	}
	a && (e.assets = i), Wl(e, { assetKey: t.assetKey });
}
function lu(e, t) {
	let n = t.upsertState.get(e);
	if (!n || n.pending.size === 0 || n.flushing) return;
	n.flushing = !0, n.timer &&= (clearTimeout(n.timer), null);
	let r = new Map(n.pending);
	for (let e of r.keys()) n.pending.delete(e);
	let i = t.getOrCreateState(e), a = t.ensureVirtualGrid(e, i);
	try {
		let n = !1;
		for (let [a, o] of r.entries()) {
			let r = ru(o);
			i.assetKeyFn = t.assetKey;
			let s = Pi(o, i, t.loadMajoorSettings);
			if (Array.isArray(s?.removed) && s.removed.length) {
				let e = new Set(s.removed);
				i.assets = i.assets.filter((t) => {
					let n = !e.has(t);
					return n || Mi(i, t, i), n;
				});
				try {
					i.hiddenPngSiblings = (Number(i.hiddenPngSiblings || 0) || 0) + s.removed.length;
				} catch (e) {
					console.debug?.(e);
				}
				n = !0;
			}
			if (s?.hidden) {
				try {
					i.hiddenPngSiblings = (Number(i.hiddenPngSiblings || 0) || 0) + 1;
				} catch (e) {
					console.debug?.(e);
				}
				continue;
			}
			let c = i.assets.findIndex((e) => String(e.id) === a), l = c > -1 ? i.assets[c] : null, u = l ? {
				...l,
				...o
			} : o, d = c > -1 ? c : ou(i, a, u), f = d > -1 ? i.assets[d] : null, p = f ? {
				...f,
				...o
			} : u, m = t.assetKey(u);
			if (!Yl(e, p)) {
				if (d > -1) {
					if (su(o, f)) {
						Object.assign(f, o), r || iu(f), i.assets[d] = { ...f }, n = !0;
						continue;
					}
					let [e] = i.assets.splice(d, 1);
					Mi(i, e, i), n = !0;
				}
			} else if (d > -1) {
				let e = t.assetKey(f);
				Object.assign(f, o), r || iu(f);
				let a = { ...f }, s = t.assetKey(a);
				i.assets[d] = a, e && e !== s && (i.seenKeys?.delete?.(e), s && i.seenKeys?.add?.(s)), n = !0;
			} else if (!(i.seenKeys.has(m) || o.id != null && i.assetIdSet?.has?.(a))) {
				let t = Zc(e?.dataset || {}).sort || "mtime_desc", s = r ? u : iu({ ...u }), c = eu(i.assets, s, t);
				i.seenKeys.add(m), o.id != null && i.assetIdSet?.add?.(a), i.assets.splice(c, 0, s), n = !0;
			}
		}
		if (n && a) {
			cu(i, t);
			try {
				e.dataset.mjrHiddenPngSiblings = String(Number(i.hiddenPngSiblings || 0) || 0);
			} catch (e) {
				console.debug?.(e);
			}
			a.setItems(i.assets);
		}
	} finally {
		if (n.flushing = !1, n.pending.size > 0 && !n.timer) {
			let r = Math.min(16, t.debounceMs);
			n.timer = setTimeout(() => {
				n.timer = null, lu(e, t);
			}, r);
		}
	}
}
function uu(e, t, n) {
	if (!t || !t.id) return !1;
	let r = n.getOrCreateState(e), i = String(t.id);
	if (!n.ensureVirtualGrid(e, r)) return !1;
	let a = tu(e, n.upsertState);
	return a.pending.set(i, t), a.pending.size >= n.maxBatchSize ? lu(e, n) : !a.timer && !a.flushing && (a.timer = setTimeout(() => {
		a.timer = null, lu(e, n);
	}, n.debounceMs)), !0;
}
// ui/vue/components/grid/gridDomBridge.ts
function du(e) {
	let t = String(e ?? "");
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(t);
	} catch (e) {
		console.debug?.(e);
	}
	return t.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function fu(e) {
	if (!e) return [];
	try {
		return Array.from(e.querySelectorAll?.(".mjr-asset-card") || []);
	} catch (e) {
		return console.debug?.(e), [];
	}
}
function pu(e) {
	if (!e) return null;
	try {
		return e.querySelector?.(".mjr-asset-card.is-selected") || null;
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function mu(e, t) {
	if (!e) return null;
	let n = String(t || "").trim();
	if (!n) return null;
	try {
		return e.querySelector?.(`.mjr-asset-card[data-mjr-asset-id="${du(n)}"]`) || null;
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function hu(e, t = 0) {
	let n = e?.dataset?.mjrShown, r = Number(n);
	return Number.isFinite(r) ? Math.max(0, r) : Math.max(0, Number(t) || 0);
}
// ui/vue/composables/useGridLoader.ts
var gu = 200, _u = 50, vu = /* @__PURE__ */ new WeakMap(), yu = /* @__PURE__ */ new Set([
	"collection",
	"filter",
	"initial",
	"scope",
	"search",
	"sort"
]), bu = 0;
function xu(e) {
	return new Promise((t) => setTimeout(t, Math.max(0, Number(e) || 0)));
}
function Su(e) {
	if (!e || typeof e != "object") return "";
	if (e.id != null && String(e.id).trim()) return `id:${String(e.id).trim()}`;
	let t = String(e?.type || e?.source || "output").trim().toLowerCase(), n = String(l(e) || "").trim().toLowerCase(), r = String(e?.subfolder || "").trim().toLowerCase(), i = String(e?.filename || "").trim().toLowerCase();
	if (i) return `${t}|${n}|${r}|${i}`;
	let a = String(e?.filepath || e?.path || e?.fullpath || e?.full_path || "").trim().toLowerCase();
	return a ? `${t}|${n}|path|${a}` : "";
}
function Cu(e) {
	if (e == null) return e;
	let t = String(e);
	return t.trim() === "" ? t : t.trim() === "*" ? "*" : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/[<>]/g, " ").replace(/\s+/g, " ").trim() || t;
}
function wu(e) {
	if (typeof e == "string") return e;
	if (e && typeof e == "object") {
		if (typeof e.value == "string") return e.value;
		if (typeof e.target?.value == "string") return e.target.value;
		try {
			if (typeof e.querySelector == "function") {
				let t = e.querySelector("#mjr-search-input") || e.querySelector("input.mjr-input") || e.querySelector("input[type='text']") || e.querySelector("textarea");
				if (t && typeof t.value == "string") return t.value;
			}
		} catch (e) {
			console.debug?.(e);
		}
	}
	return String(e || "");
}
function Tu(e) {
	return e ? typeof e == "object" && "value" in e ? e.value || null : e : null;
}
async function Eu() {
	await qn();
}
function Du(e, t) {
	let n = String(e || "Failed to load");
	try {
		let e = String(t?.message || t || "").trim(), r = e.toLowerCase();
		return e ? r.includes("database is locked") || r.includes("database table is locked") || r.includes("database schema is locked") ? `${n}: the database is temporarily locked. Please retry in a few seconds.` : `${n}: ${e}` : n;
	} catch {
		return n;
	}
}
function Ou(e, t) {
	let n = Math.max(1, Math.min(z.MAX_PAGE_SIZE, Number(e) || 1)), r = Math.max(0, Number(t) || 0);
	if (r <= 0) return n;
	let i = 2 ** Math.min(r, 5);
	return Math.max(1, Math.min(z.MAX_PAGE_SIZE, n * i));
}
function ku() {
	try {
		let e = typeof navigator < "u" ? navigator : null, t = Number(e?.deviceMemory || 0) || 0;
		if (t > 0 && t <= 4 || e?.connection?.saveData === !0) return !0;
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}
function Au() {
	return z.PREFETCH_NEXT_PAGE ? !ku() : !1;
}
function ju(e, t = {}) {
	let n = Array.isArray(e.assets) ? e.assets : [];
	t.rebuildFromVisible && n.length ? ji(e, n, {
		assetKey: t.assetKey || e.assetKeyFn,
		preserveHiddenCount: !!t.preserveHiddenCount
	}) : ji(e, [], {
		assetKey: t.assetKey || e.assetKeyFn,
		preserveHiddenCount: !1
	});
}
function Mu({ gridContainerRef: e, state: t, setLoadingMessage: n, clearLoadingMessage: r, setStatusMessage: i, clearStatusMessage: a, resetAssets: o, setSelection: s, reconcileSelection: c, readScrollElement: u = () => null, readRenderedCards: d = () => [], scrollToAssetId: f = () => {}, canLoadMore: p = null } = {}) {
	let m = !1, h = null, g = null, _ = {
		pagesRequested: 0,
		assetsReceived: 0,
		visibleAssetsAdded: 0,
		hiddenOrDedupedAssets: 0,
		apiTimeMs: 0,
		renderTimeMs: 0,
		resetCount: 0,
		blockedImmediateResetCount: 0,
		scrollRestoreCount: 0,
		lastReloadReason: "",
		lastResetReason: "",
		lastAppendReason: "",
		lastOperation: ""
	};
	function v() {
		try {
			return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
		} catch {
			return Date.now();
		}
	}
	function y(e, t = {}) {
		_.lastOperation = String(e || ""), t.reloadReason && (_.lastReloadReason = String(t.reloadReason || "")), t.appendReason && (_.lastAppendReason = String(t.appendReason || ""));
	}
	function b() {
		return Tu(e);
	}
	function x() {
		return w();
	}
	function S() {
		let e = u();
		return {
			assets: Array.isArray(t.assets) ? t.assets : [],
			pagination: {
				query: String(t.query || "*"),
				offset: Number(t.offset || 0) || 0,
				total: t.total == null ? null : Number(t.total) || 0,
				loading: !!t.loading,
				done: !!t.done,
				requestId: Number(t.requestId || 0) || 0
			},
			selection: {
				selectedIds: Array.isArray(t.selectedIds) ? t.selectedIds.map(String).filter(Boolean) : [],
				activeId: String(t.activeId || ""),
				anchorId: String(t.selectionAnchorId || "")
			},
			viewport: {
				scrollTop: Number(e?.scrollTop || 0) || 0,
				clientHeight: Number(e?.clientHeight || 0) || 0,
				scrollHeight: Number(e?.scrollHeight || 0) || 0
			},
			context: x()
		};
	}
	function C() {
		let e = S();
		return {
			...e,
			counts: {
				loaded: e.assets.length,
				visible: hu(b(), e.assets.length),
				total: e.pagination.total
			},
			metrics: { ..._ }
		};
	}
	function w() {
		let e = b();
		return Zc(e?.dataset || {}, {
			q: Qc(e, t.query || "*"),
			resolutionCompare: e?.dataset?.mjrFilterResolutionCompare || ""
		});
	}
	function T(e = t.query || "*") {
		return {
			...w(),
			query: String(e || "*")
		};
	}
	function E(e) {
		let n = t._mjrLastGridContext || null;
		return n ? String(n.collectionId || "") === String(e.collectionId || "") ? String(n.scope || "") !== String(e.scope || "") || String(n.customRootId || "") !== String(e.customRootId || "") || String(n.subfolder || "") !== String(e.subfolder || "") || String(n.viewScope || "") !== String(e.viewScope || "") ? "scope" : String(n.sort || "") === String(e.sort || "") ? [
			"kind",
			"workflowOnly",
			"minRating",
			"minSizeMB",
			"maxSizeMB",
			"resolutionCompare",
			"minWidth",
			"minHeight",
			"maxWidth",
			"maxHeight",
			"workflowType",
			"workflowId",
			"dateRange",
			"dateExact",
			"semanticMode"
		].some((t) => String(n[t] || "") !== String(e[t] || "")) ? "filter" : String(n.query || "*") === String(e.query || "*") ? "refresh" : "search" : "sort" : "collection" : Array.isArray(t.assets) && t.assets.length ? "unknown" : "initial";
	}
	function D(e, t = {}) {
		let n = String(t?.resetReason || t?.reason || "").trim().toLowerCase(), r = T(e);
		return {
			reason: n || E(r),
			nextContext: r
		};
	}
	function O(e) {
		return yu.has(String(e || "").toLowerCase());
	}
	function k(e = null) {
		try {
			t._mjrLastGridContext = e || T(t.query || "*");
		} catch (e) {
			console.debug?.(e);
		}
	}
	function A({ reset: e = !0, preserveVisibleUntilReady: n = !0 } = {}) {
		return !e || n === !1 ? !1 : Array.isArray(t.assets) && t.assets.length > 0;
	}
	function j() {
		try {
			if (typeof p == "function") return !!p();
		} catch (e) {
			console.debug?.(e);
		}
		return Wc(b(), u());
	}
	function M() {
		if (!z.DEFER_GRID_FETCH_DURING_EXECUTION) return !1;
		try {
			if (!Array.isArray(t.assets) || t.assets.length === 0) return !1;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			return !!String(window.__MJR_EXECUTION_RUNTIME__?.active_prompt_id || "").trim();
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	function N() {
		try {
			h?.timer && clearTimeout(h.timer);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			h?.listener && window.removeEventListener(B.RUNTIME_STATUS, h.listener);
		} catch (e) {
			console.debug?.(e);
		}
		h = null;
	}
	function ee() {
		try {
			g && clearTimeout(g);
		} catch (e) {
			console.debug?.(e);
		}
		g = null;
	}
	function te(e, n = z.PREFETCH_NEXT_PAGE_DELAY_MS) {
		if (!Au()) return;
		ee();
		let r = Math.max(0, Number(n) || 0);
		g = setTimeout(() => {
			g = null, t.requestId !== e || t.done || t.loading || _e().catch((e) => {
				console.debug?.("[AssetsManager][GridLoader] Delayed prefetch failed", e);
			});
		}, r);
	}
	function ne(e, t = {}) {
		N();
		let n = (() => {
			try {
				return kl(w());
			} catch (e) {
				return console.debug?.(e), null;
			}
		})(), r = () => {
			if (M()) {
				try {
					h = {
						...h,
						timer: setTimeout(r, 1250)
					};
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
			N();
			let i = b();
			if (n) {
				let e = null;
				try {
					e = kl(w());
				} catch (e) {
					console.debug?.(e);
				}
				if (e && e !== n) {
					ft("[Grid] Deferred execution reload skipped  -  scope/filter changed during execution");
					return;
				}
			}
			let a = Qc(i, e);
			Promise.resolve().then(() => xe(a, {
				...t || {},
				reset: !0,
				preserveVisibleUntilReady: !0
			})).catch((e) => console.debug?.(e));
		}, i = (e) => {
			String(e?.detail?.active_prompt_id || "").trim() || r();
		};
		h = {
			listener: i,
			timer: setTimeout(r, 1250)
		};
		try {
			window.addEventListener(B.RUNTIME_STATUS, i);
		} catch (e) {
			console.debug?.(e);
		}
	}
	function P(e, t = null) {
		if (!e || typeof e != "object") return "";
		let n = e.id == null ? `${e.type || ""}|${l(e)}|${e.filepath || ""}|${e.subfolder || ""}|${e.filename || ""}` : `id:${e.id}`;
		try {
			return Po(t || b() || globalThis?.__MJR_LAST_ASSETKEY_GRID__, e, n);
		} catch (e) {
			return console.debug?.(e), n;
		}
	}
	function re() {
		try {
			let e = Mt?.() || {}, t = e.grid || {};
			return t.snapshotCacheEnabled === !0 || t.enableSnapshotCache === !0 || e.snapshotCacheEnabled === !0 || e.enableSnapshotCache === !0;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	function ie(e = "") {
		try {
			if (!re()) return;
			let n = b(), r = Array.isArray(t.assets) ? t.assets : [];
			if (!n || !r.length) return;
			let i = r.map(Al).filter(Boolean);
			if (!i.length) return;
			let a = i.length < r.length, o = Number(t.offset || i.length) || i.length, s = Number(t.total ?? i.length), c = Zc(n.dataset || {}, {
				q: Qc(n, t.query || "*"),
				resolutionCompare: n.dataset?.mjrFilterResolutionCompare || ""
			}), l = kl(c);
			if (!l) return;
			Vl(l, {
				assets: i,
				title: String(e || "").trim(),
				query: String(t.query || c.query || "*").trim() || "*",
				total: Number.isFinite(s) ? s : i.length,
				offset: a ? i.length : Math.max(i.length, o),
				done: !a && !!t.done
			});
		} catch (e) {
			console.debug?.(e);
		}
	}
	function F() {
		let e = b();
		if (e) try {
			let t = vu.get(e);
			if (!t) return;
			t.timer &&= (clearTimeout(t.timer), null), t.pending.clear(), t.flushing = !1;
		} catch (e) {
			console.debug?.(e);
		}
	}
	function oe(e, n) {
		let r = v(), i = Array.isArray(n) ? n.length : 0, o = Fi(e, n, t, {
			loadMajoorSettings: Mt,
			clearGridMessage: () => {
				a();
			},
			ensureVirtualGrid: () => t.virtualGrid,
			setFileBadgeCollision: ln,
			assetKey: (t) => P(t, e),
			ensureDupStackCard: (e, t, n) => Io(e, t, n)
		});
		return _.renderTimeMs += Math.max(0, v() - r), _.assetsReceived += i, _.visibleAssetsAdded += Number(o || 0) || 0, _.hiddenOrDedupedAssets += Math.max(0, i - (Number(o || 0) || 0)), o;
	}
	function se(e, t) {
		let n = String(t || "*").trim() || "*";
		return el(Zc(e?.dataset || {}, { q: n }));
	}
	function ce(e) {
		let t = w(), n = Cu(wu(e).trim() || "*") || "*";
		return nl({
			...t,
			q: n
		});
	}
	function le(e, { query: t = "*", limit: n = 0, offset: r = 0 } = {}) {
		if (!e?.ok || e.total == null || !ce(t)) return e;
		let i = Number(e.total), a = Number(e.count ?? e.assets?.length ?? 0) || 0, o = Math.max(1, Number(n) || 1), s = Math.max(0, Number(r) || 0) + a;
		return Number.isFinite(i) && i > 0 && i <= s && a > 0 && a < o ? {
			...e,
			total: null
		} : e;
	}
	async function ue(e, n, r, { requestId: i = 0, signal: a = null } = {}) {
		let o = b();
		if (!o) return {
			ok: !1,
			error: "Grid unavailable"
		};
		if (r === 0) {
			let s = se(o, e), c = Kc();
			if (c && c === s) {
				let o = Gc(s);
				if (o) try {
					let s = await o;
					if (Number(t.requestId) !== Number(i)) return {
						ok: !1,
						stale: !0,
						error: "Stale early fetch"
					};
					if (a?.aborted) return {
						ok: !1,
						aborted: !0,
						error: "Aborted"
					};
					let c = s?.data?.assets;
					if (s?.ok && Array.isArray(c)) {
						ft("[Grid] Using early-fetched data:", c.length, "assets");
						let t = s.data?.total ?? s.meta?.total ?? null;
						return le({
							ok: !0,
							assets: c,
							total: t == null ? null : Number(t) || 0,
							count: c.length,
							limit: n,
							offset: 0,
							nextCursor: s.data?.next_cursor || s.data?.nextCursor || null
						}, {
							query: e,
							limit: n,
							offset: r
						});
					}
				} catch (e) {
					ft("[Grid] Early fetch failed, falling back to normal fetch", e);
				}
			}
		}
		return le(await Xl(o, e, n, r, {
			sanitizeQuery: Cu,
			buildListURL: ye,
			get: ae,
			getGridState: () => t
		}, {
			requestId: i,
			signal: a ?? void 0,
			cursor: t.cursor || null
		}), {
			query: e,
			limit: n,
			offset: r
		});
	}
	let de = Jl({
		query: {
			get value() {
				return t.query || "*";
			},
			set value(e) {
				t.query = String(e || "*") || "*";
			}
		},
		collection: {
			append(e = []) {
				let t = b();
				return t && e.length && Number(oe(t, e) || 0) || 0;
			},
			reset() {}
		},
		fetchPage: async ({ query: e, limit: n, offset: r, requestId: i }) => {
			let a = v();
			_.pagesRequested += 1;
			let o = await ue(e, n, r, {
				requestId: i,
				signal: t.abortController?.signal || null
			});
			return _.apiTimeMs += Math.max(0, v() - a), o;
		},
		pageSize: z.DEFAULT_PAGE_SIZE
	});
	function fe() {
		de.setPageState({
			offset: t.offset,
			cursor: t.cursor,
			total: t.total,
			done: t.done,
			requestId: t.requestId,
			loading: !1,
			error: null
		});
	}
	function pe(e = {}, { syncPaged: n = !0 } = {}) {
		e && typeof e == "object" && (Object.prototype.hasOwnProperty.call(e, "offset") && (t.offset = Math.max(0, Number(e.offset || 0) || 0)), Object.prototype.hasOwnProperty.call(e, "cursor") && (t.cursor = e.cursor || null), Object.prototype.hasOwnProperty.call(e, "total") && (t.total = e.total == null ? null : Math.max(0, Number(e.total) || 0)), Object.prototype.hasOwnProperty.call(e, "done") && (t.done = !!e.done), n && fe());
	}
	function me() {
		pe(de.getPageState(), { syncPaged: !1 });
	}
	function he() {
		let e = Array.isArray(t.assets) ? t.assets.length : 0;
		e <= 0 || t.done || Number(t.offset || 0) >= e || pe({ offset: e }, { syncPaged: !0 });
	}
	function ge({ title: e = "", showEmptyMessage: n = !0 } = {}) {
		r(), Array.isArray(t.assets) && t.assets.length ? (a(), ie(e || t.query)) : !n || t.statusMessage && t.statusError || i("No assets found");
		let o = (Array.isArray(t.assets) ? t.assets : []).map((e) => String(e?.id || "")).filter(Boolean);
		(t.done || Number.isFinite(Number(t.total)) && Number(t.total || 0) <= o.length) && c(o, { activeId: t.activeId });
	}
	async function _e() {
		let e = b();
		if (!e || t.loading || t.done) return {
			ok: !0,
			skipped: !0
		};
		let n = u(), c = Number(n?.scrollTop || 0) || 0, l = !1, d = () => {
			l = !0;
		};
		try {
			n?.addEventListener?.("scroll", d, {
				passive: !0,
				once: !0
			});
		} catch (e) {
			console.debug?.(e);
		}
		let f = Array.isArray(t.selectedIds) ? t.selectedIds.join("|") : "", p = String(t.activeId || "");
		if (y("appendNextPage", { appendReason: "pagination" }), !j()) return !t.assets.length && !t.loading && Au() && te(t.requestId, 400), {
			ok: !0,
			skipped: !0,
			hidden: !0
		};
		if (M()) return {
			ok: !0,
			skipped: !0,
			busy: !0
		};
		let h = Math.max(1, Math.min(z.MAX_PAGE_SIZE, z.DEFAULT_PAGE_SIZE)), g = Date.now();
		t.loading = !0, a();
		try {
			if (!t.done) {
				if (!j()) return {
					ok: !0,
					skipped: !0,
					hidden: !0
				};
				m || he(), fe();
				let n = t.requestId, r = await de.loadUntilVisible({
					maxEmptyPages: 6,
					canContinue: () => j(),
					getLimit: (e) => Ou(h, e),
					beforeApplyPage: (e) => {
						if (t.requestId !== n) return {
							ok: !1,
							stale: !0
						};
						let r = (Array.isArray(e.assets) ? e.assets : []).length > 0;
						if (!m) return null;
						let i = e.total != null && Number(e.total) === 0;
						return r || i ? (o({
							query: t.query || "*",
							total: null,
							done: !1
						}), pe({
							offset: 0,
							cursor: null,
							total: null,
							done: !1
						}), ju(t), _.resetCount += 1, m = !1, null) : Array.isArray(t.assets) && t.assets.length ? (ft("[Grid LoadPage] empty response with cached visible assets  -  preserving cached view", {
							offset: t.offset,
							query: t.query
						}), {
							ok: !0,
							count: 0,
							total: t.total,
							preservedCached: !0
						}) : null;
					},
					onEmptyPage: (e) => {
						e.emptyPageIndex <= 0 || ft(`[Grid LoadPage] fetched adaptive page with no visible additions: offset=${t.offset}, fetched=${e.count}, consumed=${e.advanced}, added=${e.added}, limit=${e.limit}, done=${t.done}, visibleCount=${t.assets.length}, total=${t.total}`);
					}
				});
				if (me(), he(), !r.ok) return r.aborted || r.stale || (pe({ done: !0 }), i(Du("Failed to load assets", r?.error || "Unknown error"), { error: !0 })), r;
				if (r.preservedCached) return r;
				if (t.done || r.added > 0) return ie(t.query || Qc(e, "*")), {
					ok: !0,
					count: r.count,
					total: t.total
				};
				let a = r.lastResult || r.firstResult || r;
				return ft(`[Grid LoadPage] fetched one page with no visible additions: offset=${t.offset}, fetched=${r.count}, consumed=${a.advanced}, added=${a.added}, limit=${a.limit || h}, done=${t.done}, visibleCount=${t.assets.length}, total=${t.total}`), !t.done && Au() && te(Number(t.requestId ?? 0) || 0, Math.min(z.PREFETCH_NEXT_PAGE_DELAY_MS ?? 700, 250)), {
					ok: !0,
					count: r.count,
					total: t.total,
					skippedEmpty: !0
				};
			}
			return {
				ok: !0,
				count: 0,
				total: t.total
			};
		} catch (e) {
			try {
				if (String(e?.name || "") === "AbortError") return {
					ok: !1,
					aborted: !0,
					error: "Aborted"
				};
			} catch (e) {
				console.debug?.(e);
			}
			return i(Du("Failed to load assets", e), { error: !0 }), {
				ok: !1,
				error: e?.message || String(e)
			};
		} finally {
			try {
				n?.removeEventListener?.("scroll", d);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n && !l && Number(n.scrollTop || 0) !== c && (n.scrollTop = c, _.scrollRestoreCount += 1);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				((Array.isArray(t.selectedIds) ? t.selectedIds.join("|") : "") !== f || String(t.activeId || "") !== p) && typeof s == "function" && s(f ? f.split("|").filter(Boolean) : [], p, { preserveAnchor: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = Date.now() - g;
				e < bu && await xu(bu - e);
			} catch (e) {
				console.debug?.(e);
			}
			t.loading = !1, r();
		}
	}
	let ve = null;
	function be(e = 250) {
		y("refreshHead", { appendReason: "snapshotHeadRefresh" });
		try {
			ve && clearTimeout(ve);
		} catch (e) {
			console.debug?.(e);
		}
		let n = t.requestId, r = null;
		try {
			r = kl(w());
		} catch (e) {
			console.debug?.(e);
		}
		ve = setTimeout(async () => {
			if (ve = null, Number(t.requestId) !== Number(n) || M() || !b()) return;
			if (r) {
				let e = null;
				try {
					e = kl(w());
				} catch (e) {
					console.debug?.(e);
				}
				if (e && e !== r) {
					ft("[Grid] Snapshot head refresh skipped  -  context changed");
					return;
				}
			}
			let e = Math.max(1, Math.min(z.MAX_PAGE_SIZE, z.DEFAULT_PAGE_SIZE));
			try {
				let i = await ue(t.query || "*", e, 0, {
					requestId: n,
					signal: t.abortController?.signal || null
				});
				if (Number(t.requestId) !== Number(n)) return;
				if (r) {
					let e = null;
					try {
						e = kl(w());
					} catch (e) {
						console.debug?.(e);
					}
					if (e && e !== r) {
						ft("[Grid] Snapshot head refresh discarded  -  context changed mid-fetch");
						return;
					}
				}
				if (!i?.ok) return;
				let a = Array.isArray(i.assets) ? i.assets : [];
				if (i.total != null && pe({ total: i.total }), !a.length) return;
				let o = 0;
				for (let e of a) e && e.id != null && ke(e) && (o += 1);
				o > 0 && (ie(t.query || "*"), ft("[Grid] Snapshot head refresh: inserted", o, "new asset(s)"));
			} catch (e) {
				console.debug?.("[Grid] Snapshot head refresh failed", e);
			}
		}, Math.max(0, Number(e) || 0));
	}
	async function xe(e = "*", i = {}) {
		let s = t.requestId, { reset: c = !0, preserveVisibleUntilReady: l = !0 } = i || {}, u = b();
		if (!u) return {
			ok: !1,
			error: "Grid unavailable"
		};
		if (t.requestId !== s) return console.debug?.("[Grid] loadAssets aborted early due to rapid scope switch"), {
			ok: !1,
			aborted: !0
		};
		try {
			globalThis.__MJR_LAST_ASSETKEY_GRID__ = u;
		} catch (e) {
			console.debug?.(e);
		}
		let d = wu(e).trim() || "*", f = /^\[object\s+HTML.*Element\]$/i.test(d) ? "*" : d, p = Cu(f) || f;
		t.query = p;
		let h = c ? D(p, i) : {
			reason: "append",
			nextContext: T(p)
		};
		if (y("reload", { reloadReason: h.reason || "loadAssets" }), c && M()) {
			let e = !1;
			try {
				let n = w();
				n.query = p;
				let r = kl(n);
				if (re() && Bl(r) && (e = await De(n, { allowReplaceExisting: !0 }), t.requestId > s + +!!e)) return console.debug?.("[Grid] loadAssets aborted during deferral due to scope switch"), {
					ok: !1,
					aborted: !0
				};
			} catch (e) {
				console.debug?.(e);
			}
			return e ? (r(), t.loading = !1) : n("Grid refresh deferred while ComfyUI is generating..."), ne(p, i || {}), {
				ok: !0,
				deferred: !0,
				cached: e,
				count: Number(t.offset || 0) || 0,
				total: Number(t.total || 0) || 0
			};
		}
		if (c) {
			let e = h.reason || "unknown";
			_.lastResetReason = e;
			let r = O(e);
			!r && Array.isArray(t.assets) && t.assets.length && (_.blockedImmediateResetCount += 1), m = !r || A({
				reset: c,
				preserveVisibleUntilReady: l
			});
			try {
				t.abortController?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			t.loading = !1;
			try {
				t.abortController = typeof AbortController < "u" ? new AbortController() : null;
			} catch {
				t.abortController = null;
			}
			t.requestId = (Number(t.requestId) || 0) + 1, ee(), F(), a(), m ? (t.query = p, pe({
				offset: 0,
				cursor: null,
				total: null,
				done: !1
			}), ju(t, {
				rebuildFromVisible: !0,
				preserveHiddenCount: !0,
				assetKey: (e) => P(e, u)
			})) : (o({
				query: p,
				total: null,
				done: !1
			}), pe({
				offset: 0,
				cursor: null,
				total: null,
				done: !1
			}), ju(t), _.resetCount += 1), n(p === "*" ? "Loading assets..." : `Searching for "${p}"...`);
		}
		let g = await _e();
		return he(), Au() && g?.ok && !g?.skipped && !t.done && !g?.aborted && te(t.requestId), c && (ge({
			title: p,
			showEmptyMessage: !(g?.skipped || g?.hidden || g?.aborted || g?.stale || g?.preservedCached || g?.busy)
		}), k(h.nextContext)), {
			ok: !!g?.ok,
			count: Number(t.offset || 0) || 0,
			total: Number(t.total || 0) || 0,
			error: g?.error,
			aborted: !!g?.aborted
		};
	}
	async function Se(e, s = {}) {
		let { title: c = "Collection", reset: l = !0, showLoading: u = !0, preserveVisibleUntilReady: d = !0 } = s || {};
		y("reload", { reloadReason: s?.resetReason || s?.reason || "collection" });
		let f = b();
		if (!f) return {
			ok: !1,
			error: "Grid unavailable"
		};
		let p = Array.isArray(e) ? e.slice() : [], m = Date.now(), h = A({
			reset: l,
			preserveVisibleUntilReady: d
		});
		if (l) {
			_.lastResetReason = String(s?.resetReason || s?.reason || "collection");
			try {
				t.abortController?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				t.abortController = typeof AbortController < "u" ? new AbortController() : null;
			} catch {
				t.abortController = null;
			}
			t.requestId = (Number(t.requestId) || 0) + 1, F(), a(), h ? (t.query = String(c || "Collection"), pe({
				offset: 0,
				cursor: null,
				total: p.length,
				done: !0
			})) : (o({
				query: String(c || "Collection"),
				total: p.length,
				done: !0
			}), pe({
				offset: 0,
				cursor: null,
				total: p.length,
				done: !0
			}), ju(t), _.resetCount += 1), u ? (n(p.length ? `Loading ${c}...` : `${c} is empty`), t.loading = !0) : (r(), t.loading = !1);
		}
		try {
			let e = $c(f, "mtime_desc"), n = p.sort((t, n) => Ql(t, n, e));
			return l && h && (o({
				query: String(c || "Collection"),
				total: p.length,
				done: !0
			}), ju(t), _.resetCount += 1), oe(f, n), pe({
				offset: n.length,
				cursor: null,
				total: n.length,
				done: !0
			}), ge({ title: c }), k(T(String(c || "Collection"))), {
				ok: !0,
				count: n.length,
				total: n.length
			};
		} catch (e) {
			return i(Du("Failed to load collection", e), { error: !0 }), {
				ok: !1,
				error: e?.message || String(e)
			};
		} finally {
			if (u) try {
				let e = Date.now() - m;
				e < bu && await xu(bu - e);
			} catch (e) {
				console.debug?.(e);
			}
			t.loading = !1, u && r();
		}
	}
	function Ce() {
		y("reload", { reloadReason: "scopeSwitch" });
		try {
			Fo(b());
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t.abortController?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		t.abortController = null, t.requestId = (Number(t.requestId) || 0) + 1, t.loading = !0, pe({
			offset: 0,
			cursor: null,
			total: null,
			done: !1
		}), ee(), F(), r(), a(), m = !0, s([], "");
	}
	function I() {
		t.virtualGrid?.setItems?.(t.assets || []);
	}
	function we(e, { updateSelection: n = !0 } = {}) {
		let r = Gl(t, e, { assetKey: (e) => P(e, b()) });
		return r ? (Number.isFinite(Number(t.total)) && pe({ total: Math.max(0, Number(t.total || 0) - r) }), n && c(t.assets.map((e) => String(e?.id || "")).filter(Boolean), { activeId: t.activeId }), !t.assets.length && !t.loading && i("No assets found"), {
			ok: !0,
			removed: r,
			selectedIds: t.selectedIds.slice()
		}) : {
			ok: !1,
			removed: 0,
			selectedIds: t.selectedIds.slice()
		};
	}
	function Te() {
		let e = b(), t = u();
		if (!e || !t) return null;
		let n = (e) => {
			if (!e) return !1;
			try {
				let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
				return n.bottom >= r.top && n.top <= r.bottom;
			} catch {
				return !1;
			}
		}, r = pu(e), i = d(), a = i.find((e) => n(e)) || i[0] || null, o = n(r) ? r : a;
		if (!o) return null;
		try {
			let e = o.getBoundingClientRect(), n = t.getBoundingClientRect();
			return {
				id: String(o.dataset?.mjrAssetId || ""),
				top: e.top - n.top,
				scrollTop: Number(t.scrollTop || 0) || 0
			};
		} catch (e) {
			return console.debug?.(e), null;
		}
	}
	async function Ee(e) {
		let t = b(), n = u();
		if (!t || !n || !e) return;
		await Eu();
		let r = String(e.id || "").trim();
		if (!r) {
			n.scrollTop = Number(e.scrollTop || 0) || 0, _.scrollRestoreCount += 1;
			return;
		}
		f(r, { align: "start" }), await Eu();
		let i = mu(t, r);
		if (!i) n.scrollTop = Number(e.scrollTop || 0) || 0, _.scrollRestoreCount += 1;
		else try {
			let t = i.getBoundingClientRect(), r = n.getBoundingClientRect(), a = t.top - r.top - Number(e.top || 0);
			n.scrollTop = (Number(n.scrollTop || 0) || 0) + a, _.scrollRestoreCount += 1;
		} catch (t) {
			console.debug?.(t), n.scrollTop = Number(e.scrollTop || 0) || 0, _.scrollRestoreCount += 1;
		}
	}
	async function De(e = {}, n = {}) {
		let i = b();
		if (!i || !re()) return !1;
		let s = kl(e), c = zl(s);
		if (!c || !Array.isArray(c.assets) || !c.assets.length || !n.allowReplaceExisting && Array.isArray(t.assets) && t.assets.length) return !1;
		_.lastResetReason = "snapshot";
		try {
			t.abortController?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t.abortController = typeof AbortController < "u" ? new AbortController() : null;
		} catch {
			t.abortController = null;
		}
		return t.requestId = (Number(t.requestId) || 0) + 1, ee(), F(), o({
			query: c.query || n.title || "Cached",
			total: Number(c.total ?? c.assets.length) || c.assets.length,
			done: !!c.done
		}), ju(t), _.resetCount += 1, a(), r(), t.loading = !1, oe(i, c.assets), pe({
			offset: Math.max(Number(c.assets.length || 0) || 0, Number(c.offset || c.assets.length) || c.assets.length),
			cursor: c.cursor || null,
			total: Number(c.total ?? c.assets.length) || c.assets.length,
			done: !!c.done
		}), t._mjrLastHydrateKey = s, t._mjrLastHydrateAt = Date.now(), k({
			...e,
			query: c.query || e.query || "*"
		}), m = !1, ge({ title: c.title || n.title || "Cached" }), !0;
	}
	function Oe(e) {
		return {
			getOrCreateState: () => t,
			ensureVirtualGrid: () => t.virtualGrid,
			upsertState: vu,
			maxBatchSize: _u,
			debounceMs: gu,
			assetKey: (t) => Su(t) || P(t, e),
			loadMajoorSettings: Mt
		};
	}
	function ke(e) {
		y("upsertRealtime", { appendReason: "realtime" });
		let t = b();
		return !t || !e || !e.id ? !1 : uu(t, e, Oe(t));
	}
	let Ae = !1;
	function je(e) {
		y("upsertRealtime", { appendReason: "realtimeImmediate" });
		let t = b();
		if (!t || !e || !e.id) return !1;
		let n = uu(t, e, Oe(t));
		return n && !Ae && (Ae = !0, queueMicrotask(() => {
			Ae = !1;
			let e = b();
			e && lu(e, Oe(e));
		})), n;
	}
	function L() {
		ie(t.query || "Cached");
		try {
			Rl();
		} catch (e) {
			console.debug?.(e);
		}
		N(), ee();
		try {
			t.abortController?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		let e = b();
		if (e) try {
			let t = tu(e, vu);
			t?.timer && (clearTimeout(t.timer), t.timer = null), t?.pending?.clear?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			window.removeEventListener("pagehide", L);
		} catch (e) {
			console.debug?.(e);
		}
	}
	try {
		window.addEventListener("pagehide", L, { once: !0 });
	} catch (e) {
		console.debug?.(e);
	}
	return {
		reload: xe,
		appendNextPage: _e,
		refreshHead: be,
		upsertRealtime: je,
		loadAssets: xe,
		loadAssetsFromList: Se,
		loadNextPage: _e,
		prepareGridForScopeSwitch: Ce,
		refreshGrid: I,
		removeAssets: we,
		captureAnchor: Te,
		restoreAnchor: Ee,
		hydrateFromSnapshot: De,
		upsertAsset: ke,
		upsertAssetNow: je,
		getCanonicalState: S,
		getDebugSnapshot: C,
		dispose: L
	};
}
// node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
function Nu(e) {
	return typeof e == "object" ? e.key : e;
}
function Pu(e, t) {
	let n = e.length;
	return new Proxy(e, { get(e, r, i) {
		if (typeof r == "string") {
			let i = r.charCodeAt(0);
			if (i >= 48 && i <= 57) {
				let i = +r;
				if (Number.isInteger(i) && i >= 0 && i < n) {
					let n = e[i];
					if (typeof n != "object") {
						let r = t[i * 2];
						n = e[i] = {
							index: i,
							key: n,
							start: r,
							size: t[i * 2 + 1],
							end: r + t[i * 2 + 1],
							lane: 0
						};
					}
					return n;
				}
			}
			if (r === "length") return n;
		}
		return Reflect.get(e, r, i);
	} });
}
// node_modules/@tanstack/virtual-core/dist/esm/utils.js
function Fu(e, t, n) {
	let r = n.initialDeps ?? [], i, a = !0;
	function o() {
		let o = e();
		return (o.length !== r.length || o.some((e, t) => r[t] !== e)) && (r = o, i = t(...o), n?.onChange && !(a && n.skipInitialOnChange) && n.onChange(i), a = !1), i;
	}
	return o.updateDeps = (e) => {
		r = e;
	}, o;
}
function Iu(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var Lu = (e, t) => Math.abs(e - t) < 1.01, Ru = (e, t, n) => {
	let r;
	return Object.assign(function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	}, { cancel: () => {
		e.clearTimeout(r);
	} });
};
// node_modules/@tanstack/virtual-core/dist/esm/scroll-classifier.js
function zu({ offset: e, isScrolling: t, elementMax: n, holdOffset: r, scrollOffset: i, pendingWrite: a, clampedMaxAtWrite: o }) {
	return t && a === null && e === i ? "spurious" : a !== null && Math.abs(e - a.target) < 1.5 ? "readBack" : a !== null && !a.smooth && n !== null && a.target > n + r + .5 && Math.abs(e - (n + r)) < 1.5 || a !== null && !a.smooth && a.lowMaxes?.some((t) => Math.abs(e - t) < 1.5) ? "clampedReadBack" : o !== null && Math.abs(e - o) < 1.5 ? "clampedEcho" : "external";
}
var Bu = (e) => e === "smooth" || e === "smoothFinishing";
function Vu({ kind: e, offset: t, command: n, target: r }) {
	return e !== "spurious" && e !== "readBack" && e !== "clampedReadBack" && n?.index != null && n.phase !== "queued" && !Bu(n.phase) && !Lu(t, n.lastTargetOffset) && !Lu(t, r()) && e !== "clampedEcho";
}
var Hu = 40;
function Uu(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < Hu;) n--;
	if (n < 0) return !1;
	let r = e[n], i = n - 1;
	for (; i >= 0 && r.t - e[i].t < Hu;) i--;
	if (i < 0) return !1;
	let a = e[i], o = (t.offset - r.offset) / (t.t - r.t), s = (r.offset - a.offset) / (r.t - a.t);
	return o * s >= 0 && Math.abs(o) >= 2 * Math.abs(s) && Math.abs(o) - Math.abs(s) >= .8;
}
function Wu(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < Hu;) n--;
	if (n < 0) return !1;
	let r = e[n];
	return Math.abs(t.offset - r.offset) / (t.t - r.t) >= .05;
}
// node_modules/@tanstack/virtual-core/dist/esm/ios-gesture.js
var Gu, Ku = () => {
	if (Gu !== void 0) return Gu;
	if (typeof navigator > "u") return Gu = !1;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return Gu = !0;
	let e = navigator.maxTouchPoints;
	return Gu = navigator.platform === "MacIntel" && e !== void 0 && e > 0;
}, qu, Ju = () => qu === void 0 ? qu = Ku() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("overflow-anchor: auto") : qu, Yu = () => !Ku() || Ju(), Xu = {
	capture: !0,
	passive: !0
}, Zu = class {
	constructor(e) {
		this.host = e, this._touch = null, this.inMotion = () => this._touch !== null && this._touch.phase !== "lateFling", this.dragging = () => this._touch?.phase === "down" && this._touch.moved, this.tail = () => this._touch?.phase === "tail" ? this._touch.moved ? "fling" : "tap" : null, this.onScroll = ({ isScrolling: e, ownReadBack: t, moved: n, external: r }) => (e && this._touch?.phase === "tail" ? this._openTail(this._touch.moved || !t, !1) : this._touch?.phase === "lateFling" && (this.host.now() > this._touch.until ? this._touch = null : r && e && n && this._openTail(!0, !1)), !t && e && n && this._touch?.phase === "down" ? (this._touch.moved = !0, !0) : !1), this.touchStart = () => {
			this.end(), this._touch = {
				phase: "down",
				moved: !1
			};
		}, this.touchEnd = () => {
			let e = this._touch?.phase === "down" && this._touch.moved;
			this.end(), this._openTail(e, e);
		}, this.end = () => {
			let e = this.host.getWindow();
			this._touch?.phase === "tail" && e != null && e.clearTimeout(this._touch.timerId), this._touch = null;
		}, this.listen = (e) => {
			let t = () => this.touchStart(), n = () => this.touchEnd();
			return e.addEventListener("touchstart", t, Xu), e.addEventListener("touchend", n, Xu), e.addEventListener("touchcancel", n, Xu), () => {
				e.removeEventListener("touchstart", t, Xu), e.removeEventListener("touchend", n, Xu), e.removeEventListener("touchcancel", n, Xu), this.end();
			};
		}, this._openTail = (e, t) => {
			let n = this.host.getWindow();
			if (n == null) return;
			this.end();
			let r = {
				phase: "tail",
				moved: e,
				awaitingFling: t,
				timerId: n.setTimeout(() => {
					this.host.tailStillMoving() ? this._openTail(r.moved, r.awaitingFling) : (this._touch = r.awaitingFling ? {
						phase: "lateFling",
						until: this.host.now() + 1e3
					} : null, this.host.onTailClosed());
				}, 150)
			};
			this._touch = r;
		};
	}
	get touch() {
		return this._touch;
	}
}, Qu = (e) => {
	let { clientWidth: t, clientHeight: n } = e;
	return {
		width: t,
		height: n
	};
}, $u = (e) => {
	let t = /* @__PURE__ */ new Set();
	return {
		schedule: (n) => {
			let r = e.requestAnimationFrame(() => {
				t.delete(r), n();
			});
			t.add(r);
		},
		cancel: () => {
			t.forEach((t) => e.cancelAnimationFrame(t)), t.clear();
		}
	};
}, ed = (e) => e, td = (e) => {
	let t = e.overscan * Math.max(e.lanes ?? 1, 1), n = Math.max(e.startIndex - t, 0), r = Math.min(e.endIndex + t, e.count - 1) - n + 1, i = Array(r);
	for (let e = 0; e < r; e++) i[e] = n + e;
	return i;
}, nd = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = (e) => {
		let { width: n, height: r } = e;
		t({
			width: Math.round(n),
			height: Math.round(r)
		});
	};
	if (i(Qu(n)), !r.ResizeObserver) return () => {};
	let a = $u(r), o = new r.ResizeObserver(() => {
		let t = () => {
			i(Qu(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? a.schedule(t) : t();
	});
	return o.observe(n, { box: "content-box" }), () => {
		o.unobserve(n), a.cancel();
	};
}, rd = { passive: !0 }, id = typeof window > "u" || "onscrollend" in window, ad = (e, t, n) => {
	let r = e.scrollElement;
	if (!r) return;
	let i = e.targetWindow;
	if (!i) return;
	let a = e.options.useScrollendEvent && id, o = 0, s = a ? null : Ru(i, () => t(n(r), !1), e.options.isScrollingResetDelay), c = (e) => () => {
		o = n(r), s?.(), t(o, e);
	}, l = c(!0), u = c(!1);
	return r.addEventListener("scroll", l, rd), a && r.addEventListener("scrollend", u, rd), () => {
		r.removeEventListener("scroll", l), a && r.removeEventListener("scrollend", u), s?.cancel();
	};
}, od = (e, t) => ad(e, t, (t) => {
	let { horizontal: n, isRtl: r } = e.options;
	return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop;
}), sd = (e, t, n) => {
	if (n.options.useCachedMeasurements) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t);
		return n.itemSizeCache.get(r) ?? n.options.estimateSize(t);
	}
	if (t?.borderBoxSize) {
		let e = t.borderBoxSize[0];
		if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	if (!t) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t), i = n.itemSizeCache.get(r);
		if (i !== void 0) return i;
	}
	return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, cd = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i;
	let { scrollElement: a, options: o } = r, s = e + t, c = o.horizontal && o.isRtl && a !== null && "ownerDocument" in a;
	(i = a?.scrollTo) == null || i.call(a, {
		[o.horizontal ? "left" : "top"]: c ? -s : s,
		behavior: n
	});
}, ld = (e, t) => e === "smooth" ? t ? "smoothLanded" : "smooth" : "instant", ud = (e) => e?.phase === "smooth" || e?.phase === "smoothLanded";
function dd(e, t, n, r) {
	if (t === 0) return !1;
	let i = r(0), a = /* @__PURE__ */ new Set(), o = 0;
	for (; o < e;) {
		let e = n(o);
		if (e === i) break;
		a.add(e), o++;
	}
	let s = e - o;
	if (s === 0 || s >= t) return !1;
	for (let e = 0; e < s; e++) if (r(e) !== n(o + e)) return !1;
	for (let e = s; e < t; e++) if (a.has(r(e))) return !1;
	return !0;
}
var fd = class {
	constructor(e) {
		this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache = /* @__PURE__ */ new Map(), this.itemSizeCacheVersion = 0, this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMin = null, this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.pendingScrollAnchor = null, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this._holdOffset = 0, this._reportedOverscroll = !1, this._iosGesture = new Zu({
			getWindow: () => this.targetWindow,
			now: () => this.now(),
			tailStillMoving: () => {
				let e = this.scrollState;
				if (e?.phase !== "queued" || this.pendingWrite !== null) return !1;
				let t = this._readElementOffset();
				return t === null || this._lastElementOffset === null || Math.abs(t - this._lastElementOffset) < 1 ? !1 : (this._lastElementOffset = t, e.samples = [...e.samples ?? [], {
					t: this.now(),
					offset: t
				}], !0);
			},
			onTailClosed: () => {
				let e = this.scrollState;
				e?.phase === "queued" && Wu(e.samples ?? []) && (this.scrollState = null), this._flushHoldIfReady(!0), this._writeAwaitingCommand(), this._retryClampedAdjustment();
			}
		}), this._lastElementOffset = null, this.pendingWrite = null, this._clampedAdjustment = null, this.elementsCache = /* @__PURE__ */ new Map(), this._resizeBatch = null, this.now = () => {
			var e;
			return ((e = this.targetWindow?.performance)?.now)?.call(e) ?? Date.now();
		}, this.observer = /* @__PURE__ */ (() => {
			let e = null, t = null, n = !1, r = !1, i = /* @__PURE__ */ new Set(), a = () => {
				if (e) return e;
				let r = this.targetWindow;
				if (!r || !r.ResizeObserver) return null;
				let i = t = $u(r);
				return e = new r.ResizeObserver((e) => {
					let t = () => {
						let t = { sync: !1 };
						this._resizeBatch = t;
						try {
							e.forEach(o);
						} finally {
							this._resizeBatch = null, t.notify && (this.notify(t.sync), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment(), this.measureElement(null));
						}
					};
					if (this.options.useAnimationFrameWithResizeObserver) i.schedule(t);
					else {
						n = !0;
						try {
							t();
						} finally {
							n = !1;
						}
					}
				});
			}, o = (e) => {
				let t = e.target, n = this.indexFromElement(t);
				if (t.isConnected) this.isIndexInRange(n) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, e, this));
				else {
					this.observer.unobserve(t);
					for (let [e, n] of this.elementsCache) if (n === t) {
						this.elementsCache.delete(e);
						break;
					}
				}
			};
			return {
				disconnect: () => {
					var n;
					(n = a()) == null || n.disconnect(), t?.cancel(), i.clear(), r = !1, e = null, t = null;
				},
				observe: (o) => {
					let s = a();
					s && (n ? (i.add(o), r || (r = !0, t?.schedule(() => {
						r = !1, i.forEach((t) => {
							t.isConnected && e?.observe(t, { box: "border-box" });
						}), i.clear();
					}))) : s.observe(o, { box: "border-box" }));
				},
				unobserve: (e) => {
					var t;
					i.delete(e), (t = a()) == null || t.unobserve(e);
				}
			};
		})(), this.range = null, this.setOptions = (e) => {
			let t = {
				debug: !1,
				initialOffset: 0,
				overscan: 1,
				paddingStart: 0,
				paddingEnd: 0,
				scrollPaddingStart: 0,
				scrollPaddingEnd: 0,
				horizontal: !1,
				getItemKey: ed,
				rangeExtractor: td,
				onChange: () => {},
				measureElement: sd,
				initialRect: {
					width: 0,
					height: 0
				},
				scrollMargin: 0,
				gap: 0,
				indexAttribute: "data-index",
				initialMeasurementsCache: [],
				lanes: 1,
				anchorTo: "start",
				followOnAppend: !1,
				scrollEndThreshold: 1,
				isScrollingResetDelay: 150,
				enabled: !0,
				isRtl: !1,
				useScrollendEvent: !1,
				useAnimationFrameWithResizeObserver: !1,
				laneAssignmentMode: "estimate",
				useCachedMeasurements: !1
			};
			for (let n in e) {
				let r = e[n];
				r !== void 0 && (t[n] = r);
			}
			let n = this.options, r = null, i = null, a = !1;
			if (n !== void 0 && n.enabled && t.enabled && t.anchorTo === "end" && this.scrollElement !== null) {
				let e = n.count, o = t.count, s = this.getMeasurements(), c = this._singleLaneMeasurements?.items ?? s, l = (e) => Nu(c[e]), u = e > 0 ? l(0) : null, d = e > 0 ? l(e - 1) : null;
				if (o !== e || e > 0 && o > 0 && (t.getItemKey(0) !== u || t.getItemKey(o - 1) !== d)) {
					a = !0;
					let c = e > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? s[0] : null;
					c && (r = [c.key, this.getScrollOffset() - c.start]);
					let u = t.followOnAppend === !0 ? "auto" : t.followOnAppend || null;
					u && o > 0 && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== d) && (o > e || dd(e, o, l, t.getItemKey)) && (i = u);
				}
			}
			this.options = t, a && (this.pendingMin = 0, this.itemSizeCacheVersion++);
			let o = null;
			if (r && this.scrollOffset !== null && !this._awaitingCommandReadBack()) {
				let [e, t] = r, n = this.getMeasurements(), { count: a, getItemKey: s } = this.options, c = 0;
				for (; c < a && s(c) !== e;) c++;
				if (c < a) {
					let e = n[c];
					if (e) {
						let n = Math.max(0, e.start + t);
						!i && n !== this.scrollOffset && (o = n - this.scrollOffset, this.scrollOffset = n);
					}
				}
			}
			i ? this.pendingScrollAnchor = {
				kind: "follow",
				behavior: i
			} : o !== null && (this._canWriteScroll() ? this.pendingScrollAnchor = {
				kind: "anchor",
				delta: o
			} : (this._holdOffset += o, this._followOffsetTarget(o)));
		}, this.notify = (e) => {
			var t, n;
			(n = (t = this.options).onChange) == null || n.call(t, this, e);
		}, this.maybeNotify = Fu(() => (this.calculateRange(), [
			this.isScrolling,
			this.range ? this.range.startIndex : null,
			this.range ? this.range.endIndex : null
		]), (e) => {
			this.notify(e);
		}, {
			key: !1,
			debug: () => this.options.debug,
			initialDeps: [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			]
		}), this.cleanup = () => {
			var e;
			this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, (e = this._momentumStop) == null || e.restore(), this._momentumStop = null, this.isScrolling = !1, this.scrollDirection = null, this._holdOffset = 0, this._reportedOverscroll = !1, this._clampedAdjustment = null, this.pendingWrite = null, this.scrollElement = null, this.targetWindow = null;
		}, this._didMount = () => () => {
			this.cleanup();
		}, this._willUpdate = () => {
			let e = this.options.enabled ? this.options.getScrollElement() : null;
			if (this.scrollElement !== e) {
				if (this.cleanup(), !e) {
					this.maybeNotify();
					return;
				}
				this.scrollElement = e, this.targetWindow = this.scrollElement && "ownerDocument" in this.scrollElement ? this.scrollElement.ownerDocument.defaultView : this.scrollElement?.window ?? null, this.elementsCache.forEach((e) => {
					this.observer.observe(e);
				}), this.unsubs.push(this.options.observeElementRect(this, (e) => {
					this.scrollRect = e, this.maybeNotify();
				})), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
					let n = t ? this._elementMaxScrollOffset() : null, r = this._reportedOverscroll;
					this._reportedOverscroll = e < 0 || n !== null && e > n + 1;
					let i = e;
					this._lastElementOffset = i, e = this._toLayoutOffset(e);
					let a = this._classifyScrollEvent(e, t, n);
					if (a === "spurious") return;
					a === "readBack" ? e = this.pendingWrite.target : a === "clampedReadBack" && this.scrollState?.index != null && e < this.getMaxScrollOffset() - 1.5 ? this.scrollState.lastTargetOffset = e : Vu({
						kind: a,
						offset: e,
						command: this.scrollState,
						target: () => this.getScrollStateTarget(this.scrollState)
					}) && (this.scrollState = null), this.pendingWrite = null, this._clampedAdjustment !== null && Math.abs(e - this._clampedAdjustment.maxAtWrite) >= 1.5 && (this._clampedAdjustment = null);
					let o = this.getScrollOffset(), s = this.scrollDirection;
					this.scrollDirection = t ? o === e ? this.scrollDirection : o < e ? "forward" : "backward" : null, this.scrollOffset = e, this.isScrolling = t;
					let c = this.scrollState;
					if (c?.phase === "queued" && a === "external" && t) {
						if (r || this._reportedOverscroll) c.samples = [];
						else {
							let e = this.now();
							c.samples = [...(c.samples ?? []).filter((t) => e - t.t <= 200), {
								t: e,
								offset: i
							}], (s !== null && this.scrollDirection !== s || Uu(c.samples)) && (this.scrollState = null);
						}
					}
					this._iosGesture.onScroll({
						isScrolling: t,
						ownReadBack: a === "readBack",
						moved: e !== o,
						external: a === "external" && this.scrollState?.phase !== "smooth" && this.scrollState?.phase !== "smoothFinishing"
					}) && this.scrollState?.phase === "queued" && (this.scrollState = null), this._flushHoldIfReady(!0), this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
				})), "addEventListener" in this.scrollElement && this.unsubs.push(this._iosGesture.listen(this.scrollElement)), this._scrollToOffset(this.getScrollOffset());
			}
			this._noteClampMax();
			let t = this.pendingScrollAnchor;
			this.pendingScrollAnchor = null, t && this.scrollElement && this.options.enabled && (t.kind === "anchor" ? this._canWriteScroll() ? ud(this.scrollState) && !Lu(this.getScrollOffset() - t.delta, this.scrollState.lastTargetOffset) || (this._followOffsetTarget(t.delta), this._scrollToOffset(this.getScrollOffset())) : (this._holdOffset += t.delta, this._followOffsetTarget(t.delta), this.notify(!1)) : this.scrollToEnd({ behavior: t.behavior })), this._flushHoldIfReady(!1), this._retryClampedAdjustment();
		}, this._classifyScrollEvent = (e, t, n) => zu({
			offset: e,
			isScrolling: t,
			elementMax: n,
			holdOffset: this._holdOffset,
			scrollOffset: this.scrollOffset,
			pendingWrite: this.pendingWrite,
			clampedMaxAtWrite: this._clampedAdjustment?.maxAtWrite ?? null
		}), this._retryClampedAdjustment = () => {
			if (this._clampedAdjustment === null || !this.scrollElement || !this.options.enabled || !this._canWriteScroll()) return;
			let { target: e, maxAtWrite: t } = this._clampedAdjustment, n = this.getMaxScrollOffset();
			n > t + .5 && (this._clampedAdjustment = e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null, this._scrollToOffset(e));
		}, this._writeAwaitingCommand = () => {
			let e = this.scrollState;
			if (e === null || e.phase !== "queued") return;
			let { behavior: t } = e;
			this.getMeasurements();
			let n = this.getScrollStateTarget(e);
			e.lastTargetOffset = n, this._clampedAdjustment = null, e.phase = ld(t, e.index != null && Lu(n, this.getScrollOffset())), this._scrollToOffset(n, { behavior: t }), this.scheduleScrollReconcile();
		}, this._readElementOffset = () => {
			let e = this.scrollElement;
			if (e == null) return null;
			let { horizontal: t, isRtl: n } = this.options;
			return typeof e.scrollTop == "number" ? t ? e.scrollLeft * (n && -1 || 1) : e.scrollTop : typeof e.scrollY == "number" ? t ? e.scrollX : e.scrollY : null;
		}, this._canWriteScroll = () => !(Ku() && this._iosGesture.inMotion()) && !this._reportedOverscroll, this._flushHoldIfReady = (e) => {
			if (this._holdOffset === 0 || !this.scrollElement || !this.options.enabled || !this._canWriteScroll() || this.scrollState?.phase === "smooth") return;
			this._holdOffset = 0, this.scrollOffset !== null && this.scrollOffset < 0 && (this.scrollOffset = 0), this.notify(e);
			let t = this.getCommandWrittenOffset() ?? this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(t), this._scrollToOffset(t);
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getMeasurementOptions = Fu(() => [
			this.options.count,
			this.options.paddingStart,
			this.options.scrollMargin,
			this.options.getItemKey,
			this.options.enabled,
			this.options.lanes,
			this.options.laneAssignmentMode,
			this.options.gap
		], (e, t, n, r, i, a, o, s) => (this.prevLanes !== void 0 && this.prevLanes !== a && (this.lanesChangedFlag = !0), this.prevLanes = a, this.pendingMin = null, {
			count: e,
			paddingStart: t,
			scrollMargin: n,
			getItemKey: r,
			enabled: i,
			lanes: a,
			laneAssignmentMode: o,
			gap: s
		}), { key: !1 }), this.isIndexInRange = (e) => e >= 0 && e < this.options.count, this.getMeasurements = Fu(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: i, lanes: a, laneAssignmentMode: o, gap: s }, c) => {
			let l = this.itemSizeCache;
			if (!i) return this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
			if (this.laneAssignments.size > e) for (let t of this.laneAssignments.keys()) t >= e && this.laneAssignments.delete(t);
			this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMin = null), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((e) => {
				this.itemSizeCache.set(e.key, e.size);
			}));
			let u = this.lanesSettling ? 0 : this.pendingMin ?? 0;
			if (this.pendingMin = null, this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1), a === 1) {
				let i = e * 2, a = this._singleLaneMeasurements?.flat;
				if (!a || a.length < i) {
					let e = new Float64Array(i);
					a && u > 0 && e.set(a.subarray(0, u * 2)), a = e;
				}
				let o = u === 0 ? Array(e) : this._singleLaneMeasurements.items.slice(), c;
				if (u === 0) c = t + n;
				else {
					let e = u - 1;
					c = a[e * 2] + a[e * 2 + 1] + s;
				}
				for (let t = u; t < e; t++) {
					let e = r(t);
					o[t] = e;
					let n = l.get(e), i = typeof n == "number" ? n : this.options.estimateSize(t);
					a[t * 2] = c, a[t * 2 + 1] = i, c += i + s;
				}
				this._singleLaneMeasurements = {
					flat: a,
					items: o
				};
				let d = Pu(o, a);
				return this.measurementsCache = d, d;
			}
			let d = this.measurementsCache.slice(0, u), f = Array(a).fill(void 0), p = new Float64Array(a), m = 0;
			for (let e = 0; e < u; e++) {
				let t = d[e];
				t && (f[t.lane] === void 0 && m++, f[t.lane] = e, p[t.lane] = t.end);
			}
			for (let i = u; i < e; i++) {
				let e = r(i), c = this.laneAssignments.get(i), u, h, g = o === "estimate" || l.has(e);
				if (c !== void 0 && this.options.lanes > 1) {
					u = c;
					let e = f[u], r = e === void 0 ? void 0 : d[e];
					h = r ? r.end + s : t + n;
				} else if (m === a) {
					let e = 0, t = p[0], n = f[0];
					for (let r = 1; r < a; r++) {
						let i = p[r];
						(i < t || i === t && f[r] < n) && (e = r, t = i, n = f[r]);
					}
					u = e, h = t + s, g && this.laneAssignments.set(i, u);
				} else u = i % this.options.lanes, h = t + n, g && this.laneAssignments.set(i, u);
				let _ = l.get(e), v = typeof _ == "number" ? _ : this.options.estimateSize(i), y = h + v;
				d[i] = {
					index: i,
					start: h,
					size: v,
					end: y,
					key: e,
					lane: u
				}, f[u] === void 0 && m++, f[u] = i, p[u] = y;
			}
			return this.measurementsCache = d, d;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.calculateRange = Fu(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes,
			this._getLayoutTotalSize() + this.options.scrollMargin
		], (e, t, n, r, i) => {
			if (e.length === 0 || t === 0) return this.range = null, null;
			let a = Math.max(i - t, 0);
			return this.range = hd(e, t, Math.min(n, a), r, r === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null), this.range;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualIndexes = Fu(() => {
			let e = null, t = null, n = this.calculateRange();
			return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([
				this.isScrolling,
				e,
				t
			]), [
				this.options.rangeExtractor,
				this.options.overscan,
				this.options.count,
				e,
				t,
				this.options.lanes
			];
		}, (e, t, n, r, i, a) => r === null || i === null ? [] : e({
			startIndex: r,
			endIndex: i,
			overscan: t,
			count: n,
			lanes: a
		}), {
			key: !1,
			debug: () => this.options.debug
		}), this.indexFromElement = (e) => {
			let t = this.options.indexAttribute, n = e.getAttribute(t);
			return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
		}, this.shouldMeasureDuringScroll = (e) => {
			if (!ud(this.scrollState)) return !0;
			let t = this.scrollState.index ?? this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;
			if (t !== void 0 && this.range) {
				let n = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)), r = Math.max(0, t - n), i = Math.min(this.options.count - 1, t + n);
				return e >= r && e <= i;
			}
			return !0;
		}, this.measureElement = (e) => {
			if (!e) {
				this.elementsCache.forEach((e, t) => {
					e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
				});
				return;
			}
			let t = this.indexFromElement(e);
			if (!this.isIndexInRange(t)) return;
			let n = this.options.getItemKey(t), r = this.elementsCache.get(n);
			r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(n, e)), e.isConnected && (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(t) && this.resizeItem(t, this.options.measureElement(e, void 0, this));
		}, this.resizeItem = (e, t) => {
			var n;
			if (!this.isIndexInRange(e)) return;
			this._resizeBatch?.sync && this.getMeasurements();
			let r, i, a, o = this._singleLaneMeasurements?.flat;
			if (this.options.lanes === 1 && o != null) a = this.options.getItemKey(e), i = o[e * 2], r = o[e * 2 + 1];
			else {
				let t = this.measurementsCache[e];
				if (!t) return;
				a = t.key, i = t.start, r = t.size;
			}
			let s = this.itemSizeCache.get(a) ?? r, c = t - s;
			if (c !== 0) {
				let o = this.options.anchorTo === "end" && !ud(this.scrollState) && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold, l = o ? this._getLayoutTotalSize() : 0, u = this.getScrollOffset(), d = this.itemSizeCache.has(a) ? i + s <= u && this.scrollDirection !== "backward" : i < u, f = !ud(this.scrollState) && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? d : this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e] ?? {
					index: e,
					key: a,
					start: i,
					size: r,
					end: i + r,
					lane: 0
				}, c, this));
				(this.pendingMin === null || e < this.pendingMin) && (this.pendingMin = e), this.itemSizeCache.set(a, t), this.itemSizeCacheVersion++;
				let p = !1;
				if (this._awaitingCommandReadBack() || (o ? p = this.applyScrollAdjustment(this._getLayoutTotalSize() - l) : f && (p = this.applyScrollAdjustment(c))), this._resizeBatch) {
					this._resizeBatch.notify = !0, (n = this._resizeBatch).sync || (n.sync = p);
					return;
				}
				this.notify(p), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment();
			}
		}, this.getVirtualItems = Fu(() => [
			this.getVirtualIndexes(),
			this.getMeasurements(),
			this._holdOffset
		], (e, t, n) => {
			let r = [];
			for (let i = 0, a = e.length; i < a; i++) {
				let a = t[e[i]];
				r.push(n === 0 ? a : {
					...a,
					start: a.start - n,
					end: a.end - n
				});
			}
			return r;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualItemForOffset = (e) => {
			let t = this.getMeasurements();
			if (t.length === 0) return;
			let n = this._singleLaneMeasurements?.flat, r = this.options.lanes === 1 && n != null;
			return Iu(t[pd(0, t.length - 1, r ? (e) => n[e * 2] : (e) => Iu(t[e]).start, e)]);
		}, this._noteClampMax = () => {
			if (!this._awaitingCommandReadBack()) return;
			let e = this._elementMaxScrollOffset();
			if (e === null) return;
			let t = this.pendingWrite, n = Math.max(e, 0) + this._holdOffset;
			if (n >= t.target) return;
			let r = t.lowMaxes ??= [];
			r[r.length - 1] !== n && r.push(n);
		}, this.getMaxScrollOffset = () => (this._elementMaxScrollOffset() ?? 0) + this._holdOffset, this._toLayoutOffset = (e) => {
			let t = e + this._holdOffset;
			return this.pendingScrollAnchor?.kind === "anchor" && (t += this.pendingScrollAnchor.delta), t;
		}, this._elementMaxScrollOffset = () => {
			let e = this.scrollElement;
			if (e === null) return null;
			if ("scrollHeight" in e) return this.options.horizontal ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight;
			if ("document" in e) {
				let t = e.document.documentElement;
				return this.options.horizontal ? t.scrollWidth - e.innerWidth : t.scrollHeight - e.innerHeight;
			}
			return null;
		}, this._momentumStop = null, this._stopMomentum = (e) => {
			let t = this.scrollElement, n = this.targetWindow;
			if (t === null || n === null) return;
			let r = "document" in t ? t.document.scrollingElement : t;
			if (!r?.style) return;
			if (this._momentumStop) {
				this._momentumStop.done = e;
				return;
			}
			let { style: i } = r, a = this.options.horizontal ? "overflow-x" : "overflow-y", o = i.getPropertyValue(a), s = i.getPropertyPriority(a), c = () => this.options.horizontal ? r.clientHeight : r.clientWidth, l = c();
			if (i.setProperty(a, "hidden", "important"), c() !== l) {
				i.setProperty(a, o, s);
				return;
			}
			let u = {
				restore: () => i.getPropertyValue(a) !== "hidden" || i.getPropertyPriority(a) !== "important" ? !1 : (i.setProperty(a, o, s), !0),
				done: e
			};
			this._momentumStop = u, n.requestAnimationFrame(() => n.requestAnimationFrame(() => {
				this._momentumStop === u && (this._momentumStop = null, u.restore() && u.done());
			}));
		}, this._clampedBy = (e) => {
			let t = this._elementMaxScrollOffset();
			if (t === null) return null;
			let n = t + this._holdOffset;
			return e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null;
		}, this.getVirtualDistanceFromEnd = () => Math.max(this._getLayoutTotalSize() + this.options.scrollMargin - this.getSize() - this.getScrollOffset(), 0), this.getDistanceFromEnd = () => Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0), this.isAtEnd = (e = this.options.scrollEndThreshold) => this.getDistanceFromEnd() <= e, this.getOffsetForAlignment = (e, t, n = 0) => {
			if (!this.scrollElement) return 0;
			let r = this.getSize(), i = this.getScrollOffset();
			t === "auto" && (t = e >= i + r ? "end" : "start"), t === "center" ? e += (n - r) / 2 : t === "end" && (e -= r);
			let a = this.getMaxScrollOffset();
			return Math.max(Math.min(a, e), 0);
		}, this.getOffsetForIndex = (e, t = "auto") => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let n = this.getSize(), r = this.getScrollOffset(), i = this.getMeasurements()[e];
			if (!i) return;
			if (t === "auto") {
				if (i.end >= r + n - this.options.scrollPaddingEnd) t = "end";
				else if (i.start <= r + this.options.scrollPaddingStart) t = "start";
				else return [r, t];
			}
			if (t === "end" && e === this.options.count - 1) {
				let e = this.getMaxScrollOffset(), n = e - this.options.paddingEnd + this.options.scrollPaddingEnd;
				return [Math.max(Math.min(n, e), 0), t];
			}
			let a = t === "end" ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
			return [this.getOffsetForAlignment(a, t, i.size), t];
		}, this.scrollToOffset = (e, { align: t = "start", behavior: n = "auto" } = {}) => {
			this._startScroll({
				index: null,
				align: t
			}, this.getOffsetForAlignment(e, t), n, "absolute");
		}, this.scrollToIndex = (e, { align: t = "auto", behavior: n = "auto" } = {}) => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let r = this.getOffsetForIndex(e, t);
			if (!r) return;
			let [i, a] = r;
			this._startScroll({
				index: e,
				align: a
			}, i, n, "absolute");
		}, this.scrollBy = (e, { behavior: t = "auto" } = {}) => {
			let n = this.getOffsetForAlignment((this.getCommandWrittenOffset() ?? this.getScrollOffset()) + e, "start");
			this._startScroll({
				index: null,
				align: "start"
			}, n, t, "relative");
		}, this.scrollToEnd = ({ behavior: e = "auto" } = {}) => {
			this.options.count > 0 ? this._startScroll({
				index: this.options.count - 1,
				align: "end",
				toEnd: !0
			}, Math.max(this.getMaxScrollOffset(), 0), e, "absolute") : this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), { behavior: e });
		}, this.cancelScroll = () => {
			this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null;
		}, this.getTotalSize = () => Math.max(this._getLayoutTotalSize() - this._holdOffset, 0), this._getLayoutTotalSize = () => {
			let e = this.getMeasurements(), t;
			if (e.length === 0) t = this.options.paddingStart;
			else if (this.options.lanes === 1) {
				let n = e.length - 1, r = this._singleLaneMeasurements?.flat;
				t = r == null ? e[n]?.end ?? 0 : r[n * 2] + r[n * 2 + 1];
			} else {
				let n = Array(this.options.lanes).fill(null), r = e.length - 1;
				for (; r >= 0 && n.some((e) => e === null);) {
					let t = e[r];
					n[t.lane] === null && (n[t.lane] = t.end), r--;
				}
				t = Math.max(...n.filter((e) => e !== null));
			}
			return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
		}, this.takeSnapshot = () => {
			let e = [];
			if (this.itemSizeCache.size === 0) return e;
			let t = this.getMeasurements();
			for (let n of t) n && this.itemSizeCache.has(n.key) && e.push({
				index: n.index,
				key: n.key,
				start: n.start,
				size: n.size,
				end: n.end,
				lane: n.lane
			});
			return e;
		}, this._scrollToOffset = (e, { adjustments: t, behavior: n } = {}) => {
			let r = {
				target: e + (t ?? 0),
				smooth: n === "smooth"
			};
			return this.pendingWrite = r, this.options.scrollToFn(e - this._holdOffset, {
				behavior: n,
				adjustments: t
			}, this), r;
		}, this.getCommandWrittenOffset = () => this.scrollState !== null && this.pendingWrite !== null && !this.pendingWrite.smooth ? this.pendingWrite.target : null, this._awaitingCommandReadBack = () => {
			let e = this.getCommandWrittenOffset();
			return !(Ku() && this._iosGesture.dragging()) && e !== null && !Lu(e, this.getScrollOffset());
		}, this._followOffsetTarget = (e) => {
			this.scrollState !== null && this.scrollState.index == null && (this.scrollState.lastTargetOffset += e);
		}, this.measure = () => {
			this.pendingMin = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.itemSizeCacheVersion++, this.notify(!1);
		}, this.setOptions(e);
	}
	get scrollAdjustments() {
		return 0;
	}
	applyScrollAdjustment(e, t) {
		if (e === 0) return !1;
		if (this._followOffsetTarget(e), this._canWriteScroll()) {
			let n = this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(n + e);
			let r = this._scrollToOffset(n, {
				adjustments: e,
				behavior: t
			});
			return this.scrollOffset !== null && (this.pendingWrite === r && (this.scrollOffset += e), this.scrollOffset < 0 && (this.scrollOffset = 0)), !0;
		}
		return this._holdOffset += e, this.scrollOffset !== null && (this.scrollOffset += e), !0;
	}
	scheduleScrollReconcile() {
		this.targetWindow ? this.rafId ??= this.targetWindow.requestAnimationFrame(() => {
			this.rafId = null, this.reconcileScroll();
		}) : this.scrollState = null;
	}
	getScrollStateTarget(e) {
		let t = e.toEnd ? [Math.max(this.getMaxScrollOffset(), 0)] : e.index == null ? void 0 : this.getOffsetForIndex(e.index, e.align);
		return t ? t[0] : e.lastTargetOffset;
	}
	reconcileScroll() {
		if (!this.scrollState || !this.scrollElement) return;
		if (this.now() - this.scrollState.startedAt > 5e3) {
			this.scrollState = null;
			return;
		}
		if (this.scrollState.phase === "queued") {
			this.scheduleScrollReconcile();
			return;
		}
		this.getMeasurements();
		let e = this.getScrollStateTarget(this.scrollState), t = this.scrollState.index == null ? 1 : this.options.useAnimationFrameWithResizeObserver ? 3 : 2, n = e !== this.scrollState.lastTargetOffset;
		if (!n && Lu(e, this.getScrollOffset())) {
			if (this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothLanded" : this.scrollState.phase === "smoothFinishing" && (this.scrollState.phase = "instant"), this.scrollState.stableFrames++, this.scrollState.stableFrames >= t) {
				this.getScrollOffset() !== e && this._scrollToOffset(e, { behavior: "auto" }), this.scrollState = null;
				return;
			}
		} else if (this.scrollState.stableFrames = 0, n) {
			let t = this.getSize() || 600, n = Math.abs(e - this.getScrollOffset()), r = ud(this.scrollState) && n > t;
			this.scrollState.lastTargetOffset = e, r ? this.scrollState.phase = "smooth" : this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothFinishing" : this.scrollState.phase === "smoothLanded" && (this.scrollState.phase = "instant"), this._scrollToOffset(e, { behavior: r ? "smooth" : "auto" });
		}
		this.scheduleScrollReconcile();
	}
	_startScroll(e, t, n, r) {
		this.pendingScrollAnchor = null, this._clampedAdjustment = null;
		let i = this._iosGesture.tail();
		if (r === "absolute" && i !== null) {
			if (i === "fling" && Yu()) {
				this._stopMomentum(() => {
					this.scrollState?.phase !== "queued" || this._iosGesture.tail() !== "fling" || this._reportedOverscroll || (this._iosGesture.end(), this._flushHoldIfReady(!0), this._writeAwaitingCommand());
				}), this.scrollState = {
					...e,
					startedAt: this.now(),
					lastTargetOffset: t,
					stableFrames: 0,
					phase: "queued",
					behavior: n,
					samples: []
				}, this.scheduleScrollReconcile();
				return;
			}
			this._iosGesture.end();
		}
		this.scrollState = {
			...e,
			startedAt: this.now(),
			lastTargetOffset: t,
			stableFrames: 0,
			behavior: n,
			phase: ld(n, e.index != null && Lu(t, this.getScrollOffset()))
		}, this._scrollToOffset(t, { behavior: n }), this.scheduleScrollReconcile();
	}
}, pd = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function md(e, t, n) {
	let r = 0;
	for (; r <= t;) {
		let i = (r + t) / 2 | 0, a = e[i * 2];
		if (a < n) r = i + 1;
		else if (a > n) t = i - 1;
		else return i;
	}
	return r > 0 ? r - 1 : 0;
}
function hd(e, t, n, r, i) {
	let a = e.length - 1;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: a
	};
	if (r === 1 && i !== null) {
		let e = md(i, a, n), r = e, o = n + t;
		for (; r < a && i[r * 2] + i[r * 2 + 1] < o;) r++;
		return {
			startIndex: e,
			endIndex: r
		};
	}
	let o = pd(0, a, (t) => e[t].start, n), s = o;
	if (r === 1) for (; s < a && e[s].end < n + t;) s++;
	else if (r > 1) {
		let i = Array(r).fill(0);
		for (; s < a && i.some((e) => e < n + t);) {
			let t = e[s];
			i[t.lane] = t.end, s++;
		}
		let c = Array(r).fill(n + t);
		for (; o >= 0 && c.some((e) => e >= n);) {
			let t = e[o];
			c[t.lane] = t.start, o--;
		}
		o = Math.max(0, o - o % r), s = Math.min(a, s + (r - 1 - s % r));
	}
	return {
		startIndex: o,
		endIndex: s
	};
}
// node_modules/@tanstack/vue-virtual/dist/esm/index.js
function gd(e) {
	let t = new fd(Z(e)), n = mr(t), r = t._didMount();
	return or(() => Z(e).getScrollElement(), () => {
		t._willUpdate();
	}, { immediate: !0 }), or(() => Z(e), (e) => {
		t.setOptions({
			...e,
			onChange: (t, r) => {
				var i;
				dr(n), (i = e.onChange) == null || i.call(e, t, r);
			}
		}), t._willUpdate(), dr(n);
	}, { immediate: !0 }), cr(r), n;
}
function _d(e) {
	return gd(K(() => ({
		observeElementRect: nd,
		observeElementOffset: od,
		scrollToFn: cd,
		...Z(e)
	})));
}
// ui/vue/grid/useGridVirtualRows.ts
function vd(e, t = 0) {
	let n = Number(Z(e));
	return Number.isFinite(n) ? n : t;
}
function yd(e = [], t = 1) {
	let n = Array.isArray(e) ? e : [], r = Math.max(1, Number(t) || 1), i = [];
	for (let e = 0; e < n.length; e += r) i.push({
		index: Math.floor(e / r),
		items: n.slice(e, e + r)
	});
	return i;
}
function bd(e = [], t = 0, n = 1) {
	let r = Array.isArray(e) ? e : [], i = Math.max(1, Number(n) || 1), a = Math.max(0, Number(t) || 0) * i;
	return r.slice(a, a + i);
}
function xd({ scrollRef: e, items: t, rows: n, columnCount: r, estimateRowHeight: i, overscan: a = 8, enabled: o = !0, measure: s = sd } = {}) {
	let c = K(() => {
		if (!Z(o)) return 0;
		let e = Z(n);
		if (Array.isArray(e)) return e.length;
		let i = Z(t) || [], a = Math.max(1, vd(r, 1));
		return Math.ceil((Array.isArray(i) ? i.length : 0) / a);
	}), l = _d(K(() => ({
		count: c.value,
		getScrollElement: () => Z(e) || null,
		estimateSize: () => Math.max(1, vd(i, 120)),
		overscan: Math.max(0, vd(a, 8)),
		measureElement: s
	})));
	return {
		rowCount: c,
		virtualizer: l,
		virtualRows: K(() => {
			let e = Z(n);
			if (Array.isArray(e)) return l.value.getVirtualItems().map((t) => {
				let n = e[t.index] || {};
				return {
					key: t.key,
					index: t.index,
					virtual: t,
					items: Array.isArray(n?.items) ? n.items : [],
					kind: String(n?.kind || "assets"),
					title: String(n?.title || ""),
					groupKey: String(n?.groupKey || "")
				};
			});
			let i = Z(t) || [], a = Math.max(1, vd(r, 1));
			return l.value.getVirtualItems().map((e) => ({
				key: e.key,
				index: e.index,
				virtual: e,
				items: bd(i, e.index, a),
				kind: "assets",
				title: "",
				groupKey: ""
			}));
		}),
		totalSize: K(() => l.value.getTotalSize()),
		getRowItems: (e) => bd(Z(t) || [], e, vd(r, 1))
	};
}
// ui/vue/grid/useInfiniteTrigger.ts
function Sd(e, t = !0) {
	let n = Z(e);
	return n == null ? t : !!n;
}
function Cd({ rootRef: e, enabled: t = !0, canLoad: n = !0, loadMore: r, rootMargin: i = "900px", threshold: a = .01 } = {}) {
	let o = Q(null), s = null, c = !1;
	function l() {
		try {
			s?.disconnect?.();
		} catch (e) {
			console.debug?.(e);
		}
		s = null;
	}
	async function u() {
		if (!c && Sd(t, !0) && Sd(n, !0) && typeof r == "function") {
			c = !0;
			try {
				await r();
			} finally {
				c = !1;
			}
		}
	}
	function d() {
		l();
		let t = o.value;
		t && typeof IntersectionObserver == "function" && (s = new IntersectionObserver((e = []) => {
			e.some((e) => e?.isIntersecting) && u();
		}, {
			root: Z(e) || null,
			rootMargin: i,
			threshold: a
		}), s.observe(t));
	}
	return Yn() && (Zn(d), ar(l), or(() => [Z(e), o.value], () => d(), { flush: "post" })), {
		sentinelRef: o,
		connect: d,
		disconnect: l,
		maybeLoad: u
	};
}
// ui/vue/grid/useGridDisplayAssets.ts
var wd = ["_mjrNameCollisionCount", "_mjrNameCollisionPaths"];
function Td(e) {
	let t = xi(e?.filename);
	return t ? `${String(e?.source || e?.type || "").trim().toLowerCase()}|${String(e?.root_id || e?.custom_root_id || "").trim().toLowerCase()}|${String(e?.subfolder || "").trim().toLowerCase()}|${t}` : "";
}
function Ed(e) {
	return !!e;
}
function Dd(e, t, n) {
	_r(e)?.[t] !== n && (e[t] = n);
}
function Od(e, t) {
	let n = _r(e);
	n && Object.prototype.hasOwnProperty.call(n, t) && delete e[t];
}
function kd(e, t) {
	if (!Array.isArray(e) || e.length !== t.length) return !1;
	for (let n = 0; n < t.length; n++) if (_r(e[n]) !== _r(t[n])) return !1;
	return !0;
}
function Ad(e) {
	Dd(e, "_mjrNameCollision", !1);
	for (let t of wd) Od(e, t);
	Dd(e, "_mjrDupStack", !1), Dd(e, "_mjrDupMembers", null), Dd(e, "_mjrDupCount", 0);
}
function jd(e, t) {
	for (let t of wd) Od(e, t);
	Dd(e, "_mjrNameCollision", !1), Dd(e, "_mjrDupStack", !0), kd(_r(e)?._mjrDupMembers, t) || (e._mjrDupMembers = t.slice()), Dd(e, "_mjrDupCount", t.length), wi(e, t);
}
function Md(e, { collapseDuplicates: t = !0 } = {}) {
	let n = Array.isArray(e) ? e : [];
	if (!t) {
		let e = [];
		for (let t of n) t && (Ad(t), e.push(t));
		return e;
	}
	let r = /* @__PURE__ */ new Map(), i = [];
	for (let e of n) {
		if (!e) continue;
		let t = Td(e);
		if (!t) {
			Ad(e), i.push(e);
			continue;
		}
		let n = r.get(t);
		n || (n = [], r.set(t, n), i.push(e)), n.push(e);
	}
	for (let e of r.values()) {
		let t = e[0];
		for (let n of e) (n !== t || e.length < 2) && Ad(n);
		e.length >= 2 && jd(t, e);
	}
	return i;
}
function Nd(e) {
	let t = Array.isArray(e) ? e : [], n = [], r = /* @__PURE__ */ new Set();
	for (let e of t) {
		if (!e || typeof e != "object") continue;
		let t = { ..._r(e) };
		delete t._mjrDupMembers, delete t._mjrDupStack, delete t._mjrDupCount, delete t._mjrDupHidden, delete t._mjrNameCollision, delete t._mjrNameCollisionCount, delete t._mjrNameCollisionPaths;
		let i = String(t.id ?? "");
		if (i) {
			if (r.has(i)) continue;
			r.add(i);
		}
		n.push(t);
	}
	return n;
}
// ui/vue/components/grid/VirtualAssetGridHost.vue?vue&type=script&setup=true&lang.ts
var Pd = {
	key: 0,
	class: "mjr-grid-loading-overlay",
	style: {
		position: "absolute",
		inset: "0",
		"z-index": "4",
		display: "flex",
		"align-items": "flex-start",
		"justify-content": "center",
		padding: "14px",
		"pointer-events": "none",
		background: "rgba(20,22,28,0.55)",
		"backdrop-filter": "blur(2px)"
	}
}, Fd = { style: { width: "100%" } }, Id = { style: {
	"margin-top": "10px",
	"font-size": "12px",
	opacity: "0.68",
	"text-align": "center"
} }, Ld = ["data-index"], Rd = [
	"aria-expanded",
	"title",
	"onClick"
], zd = {
	class: "mjr-grid-group-separator-chevron",
	"aria-hidden": "true"
}, Bd = { class: "mjr-grid-group-separator-title" }, Vd = [
	"data-mjr-asset-id",
	"data-mjr-filename-key",
	"data-mjr-ext",
	"data-mjr-stem",
	"data-mjr-kind",
	"data-mjr-live-placeholder",
	"data-mjr-stacked",
	"data-mjr-stack-count",
	"data-mjr-dup-stacked",
	"data-mjr-dup-count",
	"aria-label",
	"aria-selected",
	"onMousedown",
	"onClick",
	"onDblclick"
], Hd = {
	key: 3,
	style: {
		display: "flex",
		"flex-direction": "column",
		width: "100%"
	}
}, Ud = [
	"aria-expanded",
	"title",
	"onClick"
], Wd = {
	class: "mjr-grid-group-separator-chevron",
	"aria-hidden": "true"
}, Gd = { class: "mjr-grid-group-separator-title" }, Kd = [
	"data-mjr-asset-id",
	"data-mjr-filename-key",
	"data-mjr-ext",
	"data-mjr-stem",
	"data-mjr-kind",
	"data-mjr-live-placeholder",
	"data-mjr-stacked",
	"data-mjr-stack-count",
	"data-mjr-dup-stacked",
	"data-mjr-dup-count",
	"aria-label",
	"aria-selected",
	"onMousedown",
	"onClick",
	"onDblclick"
], qd = 501, Jd = /* @__PURE__ */ tr({
	__name: "VirtualAssetGridHost",
	props: {
		scrollElement: { default: null },
		virtualize: {
			type: Boolean,
			default: !0
		},
		applyDefaultSettingsClasses: {
			type: Boolean,
			default: !0
		},
		onCardRendered: {
			type: [Function, null],
			default: null
		},
		onCardDblclick: {
			type: [Function, null],
			default: null
		},
		emitWindowSelectionEvents: {
			type: Boolean,
			default: !0
		}
	},
	setup(e, { expose: t }) {
		let n = e, r = Q(null), i = Q(1024);
		Q(!0);
		let a = Q(0), o = Q(0), s = /* @__PURE__ */ new WeakMap(), c = 0, l = 0, u = 0, d = 0, p = 0, m = /* @__PURE__ */ new Map(), h = null, g = null;
		function _() {
			return h ||= import("./chunks/viewerOpenRequest-DXmC9c73.mjs").then((e) => e.n), h;
		}
		function v() {
			return g ||= import("./chunks/floatingViewerManager-CmKW9CHA.mjs").then((e) => e.n), g;
		}
		function y(e) {
			return (Array.isArray(e) ? e : []).slice().sort((e, t) => {
				let n = Number(e?.mtime || e?.created_at || 0) || 0;
				return (Number(t?.mtime || t?.created_at || 0) || 0) - n;
			});
		}
		Xn("mjrStackService", {
			openStackGroup: async (e) => {
				let t = r.value;
				if (!t || !e) return;
				let n = String(e.stack_id || "").trim();
				if (!n) return;
				let i = `stack:${n}`;
				t._mjrStackMembersCache ||= /* @__PURE__ */ new Map();
				let a = t._mjrStackMembersCache.get(i);
				if (!Array.isArray(a)) {
					let e = m.get(i);
					e || (e = ae(et(n, { limit: qd }), { timeoutMs: 3e4 }).finally(() => {
						m.delete(i);
					}), m.set(i, e));
					let r = await e;
					if (r?.ok && Array.isArray(r?.data)) a = r.data, t._mjrStackMembersCache.set(i, a);
					else return;
				}
				let o = y(a);
				t.dispatchEvent(new CustomEvent(B.OPEN_STACK_GROUP, {
					bubbles: !0,
					detail: {
						asset: e,
						members: o,
						title: `Generation group (${o.length} assets)`,
						stackId: n
					}
				}));
			},
			openDupGroup: (e) => {
				let t = r.value;
				if (!t || !e) return;
				let n = Nd(Array.isArray(e._mjrDupMembers) ? e._mjrDupMembers : [e]);
				t.dispatchEvent(new CustomEvent(B.OPEN_STACK_GROUP, {
					bubbles: !0,
					detail: {
						asset: e,
						members: n,
						title: `Duplicates - ${n.length} copies`,
						isDupGroup: !0
					}
				}));
			}
		});
		let { state: b, selectedIdSet: x, setLoadingMessage: S, clearLoadingMessage: C, setStatusMessage: w, clearStatusMessage: T, resetAssets: E, setSelection: D, reconcileSelection: O, getSelectedAssets: k, getActiveAsset: A } = Bc();
		function M(e) {
			return e ? typeof e == "object" && "value" in e ? e.value || null : e : null;
		}
		let ee = K(() => M(n.scrollElement));
		function ne() {
			return fu(r.value);
		}
		function re(e, { align: t = "auto" } = {}) {
			let r = String(e || "").trim();
			if (!r) return;
			let i = (Array.isArray(Te.value) ? Te.value : []).findIndex((e) => String(e?.id || "") === r);
			if (!(i < 0)) {
				if (n.virtualize) {
					let e = Math.floor(i / Math.max(1, Ve.value));
					try {
						Ze.value.scrollToIndex(e, { align: t });
					} catch (e) {
						console.debug?.(e);
					}
				} else try {
					b.cardElements.get(r)?.scrollIntoView?.({
						block: "nearest",
						inline: "nearest"
					});
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		function ie() {
			return Wc(r.value, ee.value);
		}
		let F = Mu({
			gridContainerRef: r,
			state: b,
			setLoadingMessage: S,
			clearLoadingMessage: C,
			setStatusMessage: w,
			clearStatusMessage: T,
			resetAssets: E,
			setSelection: D,
			reconcileSelection: O,
			readScrollElement: () => ee.value,
			readRenderedCards: ne,
			scrollToAssetId: re,
			canLoadMore: ie
		}), { sentinelRef: oe } = Cd({
			rootRef: ee,
			enabled: !0,
			canLoad: K(() => !b.loading && !b.done && ie()),
			loadMore: () => F.loadNextPage(),
			rootMargin: "900px"
		});
		function se(e) {
			let t = String(e?.filename || ""), n = t.lastIndexOf(".");
			return n >= 0 ? t.slice(n + 1).toUpperCase() : "";
		}
		function ce(e) {
			let t = String(e?.filename || ""), n = t.lastIndexOf(".");
			return n >= 0 ? t.slice(0, n).toLowerCase() : t.toLowerCase();
		}
		function le(e) {
			return x.value.has(String(e?.id || ""));
		}
		function ue(e) {
			return String(e?.kind || "").toLowerCase() === "folder";
		}
		function de(e) {
			return String(e?.kind || "").toLowerCase() === "workflow";
		}
		function fe() {
			return String(Oe.value || "").trim().toLowerCase() === "workflow";
		}
		function pe(e) {
			let t = String(e || "none").trim().toLowerCase();
			return [
				"task",
				"model",
				"category"
			].includes(t) ? t : "none";
		}
		function he(e) {
			let t = String(e || ""), n = 0;
			for (let e = 0; e < t.length; e += 1) n = (n << 5) - n + t.charCodeAt(e), n |= 0;
			return `hsl(${Math.abs(n) % 360}deg 68% 60%)`;
		}
		function ge(e, t) {
			return !e || typeof e != "object" ? "Ungrouped" : t === "task" ? String(e?.task || e?.workflow_task || "").trim() || "Task: Unknown" : t === "model" ? String(e?.model_family || e?.workflow_model_family || e?.workflow_model || e?.model || "").trim() || "Model: Unknown" : t === "category" ? String(e?.category || e?.subfolder || e?.workflow_category || "").trim() || "Category: Uncategorized" : "Ungrouped";
		}
		function _e(e, t) {
			return (Array.isArray(e) ? e : []).slice().sort((e, n) => {
				let r = ge(e, t).toLowerCase(), i = ge(n, t).toLowerCase();
				if (r < i) return -1;
				if (r > i) return 1;
				let a = Number(e?.mtime || e?.created_at || 0) || 0;
				return (Number(n?.mtime || n?.created_at || 0) || 0) - a;
			});
		}
		function ve(e, t, n) {
			let r = _e(e, n), i = [];
			if (!r.length) return i;
			let a = /* @__PURE__ */ new Map();
			for (let e of r) {
				let t = de(e) ? ge(e, n) : "Other";
				a.has(t) || a.set(t, []), a.get(t).push(e);
			}
			let o = Array.from(a.keys());
			for (let e of o) {
				let n = a.get(e) || [];
				i.push({
					kind: "header",
					title: e,
					groupKey: e,
					groupCount: n.length,
					accent: he(e),
					items: []
				});
				for (let r = 0; r < n.length; r += t) i.push({
					kind: "assets",
					title: "",
					groupKey: e,
					groupCount: n.length,
					accent: he(e),
					items: n.slice(r, r + t)
				});
			}
			return i;
		}
		function ye(e) {
			let t = r.value;
			return !t || String(t.dataset?.mjrGroupStacks || "") !== "1" ? !1 : !!String(e?.stack_id || "").trim() && Number(e?.stack_asset_count || 0) > 1;
		}
		function be(e) {
			return e?._mjrLivePlaceholder === !0 || e?.is_live_placeholder === !0 || String(e?.id || "").trim().toLowerCase().startsWith("live:");
		}
		function xe() {
			let e = r.value;
			if (!e) return;
			let t = new Set((Array.isArray(b.selectedIds) ? b.selectedIds : []).map((e) => String(e || "").trim()).filter(Boolean));
			ut(e, t, b.activeId || "");
			try {
				t.size ? e.dataset.mjrSelectedAssetId = String(b.activeId || Array.from(t)[0] || "") : delete e.dataset.mjrSelectedAssetId;
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Se() {
			let e = r.value;
			if (!e) return;
			let t = Array.isArray(b.selectedIds) ? b.selectedIds.slice() : [], i = String(b.activeId || ""), a = `${t.join("|")}::${i}`;
			if (a === Se._lastSelectionKey) return;
			Se._lastSelectionKey = a;
			let o = {
				selectedIds: t,
				activeId: i,
				selectedAssets: k()
			};
			try {
				e.dispatchEvent(new CustomEvent("mjr:selection-changed", { detail: o }));
			} catch (e) {
				console.debug?.(e);
			}
			if (n.emitWindowSelectionEvents) try {
				window.dispatchEvent(new CustomEvent("mjr:selection-changed", { detail: o }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		Se._lastSelectionKey = "";
		let Ce = Q(""), we = K(() => Md(b.assets, { collapseDuplicates: Ce.value !== "similar" })), Te = K(() => (Array.isArray(we.value) ? we.value : []).filter((e) => Ed(e))), De = Q(/* @__PURE__ */ new Set()), Oe = Q(""), ke = K(() => {
			a.value;
			let e = pe(z.WORKFLOW_GRID_GROUP_BY);
			return e === "none" || Oe.value !== "workflow" ? "none" : e;
		}), Ae = K(() => {
			let e = Array.isArray(Te.value) ? Te.value : [];
			if (!e.length) return [];
			let t = ke.value;
			return t === "none" ? [] : ve(e, Ve.value, t);
		});
		or(() => `${ke.value}::${Ae.value.map((e) => `${e.kind}:${e.groupKey}`).join("|")}`, () => {
			if (ke.value === "none") {
				De.value = /* @__PURE__ */ new Set();
				return;
			}
			let e = /* @__PURE__ */ new Set(), t = De.value;
			for (let n of Ae.value) {
				if (n?.kind !== "header") continue;
				let r = String(n.groupKey || "");
				r && t.has(r) && e.add(r);
			}
			De.value = e;
		}, { immediate: !0 });
		function je(e) {
			let t = String(e || "");
			return t ? De.value.has(t) : !1;
		}
		function L(e) {
			let t = String(e || "");
			if (!t) return;
			let n = new Set(De.value);
			n.has(t) ? n.delete(t) : n.add(t), De.value = n;
		}
		function Me(e) {
			let t = String(e?.groupKey || e?.title || ""), n = 0;
			for (let e = 0; e < t.length; e += 1) n = (n << 5) - n + t.charCodeAt(e) | 0;
			return `mjr-grid-group-separator--accent-${Math.abs(n) % 8}`;
		}
		let Ne = K(() => {
			let e = Array.isArray(Te.value) ? Te.value : [];
			if (!e.length) return [];
			if (ke.value === "none") return yd(e, Ve.value);
			let t = Array.isArray(Ae.value) ? Ae.value : [], n = [];
			for (let e of t) e?.kind === "header" ? n.push(e) : je(String(e?.groupKey || "")) || n.push(e);
			return n;
		});
		function Pe() {
			let e = r.value;
			if (!e) return;
			let t = {
				count: Array.isArray(Te.value) ? Te.value.length : 0,
				total: Number(b.total || 0) || 0
			};
			try {
				e.dataset.mjrShown = String(t.count), e.dataset.mjrTotal = String(t.total), e.dataset.mjrHiddenPngSiblings = String(Number(b.hiddenPngSiblings || 0) || 0);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				e.dispatchEvent(new CustomEvent("mjr:grid-stats", { detail: t }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Fe(e) {
			if (!e?.id) return;
			let t = (Array.isArray(b.assets) ? b.assets : []).find((t) => String(t?.id || "") === String(e.id));
			if (t) try {
				t.rating = e.rating, t.tags = e.tags;
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Ie() {
			try {
				window.dispatchEvent(new CustomEvent("mjr:open-sidebar", { detail: { tab: "details" } }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Le(e, t = 6) {
			let n = b.cardElements.get(e);
			if (n) try {
				n.focus?.({ preventScroll: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			else t <= 0 || requestAnimationFrame(() => Le(e, t - 1));
		}
		function Re(e) {
			let t = e?.detail || {}, n = String(t.assetId ?? t.id ?? "").trim();
			n && (Array.isArray(Te.value) ? Te.value : []).some((e) => String(e?.id || "") === n) && (D([n], n), xe(), Se(), re(n, { align: "center" }), setTimeout(() => Le(n), 0));
		}
		function ze(e) {
			if (!e) return;
			e._mjrSelectionManagedByVue = !0;
			try {
				e._mjrPrimaryPointerSelectionUnbind?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				gt?.();
			} catch (e) {
				console.debug?.(e);
			}
			ci(e, { applySettingsClasses: n.applyDefaultSettingsClasses });
			try {
				gt = Rs(e);
			} catch (e) {
				console.debug?.(e), gt = null;
			}
			e._mjrPrimaryPointerSelectionUnbind = () => {}, e._mjrGetAssets = () => Array.isArray(Te.value) ? Te.value : [], e._mjrSetSelection = (e, t = "") => {
				let n = D(e, t);
				return xe(), Se(), n.selectedIds;
			};
			let t = (e, t = {}) => {
				let n = F.removeAssets(e, t);
				return Pe(), n;
			};
			e._mjrRemoveAssets = t, e._mjrGetRenderedCards = () => ne(), e._mjrScrollToAssetId = (e, t = {}) => {
				re(e, t);
			}, e._mjrHasAssetId = (e) => (Array.isArray(b.assets) ? b.assets : []).some((t) => String(t?.id || "") === String(e || "")), e._mjrGetGridState = () => b, e._mjrGetSelectedAssets = () => k(), e._mjrGetActiveAsset = () => A(), e._mjrOnKeyboardAssetChanged = (e) => Fe(e), e._mjrOpenKeyboardDetails = () => Ie();
			let r = () => (n.applyDefaultSettingsClasses && (si(e), a.value += 1), F.refreshGrid()), i = () => {
				F.prepareGridForScopeSwitch(), F.dispose(), b.cardElements.clear(), e._mjrGridApi = null;
			};
			e._mjrGridApi = {
				reload: (...e) => F.reload(...e),
				loadAssetsFromList: (...e) => F.loadAssetsFromList(...e),
				appendNextPage: (...e) => F.appendNextPage(...e),
				refreshHead: (...e) => F.refreshHead(...e),
				upsertRealtime: (...e) => F.upsertRealtime(...e),
				upsertRealtimeNow: (...e) => F.upsertAssetNow(...e),
				prepareForScopeSwitch: () => F.prepareGridForScopeSwitch(),
				refreshGrid: r,
				captureAnchor: () => F.captureAnchor(),
				restoreAnchor: (e) => F.restoreAnchor(e),
				hydrateFromSnapshot: (...e) => F.hydrateFromSnapshot(...e),
				removeAssets: t,
				dispose: i,
				getCanonicalState: () => F.getCanonicalState(),
				getDebugSnapshot: () => F.getDebugSnapshot()
			}, e._mjrLoadAssets = (...e) => F.loadAssets(...e), e._mjrLoadAssetsFromList = (...e) => F.loadAssetsFromList(...e), e._mjrPrepareForScopeSwitch = () => F.prepareGridForScopeSwitch(), e._mjrRefreshGrid = r, e._mjrCaptureAnchor = () => F.captureAnchor(), e._mjrRestoreAnchor = (e) => F.restoreAnchor(e), e._mjrHydrateFromSnapshot = (...e) => F.hydrateFromSnapshot(...e), e._mjrUpsertAsset = (e) => F.upsertAsset(e), e._mjrUpsertAssetNow = (e) => F.upsertAssetNow(e), e._mjrGetCanonicalState = () => F.getCanonicalState(), e._mjrGetDebugSnapshot = () => F.getDebugSnapshot(), e._mjrDispose = i;
		}
		or(r, (e) => {
			e && (ze(e), xe(), Pe());
		}, { immediate: !0 }), or(() => `${(b.selectedIds || []).join("|")}::${String(b.activeId || "")}`, () => {
			r.value && (xe(), Se());
		}, { flush: "post" }), or(() => `${Array.isArray(Te.value) ? Te.value.length : 0}::${Number(b.total || 0)}::${Number(b.hiddenPngSiblings || 0)}`, () => {
			r.value && Pe();
		}, {
			flush: "post",
			immediate: !0
		});
		function Be() {
			let e = r.value, t = String(e?.dataset?.mjrBottomFeed || "").toLowerCase() === "true", n = Number(z.GRID_MIN_SIZE || 120) || 120;
			return t ? Math.max(80, Number(z.FEED_GRID_MIN_SIZE || n) || n) : fe() ? Math.max(180, n) : Math.max(80, n);
		}
		let Ve = K(() => {
			a.value;
			let e = Math.max(0, Number(z.GRID_GAP || 10) || 10), t = Be(), n = Number(i.value || 0) || Number(ee.value?.clientWidth || 0) || 0;
			return n <= 0 ? 1 : Math.max(1, Math.floor((n + e) / (t + e)));
		}), He = K(() => (Number(i.value || 0) || Number(ee.value?.clientWidth || 0) || 0) > 0), Ue = K(() => (a.value, Math.max(0, Number(z.GRID_GAP || 10) || 10))), We = K(() => {
			let e = Math.max(1, Ve.value), t = Number(i.value || 0) || Number(ee.value?.clientWidth || 0) || 0;
			return t <= 0 ? Be() : Math.max(80, Math.floor((t - Ue.value * Math.max(0, e - 1)) / e));
		}), Ge = K(() => {
			a.value;
			let e = !!z.GRID_SHOW_DETAILS, t = We.value, n = e ? 82 : 0;
			return ke.value === "none" ? t + n + Ue.value : Math.max(48, t + n + Ue.value);
		}), Ke = K(() => n.virtualize ? [] : Array.isArray(Ne.value) ? Ne.value : []);
		function qe(e) {
			if (!l) try {
				l = requestAnimationFrame(() => {
					l = 0;
					try {
						let t = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now(), n = Number(e?.scrollTop || 0) || 0, r = Math.max(16, t - Number(p || t)), i = Math.abs(n - Number(d || n)) / Math.max(1, Ge.value) * (16 / r);
						o.value = Math.max(0, Math.min(20, i)), d = n, p = t, u && clearTimeout(u), u = setTimeout(() => {
							u = 0, o.value = 0;
						}, 140);
					} catch (e) {
						console.debug?.(e);
					}
				});
			} catch (e) {
				console.debug?.(e), l = 0;
			}
		}
		function Je() {
			if (l) {
				try {
					cancelAnimationFrame(l);
				} catch (e) {
					console.debug?.(e);
				}
				l = 0;
			}
			if (u) {
				try {
					clearTimeout(u);
				} catch (e) {
					console.debug?.(e);
				}
				u = 0;
			}
			o.value = 0;
		}
		let Ye = xd({
			scrollRef: ee,
			items: Te,
			rows: Ne,
			columnCount: Ve,
			estimateRowHeight: Ge,
			overscan: K(() => {
				let e = Math.max(1, Ge.value), t = ee.value?.clientHeight || 0;
				if (t <= 0) return 6;
				let n = Math.ceil(t / e), r = Math.ceil(o.value * 3);
				return Math.max(3, Math.min(30, n + r));
			}),
			enabled: K(() => n.virtualize)
		}), Xe = Ye.rowCount, Ze = Ye.virtualizer, Qe = Ye.virtualRows, R = Ye.totalSize, $e = K(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of Qe.value) e.set(t.index, t.virtual || t);
			return e;
		}), tt = K(() => (a.value, !!z.GRID_SHOW_DETAILS)), nt = K(() => {
			let e = Math.max(1, Number(Ve.value || 1));
			return Math.max(12, Math.min(36, e * 4));
		}), it = K(() => Array.from({ length: Number(nt.value || 12) }, (e, t) => t)), at = K(() => {
			let e = Math.max(80, Number(Ge.value || 0) - Number(Ue.value || 0)), t = Math.max(80, Number(We.value || 0));
			return Math.max(0, e - t);
		}), ot = K(() => ({
			display: "grid",
			gridTemplateColumns: `repeat(${Math.max(1, Number(Ve.value || 1))}, minmax(0, ${Math.max(80, Number(We.value || 0))}px))`,
			gap: `${Ue.value}px`,
			justifyContent: "start",
			boxSizing: "border-box"
		})), st = K(() => ({
			width: "100%",
			minWidth: "0",
			height: `${Math.max(80, Number(Ge.value || 0) - Number(Ue.value || 0))}px`,
			borderRadius: "12px",
			border: "1px solid rgba(255,255,255,0.22)",
			background: "rgba(192,198,206,0.20)",
			overflow: "hidden",
			boxShadow: "0 6px 18px rgba(0,0,0,0.24)",
			boxSizing: "border-box"
		})), ct = K(() => ({
			width: "100%",
			height: `${Math.max(80, Number(We.value || 0))}px`,
			background: "linear-gradient(90deg, rgba(168,174,182,0.40) 0%, rgba(220,225,232,0.54) 50%, rgba(168,174,182,0.40) 100%)",
			backgroundSize: "220% 100%",
			animation: "mjr-skeleton-shimmer 2.2s ease-in-out infinite"
		})), lt = K(() => ({
			height: "10px",
			margin: "10px 10px 6px",
			borderRadius: "8px",
			width: "72%",
			background: "linear-gradient(90deg, rgba(162,168,176,0.38) 0%, rgba(214,219,226,0.52) 50%, rgba(162,168,176,0.38) 100%)",
			backgroundSize: "220% 100%",
			animation: "mjr-skeleton-shimmer 2.2s ease-in-out infinite"
		})), dt = K(() => ({
			height: "10px",
			margin: "0 10px 10px",
			borderRadius: "8px",
			width: "48%",
			background: "linear-gradient(90deg, rgba(160,166,173,0.34) 0%, rgba(208,214,221,0.48) 50%, rgba(160,166,173,0.34) 100%)",
			backgroundSize: "220% 100%",
			animation: "mjr-skeleton-shimmer 2.2s ease-in-out infinite"
		})), ft = K(() => ({
			display: tt.value ? "block" : "none",
			minHeight: `${Math.max(0, Number(at.value || 0))}px`
		}));
		function pt() {
			let e = Number(ee.value?.clientWidth || 0) || Number(r.value?.clientWidth || 0) || 0;
			e > 0 && (i.value = e);
		}
		let mt = null, ht = null, gt = null, _t = !1;
		function vt() {
			let e = String(r.value?.dataset?.mjrScope || "").trim().toLowerCase();
			Oe.value !== e && (Oe.value = e);
			let t = String(r.value?.dataset?.mjrViewScope || "").trim().toLowerCase();
			Ce.value !== t && (Ce.value = t);
		}
		function yt() {
			Ut();
			let e = () => {
				Ut(), Jt();
			};
			try {
				requestAnimationFrame(() => {
					requestAnimationFrame(e);
				});
			} catch {
				setTimeout(e, 0);
			}
			for (let t of [
				80,
				180,
				400
			]) setTimeout(e, t);
		}
		Zn(() => {
			yt(), window.addEventListener(B.VIEWER_ACTIVE_ASSET_CHANGED, Re);
		}), or(r, (e) => {
			try {
				ht?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			if (ht = null, e) {
				vt();
				try {
					ht = new MutationObserver(() => {
						vt();
					}), ht.observe(e, {
						attributes: !0,
						attributeFilter: ["data-mjr-scope", "data-mjr-view-scope"]
					});
				} catch (e) {
					console.debug?.(e), ht = null;
				}
			}
		}, { immediate: !0 }), or(ee, (e, t) => {
			try {
				mt?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			if (e) {
				pt();
				try {
					mt = new ResizeObserver(() => {
						pt();
					}), mt.observe(e);
				} catch (e) {
					console.debug?.(e), mt = null;
				}
			}
		}, { immediate: !0 }), or(() => Xe.value, async () => {
			He.value && (await qn(), Ct(), Wt());
		}), or(() => b.assets, async (e) => {
			if (!Array.isArray(e) || e.length === 0) {
				let e = r.value;
				e?._mjrStackMembersCache && e._mjrStackMembersCache.clear();
			}
			await qn(), Ct();
		});
		function bt(e, t) {
			let n = String(t?.filename || "").trim().toLowerCase(), r = s.get(e);
			if (r && r !== n) {
				let t = b.renderedFilenameMap.get(r);
				t && (t.delete(e), t.size || b.renderedFilenameMap.delete(r));
			}
			if (!n) {
				s.delete(e);
				return;
			}
			let i = b.renderedFilenameMap.get(n);
			i || (i = /* @__PURE__ */ new Set(), b.renderedFilenameMap.set(n, i)), i.add(e), s.set(e, n);
		}
		function xt(e) {
			if (!e) return;
			let t = s.get(e);
			if (!t) return;
			let n = b.renderedFilenameMap.get(t);
			n && (n.delete(e), n.size || b.renderedFilenameMap.delete(t)), s.delete(e);
		}
		function St(e) {
			let t = String(e || "").trim().toLowerCase();
			if (!t) return;
			let n = b.renderedFilenameMap.get(t);
			for (let e of n || []) e?.dataset?.mjrDupHidden && delete e.dataset.mjrDupHidden;
		}
		function Ct() {
			for (let e of b.renderedFilenameMap.keys()) St(e);
		}
		function wt(e, t) {
			let i = String(e?.id || "").trim();
			if (!i) return;
			if (!t) {
				let e = b.cardElements.get(i), t = e ? s.get(e) : "";
				xt(e), b.cardElements.delete(i), St(t);
				return;
			}
			let a = t?.$el ?? t;
			if (a instanceof HTMLElement) {
				b.cardElements.set(i, a), a._mjrIsVue = !0, a._mjrAsset = e, a._mjrReactiveAsset = e, a.dataset.mjrKind = String(e?.kind || ""), bt(a, e), St(String(e?.filename || "").trim().toLowerCase());
				try {
					n.onCardRendered?.(a, e, r.value);
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		let Tt = /* @__PURE__ */ new Map();
		function Et(e) {
			let t = String(e?.id ?? "").trim();
			if (!t) return (t) => wt(e, t);
			let n = Tt.get(t);
			return n || (n = {
				asset: e,
				fn: null
			}, n.fn = (e) => {
				wt(n.asset, e), e || Tt.delete(t);
			}, Tt.set(t, n)), n.asset = e, n.fn;
		}
		function Dt(e, t) {
			try {
				let n = e?.closest?.("a, button, input, textarea, select, label");
				return !!(n && t?.contains?.(n));
			} catch {
				return !1;
			}
		}
		let Ot = {
			assetId: "",
			at: 0
		};
		function kt(e, t) {
			let n = String(t?.id || "").trim();
			if (!n) return;
			if (e?.type === "click" && Number(e?.detail || 0) > 0) {
				let e = Date.now() - Number(Ot.at || 0);
				if (Ot.assetId === n && e >= 0 && e < 500) {
					Ot.assetId = "", Ot.at = 0;
					return;
				}
			}
			if (Dt(e?.target, e?.currentTarget)) return;
			let r = Array.isArray(b.assets) ? b.assets : [], i = r.findIndex((e) => String(e?.id || "") === n), a = Array.isArray(b.selectedIds) ? b.selectedIds.slice() : [];
			if (e?.shiftKey && i >= 0) {
				let e = String(b.selectionAnchorId || b.activeId || n).trim(), t = r.findIndex((t) => String(t?.id || "") === e), a = t >= 0 ? t : i, o = Math.min(a, i), s = Math.max(a, i), c = r.slice(o, s + 1).map((e) => String(e?.id || "")).filter(Boolean);
				D(c, n);
			} else if (e?.ctrlKey || e?.metaKey) {
				let e = new Set(a.map(String));
				e.has(n) ? e.delete(n) : e.add(n);
				let t = Array.from(e);
				D(t, e.has(n) ? n : t[0] || "");
			} else {
				D([n], n);
				try {
					b.cardElements.get(n)?.focus?.({ preventScroll: !0 });
				} catch (e) {
					console.debug?.(e);
				}
				fe() && de(t) && v().then((e) => e?.floatingViewerManager?.isGraphModeVisible?.() ? Pt(t) : null).catch((e) => console.debug?.(e));
			}
		}
		function At(e, t) {
			if (Number(e?.button ?? 0) !== 0) return;
			let n = String(t?.id || "").trim();
			if (!n) return;
			let r = Array.isArray(b.selectedIds) ? b.selectedIds.map(String).filter(Boolean) : [];
			r.includes(n) && r.length > 1 && !e?.ctrlKey && !e?.metaKey && !e?.shiftKey ? (Ot.assetId = n, Ot.at = Date.now()) : (Ot.assetId = n, Ot.at = Date.now(), kt(e, t));
		}
		async function Mt(e) {
			let t = (Array.isArray(b.assets) ? b.assets : []).filter((e) => !ue(e)), n = t.findIndex((t) => String(t?.id || "") === String(e?.id || ""));
			if (!t.length || n < 0) return;
			let { requestViewerOpen: r } = await _();
			r({
				assets: t,
				index: n
			});
		}
		function Nt(e, t = null) {
			let n = String(e?.id || "").trim();
			if (!n) return;
			let r = b.cardElements.get(n);
			if (r instanceof HTMLElement) try {
				let e = r.getBoundingClientRect(), n = Number(t?.clientX || t?.pageX || e.right - 8) || 0, i = Number(t?.clientY || t?.pageY || e.top + 10) || 0, a = new MouseEvent("contextmenu", {
					bubbles: !0,
					cancelable: !0,
					button: 2,
					clientX: n,
					clientY: i
				});
				r.dispatchEvent(a);
			} catch (e) {
				console.debug?.(e);
			}
		}
		async function Pt(e, { select: t = !1 } = {}) {
			try {
				let n = String(e?.id || "").trim();
				t && n && D([n], n);
				let r = String(e?.filepath || e?.path || e?.full_path || "").trim(), i = e;
				if (r) try {
					let t = await me(r, { timeoutMs: 25e3 }), n = t?.data?.workflow || t?.workflow || null, a = t?.data?.prompt || t?.prompt || null;
					(n || a) && (i = {
						...e,
						workflow: n || e?.workflow,
						prompt: a || e?.prompt,
						metadata_raw: {
							...e?.metadata_raw && typeof e.metadata_raw == "object" ? e.metadata_raw : {},
							...n ? { workflow: n } : {},
							...a ? { prompt: a } : {}
						}
					});
				} catch (e) {
					console.debug?.(e);
				}
				let { floatingViewerManager: a } = await v();
				await a.openAssets({
					assets: [i],
					index: 0,
					mode: "graph"
				});
			} catch (e) {
				console.debug?.(e), Ie();
			}
		}
		async function Ft(e, t) {
			let n = String(e?.type || "").trim().toLowerCase();
			if (n && String(t?.kind || "").toLowerCase() === "workflow") {
				if (n === "load") await It(t);
				else if (n === "inspect") await Pt(t, { select: !0 });
				else if (n === "favorite") {
					let e = !!t.favorite, n = !e;
					try {
						t.favorite = n;
						let e = String(t?.filepath || t?.path || t?.full_path || "").trim();
						if (!e) throw Error("Missing workflow filepath");
						let i = await rt({
							filepath: e,
							favorite: n
						}, { timeoutMs: 12e3 });
						if (!i?.ok) throw Error(String(i?.error || "Failed to save workflow favorite"));
						r.value?.dispatchEvent?.(new CustomEvent("mjr:workflow-favorite-changed", {
							bubbles: !0,
							detail: {
								asset: t,
								favorite: n
							}
						}));
					} catch (n) {
						console.debug?.(n), t.favorite = e, j(I("toast.workflowFavoriteFailed", "Failed to update workflow favorite."), "error");
					}
				} else n === "menu" && Nt(t, e?.event || null);
			}
		}
		async function It(e) {
			let t = String(e?.filepath || e?.path || e?.full_path || "").trim();
			if (!t) {
				j(I("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let n = f();
			if (te(n) === !0 && !await jt(I("dialog.workflowLoadReplaceDirty", "Current canvas has unsaved changes. Replace it with this workflow?"), I("tab.workflow", "Workflow"))) return;
			let r = await me(t, { timeoutMs: 3e4 }), i = r?.data?.workflow || r?.workflow || null;
			if (!r?.ok || !i || typeof i != "object") j(r?.error || I("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			else if (!N(i, n).ok) j(I("toast.workflowImportUnavailable", "ComfyUI workflow import is unavailable in this frontend."), "error");
			else {
				try {
					await P({ filepath: t }, { timeoutMs: 1e4 });
				} catch (e) {
					console.debug?.(e);
				}
				j(I("toast.workflowLoaded", "Workflow loaded"), "success", 1800);
			}
		}
		function Lt(e) {
			try {
				if (typeof n.onCardDblclick == "function") {
					n.onCardDblclick({
						asset: e,
						assets: Array.isArray(b.assets) ? b.assets : [],
						gridContainer: r.value
					});
					return;
				}
			} catch (e) {
				console.debug?.(e);
			}
			if (ue(e)) try {
				r.value?.dispatchEvent?.(new CustomEvent("mjr:open-folder-asset", {
					bubbles: !0,
					detail: { asset: e }
				}));
			} catch (e) {
				console.debug?.(e);
			}
			else String(e?.kind || "").toLowerCase() === "workflow" ? It(e) : Mt(e);
		}
		async function Rt({ asset: e, folderPath: t }) {
			let n = String(e?.filepath || "").trim();
			if (n && t) try {
				let e = await Ee({
					op: "move_file",
					path: n,
					destination: t
				});
				e?.ok ? (j("Moved to folder", "success"), F.reload()) : j(e?.error || "Failed to move file", "error");
			} catch (e) {
				j(e?.message || "Failed to move file", "error");
			}
		}
		let zt = null, Bt = null, Vt = 0, Ht = "";
		function Ut() {
			pt();
			try {
				Ze.value?.measure?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Wt() {
			if (!c) try {
				c = requestAnimationFrame(() => {
					c = 0;
					try {
						Ze.value?.measure?.();
					} catch (e) {
						console.debug?.(e);
					}
				});
			} catch (e) {
				console.debug?.(e), c = 0;
				try {
					Ze.value?.measure?.();
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		function Gt() {
			Ut(), requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					Ut(), Jt();
				});
			}), setTimeout(() => {
				Ut(), Jt();
			}, 150);
		}
		function Kt(e) {
			if (!e || !n.virtualize) return () => {};
			let t = () => {
				qe(e);
			};
			e.addEventListener("scroll", t, { passive: !0 });
			try {
				requestAnimationFrame(() => {
					t(), Jt();
				});
			} catch {
				setTimeout(() => {
					t(), Jt();
				}, 0);
			}
			return () => {
				try {
					e.removeEventListener("scroll", t);
				} catch (e) {
					console.debug?.(e);
				}
				Je();
			};
		}
		or(ee, (e) => {
			try {
				zt?.();
			} catch (e) {
				console.debug?.(e);
			}
			zt = Kt(e);
		}, { immediate: !0 });
		function qt(e) {
			let t = Number(e?.clientHeight || 0) || 0;
			if (t > 0) return t;
			let n = Number(r.value?.clientHeight || 0) || 0;
			if (n > 0) return n;
			try {
				return Math.max(0, Math.floor(Number(window?.innerHeight || 0) * .7));
			} catch {
				return 0;
			}
		}
		async function Jt() {
			if (!n.virtualize || !He.value || b.loading || b.done) return;
			let e = ee.value;
			if (!e) return;
			let t = Array.isArray(b.assets) ? b.assets.length : 0, r = `${t}::${Ve.value}`;
			if (!Bt && !(r === Ht && Date.now() - Vt < 500) && (await qn(), (Number(e.scrollHeight || 0) || 0) <= qt(e) + 40)) {
				let e = t;
				Bt = Promise.resolve(F.loadNextPage()).catch((e) => console.debug?.(e)).finally(() => {
					let t = Array.isArray(b.assets) ? b.assets.length : 0;
					Vt = Date.now(), Ht = t === e ? r : "", Bt = null, setTimeout(() => {
						Jt();
					}, 0);
				});
			}
		}
		or(() => `${Array.isArray(b.assets) ? b.assets.length : 0}::${Ve.value}::${b.loading}::${b.done}`, () => {
			Jt();
		}, { flush: "post" });
		function Yt(e) {
			if (e && n.virtualize) try {
				Ze.value.measureElement(e);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Xt() {
			return {
				width: `${We.value}px`,
				flex: `0 0 ${We.value}px`,
				minWidth: `${We.value}px`
			};
		}
		function Zt(e) {
			return $e.value.get(e) || null;
		}
		function Qt(e) {
			let t = Zt(e);
			return {
				position: "absolute",
				left: "0",
				top: "0",
				transform: `translateY(${Number(t?.start || 0)}px)`,
				width: "100%",
				display: "flex",
				gap: `${Ue.value}px`,
				paddingBottom: `${Ue.value}px`,
				boxSizing: "border-box"
			};
		}
		function $t() {
			return {
				display: "flex",
				gap: `${Ue.value}px`,
				paddingBottom: `${Ue.value}px`,
				boxSizing: "border-box"
			};
		}
		function en() {
			a.value += 1, n.applyDefaultSettingsClasses && r.value && si(r.value);
		}
		return or(() => n.applyDefaultSettingsClasses, () => {
			r.value && n.applyDefaultSettingsClasses && si(r.value);
		}, { immediate: !0 }), ar(() => {
			try {
				window.removeEventListener(B.VIEWER_ACTIVE_ASSET_CHANGED, Re);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r.value?._mjrPrimaryPointerSelectionUnbind?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r.value && (r.value._mjrPrimaryPointerSelectionUnbind = null, r.value._mjrSelectionManagedByVue = !1);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				mt?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				ht?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				zt?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				c && cancelAnimationFrame(c);
			} catch (e) {
				console.debug?.(e);
			}
			c = 0, Je();
			try {
				F.dispose();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				gt?.();
			} catch (e) {
				console.debug?.(e);
			}
			gt = null;
			try {
				window.removeEventListener("mjr-settings-changed", en), _t = !1;
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.removeEventListener("mjr:keepalive-attached", Gt);
			} catch (e) {
				console.debug?.(e);
			}
		}), or(r, (e) => {
			e && (_t ||= (window.addEventListener("mjr-settings-changed", en), window.addEventListener("mjr:keepalive-attached", Gt), !0));
		}, { immediate: !0 }), t({
			get gridContainer() {
				return r.value;
			},
			get assets() {
				return Array.isArray(b.assets) ? b.assets : [];
			},
			loadAssets(...e) {
				return F.loadAssets(...e);
			},
			loadAssetsFromList(...e) {
				return F.loadAssetsFromList(...e);
			},
			loadNextPage(...e) {
				return F.loadNextPage(...e);
			},
			appendNextPage(...e) {
				return F.appendNextPage(...e);
			},
			refreshHead(...e) {
				return F.refreshHead(...e);
			},
			upsertRealtime(...e) {
				return F.upsertRealtime(...e);
			},
			prepareGridForScopeSwitch(...e) {
				return F.prepareGridForScopeSwitch(...e);
			},
			refreshGrid(...e) {
				return F.refreshGrid(...e);
			},
			removeAssets(...e) {
				return F.removeAssets(...e);
			},
			upsertAsset(...e) {
				return F.upsertAsset(...e);
			},
			getCanonicalState(...e) {
				return F.getCanonicalState(...e);
			},
			getDebugSnapshot(...e) {
				return F.getDebugSnapshot(...e);
			},
			captureAnchor(...e) {
				return F.captureAnchor(...e);
			},
			restoreAnchor(...e) {
				return F.restoreAnchor(...e);
			},
			hydrateFromSnapshot(...e) {
				return F.hydrateFromSnapshot(...e);
			},
			dispose() {
				return F.dispose();
			}
		}), (t, n) => (q(), Y("div", {
			ref_key: "gridContainerRef",
			ref: r,
			class: "mjr-grid",
			tabindex: "0",
			role: "grid",
			style: {
				position: "relative",
				"min-height": "100%"
			}
		}, [
			Z(b).loading && !Z(b).assets.length ? (q(), Y("div", Pd, [H("div", Fd, [H("div", {
				class: "mjr-grid-skeleton-layout",
				style: fr(ot.value)
			}, [(q(!0), Y(V, null, $n(it.value, (e) => (q(), Y("div", {
				key: `sk-${e}`,
				class: "mjr-grid-skeleton-card",
				style: fr(st.value)
			}, [H("div", {
				class: "mjr-grid-skeleton-thumb mjr-grid-skeleton-shimmer",
				style: fr(ct.value)
			}, null, 4), H("div", { style: fr(ft.value) }, [H("div", {
				class: "mjr-grid-skeleton-line mjr-grid-skeleton-line--title mjr-grid-skeleton-shimmer",
				style: fr(lt.value)
			}, null, 4), H("div", {
				class: "mjr-grid-skeleton-line mjr-grid-skeleton-line--meta mjr-grid-skeleton-shimmer",
				style: fr(dt.value)
			}, null, 4)], 4)], 4))), 128))], 4), H("div", Id, J(Z(b).loadingMessage || "Loading assets..."), 1)])])) : W("", !0),
			Z(b).statusMessage && !Z(b).assets.length && !Z(b).loading ? (q(), Y("div", {
				key: 1,
				class: "mjr-grid-message",
				style: fr({
					position: "absolute",
					inset: "0",
					zIndex: 3,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					padding: "16px",
					textAlign: "center",
					pointerEvents: "none",
					fontSize: "14px",
					lineHeight: "1.4",
					color: Z(b).statusError ? "var(--error-text, #f44336)" : "var(--muted-text, #bdbdbd)",
					background: "rgba(0, 0, 0, 0.35)"
				})
			}, J(Z(b).statusMessage), 5)) : W("", !0),
			e.virtualize ? (q(), Y("div", {
				key: 2,
				style: fr({
					height: `${Z(R)}px`,
					position: "relative",
					width: "100%",
					gridColumn: "1 / -1"
				})
			}, [(q(!0), Y(V, null, $n(Z(Qe), (e) => (q(), Y("div", {
				key: e.key,
				ref_for: !0,
				ref: Yt,
				"data-index": e.index,
				style: fr(Qt(e.index))
			}, [e.kind === "header" ? (q(), Y("button", {
				key: 0,
				type: "button",
				class: X(["mjr-grid-group-separator", Me(e)]),
				"aria-expanded": je(e.groupKey) ? "false" : "true",
				title: `${je(e.groupKey) ? "Open" : "Close"} group`,
				onClick: (t) => L(e.groupKey)
			}, [H("span", zd, [H("i", { class: X(["pi", je(e.groupKey) ? "pi-chevron-down" : "pi-chevron-up"]) }, null, 2)]), H("span", Bd, J(e.title), 1)], 10, Rd)) : e.items.length ? (q(!0), Y(V, { key: 1 }, $n(e.items, (e) => (q(), Y(V, { key: String(e.id) }, [ue(e) ? (q(), Jn(Rc, {
				key: 0,
				ref_for: !0,
				ref: Et(e),
				asset: e,
				selected: le(e),
				style: fr(Xt()),
				onMousedown: rr((t) => At(t, e), ["left"]),
				onClick: (t) => kt(t, e),
				onDblclick: rr((t) => Lt(e), ["stop"]),
				onDropAsset: Rt
			}, null, 8, [
				"asset",
				"selected",
				"style",
				"onMousedown",
				"onClick",
				"onDblclick"
			])) : (q(), Y("div", {
				key: 1,
				ref_for: !0,
				ref: Et(e),
				class: X(["mjr-asset-card mjr-card", {
					"is-selected": le(e),
					"mjr-live-placeholder": be(e)
				}]),
				role: "button",
				tabindex: "0",
				draggable: "true",
				style: fr(Xt()),
				"data-mjr-asset-id": String(e.id ?? ""),
				"data-mjr-filename-key": String(e.filename || "").toLowerCase(),
				"data-mjr-ext": se(e),
				"data-mjr-stem": ce(e),
				"data-mjr-kind": String(e.kind || ""),
				"data-mjr-live-placeholder": be(e) ? "true" : void 0,
				"data-mjr-stacked": ye(e) ? "true" : void 0,
				"data-mjr-stack-count": ye(e) ? String(e.stack_asset_count || 0) : void 0,
				"data-mjr-dup-stacked": e._mjrDupStack ? "true" : void 0,
				"data-mjr-dup-count": e._mjrDupStack ? String(e._mjrDupCount || 0) : void 0,
				"aria-label": `Asset ${e.filename || ""}`,
				"aria-selected": le(e) ? "true" : "false",
				onMousedown: rr((t) => At(t, e), ["left"]),
				onClick: (t) => kt(t, e),
				onDblclick: rr((t) => Lt(e), ["stop"])
			}, [U(Pc, {
				asset: e,
				onWorkflowAction: (t) => Ft(t, e)
			}, null, 8, ["asset", "onWorkflowAction"])], 46, Vd))], 64))), 128)) : W("", !0)], 12, Ld))), 128))], 4)) : (q(), Y("div", Hd, [(q(!0), Y(V, null, $n(Ke.value, (e) => (q(), Y("div", {
				key: `${e.kind || "assets"}-${e.groupKey || ""}-${e.index ?? ""}`,
				style: fr($t())
			}, [e.kind === "header" ? (q(), Y("button", {
				key: 0,
				type: "button",
				class: X(["mjr-grid-group-separator", Me(e)]),
				"aria-expanded": je(e.groupKey) ? "false" : "true",
				title: `${je(e.groupKey) ? "Open" : "Close"} group`,
				onClick: (t) => L(e.groupKey)
			}, [H("span", Wd, [H("i", { class: X(["pi", je(e.groupKey) ? "pi-chevron-down" : "pi-chevron-up"]) }, null, 2)]), H("span", Gd, J(e.title), 1)], 10, Ud)) : (q(!0), Y(V, { key: 1 }, $n(e.items, (e) => (q(), Y(V, { key: String(e.id) }, [ue(e) ? (q(), Jn(Rc, {
				key: 0,
				ref_for: !0,
				ref: Et(e),
				asset: e,
				selected: le(e),
				style: fr(Xt()),
				onMousedown: rr((t) => At(t, e), ["left"]),
				onClick: (t) => kt(t, e),
				onDblclick: rr((t) => Lt(e), ["stop"]),
				onDropAsset: Rt
			}, null, 8, [
				"asset",
				"selected",
				"style",
				"onMousedown",
				"onClick",
				"onDblclick"
			])) : (q(), Y("div", {
				key: 1,
				ref_for: !0,
				ref: Et(e),
				class: X(["mjr-asset-card mjr-card", {
					"is-selected": le(e),
					"mjr-live-placeholder": be(e)
				}]),
				role: "button",
				tabindex: "0",
				draggable: "true",
				style: fr(Xt()),
				"data-mjr-asset-id": String(e.id ?? ""),
				"data-mjr-filename-key": String(e.filename || "").toLowerCase(),
				"data-mjr-ext": se(e),
				"data-mjr-stem": ce(e),
				"data-mjr-kind": String(e.kind || ""),
				"data-mjr-live-placeholder": be(e) ? "true" : void 0,
				"data-mjr-stacked": ye(e) ? "true" : void 0,
				"data-mjr-stack-count": ye(e) ? String(e.stack_asset_count || 0) : void 0,
				"data-mjr-dup-stacked": e._mjrDupStack ? "true" : void 0,
				"data-mjr-dup-count": e._mjrDupStack ? String(e._mjrDupCount || 0) : void 0,
				"aria-label": `Asset ${e.filename || ""}`,
				"aria-selected": le(e) ? "true" : "false",
				onMousedown: rr((t) => At(t, e), ["left"]),
				onClick: (t) => kt(t, e),
				onDblclick: rr((t) => Lt(e), ["stop"])
			}, [U(Pc, {
				asset: e,
				onWorkflowAction: (t) => Ft(t, e)
			}, null, 8, ["asset", "onWorkflowAction"])], 46, Kd))], 64))), 128))], 4))), 128))])),
			H("div", {
				ref_key: "infiniteSentinelRef",
				ref: oe,
				"aria-hidden": "true",
				style: {
					height: "1px",
					width: "100%",
					"pointer-events": "none",
					"grid-column": "1 / -1"
				}
			}, null, 512)
		], 512));
	}
}), Yd = 240, Xd = 120, Zd = 80, Qd = null, $d = null;
function ef() {
	return Qd ||= import("./chunks/viewerOpenRequest-DXmC9c73.mjs").then((e) => e.n), Qd;
}
function tf() {
	return $d ||= import("./chunks/floatingViewerManager-CmKW9CHA.mjs").then((e) => e.n), $d;
}
function nf(e) {
	let t = document.createElement("button");
	t.type = "button", t.className = "mjr-asset-card mjr-card mjr-feed-group-member-card", t.style.cssText = "display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;min-height:110px;padding:8px;border:1px solid var(--mjr-border,#444);border-radius:8px;background:var(--mjr-surface,#202020);color:inherit;text-align:left;overflow:hidden;";
	try {
		t.dataset.mjrAssetId = String(e?.id || "");
	} catch (e) {
		console.debug?.(e);
	}
	let n = document.createElement("div");
	return n.className = "mjr-feed-group-member-name", n.style.cssText = "font-size:11px;font-weight:600;line-height:1.3;word-break:break-word;", n.textContent = String(e?.filename || "Asset"), t.appendChild(n), t;
}
function rf(e) {
	try {
		if (typeof e?._mjrGetRenderedCards == "function") {
			let t = e._mjrGetRenderedCards();
			if (Array.isArray(t)) return t;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		return Array.from(e?.querySelectorAll?.(".mjr-asset-card") || []);
	} catch (e) {
		return console.debug?.(e), [];
	}
}
function af(e, t, n = "") {
	let r = Array.isArray(t) ? t.map(String).filter(Boolean) : [];
	return dt(e, r, { activeId: n || r[0] || "" }, rf);
}
function of(e) {
	let t = e?.grid;
	if (!t) return;
	let n = (e) => {
		if (e.defaultPrevented) return;
		let n = e.target?.closest?.(".mjr-asset-card");
		if (!n || !t.contains(n)) return;
		let r = e.target?.closest?.("a, button, input, textarea, select, label");
		if (r && r !== n && n.contains(r)) return;
		let i = String(n.dataset?.mjrAssetId || "").trim();
		if (!i) return;
		try {
			window.__MJR_LAST_SELECTION_GRID__ = t;
		} catch (e) {
			console.debug?.(e);
		}
		let a = rf(t), o = a.indexOf(n), s = yt(t);
		if (e.shiftKey && o >= 0) {
			let n = Number.isFinite(Number(t._mjrLastSelectedIndex)) ? Number(t._mjrLastSelectedIndex) : o, r = Math.min(n, o), s = Math.max(n, o), c = a.slice(r, s + 1).map((e) => String(e?.dataset?.mjrAssetId || "").trim()).filter(Boolean);
			af(t, c, i), t._mjrLastSelectedIndex = o, e.preventDefault(), e.stopPropagation();
		} else if (e.ctrlKey || e.metaKey) {
			s.has(i) ? s.delete(i) : s.add(i);
			let n = Array.from(s);
			af(t, n, s.has(i) ? i : n[0] || ""), o >= 0 && (t._mjrLastSelectedIndex = o), e.preventDefault(), e.stopPropagation();
		} else {
			af(t, [i], i), o >= 0 && (t._mjrLastSelectedIndex = o);
			try {
				n.focus?.({ preventScroll: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			e.preventDefault(), e.stopPropagation();
		}
	};
	t.addEventListener("click", n, !0), e._disposeSelection = () => {
		try {
			t.removeEventListener("click", n, !0);
		} catch (e) {
			console.debug?.(e);
		}
	};
}
var sf = {
	hosts: /* @__PURE__ */ new Set(),
	pendingAssets: /* @__PURE__ */ new Map()
};
function cf(e) {
	if (!z.EXECUTION_GROUPING_ENABLED) return Cf(e);
	let t = String(e?.stack_id || "").trim();
	if (t) return `stack:${t}`;
	let n = String(e?.job_id || "").trim();
	return n ? `job:${n}` : Cf(e);
}
function lf(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of Array.isArray(e) ? e : []) {
		let e = Tf(n);
		if (!e) continue;
		let r = cf(e), i = t.get(r);
		i || (i = {
			key: r,
			members: []
		}, t.set(r, i)), i.members.push(e);
	}
	let n = [];
	for (let e of t.values()) {
		e.members.sort((e, t) => {
			let n = Number(e?.mtime || e?.created_at || 0) || 0;
			return (Number(t?.mtime || t?.created_at || 0) || 0) - n;
		});
		let t = e.members[0];
		n.push({
			...t,
			_mjrFeedGroupKey: e.key,
			_mjrFeedGroupCount: e.members.length,
			_mjrFeedGroupAssets: e.members.slice()
		});
	}
	return n.sort((e, t) => {
		let n = Number(e?.mtime || e?.created_at || 0) || 0;
		return (Number(t?.mtime || t?.created_at || 0) || 0) - n;
	}), n;
}
function uf(e) {
	return Array.from(e?.assetsByKey?.values?.() || []);
}
function df(e) {
	return String(e ?? "").trim().toLowerCase();
}
function ff(e) {
	return e?._mjrLivePlaceholder === !0 || e?.is_live_placeholder === !0 || String(e?.id || "").trim().toLowerCase().startsWith("live:");
}
function pf(e) {
	if (!e || typeof e != "object") return e;
	try {
		delete e._mjrLivePlaceholder, delete e._mjrLiveStatus, delete e._mjrLiveLabel, delete e.is_live_placeholder;
	} catch (e) {
		console.debug?.(e);
	}
	return e;
}
function mf(e) {
	if (!e || typeof e != "object") return "";
	let t = df(e?.type || e?.source || "output"), n = df(e?.root_id || e?.custom_root_id || ""), r = df(e?.subfolder || ""), i = df(e?.filename || "");
	if (i) return `${t}|${n}|${r}|${i}`;
	let a = df(e?.filepath || e?.path || e?.fullpath || e?.full_path || "");
	return a ? `${t}|${n}|path|${a}` : "";
}
function hf(e, t) {
	let n = Tf(t);
	if (!e || typeof e.set != "function" || !n) return null;
	let r = Cf(n), i = mf(n), a = "";
	if (i) {
		for (let [t, n] of e.entries()) if (mf(n) === i) {
			a = t;
			break;
		}
	}
	let o = a ? e.get(a) : null, s = o ? {
		...o,
		...n
	} : n;
	return ff(n) || pf(s), a && a !== r && e.delete(a), e.set(r, s), s;
}
function gf(e, t) {
	return e ? (e.assetsByKey ||= /* @__PURE__ */ new Map(), hf(e.assetsByKey, t)) : null;
}
function _f(e) {
	e?.grid && e.loaded && (e._renderTimer ||= setTimeout(() => {
		e._renderTimer = null, Sf(e);
	}, Zd));
}
function vf(e, t, n = 0) {
	let r = Array.isArray(t?._mjrFeedGroupAssets) ? t._mjrFeedGroupAssets.filter(Boolean) : [t].filter(Boolean);
	if (!r.length) return;
	let i = Math.max(0, Math.min(n, r.length - 1)), a = r[i] || null, o = String(a?.id || "").trim();
	if (e?.grid && o) {
		try {
			window.__MJR_LAST_SELECTION_GRID__ = e.grid;
		} catch (e) {
			console.debug?.(e);
		}
		af(e.grid, [o], o);
	}
	ef().then((e) => e.requestViewerOpen({
		assets: r,
		index: i
	})).catch((e) => console.debug?.(e));
}
function yf(e, t) {
	let n = document.createElement("div");
	n.className = "mjr-popover mjr-feed-group-popover", n.style.cssText = "display:none; width:min(440px, 92vw); padding:10px;";
	let r = document.createElement("div");
	r.className = "mjr-feed-group-popover-title", r.textContent = I("bottomFeed.groupTitle", "Generation group"), r.style.cssText = "font-size:12px; font-weight:700; opacity:0.92; margin-bottom:8px;", n.appendChild(r);
	let i = document.createElement("div");
	i.className = "mjr-feed-group-popover-grid", i.style.cssText = "display:grid; grid-template-columns:repeat(auto-fill, minmax(110px, 1fr)); gap:8px; max-height:360px; overflow-y:auto; overscroll-behavior:contain;";
	let a = Array.isArray(t?._mjrFeedGroupAssets) ? t._mjrFeedGroupAssets : [];
	for (let r = 0; r < a.length; r += 1) {
		let o = a[r], s = nf(o);
		s.classList.add("mjr-feed-group-member-card"), r === 0 && s.classList.add("mjr-feed-group-member-card--cover"), s.addEventListener("click", (i) => {
			i.preventDefault(), i.stopPropagation(), e.popoverManager?.close?.(n), vf(e, t, r);
		}), i.appendChild(s);
	}
	return n.appendChild(i), e.root.appendChild(n), n;
}
function bf(e, t, n) {
	if (!t || !n) return;
	let r = Number(n?._mjrFeedGroupCount || 0) || 0;
	if (r <= 1 || (t.dataset.mjrFeedGrouped = "true", t.dataset.mjrFeedGroupCount = String(r), t.dataset.mjrStacked = "true", t.dataset.mjrStackCount = String(r), t.querySelector(".mjr-feed-group-button"))) return;
	let i = document.createElement("button");
	i.type = "button", i.className = "mjr-feed-group-button", i.title = I("bottomFeed.groupOpen", "Show other assets from this generation"), i.setAttribute("aria-label", `${r} assets`);
	let a = document.createElement("span");
	a.className = "mjr-feed-group-button-icon pi pi-clone", i.appendChild(a);
	let o = document.createElement("span");
	o.className = "mjr-feed-group-button-count", o.textContent = String(r), i.appendChild(o), i.style.cssText = "position:absolute; top:34px; right:6px; z-index:11;", Ao(i);
	let s = yf(e, n);
	i.addEventListener("click", (t) => {
		t.preventDefault(), t.stopPropagation(), e.popoverManager?.toggle?.(s, i);
	}), t.appendChild(i);
}
function xf(e, t) {
	let n = new Map((Array.isArray(t) ? t : []).map((e) => [String(e?.id || "").trim(), e]).filter(([e]) => !!e));
	for (let t of rf(e?.grid)) {
		let r = String(t?.dataset?.mjrAssetId || "").trim(), i = n.get(r);
		i && bf(e, t, i);
	}
}
async function Sf(e) {
	if (!e?.grid) return;
	try {
		e.popoverManager?.closeAll?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let t = e.root?.querySelectorAll?.(".mjr-feed-group-popover") || [];
		for (let e of t) e.remove?.();
	} catch (e) {
		console.debug?.(e);
	}
	let t = lf(uf(e)), n = await fi(e.grid, t, {
		title: I("bottomFeed.title", "Generated Feed"),
		reset: !0
	});
	xf(e, t), Number(n?.count || 0) <= 0 ? (e.empty.textContent = I("bottomFeed.empty", "No generated assets yet."), e.empty.style.display = "") : e.empty.style.display = "none";
}
function Cf(e) {
	let t = String(e?.id || "").trim();
	if (t) return `id:${t}`;
	let n = String(e?.filename || "").trim(), r = String(e?.subfolder || "").trim();
	return `file:${String(e?.source || e?.type || "").trim()}:${r}:${n}`;
}
function wf(e) {
	let t = String(e || "").split(".").pop()?.toUpperCase() ?? "", n = /* @__PURE__ */ new Set([
		"MP4",
		"WEBM",
		"MOV",
		"AVI",
		"MKV"
	]), r = /* @__PURE__ */ new Set([
		"MP3",
		"WAV",
		"OGG",
		"FLAC",
		"AAC",
		"M4A"
	]), i = /* @__PURE__ */ new Set([
		"OBJ",
		"FBX",
		"GLB",
		"GLTF",
		"STL",
		"PLY",
		"SPLAT",
		"KSPLAT",
		"SPZ"
	]);
	return n.has(t) ? "video" : r.has(t) ? "audio" : i.has(t) ? "model3d" : "image";
}
function Tf(e) {
	if (!e || typeof e != "object") return null;
	let t = { ...e };
	return !t.type && t.source && (t.type = t.source), !t.source && t.type && (t.source = t.type), t.kind ||= wf(t.ext || t.filename || ""), t;
}
function Ef(e) {
	let t = Tf(e);
	if (!t) return null;
	let n = Cf(t);
	if (!n) return null;
	let r = mf(t), i = null;
	if (r) for (let [e, t] of sf.pendingAssets.entries()) e !== n && mf(t) === r && (i = t, sf.pendingAssets.delete(e));
	let a = sf.pendingAssets.get(n) || i || null, o = a ? {
		...a,
		...t
	} : t;
	if (ff(t) || pf(o), sf.pendingAssets.set(n, o), sf.pendingAssets.size > 64) {
		let e = sf.pendingAssets.keys().next().value;
		e && sf.pendingAssets.delete(e);
	}
	return o;
}
function Df() {
	return Array.from(sf.pendingAssets.values());
}
async function Of(e) {
	if (e?.grid) {
		e.empty.style.display = "none", e.empty.textContent = I("bottomFeed.loading", "Loading recent assets...");
		try {
			e.assetsByKey = /* @__PURE__ */ new Map();
			let t = [], n = 0;
			for (; n < Yd;) {
				let r = ye({
					q: "*",
					limit: Math.min(Xd, Yd - n),
					offset: n,
					scope: "output",
					sort: "mtime_desc",
					includeTotal: n === 0
				}), i = await ae(r, { timeoutMs: 3e4 });
				if (!i?.ok) throw Error(String(i?.error || "Failed to load feed assets"));
				let a = Array.isArray(i?.data?.assets) ? i.data.assets : [];
				if (!a.length) break;
				for (let n of a) {
					let r = gf(e, n);
					r && t.push(r);
				}
				if (a.length < Xd) break;
				n += a.length;
			}
			for (let t of Df()) gf(e, t);
			sf.pendingAssets.clear();
			let r = lf(uf(e)), i = await fi(e.grid, r, {
				title: I("bottomFeed.title", "Generated Feed"),
				reset: !0
			});
			xf(e, r), Number(i?.count || 0) <= 0 ? (e.empty.textContent = I("bottomFeed.empty", "No generated assets yet."), e.empty.style.display = "") : e.empty.style.display = "none";
		} catch (t) {
			console.debug?.(t), e.empty.textContent = I("bottomFeed.loadFailed", "Failed to load generated assets."), e.empty.style.display = "";
		} finally {
			e.loaded = !0;
		}
	}
}
async function kf() {
	for (let e of Array.from(sf.hosts)) try {
		await Of(e);
	} catch (e) {
		console.debug?.(e);
	}
}
function Af() {
	kf();
}
function jf(e) {
	let t = document.createElement("div");
	t.textContent = I("bottomFeed.loading", "Loading recent assets..."), t.style.cssText = "font-size:11px; opacity:0.65; padding:4px 2px 8px 2px;", e.root.appendChild(t), e.empty = t;
}
function Mf(e) {
	if (!e) return;
	let t = [
		e,
		e.parentElement,
		e.parentElement?.parentElement
	];
	for (let e of t) if (e && e instanceof HTMLElement) try {
		e.style.minHeight = "0";
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.style.height = "100%", e.style.minHeight = "0", e.style.overflow = "hidden", e.style.display = "flex", e.style.flexDirection = "column";
	} catch (e) {
		console.debug?.(e);
	}
}
function Nf(e) {
	if (!e) return;
	let t = (t, n) => {
		n ? e.classList.add(t) : e.classList.remove(t);
	};
	t("mjr-feed-show-info", z.FEED_SHOW_INFO), t("mjr-feed-show-filename", z.FEED_SHOW_FILENAME), t("mjr-feed-show-dimensions", z.FEED_SHOW_DIMENSIONS), t("mjr-feed-show-date", z.FEED_SHOW_DATE), t("mjr-feed-show-gentime", z.FEED_SHOW_GENTIME), t("mjr-show-hover-info", z.GRID_SHOW_HOVER_INFO), t("mjr-feed-show-dot", z.FEED_SHOW_WORKFLOW_DOT), t("mjr-feed-show-badges-ext", z.FEED_SHOW_BADGES_EXTENSION), t("mjr-feed-show-badges-rating", z.FEED_SHOW_BADGES_RATING), t("mjr-feed-show-badges-tags", z.FEED_SHOW_BADGES_TAGS);
}
function Pf(e, t = null) {
	let n = t || document.createElement("div");
	n.classList.add("mjr-am-grid-scroll"), n.style.position = "relative", n.style.flex = "1 1 auto", n.style.minHeight = "0", n.style.height = "100%", n.style.overflow = "auto", n.style.scrollbarGutter = "stable", n.style.overscrollBehavior = "contain", n.style.webkitOverflowScrolling = "touch";
	let r = () => {
		try {
			window.__MJR_LAST_SELECTION_GRID__ = e.grid;
		} catch (e) {
			console.debug?.(e);
		}
	}, i = () => {
		r();
		try {
			window.dispatchEvent(new Event(B.MFV_OPEN));
		} catch (e) {
			console.debug?.(e);
		}
	}, a = document.createElement("div");
	n.appendChild(a), e.root.appendChild(n);
	let { app: o } = wr(Jd, {
		scrollElement: n,
		virtualize: !1,
		applyDefaultSettingsClasses: !1,
		emitWindowSelectionEvents: !0,
		onCardRendered: (t, n) => {
			try {
				bf(e, t, n);
			} catch (e) {
				console.debug?.(e);
			}
		},
		onCardDblclick: () => {
			i();
		}
	}), s = o.mount(a), c = s?.gridContainer || a.querySelector?.(".mjr-grid") || null;
	if (e.gridApp = o, e.gridVm = s, e.grid = c, !c) return;
	c.style.minHeight = "100%", c.style.height = "auto", c.dataset.mjrScope = "output", c.dataset.mjrQuery = "*", c.dataset.mjrSort = "mtime_desc", c.dataset.mjrBottomFeed = "true";
	let l = Number(z.FEED_GRID_MIN_SIZE || z.GRID_MIN_SIZE || 120);
	c.dataset.mjrFeedMinItemWidth = String(l), c.style.setProperty("--mjr-grid-min-size", `${l}px`), c.addEventListener("keydown", (e) => {
		let t = e?.key?.toLowerCase?.() || "";
		if (!(e?.ctrlKey || e?.metaKey || e?.altKey)) {
			if (t === "v") e.preventDefault?.(), e.stopPropagation?.(), i();
			else if (t === "c") {
				e.preventDefault?.(), e.stopPropagation?.(), r();
				try {
					tf().then(async ({ floatingViewerManager: e }) => {
						await e.open(), e.toggleCompareAB();
					}).catch((e) => console.debug?.(e));
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
	}), c.addEventListener("pointerdown", r, !0), c.addEventListener("focusin", r, !0), e._disposeFeedFocus = () => {
		try {
			c.removeEventListener("pointerdown", r, !0);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			c.removeEventListener("focusin", r, !0);
		} catch (e) {
			console.debug?.(e);
		}
	};
}
function Ff(e) {
	let t = e?.grid;
	if (!t) return [];
	let n = yt(t);
	return n.size ? uf(e).filter((e) => n.has(String(e?.id || ""))) : [];
}
function If(e) {
	let t = e?.grid;
	if (!t) return null;
	let n = String(t.dataset?.mjrSelectedAssetId || "").trim();
	return n ? uf(e).find((e) => String(e?.id || "") === n) || null : Ff(e)[0] || null;
}
function Lf(e) {
	let t = String(e ?? "");
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(t);
	} catch (e) {
		console.debug?.(e);
	}
	return t.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function Rf(e) {
	let t = e?.grid;
	if (!t) return;
	let n = () => {
		try {
			_f(e);
		} catch (e) {
			console.debug?.(e);
		}
	};
	e.keyboard = ma({
		gridContainer: t,
		getState: () => ({ assets: lf(uf(e)) }),
		getSelectedAssets: () => Ff(e),
		getActiveAsset: () => If(e),
		onOpenTagsEditor: (e) => {
			let r = t.querySelector?.(`.mjr-asset-card[data-mjr-asset-id="${Lf(e?.id || "")}"]`) || null, i = null;
			try {
				i = r?.getBoundingClientRect?.() || t.getBoundingClientRect();
			} catch (e) {
				console.debug?.(e);
			}
			bo(Math.round((i?.left || 0) + Math.min((i?.width || 0) * .5, 160)), Math.round((i?.top || 0) + Math.min((i?.height || 0) * .5, 120)), e, n);
		},
		onAssetChanged: n
	}), e.keyboard.bind(), e.ratingHotkeys = ko({
		gridContainer: t,
		createRatingBadge: nn
	}), e.ratingHotkeys.bind();
}
var zf = 60, Bf = 600, Vf = 10;
function Hf(e, t) {
	let n = Math.max(zf, Math.min(Bf, Math.round(Number(t) / Vf) * Vf));
	if (e?.grid) try {
		e.grid.style.setProperty("--mjr-grid-min-size", `${n}px`);
	} catch (e) {
		console.debug?.(e);
	}
	z.FEED_GRID_MIN_SIZE = n;
	try {
		let e = Mt();
		e.feed.minSize = n, bt(e), Et(e);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.dispatchEvent(new CustomEvent("mjr-settings-changed", { detail: { key: "feed.minSize" } }));
	} catch (e) {
		console.debug?.(e);
	}
	if (e?._sizeToolbar) try {
		let t = e._sizeToolbar.querySelector(".mjr-feed-size-slider"), r = e._sizeToolbar.querySelector(".mjr-feed-size-display");
		t && (t.value = String(n)), r && (r.textContent = `${n}px`);
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
function Uf(e) {
	let t = Math.max(zf, Number(z.FEED_GRID_MIN_SIZE || 120) || 120), n = document.createElement("div");
	n.className = "mjr-feed-toolbar", n.style.cssText = "display:flex; align-items:center; gap:5px; padding:0 2px 5px 2px; flex-shrink:0; user-select:none;";
	let r = document.createElement("span");
	r.textContent = I("bottomFeed.cardSize", "Cards:"), r.style.cssText = "font-size:11px; opacity:0.65; white-space:nowrap; flex-shrink:0;", n.appendChild(r);
	let i = document.createElement("button");
	i.type = "button", i.className = "mjr-feed-size-btn", i.textContent = "-", i.title = I("bottomFeed.cardSizeDecrease", "Decrease card size"), i.style.cssText = "width:20px; height:20px; padding:0; border:1px solid var(--mjr-border,#555); border-radius:4px; background:var(--mjr-surface,#2a2a2a); color:inherit; cursor:pointer; font-size:14px; line-height:1; flex-shrink:0; display:flex; align-items:center; justify-content:center;", n.appendChild(i);
	let a = document.createElement("input");
	a.type = "range", a.className = "mjr-feed-size-slider", a.min = String(zf), a.max = String(Bf), a.step = String(Vf), a.value = String(t), a.title = I("bottomFeed.cardSizeSlider", "Card size"), a.style.cssText = "flex:1 1 auto; min-width:40px; max-width:180px; height:4px; cursor:pointer; accent-color:var(--mjr-accent,#64b5f6);", n.appendChild(a);
	let o = document.createElement("button");
	o.type = "button", o.className = "mjr-feed-size-btn", o.textContent = "+", o.title = I("bottomFeed.cardSizeIncrease", "Increase card size"), o.style.cssText = i.style.cssText, n.appendChild(o);
	let s = document.createElement("span");
	s.className = "mjr-feed-size-display", s.textContent = `${t}px`, s.style.cssText = "font-size:11px; opacity:0.65; white-space:nowrap; min-width:36px; text-align:right; flex-shrink:0; font-variant-numeric:tabular-nums;", n.appendChild(s), i.addEventListener("click", () => {
		Hf(e, Number(a.value) - Vf);
	}), o.addEventListener("click", () => {
		Hf(e, Number(a.value) + Vf);
	}), a.addEventListener("input", () => {
		Hf(e, Number(a.value));
	}), e.root.appendChild(n), e._sizeToolbar = n;
}
function Wf(e, t = {}) {
	let n = document.createElement("div");
	n.className = "mjr-assets-manager mjr-bottom-feed", n.style.cssText = "padding:6px; height:100%; min-height:0; box-sizing:border-box; display:flex; flex-direction:column; overflow:hidden;", e.replaceChildren(n);
	let r = {
		container: e,
		root: n,
		grid: null,
		empty: null,
		loaded: !1,
		assetsByKey: /* @__PURE__ */ new Map(),
		popoverManager: null
	};
	Uf(r), jf(r), Pf(r, t.gridWrapper ?? null), of(r), r.popoverManager = Ri(n), r._disposeContextMenu = So({
		gridContainer: r.grid,
		getState: () => ({ scope: "output" })
	}), Rf(r), Nf(r.grid);
	let i = () => {
		try {
			Nf(r.grid);
		} catch (e) {
			console.debug?.(e);
		}
	};
	return window.addEventListener("mjr-settings-changed", i), r._disposeFeedSettings = () => {
		try {
			window.removeEventListener("mjr-settings-changed", i);
		} catch (e) {
			console.debug?.(e);
		}
	}, r;
}
function Gf(e) {
	let t = new Set((Array.isArray(e) ? e : []).map((e) => String(e ?? "").trim()).filter(Boolean));
	if (!t.size) return 0;
	let n = 0;
	for (let [e, n] of Array.from(sf.pendingAssets.entries())) t.has(String(n?.id ?? "").trim()) && sf.pendingAssets.delete(e);
	for (let e of Array.from(sf.hosts)) try {
		let r = e?.assetsByKey;
		if (!r?.size) continue;
		let i = !1;
		for (let [e, a] of Array.from(r.entries())) t.has(String(a?.id ?? "").trim()) && (r.delete(e), n += 1, i = !0);
		i && _f(e);
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
function Kf(e) {
	let t = Ef(e);
	if (t) for (let e of Array.from(sf.hosts)) try {
		if (!e?.grid || (gf(e, t), !e.loaded)) continue;
		e.empty.style.display = "none", _f(e);
	} catch (e) {
		console.debug?.(e);
	}
}
function qf(e, t = {}) {
	Mf(e);
	let n = Wf(e, t);
	try {
		e._mjrGeneratedFeedHost = n;
	} catch (e) {
		console.debug?.(e);
	}
	return sf.hosts.add(n), Of(n), n;
}
function Jf(e) {
	let t = e?._mjrGeneratedFeedHost || e || null;
	if (!t) return;
	let n = t.container || null;
	if (n) try {
		delete n._mjrGeneratedFeedHost;
	} catch (e) {
		try {
			n._mjrGeneratedFeedHost = null;
		} catch (e) {
			console.debug?.(e);
		}
		console.debug?.(e);
	}
	sf.hosts.delete(t);
	try {
		t._disposeSelection?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t._disposeFeedFocus?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t._disposeFeedSettings?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t._disposeContextMenu?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.keyboard?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.ratingHotkeys?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.popoverManager?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.gridApp?.unmount?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t._renderTimer &&= (clearTimeout(t._renderTimer), null);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		mi(t.grid);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.container?.replaceChildren?.();
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/stacks/executionAssetBuffer.ts
function Yf(e) {
	return String(e || "").trim();
}
function Xf(e) {
	let t = String(e?.filename || "").trim(), n = String(e?.subfolder || "").trim();
	return `${String(e?.type || "output").trim().toLowerCase()}|${String(e?.root_id || e?.custom_root_id || "").trim()}|${n}|${t}`;
}
function Zf() {
	let e = /* @__PURE__ */ new Map();
	function t(t, n) {
		let r = Yf(t);
		if (!r) return [];
		let i = Array.isArray(n) ? n : [];
		if (!i.length) return [];
		let a = e.get(r);
		a || (a = /* @__PURE__ */ new Map(), e.set(r, a));
		for (let e of i) {
			let t = Xf(e);
			t && a.set(t, {
				...a.get(t) || {},
				...e || {}
			});
		}
		return Array.from(a.values());
	}
	function n(t) {
		let n = Yf(t);
		if (!n) return [];
		let r = e.get(n);
		return e.delete(n), Array.from(r?.values?.() || []);
	}
	function r(t) {
		let n = Yf(t);
		n && e.delete(n);
	}
	return {
		add: t,
		take: n,
		clear: r,
		_jobs: e
	};
}
// ui/features/stacks/finalizeQueue.ts
function Qf({ defaultDelayMs: e = 900, postJob: t } = {}) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = !1;
	async function a() {
		if (!i) {
			i = !0;
			try {
				for (; r.size > 0;) {
					let e = r.values().next().value;
					r.delete(e), e && await Promise.resolve().then(() => t?.(e));
				}
			} finally {
				i = !1, r.size > 0 && a();
			}
		}
	}
	function o(t, i = e) {
		let o = String(t || "").trim();
		if (!o) return;
		let s = n.get(o);
		s && clearTimeout(s);
		let c = setTimeout(() => {
			n.delete(o), r.add(o), a();
		}, Math.max(0, Number(i) || 0));
		n.set(o, c);
	}
	function s() {
		for (let e of n.values()) clearTimeout(e);
		n.clear(), r.clear(), i = !1;
	}
	return {
		schedule: o,
		dispose: s,
		_pendingJobIds: r,
		_timers: n
	};
}
// ui/features/stacks/liveAssetGate.ts
function $f(e) {
	return String(e || "").trim();
}
function ep(e) {
	let t = String(e?.filename || "").trim(), n = String(e?.filepath || "").trim(), r = String(e?.subfolder || "").trim();
	return `${String(e?.type || e?.source || "output").trim().toLowerCase()}|${String(e?.root_id || e?.custom_root_id || "").trim()}|${r}|${t || n}`;
}
function tp(e, t) {
	return !t || String(e?.job_id || "").trim() === t ? e : {
		...e || {},
		job_id: t
	};
}
function np() {
	let e = /* @__PURE__ */ new Map();
	function t(t, { files: n = [], expectedCount: r = null } = {}) {
		let i = $f(t);
		if (!i) return;
		let a = /* @__PURE__ */ new Set();
		for (let e of Array.isArray(n) ? n : []) {
			let t = ep(e);
			t && a.add(t);
		}
		e.set(i, {
			expectedCount: Math.max(0, Number(r ?? a.size) || 0),
			fileKeys: a,
			markedAt: Date.now()
		});
	}
	function n(t) {
		let n = $f(t);
		n && e.delete(n);
	}
	function r(t) {
		let n = $f(t?.job_id);
		if (n) return n;
		let r = ep(t);
		if (!r) return "";
		let i = "", a = Infinity;
		for (let [t, n] of e.entries()) n?.fileKeys?.has?.(r) && (n.markedAt ?? Infinity) < a && (a = n.markedAt ?? Infinity, i = t);
		return i;
	}
	function i(t) {
		let n = r(t);
		if (!n) return {
			detail: t,
			jobId: "",
			defer: !1
		};
		let i = tp(t, n), a = e.get(n);
		if (!a) return {
			detail: i,
			jobId: n,
			defer: !1
		};
		let o = String(i?.stack_id || "").trim();
		return {
			detail: i,
			jobId: n,
			defer: Math.max(0, Number(a?.expectedCount || 0) || 0) > 1 && !o
		};
	}
	return {
		markPendingJob: t,
		clearPendingJob: n,
		resolveJobId: r,
		prepare: i,
		_pendingJobs: e
	};
}
// ui/features/stacks/executionRuntimeController.ts
var rp = 2e3, ip = 2e3, ap = /* @__PURE__ */ new Set([
	"DB_MAINTENANCE",
	"TIMEOUT",
	"NETWORK_ERROR",
	"SERVICE_UNAVAILABLE"
]), op = 8, sp = 1200, cp = 15e3, lp = 6e5, up = 500, dp = 6, fp = 3e4, pp = 500;
function mp({ post: e, ENDPOINTS: t, reportError: n, extractOutputFiles: r, ensureExecutionRuntime: i, emitRuntimeStatus: a, refreshGeneratedFeedHosts: o, getActiveGridContainer: s }) {
	let c = Be({
		ttlMs: rp,
		maxSize: ip
	}), l = Be({
		ttlMs: lp,
		maxSize: up
	}), u = Math.max(0, Number(z.EXECUTION_IDLE_GRACE_MS) || 6e3), d = /* @__PURE__ */ new Map(), f = Zf(), p = np(), m = "", h = 0, g = null;
	function _() {
		try {
			return typeof window > "u" ? !1 : window.__MJR_DEBUG_JOB_TRACKING__ === !0 || String(window.localStorage?.getItem("mjr.debug.jobTracking") || "").trim() === "1";
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	function v(e, t = {}) {
		if (_()) try {
			console.debug("[Majoor][job-tracking]", e, t);
		} catch (e) {
			console.debug?.(e);
		}
	}
	function y() {
		return !!z.EXECUTION_GROUPING_ENABLED;
	}
	function b() {
		let e = y();
		return {
			groupingEnabled: e,
			useExecutionBuffer: e,
			usePostExecutionScan: !1,
			allowLiveStackFinalize: e
		};
	}
	function x(e = {}) {
		v("stacks-updated", {
			targeted_job_id: String(e?.targeted_job_id || ""),
			stacks: Array.isArray(e?.stacks) ? e.stacks.map((e) => ({
				job_id: String(e?.job_id || ""),
				stack_id: String(e?.stack_id || ""),
				asset_count: Number(e?.asset_count || 0) || 0
			})) : []
		});
		try {
			let t = String(e?.targeted_job_id || "").trim();
			t && p.clearPendingJob(t);
			let n = Array.isArray(e?.stacks) ? e.stacks : [];
			for (let e of n) {
				let t = String(e?.job_id || "").trim();
				t && p.clearPendingJob(t);
			}
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = Array.isArray(e?.stacks) ? e.stacks : [], n = JSON.stringify({
				targeted_job_id: String(e?.targeted_job_id || ""),
				stacks: t.map((e) => ({
					job_id: String(e?.job_id || ""),
					stack_id: String(e?.stack_id || ""),
					asset_count: Number(e?.asset_count || 0) || 0
				}))
			}), r = Date.now();
			if (n && n === m && r - h < 1500) return;
			m = n, h = r;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			window.dispatchEvent(new CustomEvent("mjr:stacks-updated", { detail: { ...e || {} } }));
		} catch (e) {
			console.debug?.(e);
		}
		try {
			o();
		} catch (e) {
			console.debug?.(e);
		}
	}
	let S = Qf({
		defaultDelayMs: 900,
		async postJob(r) {
			v("auto-stack:start", { job_id: r });
			try {
				let i = await e(t.STACKS_AUTO_STACK, {
					mode: "job_id",
					job_id: r
				});
				if (!i?.ok) {
					p.clearPendingJob(r), n(Error(String(i?.error || "Auto stack failed")), "executionRuntime.execution_end.auto_stack");
					return;
				}
				v("auto-stack:done", {
					job_id: r,
					stacks: Array.isArray(i?.data?.stacks) ? i.data.stacks.length : 0
				}), x(i?.data || { targeted_job_id: r });
			} catch (e) {
				n(e, "executionRuntime.execution_end.auto_stack");
			}
		}
	});
	function C(e, t) {
		if (!e) return;
		let n = Number(t) || Date.now();
		l.set(String(e), n, { at: n }), l.prune();
	}
	function w(e) {
		c.prune();
		let t = [];
		for (let n of e) {
			let e = `${n.type || ""}|${n.subfolder || ""}|${n.filename || ""}`.toLowerCase();
			c.has(e) || (c.set(e, !0), t.push(n));
		}
		return t;
	}
	function T(e) {
		let t = Math.max(1, Number(e) || 1), n = Math.min(6, t - 1);
		return Math.min(cp, sp * 2 ** n);
	}
	function E() {
		g &&= (clearTimeout(g), null);
	}
	function D(e, t = u) {
		let r = Math.max(0, Number(t) || 0);
		E(), g = setTimeout(() => {
			g = null;
			try {
				e?.();
			} catch (e) {
				n(e, "executionRuntime.post_execution");
			}
		}, r);
	}
	function O(e) {
		let t = String(e?.code || "").trim().toUpperCase();
		return ap.has(t);
	}
	function k(r, i = 1, a = {}) {
		let o = Array.isArray(r) ? r : [];
		if (!o.length) return;
		let s = {
			files: o,
			origin: "generation"
		};
		(a?.prompt_id || a?.promptId) && (s.prompt_id = String(a.prompt_id || a.promptId)), v("index:direct", {
			prompt_id: String(s.prompt_id || ""),
			attempt: i,
			files: o.map((e) => String(e?.filename || e?.filepath || ""))
		}), e(t.INDEX_FILES, s).then((e) => {
			if (!e?.ok) {
				if (O(e) && i < op) {
					let e = T(i);
					setTimeout(() => k(o, i + 1, a), e);
				} else try {
					let t = String(e?.code || "INDEX_FAILED"), r = String(e?.error || "Indexing generated files failed");
					n(/* @__PURE__ */ Error(`${t}: ${r}`), "executionRuntime.executed.index");
				} catch (e) {
					console.debug?.(e);
				}
			}
		}).catch((e) => n(e, "executionRuntime.executed.index"));
	}
	function A(e = {}) {
		let t = String(e?.prompt_id || e?.promptId || "").trim();
		if (t) return t;
		try {
			return String(i()?.active_prompt_id || "").trim();
		} catch (e) {
			return console.debug?.(e), "";
		}
	}
	function j(e) {
		return !Array.isArray(e) || !e.length ? "" : e.map((e) => String(e?.filepath || e?.filename || "")).filter(Boolean).sort().join("|");
	}
	function M(e, t = {}, n = 1) {
		let r = Array.isArray(e) ? e : [];
		if (!r.length) return;
		let i = j(r);
		if (!i) {
			k(r, 1, t);
			return;
		}
		let a = d.get(i);
		a?.timer && clearTimeout(a.timer);
		let o = a?.firstAttemptAt ?? Date.now();
		if (Date.now() - o >= fp) {
			k(r, 1, t);
			return;
		}
		let s = Math.max(1, Number(n) || 1), c = Math.min(2e3, 250 * s), l = setTimeout(() => {
			d.delete(i), te(r, t, s + 1);
		}, c);
		d.set(i, {
			files: r,
			meta: t,
			attempt: s,
			timer: l,
			firstAttemptAt: o
		});
	}
	function N(e) {
		let t = String(e || "").trim();
		if (!(!t || d.size <= 0)) for (let [e, n] of Array.from(d.entries())) {
			try {
				n?.timer && clearTimeout(n.timer);
			} catch (e) {
				console.debug?.(e);
			}
			d.delete(e), f.add(t, n?.files || []);
		}
	}
	function ee() {
		for (let [e, t] of Array.from(d.entries())) {
			try {
				t?.timer && clearTimeout(t.timer);
			} catch (e) {
				console.debug?.(e);
			}
			d.delete(e);
		}
	}
	function te(e, t = {}, n = 1) {
		let r = A(t);
		if (v("buffer:add", {
			prompt_id: r,
			explicit_prompt_id: String(t?.prompt_id || t?.promptId || ""),
			attempt: n,
			file_count: Array.isArray(e) ? e.length : 0,
			files: Array.isArray(e) ? e.map((e) => String(e?.filename || e?.filepath || "")) : []
		}), !r) {
			if (n < dp) {
				M(e, t, n);
				return;
			}
			k(e, 1, t);
		} else f.add(r, e);
	}
	function ne(e, t = 900) {
		y() && (v("finalize:schedule", {
			job_id: String(e || ""),
			delay_ms: t
		}), S.schedule(e, t));
	}
	function P(r) {
		let i = b(), a = String(r || "").trim();
		if (!a) return;
		let o = f.take(a);
		v("buffer:flush", {
			prompt_id: a,
			file_count: o.length,
			files: o.map((e) => String(e?.filename || e?.filepath || ""))
		}), i.allowLiveStackFinalize && p.markPendingJob(a, {
			files: o,
			expectedCount: o.length
		}), o.length ? e(t.INDEX_FILES, {
			files: o,
			origin: "generation",
			prompt_id: a
		}).then((e) => {
			e?.ok ? (v("index:flush:done", {
				prompt_id: a,
				file_count: o.length
			}), i.allowLiveStackFinalize && ne(a, 1800)) : (i.allowLiveStackFinalize && p.clearPendingJob(a), n(Error(String(e?.error || "Indexing generated files failed")), "executionRuntime.executed.index"));
		}).catch((e) => {
			i.allowLiveStackFinalize && p.clearPendingJob(a), n(e, "executionRuntime.executed.index");
		}) : i.allowLiveStackFinalize && ne(a);
	}
	function re(e) {
		let t = String(e || "").trim();
		if (!t) return !1;
		try {
			let e = f?._jobs?.get?.(t);
			return !!e && typeof e.size == "number" && e.size > 0;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	function ie(e) {
		if (!y()) return {
			detail: e,
			jobId: "",
			defer: !1
		};
		try {
			return p.prepare(e);
		} catch (t) {
			return console.debug?.(t), {
				detail: e,
				jobId: "",
				defer: !1
			};
		}
	}
	function ae(e) {
		let t = String(e?.kind || "").trim(), n = String(e?.filename || "").trim(), r = String(e?.filepath || "").trim();
		return !!t && (!!n || !!r);
	}
	function F(e, { appRef: t }) {
		if (!b().useExecutionBuffer) return;
		let n = w(r(e?.detail?.output));
		if (!n.length) return;
		let i = e?.detail?.prompt_id || e?.detail?.promptId, a = String(e?.detail?.node || e?.detail?.display_node || "").trim(), o = i ? l.get(String(i)) : null, s = o ? Math.max(0, Date.now() - o) : 0, c = "";
		try {
			if (a && t !== void 0) {
				let e = Dr(Tr(t), a);
				e && (c = String(e.type || e.comfyClass || "").trim());
			}
		} catch (e) {
			console.debug?.(e);
		}
		let u = n.map((e) => ({
			...e,
			...s > 0 ? { generation_time_ms: s } : {},
			...a ? { source_node_id: a } : {},
			...c ? { source_node_type: c } : {}
		}));
		v("executed:event", {
			prompt_id: String(i || ""),
			source_node_id: a,
			source_node_type: c,
			file_count: u.length,
			files: u.map((e) => String(e?.filename || e?.filepath || ""))
		});
		try {
			window.dispatchEvent(new CustomEvent(B.NEW_GENERATION_OUTPUT, { detail: {
				files: u,
				prompt_id: String(i || ""),
				promptId: String(i || "")
			} }));
		} catch (e) {
			console.debug?.(e);
		}
		let d = u.length > 0 ? [u[0]] : [], f = u.length > 1 ? u.slice(1) : [];
		d.length > 0 && k(d, 1, { prompt_id: i }), f.length > 0 && te(f, { prompt_id: i });
	}
	function oe(e, { setCurrentJobId: t }) {
		let n = e?.detail?.prompt_id || e?.detail?.promptId, r = e?.detail?.timestamp;
		v("execution:start", {
			prompt_id: String(n || ""),
			timestamp: Number(r) || null
		}), C(n, r), E(), t?.(n || null), a({
			active_prompt_id: n || null,
			cached_nodes: [],
			progress_node: null,
			progress_value: null,
			progress_max: null
		}), n && N(n);
	}
	function se(e, { setCurrentJobId: t }) {
		let n = b(), r = e?.detail?.prompt_id || e?.detail?.promptId;
		v("execution:end", {
			type: String(e?.type || ""),
			prompt_id: String(r || "")
		}), r && l.delete(String(r)), l.prune(), t?.(null), a({
			active_prompt_id: null,
			cached_nodes: [],
			progress_node: null,
			progress_value: null,
			progress_max: null
		}), r && String(e?.type || "") !== "execution_success" && (v("buffer:clear", {
			prompt_id: String(r || ""),
			reason: String(e?.type || "")
		}), E(), f.clear(r), n.allowLiveStackFinalize && p.clearPendingJob(r), ee()), String(e?.type || "") === "execution_success" && D(() => {
			r && N(r), P(r);
		}, re(r) ? Math.min(u, pp) : u);
	}
	function ce(e) {
		if (!y()) return;
		let t = [];
		for (let [, n] of e instanceof Map ? e.entries() : []) {
			let e = r(n);
			if (e?.length) for (let n of e) t.push(n);
		}
		t.length && y() && (v("node-outputs:updated", {
			prompt_id: A(),
			file_count: t.length
		}), te(t, { prompt_id: A() }));
	}
	return {
		notifyStacksUpdated: x,
		prepareLiveAssetEvent: ie,
		isRenderableLiveAsset: ae,
		handleExecutedEvent: F,
		handleExecutionStart: oe,
		handleExecutionEnd: se,
		handleNodeOutputsUpdated: ce
	};
}
// ui/utils/extractOutputFiles.ts
function hp(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = 2e3, i = /\.(png|jpe?g|webp|gif|bmp|tiff?|avif|heic|heif|apng|hdr|svg|mp4|webm|mov|mkv|avi|m4v|mp3|wav|flac|ogg|glb|gltf|obj|fbx|ply|stl)$/i, a = typeof WeakSet < "u" ? /* @__PURE__ */ new WeakSet() : null, o = ({ type: e, subfolder: t, filename: n, path: r }) => r ? `path|${String(r).trim().toLowerCase()}` : `${e || ""}|${t || ""}|${n || ""}`.toLowerCase(), s = (e) => {
		if (!e) return;
		let r = e.path || e.filepath || e.fullpath || e.fullPath || e.full_path, i = e.filename;
		if (!i && r) {
			let e = String(r).split(/[/\\\\]/);
			i = e[e.length - 1];
		}
		if (!i || (i = String(i), !i)) return;
		let a = String(e.subfolder ?? e.sub_folder ?? e.subFolder ?? ""), s = String(e.type ?? e.output_type ?? "output"), c = o({
			type: s,
			subfolder: a,
			filename: i,
			path: r
		});
		if (n.has(c)) return;
		n.add(c);
		let l = {
			filename: i,
			subfolder: a,
			type: s
		};
		r && (l.path = String(r)), t.push(l);
	}, c = (e) => {
		if (typeof e != "string") return;
		let r = e.trim().replace(/^['"]|['"]$/g, "");
		if (!r || !i.test(r)) return;
		let a = r.split(/[/\\\\]/), s = a[a.length - 1];
		if (!s) return;
		let c = o({
			type: "output",
			subfolder: "",
			filename: s,
			path: r
		});
		n.has(c) || (n.add(c), t.push({
			filename: s,
			subfolder: "",
			type: "output",
			path: r
		}));
	}, l = (e) => {
		if (typeof e == "string") {
			c(e);
			return;
		}
		if (!Array.isArray(e)) return;
		let n = 0;
		for (let i of e) {
			if (t.length >= 500 || n >= r) break;
			n += 1, i && typeof i == "object" && "filename" in i ? s(i) : typeof i == "string" ? c(i) : u(i, 1);
		}
	}, u = (e, n) => {
		if (!e || n > 4 || t.length >= 500 || typeof e != "object" || !e) return;
		if (a) {
			if (a.has(e)) return;
			a.add(e);
		}
		if (Array.isArray(e)) {
			let i = 0;
			for (let a of e) {
				if (t.length >= 500 || i >= r) break;
				i += 1, a && typeof a == "object" && "filename" in a ? s(a) : typeof a == "string" ? c(a) : u(a, n + 1);
			}
			return;
		}
		let i = e;
		if ((i.images || i.gifs || i.videos || i.meshes || i.mesh || i.audio) && (l(i.images), l(i.gifs), l(i.videos), l(i.meshes), l(i.mesh), l(i.audio)), i.output && u(i.output, n + 1), i.outputs && u(i.outputs, n + 1), i.result && u(i.result, n + 1), i.data && u(i.data, n + 1), n < 4) for (let e of Object.values(i)) {
			if (t.length >= 500) break;
			if (typeof e == "string") {
				c(e);
				continue;
			}
			if (!e || typeof e != "object") continue;
			let r = e;
			r.images || r.gifs || r.videos || r.meshes || r.mesh || r.audio ? (l(r.images), l(r.gifs), l(r.videos), l(r.meshes), l(r.mesh), l(r.audio)) : u(e, n + 1);
		}
	};
	return u(e, 0), t;
}
// ui/features/runtime/sidebarAssetBadge.ts
var gp = "mjr-sidebar-asset-badge", _p = "mjr-sidebar-tab-has-badge", vp = "mjr-sidebar-asset-badge-style", yp = 99, bp = 0, xp = "majoor-assets", Sp = !1, Cp = /* @__PURE__ */ new Set();
function wp() {
	if (typeof document > "u" || document.getElementById(vp)) return;
	let e = document.createElement("style");
	e.id = vp, e.textContent = `
        .${_p} {
            position: relative !important;
        }
        .${gp} {
            position: absolute;
            top: 3px;
            right: 3px;
            min-width: 14px;
            height: 14px;
            padding: 0 4px;
            border-radius: 999px;
            box-sizing: border-box;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: #ef4444;
            color: #fff;
            border: 1px solid rgba(0, 0, 0, 0.55);
            box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.18);
            font-size: 9px;
            line-height: 1;
            font-weight: 800;
            pointer-events: none;
            z-index: 3;
        }
    `, document.head?.appendChild(e);
}
function Tp(e) {
	let t = String(e || "").trim();
	if (!t) return [];
	let n = (() => {
		try {
			return CSS.escape(t);
		} catch {
			return t.replace(/(["\\])/g, "\\$1");
		}
	})();
	return [
		`#${n}`,
		`[data-tab-id="${n}"]`,
		`[data-sidebar-tab-id="${n}"]`,
		`[data-id="${n}"]`,
		`[aria-controls="${n}"]`,
		`[href="#${n}"]`
	];
}
function Ep(e) {
	let t = `${e?.textContent || ""} ${e?.title || ""} ${e?.getAttribute?.("aria-label") || ""}`;
	return /assets\s*manager|majoor/i.test(t);
}
function Dp(e) {
	return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" ? e instanceof HTMLElement : typeof e.querySelector == "function" && typeof e.appendChild == "function";
}
function Op() {
	if (typeof document > "u") return null;
	for (let e of Tp(xp)) {
		let t = document.querySelector(e);
		if (Dp(t)) return t;
	}
	let e = Array.from(document.querySelectorAll(".pi-folder, .pi-folder-open"));
	for (let t of e) {
		let e = t.closest?.("button,[role='tab'],a,.p-button,.comfyui-button,.sidebar-tab");
		if (Dp(e) && Ep(e)) return e;
	}
	return Array.from(document.querySelectorAll("button,[role='tab'],a,.p-button,.comfyui-button,.sidebar-tab")).find((e) => Dp(e) && Ep(e)) || null;
}
function kp() {
	wp();
	let e = Op();
	if (!e) return !1;
	let t = e.querySelector(`:scope > .${gp}`);
	return !jp() || bp <= 0 ? (t?.remove(), e.classList.remove(_p), !0) : (t || (t = document.createElement("span"), t.className = gp, t.setAttribute("aria-hidden", "true"), e.appendChild(t)), e.classList.add(_p), t.textContent = bp > yp ? `${yp}+` : String(bp), !0);
}
function Ap() {
	kp(), typeof requestAnimationFrame == "function" && requestAnimationFrame(() => kp()), setTimeout(() => kp(), 250), setTimeout(() => kp(), 1e3);
}
function jp() {
	return z.SIDEBAR_ASSET_BADGE_ENABLED !== !1;
}
function Mp(e = null) {
	let t = String(e?.id || e?.asset_id || "").trim();
	if (t) return `id:${t}`;
	let n = String(e?.type || e?.source || "output").trim().toLowerCase(), r = String(e?.root_id || e?.custom_root_id || "").trim().toLowerCase(), i = String(e?.subfolder || e?.sub_folder || e?.subFolder || "").trim().toLowerCase(), a = String(e?.filename || "").trim().toLowerCase(), o = String(e?.filepath || e?.path || e?.fullpath || e?.full_path || "").trim().toLowerCase(), s = a || o;
	return s ? `file:${n}|${r}|${i}|${s}` : "";
}
function Np(e) {
	if (!e) return !0;
	if (Cp.has(e)) return !1;
	if (Cp.add(e), Cp.size > 1e3) {
		let e = Array.from(Cp).slice(-500);
		Cp.clear();
		for (let t of e) Cp.add(t);
	}
	return !0;
}
function Pp({ sidebarTabId: e } = {}) {
	let t = String(e || "").trim();
	t && (xp = t), !Sp && typeof window < "u" && (Sp = !0, window.addEventListener?.("mjr-settings-changed", (e) => {
		e?.detail?.key === "sidebar.assetBadgeEnabled" && (jp() || (bp = 0, Cp.clear()), Ap());
	})), Ap();
}
function Fp(e = null) {
	jp() && e?.source !== "temp" && Np(Mp(e)) && (bp += 1, Ap());
}
function Ip() {
	bp = 0, Cp.clear(), Ap();
}
// ui/features/runtime/pendingGeneratedAssets.ts
var Lp = 0;
function Rp(e = 1) {
	let t = Math.max(1, Number(e) || 1);
	Lp += t;
	try {
		window.__mjrPendingGeneratedAssetCount = Lp;
	} catch {}
	return Lp;
}
function zp() {
	let e = Lp;
	Lp = 0;
	try {
		window.__mjrPendingGeneratedAssetCount = 0;
	} catch {}
	return e;
}
// ui/features/runtime/registerRealtimeListeners.ts
var Bp = 3e4, Vp = /* @__PURE__ */ new Map(), Hp = "live";
function Up(e) {
	return e === !0 || e === 1 || e === "1" ? !0 : e === !1 || e === 0 || e === "0" ? !1 : null;
}
function Wp(e) {
	let t = [
		e?.has_ai_vector,
		e?.hasAiVector,
		e?.has_vector_embedding,
		e?.hasVectorEmbedding,
		e?.vector_indexed,
		e?.vectorIndexed
	];
	for (let e of t) {
		let t = Up(e);
		if (t !== null) return t;
	}
	return !1;
}
function Gp(e) {
	let t = Date.now(), n = Number(Vp.get(e) || 0);
	if (n > 0 && t - n < Bp) return !0;
	if (Vp.set(e, t), Vp.size > 500) {
		let e = t - 5 * Bp;
		for (let [t, n] of Vp.entries()) Number(n) < e && Vp.delete(t);
	}
	return !1;
}
function Kp(e) {
	let t = String(e?.id || "").trim();
	t && (Wp(e) || Gp(t) || w(t).catch((e) => console.debug?.("[Majoor] auto vector index failed", e)));
}
function qp(e) {
	let t = String(e?.kind || "").trim().toLowerCase();
	if (t) return t;
	let n = String(e?.filename || e?.filepath || e?.path || e?.fullpath || "").trim(), r = n.includes(".") && n.split(".").pop()?.toLowerCase?.() || "";
	return r ? [
		"png",
		"jpg",
		"jpeg",
		"webp",
		"gif",
		"bmp",
		"tif",
		"tiff",
		"avif",
		"heic",
		"heif",
		"jxl",
		"exr",
		"svg"
	].includes(r) ? "image" : [
		"mp4",
		"webm",
		"mov",
		"mkv",
		"avi",
		"m4v"
	].includes(r) ? "video" : [
		"mp3",
		"wav",
		"flac",
		"ogg",
		"m4a",
		"aac",
		"opus",
		"aiff",
		"aif"
	].includes(r) ? "audio" : [
		"glb",
		"gltf",
		"obj",
		"fbx",
		"ply",
		"stl",
		"splat",
		"ksplat",
		"spz"
	].includes(r) ? "model3d" : "unknown" : "";
}
function Jp(e, { jobId: t = "" } = {}) {
	let n = String(e?.filename || "").trim(), r = String(e?.filepath || e?.path || e?.fullpath || e?.full_path || "").trim(), i = String(e?.subfolder || e?.sub_folder || e?.subFolder || "").trim(), a = String(e?.type || e?.source || "output").trim().toLowerCase(), o = String(e?.root_id || e?.custom_root_id || "").trim(), s = qp(e);
	if (!s || !n && !r) return null;
	let c = n || r.split(/[/\\]/).filter(Boolean).pop() || "";
	if (!c) return null;
	let l = r || (i ? `${i}/${c}` : c), u = [
		a || "output",
		o,
		i,
		c
	].map((e) => String(e || "").trim().toLowerCase()).join("|"), d = Date.now() / 1e3, f = String(e?.job_id || t || "").trim();
	return {
		id: `${Hp}:${u || l.toLowerCase()}`,
		filename: c,
		filepath: l,
		path: l,
		subfolder: i,
		type: a || "output",
		source: a || "output",
		kind: s,
		mtime: Number(e?.mtime) || d,
		has_workflow: e?.has_workflow ?? e?.hasWorkflow ?? null,
		has_generation_data: e?.has_generation_data ?? e?.hasGenerationData ?? null,
		generation_time_ms: Number.isFinite(Number(e?.generation_time_ms)) && Number(e?.generation_time_ms) > 0 ? Number(e.generation_time_ms) : void 0,
		source_node_id: String(e?.source_node_id || "").trim() || void 0,
		source_node_type: String(e?.source_node_type || "").trim() || void 0,
		job_id: f || void 0,
		root_id: o || void 0,
		custom_root_id: o || void 0,
		is_live_placeholder: !0,
		_mjrLivePlaceholder: !0,
		_mjrLiveStatus: "pending",
		_mjrLiveLabel: "In progress"
	};
}
function Yp(e) {
	let t = String(e || "");
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(t);
	} catch (e) {
		console.debug?.(e);
	}
	return t.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function Xp(e, t) {
	let n = String(e || "").trim().toLowerCase();
	return n === "delete_db" ? t("btn.deleteDb", "Delete DB") : n === "reset_index" ? t("btn.resetIndex", "Reset index") : n === "restore_db" ? t("btn.dbRestore", "Restore DB") : t("btn.maintenance", "Maintenance");
}
function Zp(e, t) {
	let n = String(e || "").trim().toLowerCase(), r = String(t || "").trim().toLowerCase(), i = {
		delete_db: [
			"started",
			"stopping_workers",
			"resetting_db",
			"delete_db",
			"recreate_db",
			"restarting_scan",
			"done"
		],
		reset_index: [
			"started",
			"stopping_workers",
			"resetting_db",
			"restarting_scan",
			"done"
		],
		db_restore: [
			"started",
			"stopping_workers",
			"resetting_db",
			"replacing_files",
			"restarting_scan",
			"done"
		]
	}, a = i[n] || i.db_restore, o = a.indexOf(r), s = Math.min(a.length, o >= 0 ? o + 1 : 0), c = a.length;
	return {
		current: s,
		total: c,
		percent: Math.round(s / c * 100),
		label: r.replace(/[_-]+/g, " ")
	};
}
async function Qp({ api: e, runtime: t, executionRuntime: n, appRef: r, liveStreamModule: i, ensureExecutionRuntime: a, emitRuntimeStatus: o, getActiveGridContainer: s, pushGeneratedAsset: c, upsertAsset: l, upsertAssetNow: u, removeAssetsFromGrid: d, getEnrichmentState: f, setEnrichmentState: p, comfyToast: m, t: h, reportError: _, registerCleanableListener: v, syncExecutionBackendState: y }) {
	e._mjrExecutedHandler = (e) => {
		try {
			n.handleExecutedEvent(e, { appRef: r });
		} catch (e) {
			_(e, "entry.executed");
		}
	}, v(t, e, "executed", e._mjrExecutedHandler), e._mjrExecutionStartHandler = (e) => {
		try {
			n.handleExecutionStart(e, { setCurrentJobId: (e) => i?.setCurrentJobId(e) }), y?.({
				active: !0,
				promptId: e?.detail?.prompt_id || e?.detail?.promptId || ""
			});
		} catch (e) {
			_(e, "entry.execution_start");
		}
	}, e._mjrExecutionEndHandler = (e) => {
		try {
			n.handleExecutionEnd(e, { setCurrentJobId: (e) => i?.setCurrentJobId(e) }), y?.({
				active: !1,
				promptId: e?.detail?.prompt_id || e?.detail?.promptId || ""
			});
		} catch (e) {
			_(e, "entry.execution_end");
		}
	}, e._mjrStacksUpdatedHandler = (e) => {
		try {
			n.notifyStacksUpdated(e?.detail || {});
		} catch (e) {
			_(e, "entry.stacks_updated");
		}
	}, e._mjrRuntimeStatusHandler = (e) => {
		try {
			let t = e?.detail || {};
			o({
				progress_node: t?.node ?? null,
				progress_value: Number.isFinite(Number(t?.value)) ? Number(t.value) : null,
				progress_max: Number.isFinite(Number(t?.max)) ? Number(t.max) : null,
				queue_remaining: Number.isFinite(Number(t?.exec_info?.queue_remaining)) ? Number(t.exec_info.queue_remaining) : Number.isFinite(Number(t?.queue_remaining)) ? Number(t.queue_remaining) : a().queue_remaining
			});
		} catch (e) {
			_(e, "entry.runtime_status");
		}
	}, e._mjrExecutionCachedHandler = (e) => {
		try {
			let t = e?.detail || {};
			o({
				active_prompt_id: t?.prompt_id || t?.promptId || a().active_prompt_id || null,
				cached_nodes: Array.isArray(t?.nodes) ? t.nodes.slice() : []
			});
		} catch (e) {
			_(e, "entry.execution_cached");
		}
	}, v(t, e, "execution_start", e._mjrExecutionStartHandler), v(t, e, "execution_success", e._mjrExecutionEndHandler), v(t, e, "execution_error", e._mjrExecutionEndHandler), v(t, e, "execution_interrupted", e._mjrExecutionEndHandler), v(t, e, "mjr.stacks.updated", e._mjrStacksUpdatedHandler), v(t, e, "progress", e._mjrRuntimeStatusHandler), v(t, e, "status", e._mjrRuntimeStatusHandler), v(t, e, B.RUNTIME_STATUS, e._mjrRuntimeStatusHandler), v(t, e, "execution_cached", e._mjrExecutionCachedHandler);
	function b() {
		try {
			window.__mjrLastAssetUpsert = Date.now(), window.__mjrLastAssetUpsertCount = (Number(window.__mjrLastAssetUpsertCount || 0) || 0) + 1;
		} catch (e) {
			console.debug?.(e);
		}
	}
	function x(e, t, { immediate: n = !1, force: r = !1 } = {}) {
		let i = String(t?.id || "").trim(), a = String(t?.kind || "").trim(), o = String(t?.filename || "").trim(), s = String(t?.filepath || "").trim(), c = !!a && (!!o || !!s), d = !1;
		if (i) try {
			d = typeof e?._mjrHasAssetId == "function" ? !!e._mjrHasAssetId(i) : !!e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${Yp(i)}"]`);
		} catch (e) {
			console.debug?.(e);
		}
		let f = c || d;
		if (!d && f && !r && (String(e?.dataset?.mjrQuery || "*").trim() || "*") !== "*") return;
		let p = !d && f && !t.mtime ? {
			...t,
			mtime: Date.now() / 1e3
		} : t;
		if (!d && f) {
			let e = t.has_workflow ?? t.hasWorkflow, n = t.has_generation_data ?? t.hasGenerationData;
			e == null && n == null || (e == null || n == null) && (p = {
				...p,
				has_workflow: e ?? null,
				has_generation_data: n ?? null
			});
		}
		let m = f ? !!(n && typeof u == "function" ? u : l)(e, p) : !1;
		return m && b(), m;
	}
	e._mjrNewGenerationOutputHandler = (e) => {
		try {
			let t = s();
			if (!t) return;
			let n = String(t?.dataset?.mjrScope || "output").trim().toLowerCase();
			if (n !== "output" && n !== "all") return;
			let r = Array.isArray(e?.detail?.files) ? e.detail.files : [], i = String(e?.detail?.prompt_id || e?.detail?.promptId || "").trim();
			for (let e of r) {
				let n = Jp(e, { jobId: i });
				n && x(t, n, {
					immediate: !0,
					force: !0
				});
			}
		} catch (e) {
			_(e, "entry.new_generation_output");
		}
	}, v(t, window, B.NEW_GENERATION_OUTPUT, e._mjrNewGenerationOutputHandler), e._mjrAssetAddedHandler = (e) => {
		try {
			if (!e?.detail) return;
			let t = n.prepareLiveAssetEvent(e.detail), r = t?.detail || e.detail;
			if (t?.defer) return;
			let i = n.isRenderableLiveAsset(r);
			i && c(r), Kp(r);
			let a = s();
			if (!a) {
				i && Rp();
				return;
			}
			let o = a.dataset?.mjrScope || "output";
			if (o !== "output" && o !== "all") {
				i && Rp();
				return;
			}
			let l = a.dataset?.mjrQuery || "*";
			String(l).trim() === "*" && i ? x(a, r, { immediate: !0 }) || Rp() : i && Rp();
		} catch (e) {
			_(e, "entry.asset_added");
		}
	}, v(t, e, "mjr-asset-added", e._mjrAssetAddedHandler), e._mjrAssetUpdatedHandler = (e) => {
		try {
			if (!e?.detail) return;
			let t = n.prepareLiveAssetEvent(e.detail), r = t?.detail || e.detail;
			if (t?.defer) return;
			n.isRenderableLiveAsset(r) && c(r);
			let i = s();
			if (!i) return;
			x(i, r, { immediate: !0 });
		} catch (e) {
			_(e, "entry.asset_updated");
		}
	}, v(t, e, "mjr-asset-updated", e._mjrAssetUpdatedHandler), e._mjrStructuredEventHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(B.STRUCTURED_EVENT, { detail: t }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.STRUCTURED_EVENT, e._mjrStructuredEventHandler), e._mjrScanCompleteHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(B.SCAN_COMPLETE, { detail: t })), S(t);
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.SCAN_COMPLETE, e._mjrScanCompleteHandler);
	function S(e) {
		if (globalThis?._mjrMaintenanceActive) return;
		let t = Math.max(0, Number(e?.added) || 0), n = Math.max(0, Number(e?.pruned) || 0);
		e?.needs_refresh && window.dispatchEvent(new CustomEvent(B.RELOAD_GRID, { detail: {
			reason: "scan-complete",
			added: t,
			removed: n
		} })), String(e?.origin || "") === "directory_scan" && (t || n) && m({
			summary: h("toast.scanComplete", "Scan complete"),
			detail: h("toast.scanCompleteSummary", "{added} new, {removed} removed", {
				added: t,
				removed: n
			})
		}, "success", 3500, { history: {
			source: "scan",
			operation: "scan",
			status: "done"
		} });
	}
	e._mjrAssetsRemovedHandler = (e) => {
		try {
			let t = e?.detail || {}, n = Array.isArray(t?.ids) ? t.ids.map((e) => String(e ?? "").trim()).filter(Boolean) : [];
			n.length && window.dispatchEvent(new CustomEvent(B.ASSETS_DELETED, { detail: {
				ids: n,
				source: "backend",
				reason: t?.reason || ""
			} })), t?.truncated && window.dispatchEvent(new CustomEvent(B.RELOAD_GRID, { detail: { reason: "assets-removed" } }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.ASSETS_REMOVED, e._mjrAssetsRemovedHandler), e._mjrCoreExecutionAssetsReadyHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(B.CORE_EXECUTION_ASSETS_READY, { detail: t }));
			let n = Number(t?.indexed || 0);
			Number.isFinite(n) && n > 0 && window.dispatchEvent(new CustomEvent(B.RELOAD_GRID, { detail: {
				reason: "core-execution-assets-ready",
				prompt_id: t?.prompt_id || t?.promptId || "",
				indexed: n
			} }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.CORE_EXECUTION_ASSETS_READY, e._mjrCoreExecutionAssetsReadyHandler), e._mjrScanProgressHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(B.SCAN_PROGRESS, { detail: t }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.SCAN_PROGRESS, e._mjrScanProgressHandler), e._mjrAssetIndexingHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(B.ASSET_INDEXING, { detail: t }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.ASSET_INDEXING, e._mjrAssetIndexingHandler), e._mjrAssetIndexedHandler = (e) => {
		try {
			let t = e?.detail || {};
			if (window.dispatchEvent(new CustomEvent(B.ASSET_INDEXED, { detail: t })), !t) return;
			let r = n.prepareLiveAssetEvent(t), i = r?.detail || t;
			if (r?.defer) return;
			n.isRenderableLiveAsset(i) && (c(i), Fp(i)), Kp(i);
			let a = s();
			if (!a) return;
			x(a, i, {
				immediate: !0,
				force: !0
			});
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.ASSET_INDEXED, e._mjrAssetIndexedHandler), e._mjrEnrichmentStatusHandler = (e) => {
		try {
			let t = e?.detail || {}, n = Number(t?.queued), r = Number(t?.queue_left), i = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : Number.isFinite(r) ? Math.max(0, Math.floor(r)) : 0, a = !!t?.active || i > 0, o = f().active;
			p(a, i), window.dispatchEvent(new CustomEvent(B.ENRICHMENT_STATUS, { detail: t })), o && !a && m(h("toast.enrichmentComplete", "Metadata enrichment complete"), "success", 2600);
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.ENRICHMENT_STATUS, e._mjrEnrichmentStatusHandler), e._mjrDbRestoreStatusHandler = (e) => {
		try {
			let t = e?.detail || {}, n = String(t?.step || ""), r = String(t?.level || "info"), i = String(t?.operation || "");
			window.dispatchEvent(new CustomEvent(B.DB_RESTORE_STATUS, { detail: t }));
			let a = i === "delete_db", o = i === "reset_index", s = {
				started: a ? h("toast.dbDeleteTriggered", "Deleting database and rebuilding...") : o ? h("toast.resetTriggered", "Reset triggered: Reindexing all files...") : h("toast.dbRestoreStarted", "DB restore started"),
				stopping_workers: h("toast.dbRestoreStopping", "Stopping running workers"),
				resetting_db: h("toast.dbRestoreResetting", "Unlocking and resetting database"),
				delete_db: h("toast.dbDeleteTriggered", "Deleting database and rebuilding..."),
				recreate_db: h("toast.dbRestoreReplacing", "Recreating database"),
				replacing_files: h("toast.dbRestoreReplacing", "Replacing database files"),
				restarting_scan: h("toast.dbRestoreRescan", "Restarting scan"),
				done: a ? h("toast.dbDeleteSuccess", "Database deleted and rebuilt. Files are being reindexed.") : o ? h("toast.resetStarted", "Index reset started. Files will be reindexed in the background.") : h("toast.dbRestoreSuccess", "Database backup restored"),
				failed: String(t?.message || (a ? h("toast.dbDeleteFailed", "Failed to delete database") : o ? h("toast.resetFailed", "Failed to reset index") : h("toast.dbRestoreFailed", "Failed to restore DB backup")))
			}[n] || String(t?.message || "");
			if (!s) return;
			let c = r === "error" || n === "failed" ? "error" : n === "done" ? "success" : "info", l = { history: {
				trackId: `maintenance:${String(i || "db_restore").trim().toLowerCase() || "db_restore"}`,
				title: Xp(i, h),
				detail: s,
				status: n,
				operation: String(i || "db_restore").trim().toLowerCase(),
				progress: Zp(i, n),
				source: String(t?.name || "").trim() || "maintenance",
				forceStore: !0
			} };
			if (a && ![
				"started",
				"done",
				"failed"
			].includes(n)) {
				g(s, c, 0, l);
				return;
			}
			m(s, c, n === "done" || n === "failed" ? 2800 : 1800, l);
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, B.DB_RESTORE_STATUS, e._mjrDbRestoreStatusHandler);
	let C = (e) => {
		try {
			let t = Array.isArray(e?.detail?.ids) ? e.detail.ids.map((e) => String(e || "")).filter(Boolean) : [];
			if (!t.length) return;
			let n = s();
			n && d(n, t), Gf(t);
		} catch (e) {
			console.debug?.(e);
		}
	};
	v(t, window, B.ASSETS_DELETED, C), t && typeof t == "object" && (t.api = e, t.assetsDeletedHandler = C), console.debug("[Majoor] Real-time listener registered");
}
// ui/features/runtime/entryDebugApi.ts
function $p({ resolveNodeStreamModule: e }) {
	typeof window < "u" && (window.MajoorDebug = {
		exportMetrics: () => window.MajoorMetrics?.exportMetrics?.(),
		getMetrics: () => window.MajoorMetrics?.getMetricsReport?.(),
		resetMetrics: () => window.MajoorMetrics?.resetMetrics?.()
	}, console.debug?.("[Majoor] Debug commands available: window.MajoorDebug.exportMetrics(), window.MajoorDebug.getMetrics(), window.MajoorDebug.resetMetrics()"), window.MajoorNodeStream = {
		mode: "selection-only",
		listAdapters: ((t) => async (...n) => (await e())?.[t]?.(...n))("listAdapters"),
		async getKnownNodeSets() {
			let { getKnownNodeSets: e } = await import("./chunks/KnownNodesAdapter-ByQUkk5S.mjs");
			return e();
		}
	}, console.debug?.("[Majoor] NodeStream API: window.MajoorNodeStream.mode, .listAdapters(), .getKnownNodeSets()"));
}
// ui/features/geninfo/genInfoOverridePicker.ts
var em = "Majoor.GenInfoOverridePicker", tm = "MajoorGenInfoOverride", nm = I("genInfoOverride.autoFillFromWorkflow", "Auto fill from workflow"), rm = I("genInfoOverride.pick", "Pick"), im = {
	positive_prompt: [
		"positive_prompt",
		"prompt",
		"text"
	],
	negative_prompt: [
		"negative_prompt",
		"negative",
		"negative_text"
	],
	seed: ["seed", "noise_seed"],
	steps: ["steps"],
	cfg: ["cfg", "cfg_scale"],
	sampler: ["sampler", "sampler_name"],
	scheduler: ["scheduler"],
	model: [
		"model",
		"ckpt_name",
		"checkpoint"
	],
	vae: ["vae", "vae_name"],
	clip: ["clip", "clip_name"]
}, am = [
	{
		field: "positive_prompt",
		label: "prompt"
	},
	{
		field: "negative_prompt",
		label: "negative"
	},
	{
		field: "model",
		label: "model"
	},
	{
		field: "vae",
		label: "vae"
	},
	{
		field: "clip",
		label: "clip"
	},
	{
		field: "seed",
		label: "seed"
	},
	{
		field: "steps",
		label: "steps"
	},
	{
		field: "cfg",
		label: "cfg"
	},
	{
		field: "sampler",
		label: "sampler"
	},
	{
		field: "scheduler",
		label: "scheduler"
	},
	{
		field: "denoise",
		label: "denoise"
	}
], om = 0x10000000000000000, sm = !1, cm = !1;
function lm(e, t) {
	let n = (e.widgets ?? []).find((e) => e?.name === t);
	if (n && n.value !== void 0 && n.value !== null && String(n.value).trim() !== "") return n.value;
	let r = Array.isArray(e.widgets_values) ? e.widgets_values : [], i = (Array.isArray(e.widgets) ? e.widgets : []).findIndex((e) => e?.name === t);
	return i >= 0 ? r[i] : void 0;
}
function um(e, t, n, r, i) {
	if (r == null || String(r).trim() === "") return;
	let a = `${n}:${String(r).trim()}`;
	t.has(a) || (t.add(a), e.push({
		field: n,
		label: n.replace(/_/g, " "),
		value: r,
		source: i
	}));
}
function dm(e, t, n) {
	let r = t.toLowerCase();
	return !!((im[e] ?? [e]).some((e) => r === e || r.includes(e)) || e === "positive_prompt" && r === "text" && n.toLowerCase().includes("positive") || e === "negative_prompt" && (r.includes("negative") || n.toLowerCase().includes("negative")));
}
function fm(e, t = null) {
	let n = [], r = /* @__PURE__ */ new Set();
	for (let { graph: i, label: a } of Or(e)) for (let e of Er(i)) {
		if (String(e?.comfyClass || e?.type || "") === tm) continue;
		let i = String(e?.title || e?.comfyClass || e?.type || `Node ${e?.id ?? ""}`).trim(), o = a === "Workflow" ? i : `${a} / ${i}`;
		for (let [t, i] of Object.entries(im)) for (let a of i) um(n, r, t, lm(e, a), o);
		let s = Array.isArray(e.widgets) ? e.widgets : [], c = Array.isArray(e.widgets_values) ? e.widgets_values : [];
		s.forEach((e, a) => {
			let s = String(e?.name || "").toLowerCase(), l = e?.value ?? c[a];
			s.includes("positive") || s === "text" && String(i).toLowerCase().includes("positive") ? um(n, r, "positive_prompt", l, o) : s.includes("negative") && um(n, r, "negative_prompt", l, o), t && dm(t, s, i) && um(n, r, t, l, `${o} / ${e?.name || `widget ${a + 1}`}`);
		});
	}
	return t ? n.filter((e) => e.field === t).slice(0, 120) : n.slice(0, 80);
}
function pm(e, t) {
	return (e.widgets ?? []).find((e) => e?.name === t);
}
function mm(e) {
	let t = pm(e, "seed");
	t && (t.options = {
		...t.options ?? {},
		min: -1,
		max: om,
		control_after_generate: !1
	});
}
function hm(e, t) {
	return t === "positive_prompt" ? e?.prompt ?? e?.positive_prompt : t === "negative_prompt" ? e?.negative_prompt ?? e?.negative : t === "loras_json" && Array.isArray(e?.loras) ? JSON.stringify(e.loras) : t === "custom_info_json" && Array.isArray(e?.custom_info) ? JSON.stringify(e.custom_info) : e?.[t];
}
function gm(e, t) {
	if (!e || !t || typeof t != "object") return 0;
	mm(e);
	let n = 0;
	for (let r of [
		"positive_prompt",
		"negative_prompt",
		"seed",
		"steps",
		"cfg",
		"sampler",
		"scheduler",
		"model",
		"vae",
		"clip",
		"denoise",
		"loras_json",
		"workflow_notes",
		"custom_info_json"
	]) {
		let i = hm(t, r);
		if (i == null) continue;
		let a = pm(e, r);
		a && (_m(a, i, e, r), vm(a, i), n += 1);
	}
	return n;
}
function _m(e, t, n, r) {
	if (r !== "seed") {
		Vt(e, t, n);
		return;
	}
	let i = Number(t);
	if (Number.isFinite(i)) {
		e.options = {
			...e.options ?? {},
			min: -1,
			max: om,
			control_after_generate: !1
		}, e.value = Math.trunc(i);
		try {
			e.callback?.(e.value, f()?.canvas ?? null, n, null, e);
		} catch {}
	}
}
function vm(e, t) {
	let n = String(t ?? ""), r = [
		e?.inputEl,
		e?.element,
		e?.el,
		e?.cachedDeepestByFrame?.widget?.inputEl,
		e?.cachedDeepestByFrame?.widget?.element,
		e?.cachedDeepestByFrame?.widget?.el
	];
	for (let e of r) if (e && typeof e == "object" && "value" in e) try {
		e.value = n;
	} catch {}
}
function ym(e, t, n) {
	let r = wm({ detail: { output: t } });
	if (r && gm(e, r)) try {
		e.setSize?.(e.computeSize?.()), e.graph?.setDirtyCanvas?.(!0, !0), e.graph?.change?.(), n?.graph?.setDirtyCanvas?.(!0, !0), n?.graph?.change?.(), n?.canvas?.setDirty?.(!0, !0), n?.canvas?.draw?.(!0, !0);
	} catch {}
}
function bm(e, t, n = null) {
	let r = n || t.field, i = pm(e, r);
	i && (_m(i, t.value, e, r), vm(i, t.value));
}
function xm(e) {
	return !e || e.value === void 0 || e.value === null || String(e.value).trim() === "";
}
function Sm(e, t) {
	let n = fm(t), r = 0;
	for (let t of Object.keys(im)) {
		let i = pm(e, t);
		if (!i || !xm(i)) continue;
		let a = n.find((e) => e.field === t);
		a && (_m(i, a.value, e, t), vm(i, a.value), r += 1);
	}
	return t?.graph?.setDirtyCanvas?.(!0, !0), t?.graph?.change?.(), j({
		summary: "Majoor Gen Info",
		detail: r ? `Filled ${r} empty override fields.` : "No empty matching fields found."
	}, r ? "success" : "warning", 3e3), r;
}
function Cm(e, t) {
	if (e && String(e?.comfyClass || e?.type || "") === tm && (mm(e), !(e.widgets ?? []).some((e) => e?.name === nm) && typeof e.addWidget == "function")) {
		e.addWidget("button", nm, null, () => Sm(e, t));
		for (let n of am) {
			let r = `${rm} ${n.label}`;
			(e.widgets ?? []).some((e) => e?.name === r) || e.addWidget("button", r, null, () => Em(e, t, n.field));
		}
		try {
			e.setSize?.(e.computeSize?.()), t?.graph?.setDirtyCanvas?.(!0, !0);
		} catch {}
	}
}
function wm(e) {
	let t = e?.detail?.output, n = t?.majoor_geninfo_override ?? t?.ui?.majoor_geninfo_override, r = Array.isArray(n) ? n[0] : n;
	return r && typeof r == "object" ? r : null;
}
function Tm(e) {
	if (cm) return;
	let t = e?.api;
	t && typeof t.addEventListener == "function" && (cm = !0, t.addEventListener("executed", (t) => {
		let n = t?.detail?.node ?? t?.detail?.display_node;
		if (!n) return;
		let r = Dr(e, n);
		r && String(r?.comfyClass || r?.type || "") === tm && ym(r, t?.detail?.output, e);
	}));
}
function Em(e, t, n = null) {
	let r = fm(t, n);
	if (!r.length) {
		j({
			summary: "Majoor Gen Info",
			detail: n ? `No widget value found for ${n}.` : "No workflow parameters found."
		}, "warning", 3e3);
		return;
	}
	let i = document.createElement("div");
	i.style.cssText = "position:fixed;inset:0;z-index:1000000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center";
	let a = document.createElement("div");
	a.style.cssText = "width:min(720px,92vw);max-height:80vh;overflow:auto;background:#202020;color:#eee;border:1px solid #555;border-radius:8px;padding:12px;box-shadow:0 16px 48px rgba(0,0,0,.55);font:12px sans-serif";
	let o = n ? I("genInfoOverride.pickField", "Pick {field}", { field: n.replace(/_/g, " ") }) : I("genInfoOverride.pickFromWorkflow", "Pick Gen Info from workflow");
	a.innerHTML = "<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:10px\"><strong></strong><button data-close style=\"background:#333;color:#eee;border:1px solid #555;border-radius:4px;padding:4px 8px;cursor:pointer\"></button></div>";
	let s = a.querySelector("strong");
	s && (s.textContent = o);
	let c = a.querySelector("[data-close]");
	c && (c.textContent = I("dialog.close", "Close"));
	for (let t of r) {
		let r = document.createElement("button");
		r.type = "button", r.style.cssText = "width:100%;display:grid;grid-template-columns:130px 1fr 150px;gap:8px;text-align:left;background:#2b2b2b;color:#eee;border:1px solid #3d3d3d;border-radius:5px;padding:7px;margin:5px 0;cursor:pointer", r.innerHTML = `<span style="color:#7ec8ff">${t.label}</span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span><span style="opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span>`, r.children[1].textContent = String(t.value), r.children[2].textContent = t.source, r.onclick = () => {
			bm(e, t, n), i.remove();
		}, a.appendChild(r);
	}
	i.appendChild(a), a.querySelector("[data-close]")?.addEventListener("click", () => i.remove()), i.addEventListener("click", (e) => {
		e.target === i && i.remove();
	}), document.body.appendChild(i);
}
function Dm(e, t) {
	if (String(e?.comfyClass || e?.type || "") !== tm) return [];
	let n = [{
		content: I("genInfoOverride.pickFromWorkflow", "Pick Gen Info from workflow"),
		callback: () => Em(e, t)
	}];
	for (let r of am) n.push({
		content: `Pick ${r.label}`,
		callback: () => Em(e, t, r.field)
	});
	return n.push({
		content: nm,
		callback: () => Sm(e, t)
	}), n;
}
function Om(e = null) {
	if (sm) return;
	let t = e || f();
	!t || typeof t.registerExtension != "function" ? setTimeout(() => Om(e), 100) : (sm = !0, Tm(t), t.registerExtension({
		name: em,
		async nodeCreated(e) {
			Cm(e, t);
		},
		getNodeMenuItems(e) {
			return Dm(e, t);
		}
	}), setTimeout(() => {
		for (let { graph: e } of Or(t)) for (let n of Er(e)) Cm(n, t);
	}, 0));
}
// ui/vue/composables/useDragDrop.ts
function km() {
	let e = null;
	Zn(() => {
		try {
			e = Us() ?? null;
		} catch (e) {
			console.warn("[Majoor] useDragDrop: init failed", e);
		}
	}), ir(() => {
		try {
			e?.({ force: !0 });
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Ws({ force: !0 });
		} catch (e) {
			console.debug?.(e);
		}
		e = null;
	});
}
// ui/vue/GlobalRuntime.vue
var Am = /* @__PURE__ */ tr({
	__name: "GlobalRuntime",
	setup(e) {
		let t = er(() => import("./chunks/ViewerPortal-pyVacOhp.mjs")), n = Q(!1), r = [
			B.OPEN_VIEWER,
			B.MFV_OPEN,
			B.MFV_TOGGLE,
			B.MFV_LIVE_TOGGLE,
			B.MFV_PREVIEW_TOGGLE,
			B.MFV_NODESTREAM_TOGGLE,
			B.MFV_POPOUT
		], i = [];
		function a(e) {
			let t = String(e?.type || "");
			t && (!n.value || i.length) && (i.push({
				type: t,
				detail: e?.detail ?? null
			}), n.value = !0);
		}
		function o() {
			let e = i.splice(0);
			for (let { type: t, detail: n } of e) try {
				window.dispatchEvent(new CustomEvent(t, { detail: n }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		return km(), Zn(() => {
			for (let e of r) try {
				window.addEventListener(e, a, { once: !1 });
			} catch (e) {
				console.debug?.(e);
			}
		}), ir(() => {
			for (let e of r) try {
				window.removeEventListener(e, a);
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, r) => n.value ? (q(), Jn(Z(t), {
			key: 0,
			onReady: o
		})) : W("", !0);
	}
}), jm = {
	gridRenderCount: 0,
	gridRenderTotalMs: 0,
	searchQueryCount: 0,
	searchQueryTotalMs: 0,
	apiCallCount: 0,
	apiCallTotalMs: 0,
	apiErrorCount: 0,
	thumbnailLoadCount: 0,
	thumbnailLoadFailures: 0,
	errorCounts: {}
}, Mm = /* @__PURE__ */ new Map();
function Nm(e) {
	let t = performance.now();
	Mm.set(e, t);
	try {
		performance.mark(`${e}-start`);
	} catch {}
}
function Pm(e, t) {
	let n = Mm.get(e);
	if (!n) return console.warn(`[Majoor Metrics] Timer not found: ${e}`), 0;
	let r = performance.now() - n;
	if (Mm.delete(e), t) {
		let e = `${t}Count`, n = `${t}TotalMs`, i = jm;
		typeof i[e] == "number" && (i[e]++, i[n] += r);
	}
	r > 100 && console.log(`[Majoor Metrics] ${e}: ${r.toFixed(2)}ms`);
	try {
		performance.mark(`${e}-end`), performance.measure(e, `${e}-start`, `${e}-end`);
	} catch {}
	return r;
}
function Fm(e) {
	return Mm.has(e);
}
function Im(e) {
	try {
		performance.mark(`${e}-start`);
	} catch {}
}
function Lm(e) {
	try {
		performance.mark(`${e}-end`), performance.measure(e, `${e}-start`, `${e}-end`);
		let t = performance.getEntriesByName(e)[0]?.duration || 0;
		return t > 100 && console.log(`[Majoor Metrics] Measure ${e}: ${t.toFixed(2)}ms`), t;
	} catch {
		return null;
	}
}
function Rm(e, t = !1) {
	jm.apiCallCount++, jm.apiCallTotalMs += e, t && jm.apiErrorCount++;
}
function zm(e) {
	jm.gridRenderCount++, jm.gridRenderTotalMs += e;
}
function Bm(e) {
	jm.searchQueryCount++, jm.searchQueryTotalMs += e;
}
function Vm(e) {
	jm.thumbnailLoadCount++, e || jm.thumbnailLoadFailures++;
}
function Hm(e, t) {
	jm.errorCounts[e] = (jm.errorCounts[e] || 0) + 1;
}
function Um() {
	return {
		...jm,
		averages: {
			gridRenderMs: jm.gridRenderCount > 0 ? jm.gridRenderTotalMs / jm.gridRenderCount : 0,
			searchQueryMs: jm.searchQueryCount > 0 ? jm.searchQueryTotalMs / jm.searchQueryCount : 0,
			apiCallMs: jm.apiCallCount > 0 ? jm.apiCallTotalMs / jm.apiCallCount : 0
		},
		rates: {
			apiErrorRate: jm.apiCallCount > 0 ? (jm.apiErrorCount / jm.apiCallCount * 100).toFixed(2) + "%" : "0%",
			thumbnailFailureRate: jm.thumbnailLoadCount > 0 ? (jm.thumbnailLoadFailures / jm.thumbnailLoadCount * 100).toFixed(2) + "%" : "0%"
		}
	};
}
function Wm(e) {
	let t = `${e}Count`, n = `${e}TotalMs`, r = jm, i = r[t], a = r[n];
	return i > 0 ? a / i : 0;
}
function Gm() {
	let e = jm;
	Object.keys(e).forEach((t) => {
		typeof e[t] == "number" ? e[t] = 0 : typeof e[t] == "object" && (e[t] = {});
	}), Mm.clear(), console.log("[Majoor Metrics] Metrics reset");
}
function Km() {
	let e = Um();
	console.group("[Majoor Assets Manager] Performance Metrics"), console.table({
		"Grid Renders": e.gridRenderCount,
		"Avg Grid Render": `${e.averages.gridRenderMs.toFixed(2)}ms`,
		"Search Queries": e.searchQueryCount,
		"Avg Search": `${e.averages.searchQueryMs.toFixed(2)}ms`,
		"API Calls": e.apiCallCount,
		"Avg API Call": `${e.averages.apiCallMs.toFixed(2)}ms`,
		"API Errors": e.apiErrorCount,
		"API Error Rate": e.rates.apiErrorRate,
		"Thumbnail Loads": e.thumbnailLoadCount,
		"Thumbnail Failures": e.thumbnailLoadFailures,
		"Failure Rate": e.rates.thumbnailFailureRate
	}), Object.keys(jm.errorCounts).length > 0 && console.log("Error Counts:", jm.errorCounts), console.groupEnd();
}
typeof window < "u" && (window.MajoorMetrics = {
	startTimer: Nm,
	endTimer: Pm,
	hasTimer: Fm,
	mark: Im,
	measure: Lm,
	trackApiCall: Rm,
	trackGridRender: zm,
	trackSearchQuery: Bm,
	trackThumbnailLoad: Vm,
	trackError: Hm,
	getMetricsReport: Um,
	getAverageDuration: Wm,
	resetMetrics: Gm,
	exportMetrics: Km
});
// ui/features/status/emptyTrashAction.ts
var qm = null;
async function Jm() {
	if (qm) return qm;
	let e = {};
	try {
		let t = await import("./chunks/client-DIZA0ziw.mjs").then((e) => e.t), n = Object.keys(t);
		for (let r of [
			"getTrashStatus",
			"emptyTrash",
			"getSecuritySettings"
		]) if (n.includes(r)) try {
			let n = t[r];
			e[r] = typeof n == "function" ? n : void 0;
		} catch {
			e[r] = void 0;
		}
	} catch {}
	return qm = e, e;
}
function Ym(e, t, n, r) {
	try {
		return e.translate(t, n, r);
	} catch {
		return n;
	}
}
async function Xm(e) {
	let t = (t, n, r) => Ym(e, t, n, r), n = null;
	try {
		n = await e.getStatus();
	} catch (n) {
		return e.toast(String(n?.message || n || t("toast.trashStatusFailed", "Failed to check trash")), "error", 4500), "error";
	}
	if (!n?.ok) return e.toast(String(n?.error || t("toast.trashStatusFailed", "Failed to check trash")), "error", 4500), "error";
	let r = n?.data || {};
	if (r?.supported === !1) return e.toast(t("toast.trashUnsupported", "Trash is not supported on this platform"), "info", 3e3), "unsupported";
	let i = Number(r?.count) || 0;
	if (!i) return e.toast(t("toast.trashIsEmpty", "Trash is empty"), "info", 2200), "empty";
	let a = Number(r?.bytes) || 0, o = t("dialog.emptyTrash.confirm", "Permanently delete {count} trashed files ({size}) that came from Majoor's folders? This cannot be undone.", {
		count: i,
		size: e.formatBytes(a)
	}), s = !1;
	try {
		s = !!await e.confirm(o, t("dialog.emptyTrash.title", "Empty trash?"));
	} catch {
		s = !1;
	}
	if (!s) return "cancelled";
	let c = null;
	try {
		c = await e.empty();
	} catch (n) {
		return e.toast(String(n?.message || n || t("toast.trashEmptyFailed", "Failed to empty trash")), "error", 4500), "error";
	}
	if (!c?.ok) return e.toast(String(c?.error || t("toast.trashEmptyFailed", "Failed to empty trash")), "error", 4500), "error";
	let l = Number(c?.data?.removed) || 0, u = Array.isArray(c?.data?.failed) ? c.data.failed : [], d = Number(c?.data?.skipped_dirs) || 0;
	return e.toast(t("toast.trashRemoved", "{count} files removed ({size})", {
		count: l,
		size: e.formatBytes(Number(c?.data?.bytes) || 0)
	}), "success", 3200), u.length && e.toast(t("toast.trashFailures", "{count} entries could not be removed", { count: u.length }), "warning", 4500), d > 0 && e.toast(t("toast.trashSkippedDirs", "{count} directories in the trash were not removed", { count: d }), "warning", 4500), "removed";
}
// ui/features/status/StatusDot.ts
var Zm = [{
	key: "exiftool",
	labelKey: "tool.exiftool",
	hintKey: "tool.exiftool.hint"
}, {
	key: "ffprobe",
	labelKey: "tool.ffprobe",
	hintKey: "tool.ffprobe.hint"
}], Qm = !1, $m = null, eh = null, th = "__MJR_STATUS_DOT_CACHE__", nh = {
	ACTIVE: "active",
	COOLDOWN: "cooldown",
	IDLE: "idle"
}, rh = {
	[nh.ACTIVE]: 2e3,
	[nh.COOLDOWN]: 1e4,
	[nh.IDLE]: 6e4
};
function ih(e) {
	Qm = !!e;
	try {
		globalThis._mjrMaintenanceActive = Qm;
	} catch (e) {
		console.debug?.(e);
	}
}
function ah(e) {
	let t = Number(e);
	if (!Number.isFinite(t) || t <= 0) return "0 B";
	let n = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB"
	], r = t, i = 0;
	for (; r >= 1024 && i < n.length - 1;) r /= 1024, i += 1;
	let a = r >= 100 ? 0 : r >= 10 ? 1 : 2;
	return `${r.toFixed(a)} ${n[i]}`;
}
function oh(e, t, n = null) {
	if (e && (e.replaceChildren(), (Array.isArray(t) ? t.filter((e) => e != null && String(e).trim() !== "") : []).forEach((t, n) => {
		n > 0 && e.appendChild(document.createElement("br")), e.appendChild(document.createTextNode(String(t)));
	}), n != null && String(n).trim() !== "")) {
		e.appendChild(document.createElement("br"));
		let t = document.createElement("span");
		t.style.fontSize = "11px", t.style.opacity = "0.6", t.textContent = String(n), e.appendChild(t);
	}
}
function sh(e, t = []) {
	if (!e) return;
	let n = Array.isArray(t) ? t.filter((e) => e && String(e.label || "").trim()) : [];
	if (!n.length) return;
	let r = document.createElement("div");
	r.className = "mjr-status-progress-list", r.style.cssText = "margin-top:8px;display:flex;flex-direction:column;gap:5px;min-width:220px;";
	for (let e of n) {
		let t = Math.max(0, Math.min(100, Number(e.percent) || 0)), n = document.createElement("div");
		n.className = "mjr-status-progress-row", n.style.cssText = "display:grid;grid-template-columns:minmax(72px,0.9fr) 1.8fr auto;gap:7px;align-items:center;";
		let i = document.createElement("span");
		i.className = "mjr-status-progress-label", i.textContent = String(e.label || ""), i.style.cssText = "font-size:10px;opacity:0.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
		let a = document.createElement("div");
		a.className = "mjr-status-progress-bar", a.style.cssText = "height:6px;border-radius:999px;background:rgba(255,255,255,0.12);overflow:hidden;";
		let o = document.createElement("div");
		o.className = "mjr-status-progress-fill", o.style.cssText = `height:100%;width:${t}%;border-radius:999px;background:${e.color || "var(--mjr-status-info, #64B5F6)"};`, a.appendChild(o);
		let s = document.createElement("span");
		s.className = "mjr-status-progress-value", s.textContent = String(e.value || `${Math.round(t)}%`), s.style.cssText = "font-size:10px;opacity:0.72;white-space:nowrap;text-align:right;", n.appendChild(i), n.appendChild(a), n.appendChild(s), r.appendChild(n);
	}
	e.appendChild(r);
}
function ch(e, { totalAssets: t = 0, withWorkflows: n = 0, withGenerationData: r = 0 } = {}) {
	let i = Math.max(0, Number(t || e?.total_assets || 0) || 0);
	if (i <= 0) return [];
	let a = (e, t = i) => {
		let n = Math.max(0, Number(e || 0) || 0), r = Math.max(1, Number(t || 0) || 1);
		return Math.round(n / r * 100);
	}, o = Number(e?.images || 0) || 0, s = Number(e?.videos || 0) || 0, c = Number(e?.audio || 0) || 0, l = Number(e?.model3d || e?.by_kind?.model3d || 0) || 0, u = Math.max(0, Number(e?.enrichment_queue_length || 0) || 0), d = Math.max(i, i + u);
	return [
		{
			label: "Images",
			percent: a(o),
			value: `${o.toLocaleString()} / ${a(o)}%`,
			color: "var(--mjr-badge-image, #2196F3)"
		},
		{
			label: "Videos",
			percent: a(s),
			value: `${s.toLocaleString()} / ${a(s)}%`,
			color: "var(--mjr-badge-video, #F44336)"
		},
		c || l ? {
			label: "Other",
			percent: a(c + l),
			value: `${(c + l).toLocaleString()} / ${a(c + l)}%`,
			color: "var(--mjr-status-browser, #26A69A)"
		} : null,
		{
			label: "Workflows",
			percent: a(n),
			value: `${Number(n || 0).toLocaleString()} / ${a(n)}%`,
			color: "var(--mjr-status-success, #4CAF50)"
		},
		{
			label: "Gen data",
			percent: a(r),
			value: `${Number(r || 0).toLocaleString()} / ${a(r)}%`,
			color: "var(--mjr-status-warning, #FFA726)"
		},
		u ? {
			label: "Enrich queue",
			percent: a(u, d),
			value: `${u.toLocaleString()} pending`,
			color: "var(--mjr-status-info, #64B5F6)"
		} : null
	].filter(Boolean);
}
function lh(e, t, n) {
	if (!e) return;
	e.replaceChildren(), e.appendChild(document.createTextNode(String(t || ""))), e.appendChild(document.createElement("br"));
	let r = document.createElement("span");
	r.style.fontSize = "11px", r.style.opacity = "0.7", r.textContent = String(n || ""), e.appendChild(r);
}
function uh(e, t = "neutral", n = {}) {
	if (!e) return;
	e.dataset.mjrIndexTone = t;
	let r = n?.toast !== !1, i = {
		neutral: {
			color: "var(--mjr-status-neutral, #9e9e9e)",
			bg: "var(--bg-color, #1a1a1a)",
			border: "var(--border-color, #333)",
			glow: "transparent"
		},
		info: {
			color: "var(--mjr-status-info, #64B5F6)",
			bg: "linear-gradient(135deg, rgba(33,150,243,0.14) 0%, rgba(100,181,246,0.08) 100%)",
			border: "rgba(33,150,243,0.55)",
			glow: "rgba(33,150,243,0.15)"
		},
		success: {
			color: "var(--mjr-status-success, #4CAF50)",
			bg: "linear-gradient(135deg, rgba(76,175,80,0.16) 0%, rgba(139,195,74,0.08) 100%)",
			border: "rgba(76,175,80,0.55)",
			glow: "rgba(76,175,80,0.16)"
		},
		warning: {
			color: "var(--mjr-status-warning, #FFA726)",
			bg: "linear-gradient(135deg, rgba(255,167,38,0.18) 0%, rgba(255,193,7,0.08) 100%)",
			border: "rgba(255,167,38,0.58)",
			glow: "rgba(255,167,38,0.18)"
		},
		error: {
			color: "var(--mjr-status-error, #f44336)",
			bg: "linear-gradient(135deg, rgba(244,67,54,0.18) 0%, rgba(239,83,80,0.08) 100%)",
			border: "rgba(244,67,54,0.62)",
			glow: "rgba(244,67,54,0.2)"
		},
		browser: {
			color: "var(--mjr-status-browser, #26A69A)",
			bg: "linear-gradient(135deg, rgba(0,150,136,0.18) 0%, rgba(38,166,154,0.08) 100%)",
			border: "rgba(0,150,136,0.58)",
			glow: "rgba(0,150,136,0.18)"
		},
		workflow: {
			color: "var(--mjr-status-workflow, #d481c3)",
			bg: "linear-gradient(135deg, rgba(186,104,200,0.20) 0%, rgba(244,143,177,0.14) 100%)",
			border: "rgba(216,127,186,0.62)",
			glow: "rgba(198,120,194,0.22)"
		}
	}, a = i[t] || i.neutral, o = String(e.dataset?.mjrStatusTone || "neutral");
	if (e.style.setProperty("--mjr-status-color", a.color), e.style.background = a.bg, e.style.borderColor = a.border, e.style.boxShadow = `0 0 0 1px ${a.glow} inset`, e.dataset.mjrStatusTone = t, r && t !== o) {
		let n = Date.now();
		if (n - (Number(e._mjrStatusToastAt || 0) || 0) >= 4e3) {
			e._mjrStatusToastAt = n;
			let r = {
				info: I("status.toast.info", "Index status: checking"),
				success: I("status.toast.success", "Index status: ready"),
				warning: I("status.toast.warning", "Index status: attention needed"),
				error: I("status.toast.error", "Index status: error"),
				browser: I("status.toast.browser", "Index status: browser scope"),
				workflow: I("status.toast.workflow", "Index status: workflow scope")
			}, i = t === "error" ? "error" : t === "warning" ? "warning" : t === "success" ? "success" : "info";
			try {
				j(r[t] || r.info, i, 1800, { noHistory: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}
}
function dh(e) {
	let t = String(e || "").toLowerCase();
	return t === "all" ? I("scope.allFull", "All (Inputs + Outputs)") : t === "input" || t === "inputs" ? I("scope.input", "Inputs") : t === "custom" ? I("scope.custom", "Browser") : t === "workflow" ? I("scope.workflow", "Workflow") : I("scope.output", "Outputs");
}
function fh(e, t = "") {
	if (!e || typeof e != "object") return t ? I("status.watcher.disabledScoped", "Watcher: disabled ({scope})", { scope: dh(t) }) : I("status.watcher.disabled", "Watcher: disabled");
	let n = !!e.enabled, r = e.scope ? String(e.scope) : "";
	return n ? r ? I("status.watcher.enabledScoped", `Watcher: enabled (${r})`, { scope: dh(r) }) : I("status.watcher.enabled", "Watcher: enabled") : r || t ? I("status.watcher.disabledScoped", "Watcher: disabled ({scope})", { scope: dh(t && r && r !== t ? t : r || t) }) : I("status.watcher.disabled", "Watcher: disabled");
}
function ph(e = "status-action") {
	try {
		window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: String(e || "status-action") } }));
	} catch (e) {
		console.debug?.(e);
	}
}
function mh(e = "status-action", t = {}) {
	try {
		window?.dispatchEvent?.(new CustomEvent("mjr-grid-dirty", { detail: {
			reason: String(e || "status-action"),
			...t
		} }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function hh(e = "") {
	return await jt(I("dialog.vectorsReset.keepQuestion", "Keep existing AI vectors?\n\nConfirm = keep vectors\nCancel = continue without vectors"), e || I("dialog.vectorsReset.title", "AI vectors"));
}
function gh(e = {}) {
	let t = typeof e?.getScanContext == "function" ? e.getScanContext : null;
	ih(!1);
	let n = document.createElement("div");
	n.style.cssText = "margin-bottom: 20px; padding: 12px; background: var(--bg-color, #1a1a1a); border-radius: 6px; border: 1px solid var(--border-color, #333); cursor: pointer; transition: all 0.2s;", uh(n, "info", { toast: !1 });
	let r = document.createElement("div");
	r.style.cssText = "display: flex; align-items: center; gap: 10px; margin-bottom: 8px;";
	let i = document.createElement("span");
	i.id = "mjr-status-dot", i.style.cssText = "width: 12px; height: 12px; border-radius: 50%; background: var(--mjr-status-info, #64B5F6); display: inline-block; cursor: pointer;";
	let a = document.createElement("span");
	a.id = "mjr-status-title", a.style.cssText = "font-weight: 500; font-size: 13px; cursor: pointer;";
	let o = document.createElement("span");
	o.id = "mjr-status-title-indicator", o.style.marginRight = "6px", o.textContent = "v", a.appendChild(o), a.appendChild(document.createTextNode(I("status.indexStatus", "Index Status"))), r.appendChild(i), r.appendChild(a);
	let s = document.createElement("button");
	s.id = "mjr-status-scan", s.className = "mjr-btn mjr-status-scan", s.type = "button", s.textContent = I("btn.scan", "Scan"), r.appendChild(s);
	let c = document.createElement("div");
	c.id = "mjr-status-body", c.style.marginLeft = "22px";
	let l = document.createElement("div");
	l.id = "mjr-status-text", l.style.cssText = "font-size: 12px; opacity: 0.8;", l.textContent = I("status.checking");
	let u = document.createElement("div");
	u.id = "mjr-status-capabilities", u.style.cssText = "font-size: 11px; opacity: 0.75; margin-top: 10px; display: flex; gap: 6px; flex-wrap: wrap;", u.textContent = I("status.discoveringTools"), c.appendChild(l), c.appendChild(u);
	let d = document.createElement("div");
	d.id = "mjr-tools-status", d.style.cssText = "font-size: 11px; opacity: 0.7; margin-top: 10px;", d.textContent = I("status.toolStatusChecking", "Tool status: checking..."), c.appendChild(d);
	let f = document.createElement("div");
	f.style.cssText = "margin-top: 10px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap;";
	let p = document.createElement("select");
	p.style.cssText = "\n        min-width: 240px;\n        padding: 4px 8px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,255,255,0.2);\n        background: rgba(255,255,255,0.04);\n        color: inherit;\n    ", p.title = I("status.dbBackupSelectHint", "Select a DB backup to restore");
	let m = !1, h = null, v = (e) => {
		p.replaceChildren();
		let t = document.createElement("option");
		t.value = "", t.textContent = String(e || ""), t.disabled = !0, t.selected = !0, p.appendChild(t), m = !1, p.disabled = !0, h && (h.disabled = !0);
	};
	v(I("status.dbBackupLoading", "Loading DB backups..."));
	let b = async (e = "") => {
		try {
			let t = await He();
			if (!t?.ok) {
				v(I("status.dbBackupNone", "No DB backup found"));
				return;
			}
			let n = Array.isArray(t?.data?.items) ? t.data.items : [];
			if (!n.length) {
				v(I("status.dbBackupNone", "No DB backup found"));
				return;
			}
			p.replaceChildren();
			let r = !1;
			for (let t of n) {
				let n = String(t?.name || "");
				if (!n) continue;
				let i = Number(t?.mtime || 0), a = Number(t?.size_bytes || 0), o = i > 0 ? (/* @__PURE__ */ new Date(i * 1e3)).toLocaleString() : "", s = `${n}${o ? ` (${o}` : ""}${a > 0 ? `, ${ah(a)}` : ""}${o ? ")" : ""}`, c = document.createElement("option");
				c.value = n, c.textContent = s, e && e === n && (c.selected = !0, r = !0), p.appendChild(c);
			}
			m = p.childNodes.length > 0, p.disabled = !m, m && !r && p.childNodes[0] && (p.value = String(p.childNodes[0]?.value || "")), h && (h.disabled = !m);
		} catch {
			v(I("status.dbBackupNone", "No DB backup found"));
		}
	};
	b(), f.appendChild(p);
	let x = document.createElement("button");
	x.type = "button", x.textContent = I("btn.dbSave", "Save DB"), x.title = I("status.dbSaveHint", "Save a DB snapshot into archive folder"), x.style.cssText = "\n        padding: 5px 10px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(120,200,255,0.35);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n    ", x.onclick = async (e) => {
		e.stopPropagation(), ih(!0);
		let r = x.textContent, a = !!h?.disabled;
		x.disabled = !0, h && (h.disabled = !0), x.textContent = I("btn.saving", "Saving..."), i.style.background = "var(--mjr-status-info, #64B5F6)", uh(n, "info");
		try {
			let e = await _e();
			if (e?.ok) {
				let t = String(e?.data?.name || "").trim(), n = Number(e?.data?.size_bytes || 0);
				j(I("toast.dbSaveSuccess", "Database backup saved"), "success", 2200, { history: {
					title: I("btn.dbSave", "Save DB"),
					detail: t ? `${t}${n > 0 ? ` | ${ah(n)}` : ""}` : I("toast.dbSaveSuccess", "Database backup saved"),
					operation: "save_db",
					source: t || "archive",
					forceStore: !0
				} }), await b(t);
			} else j(e?.error || I("toast.dbSaveFailed", "Failed to save DB backup"), "error");
		} catch (e) {
			j(e?.message || I("toast.dbSaveFailed", "Failed to save DB backup"), "error");
		} finally {
			ih(!1), x.disabled = !1, h && (h.disabled = a || !m), x.textContent = r;
			try {
				let e = t ? t() : null;
				await Th(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, f.appendChild(x), h = document.createElement("button"), h.type = "button", h.textContent = I("btn.dbRestore", "Restore"), h.title = I("status.dbRestoreHint", "Restore selected DB backup"), h.style.cssText = "\n        padding: 5px 10px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,180,80,0.35);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n    ", h.onclick = async (e) => {
		e.stopPropagation();
		let r = String(p.value || "");
		if (!r) {
			j(I("toast.dbRestoreSelect", "Select a DB backup first"), "warning", 2e3);
			return;
		}
		if (!await jt(`${I("dialog.dbRestore.confirm", "Restore selected DB backup? Current DB will be replaced.")}\n\n${r}`, I("btn.dbRestore", "Restore DB"))) return;
		j(I("toast.dbRestoreStarted", "DB restore started"), "info", 1800, { history: {
			trackId: "maintenance:restore_db",
			title: I("btn.dbRestore", "Restore DB"),
			detail: r,
			operation: "restore_db",
			source: r,
			status: "started",
			forceStore: !0
		} }), ih(!0);
		let a = h.textContent, o = !!x.disabled;
		h.disabled = !0, x.disabled = !0, p.disabled = !0, h.textContent = I("btn.restoring", "Restoring..."), i.style.background = "var(--mjr-status-warning, #FFA726)", uh(n, "warning");
		try {
			let e = await fe({
				name: r,
				useLatest: !1
			});
			e?.ok ? await b(String(e?.data?.name || r || "")) : j(e?.error || I("toast.dbRestoreFailed", "Failed to restore DB backup"), "error");
		} catch (e) {
			j(e?.message || I("toast.dbRestoreFailed", "Failed to restore DB backup"), "error");
		} finally {
			ih(!1), h.disabled = !m, x.disabled = o, p.disabled = !m, h.textContent = a, ph("db-restore");
			try {
				let e = t ? t() : null;
				await Th(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, f.appendChild(h), c.appendChild(f);
	let S = document.createElement("div");
	S.style.cssText = "margin-top: 10px; display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap;";
	let w = document.createElement("div");
	w.style.cssText = "margin-top: 8px; font-size: 11px; opacity: 0.9; line-height: 1.35; white-space: pre-wrap;", w.textContent = "";
	let T = (e, t = "neutral") => {
		let n = String(e || "").trim();
		w.textContent = n, n ? t === "error" ? (w.style.color = "var(--error-text-color, #ff8a80)", w.style.opacity = "1") : t === "success" ? (w.style.color = "var(--success-text-color, #a5d6a7)", w.style.opacity = "1") : t === "info" ? (w.style.color = "var(--input-text, #cfd8dc)", w.style.opacity = "0.95") : (w.style.color = "inherit", w.style.opacity = "0.9") : (w.style.color = "inherit", w.style.opacity = "0.9");
	}, E, D = document.createElement("button");
	D.type = "button", D.textContent = I("btn.resetIndex"), D.title = I("status.resetIndexHint", "Reset index cache (requires allowResetIndex in settings)."), D.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,255,255,0.25);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", D.onmouseenter = () => {
		D.style.borderColor = "rgba(255,255,255,0.6)", D.style.background = "rgba(255,255,255,0.08)";
	}, D.onmouseleave = () => {
		D.style.borderColor = "rgba(255,255,255,0.25)", D.style.background = "transparent";
	}, D.onclick = async (e) => {
		e.stopPropagation();
		let r = await hh(I("btn.resetIndex", "Reset index"));
		if (!await jt(r ? I("dialog.resetIndex.confirmKeepVectors", "This will reset index data and rescan files while keeping existing AI vectors.\n\nContinue?") : I("dialog.resetIndex.msg", "This will delete the database and rescan all files. Continue?"), I("dialog.resetIndex.title", "Reset index?"))) return;
		ih(!0);
		let a = D.textContent;
		D.disabled = !0, E.disabled = !0, D.textContent = I("btn.resetting"), i.style.background = "var(--mjr-status-info, #64B5F6)", uh(n, "info");
		try {
			let e = t ? t() : {}, a = String(e?.scope || "output").toLowerCase(), o = e?.customRootId || e?.custom_root_id || e?.root_id || null, s = a === "custom" && !o;
			(await R({
				scope: s ? "all" : a,
				customRootId: s ? null : o,
				reindex: !0,
				maintenance_force: !0,
				hard_reset_db: a === "all" && !r,
				clear_scan_journal: !0,
				clear_metadata_cache: !0,
				clear_asset_metadata: !0,
				clear_assets: !r,
				preserve_vectors: r,
				rebuild_fts: !0
			}))?.ok ? (i.style.background = "var(--mjr-status-success, #4CAF50)", uh(n, "success")) : (i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error"));
		} catch {
			i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error");
		} finally {
			ih(!1), D.disabled = !1, E.disabled = !1, D.textContent = a, ph("index-reset");
			try {
				let e = t ? t() : null;
				await Th(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	let O = document.createElement("button");
	O.type = "button", O.textContent = "Backfill vectors", O.title = "Compute missing AI vector embeddings for existing assets.", O.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(0, 188, 212, 0.45);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", O.onmouseenter = () => {
		O.style.borderColor = "rgba(0, 188, 212, 0.8)", O.style.background = "rgba(0, 188, 212, 0.12)";
	}, O.onmouseleave = () => {
		O.style.borderColor = "rgba(0, 188, 212, 0.45)", O.style.background = "transparent";
	}, O.onclick = async (e) => {
		e.stopPropagation();
		let r = t ? t() : {}, a = String(r?.scope || "output").toLowerCase(), o = String(r?.customRootId || r?.custom_root_id || r?.root_id || "").trim();
		if (a === "custom" && !o) {
			j(I("status.customBrowserScanDisabledHint", "Use Outputs, Inputs, or All to run indexing scans"), "warning", 2600), T("Backfill skipped - Browser scope has no selected custom root.", "warning");
			return;
		}
		let s = a || "output", c = dh(s), d = { history: {
			trackId: `vector-backfill:status:${s}:${o || "default"}`,
			title: "Vector Backfill",
			source: c,
			operation: "vector_backfill",
			forceStore: !0
		} };
		ih(!0);
		let f = O.textContent, p = D.textContent;
		O.disabled = !0, D.disabled = !0, E.disabled = !0, O.textContent = "Backfilling...", T(`Backfill started (${c})...`, "info"), g({
			summary: "Vector Backfill",
			detail: `Started (${c})`
		}, "info", 0, { history: {
			...d.history,
			status: "started",
			detail: `Started (${c})`
		} }), i.style.background = "var(--mjr-status-info, #64B5F6)", uh(n, "info");
		try {
			let e = {
				scope: s,
				onProgress: (e) => {
					let t = String(e?.status || "").toLowerCase(), n = e?.progress || e?.result || {}, r = Number(n?.candidates || n?.processed || 0), i = Number(n?.candidate_total || r || 0), a = Number(n?.eligible_total || n?.total_assets || 0), o = Number(n?.indexed || 0), s = Number(n?.skipped || 0), l = Number(n?.errors || 0);
					if (t === "queued") T("Backfill queued...", "info"), g({
						summary: "Vector Backfill",
						detail: `Queued (${c})`
					}, "info", 0, { history: {
						...d.history,
						status: "queued",
						detail: `Queued (${c})`,
						progress: {
							current: 0,
							total: 1,
							percent: 0,
							label: "queued"
						}
					} });
					else if (t === "running" || r > 0 || i > 0 || a > 0 || o > 0 || s > 0 || l > 0) {
						let e = a > 0 ? `Indexed ${o}/${a} assets, candidates ${i}, skipped ${s}, errors ${l}` : `Candidates ${r}, indexed ${o}, skipped ${s}, errors ${l}`;
						T(a > 0 ? `Backfill running - indexed ${o}/${a} assets, candidates ${i}, skipped ${s}, errors ${l}` : `Backfill running - candidates ${r}, indexed ${o}, skipped ${s}, errors ${l}`, "info"), g({
							summary: "Vector Backfill",
							detail: e
						}, "info", 0, { history: {
							...d.history,
							status: "running",
							detail: e,
							progress: {
								current: a > 0 ? o : o + s + l,
								total: a > 0 ? a : Math.max(r, o + s + l),
								percent: a > 0 ? Math.round(o / a * 100) : Math.max(r, o + s + l) > 0 ? Math.round((o + s + l) / Math.max(r, o + s + l) * 100) : null,
								eligible_total: a > 0 ? a : void 0,
								candidate_total: i > 0 ? i : void 0,
								indexed: o,
								skipped: s,
								errors: l,
								label: "running"
							}
						} });
					}
				}
			};
			s === "custom" && o && (e.customRootId = o);
			let t = await C(64, e);
			if (t?.ok) {
				let e = String(t?.data?.status || "").toLowerCase(), r = !!t?.data?.pending || [
					"queued",
					"running",
					"pending"
				].includes(e), a = t?.data?.progress || {}, o = Number(t?.data?.processed ?? a?.candidates ?? 0), s = Number(t?.data?.indexed ?? a?.indexed ?? 0), c = Number(t?.data?.skipped ?? a?.skipped ?? 0), l = Number(t?.data?.errors ?? a?.errors ?? 0);
				if (r) {
					let e = String(t?.data?.backfill_id || "").trim(), r = I("toast.vectorBackfillRunning", "Vector backfill still running in background{job}.", { job: e ? ` (${e.slice(0, 8)})` : "" });
					j(r, "info", 4200, { history: {
						...d.history,
						status: "running",
						detail: `Running in background${e ? ` (${e.slice(0, 8)})` : ""}.`,
						progress: {
							current: s + c + l,
							total: Math.max(o, s + c + l),
							percent: Math.max(o, s + c + l) > 0 ? Math.round((s + c + l) / Math.max(o, s + c + l) * 100) : null,
							indexed: s,
							skipped: c,
							errors: l,
							label: "running"
						}
					} }), T(`Backfill running in background - candidates ${o}, indexed ${s}, skipped ${c}, errors ${l}`, "info"), i.style.background = "var(--mjr-status-info, #64B5F6)", uh(n, "info");
				} else j(I("toast.vectorBackfillComplete", "Vector backfill complete! Processed: {processed}, Indexed: {indexed}, Skipped: {skipped}", {
					processed: o,
					indexed: s,
					skipped: c
				}), "success", 3e3, { history: {
					...d.history,
					status: "succeeded",
					detail: `Processed ${o}, indexed ${s}, skipped ${c}`,
					progress: {
						current: o,
						total: o,
						percent: o > 0 ? 100 : null,
						indexed: s,
						skipped: c,
						errors: l,
						label: "done"
					}
				} }), T(`Backfill OK - processed ${o}, indexed ${s}, skipped ${c}`, "success"), i.style.background = "var(--mjr-status-success, #4CAF50)", uh(n, "success");
			} else {
				let e = String(t?.error || I("toast.vectorBackfillFailedGeneric", "Backfill failed")), r = String(t?.code || "").trim(), a = Number(t?.status || 0) || 0, o = [
					r ? `code=${r}` : "",
					a ? `status=${a}` : "",
					e
				].filter(Boolean).join(" | ");
				j(o, "error", 4500, { history: {
					...d.history,
					status: "failed",
					detail: o,
					progress: {
						label: "failed",
						errors: 1
					}
				} }), T(`Backfill ? - ${o}\nSee console for full payload.`, "error"), console.error("[Majoor] Vector backfill failed response", t), i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error");
			}
		} catch (e) {
			let t = String(e?.message || e || "Backfill failed");
			j(t, "error", 4500, { history: {
				...d.history,
				status: "failed",
				detail: t,
				progress: {
					label: "failed",
					errors: 1
				}
			} }), T(`Backfill EXCEPTION - ${t}\nSee console for stack trace.`, "error"), console.error("[Majoor] Vector backfill exception", e), i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error");
		} finally {
			ih(!1), O.disabled = !1, D.disabled = !1, E.disabled = !1, O.textContent = f, D.textContent = p, ph("vector-backfill");
			try {
				let e = t ? t() : null;
				await Th(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, E = document.createElement("button"), E.type = "button", E.textContent = I("btn.memoryPurge", "Memory purge"), E.title = I("tooltip.memoryPurge", "Unload Majoor AI models, ask ComfyUI to unload loaded models, and clear torch cache when idle."), E.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(156, 204, 101, 0.45);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", E.onmouseenter = () => {
		E.style.borderColor = "rgba(156, 204, 101, 0.85)", E.style.background = "rgba(156, 204, 101, 0.12)";
	}, E.onmouseleave = () => {
		E.style.borderColor = "rgba(156, 204, 101, 0.45)", E.style.background = "transparent";
	}, E.onclick = async (e) => {
		e.stopPropagation();
		let r = E.textContent;
		E.disabled = !0, O.disabled = !0, D.disabled = !0, E.textContent = I("btn.memoryPurging", "Purging..."), T(I("status.memoryPurgeStarted", "Memory purge started..."), "info"), i.style.background = "var(--mjr-status-info, #64B5F6)", uh(n, "info");
		try {
			let e = await y();
			if (e?.ok) {
				let t = e?.data?.comfy_models ? I("toast.memoryPurgeComplete", "Memory purge complete. Majoor AI and ComfyUI model caches were released.") : I("toast.memoryPurgeCompleteMajoorOnly", "Memory purge complete. Majoor AI caches were released.");
				j(t, "success", 3200), T(t, "success"), i.style.background = "var(--mjr-status-success, #4CAF50)", uh(n, "success");
			} else {
				let t = String(e?.error || "Memory purge failed");
				j(t, "error", 4500), T(t, "error"), i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error");
			}
		} catch (e) {
			let t = String(e?.message || e || "Memory purge failed");
			j(t, "error", 4500), T(t, "error"), i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error");
		} finally {
			E.disabled = !1, O.disabled = !1, D.disabled = !1, E.textContent = r;
			try {
				let e = t ? t() : null;
				await Th(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	let k = document.createElement("button");
	k.type = "button", k.textContent = I("btn.emptyTrash", "Empty trash"), k.title = I("status.emptyTrashHint", "Permanently remove files Majoor sent to the freedesktop trash (requires allowDelete in settings)."), k.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,167,38,0.45);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", k.onmouseenter = () => {
		k.style.borderColor = "rgba(255,167,38,0.85)", k.style.background = "rgba(255,167,38,0.12)";
	}, k.onmouseleave = () => {
		k.style.borderColor = "rgba(255,167,38,0.45)", k.style.background = "transparent";
	}, (async () => {
		try {
			let e = await Jm();
			if (typeof e.getTrashStatus != "function") {
				k.style.display = "none";
				return;
			}
			let t = await e.getTrashStatus();
			if (t?.ok && t?.data?.supported === !1) {
				k.style.display = "none";
				return;
			}
			if (typeof e.getSecuritySettings == "function") {
				let t = await e.getSecuritySettings();
				t?.ok && t?.data?.prefs && t.data.prefs.allow_delete === !1 && (k.disabled = !0, k.title = I("status.emptyTrashDisabled", "Empty trash is disabled. Enable 'allow_delete' in settings or set MAJOOR_ALLOW_DELETE=1."));
			}
		} catch (e) {
			console.debug?.(e);
		}
	})(), k.onclick = async (e) => {
		e.stopPropagation(), ih(!0);
		let t = k.textContent;
		k.disabled = !0, D.disabled = !0, E.disabled = !0, k.textContent = I("btn.emptyTrashRunning", "Emptying...");
		try {
			let e = await Jm();
			await Xm({
				getStatus: e.getTrashStatus,
				empty: e.emptyTrash,
				confirm: (e, t) => Promise.resolve(jt(e, t)),
				toast: (e, t, n, r) => j(e, t, n, r),
				formatBytes: ah,
				translate: (e, t, n) => I(e, t, n)
			});
		} finally {
			ih(!1), k.disabled = !1, D.disabled = !1, E.disabled = !1, k.textContent = t;
		}
	}, S.appendChild(O), S.appendChild(E), S.appendChild(D), S.appendChild(k), S.appendChild(O), S.appendChild(E), S.appendChild(D), c.appendChild(w);
	let A = document.createElement("button");
	A.type = "button", A.textContent = I("btn.deleteDb"), A.title = I("tooltip.deleteDb", "Force-delete database and rebuild from scratch"), A.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,80,80,0.4);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", A.onmouseenter = () => {
		A.style.borderColor = "rgba(255,80,80,0.8)", A.style.background = "rgba(255,80,80,0.12)";
	}, A.onmouseleave = () => {
		A.style.borderColor = "rgba(255,80,80,0.4)", A.style.background = "transparent";
	}, A.onclick = async (e) => {
		e.stopPropagation();
		let r = await hh(I("btn.deleteDb", "Delete DB"));
		if (!await jt(r ? I("dialog.dbDelete.keepVectorsConfirm", "This will reset index data and keep existing AI vectors. Database files will not be force-deleted.\n\nContinue?") : I("dialog.dbDelete.confirm", "This will permanently delete the index database and rebuild it from scratch. All ratings, tags, and cached metadata will be lost.\n\nContinue?"), I("btn.deleteDb", "Delete DB"))) return;
		ih(!0);
		let a = A.textContent;
		A.disabled = !0, A.textContent = r ? I("btn.resetting", "Resetting...") : I("btn.deletingDb"), D.disabled = !0, E.disabled = !0, i.style.background = "var(--mjr-status-info, #64B5F6)", uh(n, "info");
		try {
			(r ? await R({
				scope: "all",
				reindex: !0,
				maintenance_force: !0,
				hard_reset_db: !1,
				clear_scan_journal: !0,
				clear_metadata_cache: !0,
				clear_asset_metadata: !0,
				clear_assets: !1,
				preserve_vectors: !0,
				rebuild_fts: !0
			}) : await _())?.ok ? (globalThis._mjrCorruptToastShown = !1, i.style.background = "var(--mjr-status-success, #4CAF50)", uh(n, "success")) : (i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error"));
		} catch {
			i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error");
		} finally {
			ih(!1), A.disabled = !1, A.textContent = a, D.disabled = !1, E.disabled = !1, ph(r ? "index-reset-preserve-vectors" : "db-force-delete");
			try {
				let e = t ? t() : null;
				await Th(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, S.appendChild(A), c.appendChild(S), n.appendChild(r), n.appendChild(c);
	let M = n.querySelector("#mjr-status-title");
	M && M.addEventListener("click", (e) => {
		e.stopPropagation();
		let t = n.querySelector("#mjr-status-body");
		if (!t) return;
		let r = t.style.display === "none";
		Sh(n, !r);
	}), Sh(n, !0), n.onmouseenter = () => {
		n.style.transform = "translateY(-1px)";
	}, n.onmouseleave = () => {
		n.style.transform = "", uh(n, n.dataset?.mjrStatusTone || "neutral", { toast: !1 });
	};
	let N = async (e) => {
		try {
			let r = e?.detail || {}, a = String(r?.step || "");
			if (!a) return;
			let o = a === "started" || a === "stopping_workers" || a === "resetting_db" || a === "delete_db" || a === "recreate_db" || a === "replacing_files" || a === "restarting_scan";
			if (o ? ih(!0) : (a === "failed" || a === "done") && ih(!1), !n?.isConnected || !i?.isConnected || !l?.isConnected) return;
			if (o) {
				i.style.background = "var(--mjr-status-info, #64B5F6)", uh(n, "info", { toast: !1 }), lh(l, I("status.pending", "Pending..."), I("status.dbRestoreInProgress", "Database restore in progress"));
				return;
			}
			if (a === "failed") {
				i.style.background = "var(--mjr-status-error, #f44336)", uh(n, "error", { toast: !1 }), oh(l, [I("status.error", "Error"), String(r?.message || I("toast.dbRestoreFailed", "Failed to restore DB backup"))]);
				return;
			}
			if (a === "done") {
				i.style.background = "var(--mjr-status-success, #4CAF50)", uh(n, "success", { toast: !1 });
				let e = String(r?.operation || ""), a = e === "delete_db" ? I("toast.dbDeleteSuccess", "Database deleted and rebuilt. Files are being reindexed.") : e === "reset_index" ? I("toast.resetStarted", "Index reset started. Files will be reindexed in the background.") : I("toast.dbRestoreSuccess", "Database backup restored");
				lh(l, I("status.ready", "Ready"), a);
				try {
					let e = t ? t() : null;
					setTimeout(() => {
						Th(i, l, u, e, null, { force: !0 });
					}, 600);
				} catch (e) {
					console.debug?.(e);
				}
			}
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		let e = $m;
		typeof e == "function" && window.removeEventListener("mjr-db-restore-status", e), $m = N, n._mjrDbRestoreStatusHandler = N, window.addEventListener("mjr-db-restore-status", N);
	} catch (e) {
		console.debug?.(e);
	}
	let ee = (e) => {
		try {
			let t = e?.detail || {}, n = Number(t?.queue_remaining), r = Number(t?.progress_value), i = Number(t?.progress_max), a = Array.isArray(t?.cached_nodes) ? t.cached_nodes.length : 0, o = String(t?.active_prompt_id || "").trim(), s = [
				Number.isFinite(r) && Number.isFinite(i) && i > 0 ? I("status.runtimeProgress", "Runtime progress: {value}/{max}", {
					value: r,
					max: i
				}) : "",
				Number.isFinite(n) ? I("status.queueRemaining", "Queue remaining: {count}", { count: Math.max(0, n) }) : "",
				a > 0 ? I("status.executionCached", "Cached nodes reused: {count}", { count: a }) : "",
				o ? I("status.activePrompt", "Active prompt: {id}", { id: o }) : ""
			].filter(Boolean);
			if (!s.length) return;
			let c = l?.querySelector?.("span");
			c ? c.textContent = s.join("  |  ") : lh(l, I("status.ready", "Ready"), s.join("  |  "));
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		let e = eh;
		typeof e == "function" && window.removeEventListener(B.RUNTIME_STATUS, e), eh = ee, window.addEventListener(B.RUNTIME_STATUS, ee);
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
async function _h(e, t, n = null, r = null) {
	if (Qm) {
		j(I("status.maintenanceBusy", "Database maintenance in progress. Please wait."), "warning", 2200);
		return;
	}
	let i = t?.closest?.("#mjr-status-body")?.parentElement || t?.closest?.("div"), a = String(r?.scope || "output").toLowerCase(), o = r?.customRootId || r?.custom_root_id || r?.root_id || null;
	if (a === "custom" && !o) {
		e.style.background = "var(--mjr-status-info, #64B5F6)", uh(i, "info"), lh(t, I("status.customBrowserScanDisabled", "Custom browser mode: scan is disabled"), I("status.customBrowserScanDisabledHint", "Use Outputs, Inputs, or All to run indexing scans"));
		return;
	}
	try {
		let e = Date.now(), n = globalThis?._mjrScanInFlight;
		if (n && typeof n == "object") {
			let r = e - Number(n.at || 0);
			if (r >= 0 && r < 6e5) {
				lh(t, I("status.scanInProgress", "Scan already running..."), I("status.scanInProgressHint", "Please wait for the current scan to finish"));
				return;
			}
		}
		globalThis._mjrScanInFlight = {
			at: e,
			scope: a,
			root_id: o || null
		};
	} catch (e) {
		console.debug?.(e);
	}
	let s = () => {
		try {
			globalThis?._mjrScanInFlight && (globalThis._mjrScanInFlight = null);
		} catch (e) {
			console.debug?.(e);
		}
	}, c = null;
	try {
		let e = await ae(L.ROOTS);
		e.ok && (c = e.data);
	} catch (e) {
		console.debug?.(e);
	}
	if (!c) {
		let n = await ae(L.CONFIG);
		if (!n.ok) {
			e.style.background = "var(--mjr-status-error, #f44336)", uh(i, "error"), t.textContent = I("status.errorGetConfig"), s();
			return;
		}
		c = { output_directory: n.data.output_directory };
	}
	let l = a === "all" ? I("scope.all", "Inputs + Outputs") : a === "input" ? I("scope.input", "Inputs") : a === "custom" ? I("scope.custom", "Custom") : a === "workflow" ? I("scope.workflow", "Workflow") : I("scope.output", "Outputs"), u = "";
	if (a === "input") u = c?.input_directory ? ` (${c.input_directory})` : "";
	else if (a === "custom") {
		let e = Array.isArray(c?.custom_roots) ? c.custom_roots : [], t = o ? e.find((e) => e?.id === o) : null;
		u = t?.path ? ` (${t.path})` : "";
	} else a === "output" && (u = c?.output_directory ? ` (${c.output_directory})` : "");
	e.style.background = "var(--mjr-status-info, #64B5F6)", uh(i, "info"), lh(t, I("status.scanningScope", `Scanning ${l}${u}...`, {
		scope: l,
		detail: u
	}), I("status.scanningHint", "This may take a while"));
	let d = {
		scope: a,
		recursive: !0,
		incremental: !0,
		fast: !!(Mt()?.scan?.fastMode ?? !0),
		background_metadata: !0
	};
	if (a === "custom") {
		if (!o) {
			e.style.background = "var(--mjr-status-error, #f44336)", uh(i, "error"), t.textContent = I("status.selectCustomFolder"), s();
			return;
		}
		d.custom_root_id = o;
	}
	let f;
	try {
		f = await it(L.SCAN, d);
	} finally {
		s();
	}
	if (f?.ok) {
		let r = f.data;
		e.style.background = "var(--mjr-status-success, #4CAF50)", uh(i, "success"), lh(t, I("toast.scanComplete"), I("status.scanStats", `Added: ${r.added || 0}  -  Updated: ${r.updated || 0}  -  Skipped: ${r.skipped || 0}`, {
			added: r.added || 0,
			updated: r.updated || 0,
			skipped: r.skipped || 0
		})), mh("scan-complete", { stats: {
			added: r.added || 0,
			updated: r.updated || 0,
			skipped: r.skipped || 0
		} }), setTimeout(() => {
			Th(e, t, n);
		}, 2e3);
	} else e.style.background = "var(--mjr-status-error, #f44336)", uh(i, "error"), oh(t, [I("toast.scanFailed") + `: ${f?.error || "Unknown error"}`]), setTimeout(() => {
		Th(e, t, n);
	}, 3e3);
}
function vh(e, t, n) {
	let r = document.createElement("span");
	return r.style.cssText = "\n        display: inline-flex;\n        align-items: center;\n        gap: 4px;\n        padding: 2px 6px;\n        border-radius: 999px;\n        background: rgba(255, 255, 255, 0.05);\n        border: 1px solid rgba(255, 255, 255, 0.1);\n    ", r.textContent = `${t ? "OK" : "ERR"} ${e}`, r.title = t ? I("status.toolAvailable", `${e} available`, { tool: e }) : n || I("status.toolUnavailable", `${e} unavailable`, { tool: e }), r.style.opacity = t ? "1" : "0.75", r;
}
function yh(e, t = {}, n = {}) {
	if (!e) return;
	if (e.replaceChildren(), !t || Object.keys(t).length === 0) {
		e.textContent = I("status.discoveringTools");
		return;
	}
	let r = document.createElement("div");
	r.style.display = "flex", r.style.flexWrap = "wrap", r.style.gap = "10px", r.style.alignItems = "flex-start", Zm.forEach(({ key: e, labelKey: i, hintKey: a }) => {
		let o = !!t[e], s = n[e], c = I(i, e), l = I(a, "");
		r.appendChild(xh({
			label: c,
			hint: l
		}, o, s));
	}), e.appendChild(r);
}
function bh(e, t = null, n = {}) {
	if (!e) return;
	let r = e.parentElement;
	if (!r) return;
	let i = r.querySelector("#mjr-tools-status");
	if (!i) return;
	let a = n && Object.keys(n).length > 0;
	i.textContent = !t && !a ? I("status.toolStatusChecking", "Tool status: checking...") : Zm.map(({ key: e, labelKey: r }) => {
		let i = I(r, e), a = t && e in t ? t[e] : void 0, o = e in n ? n[e] : void 0, s = a === void 0 ? o : a, c = s == null ? I("status.unknown", "unknown") : s ? I("status.available", "available") : I("status.missing", "missing"), l = t?.versions?.[e];
		return l ? `${i}: ${c} - ${l}` : `${i}: ${c}`;
	}).join("  |  ");
}
function xh({ label: e, hint: t }, n, r) {
	let i = document.createElement("div");
	i.style.cssText = "\n        display: flex;\n        flex-direction: column;\n        gap: 3px;\n        padding: 6px 8px;\n        border-radius: 8px;\n        background: rgba(255, 255, 255, 0.03);\n        border: 1px solid rgba(255, 255, 255, 0.08);\n        min-width: 170px;\n    ";
	let a = vh(e, n, t);
	a.style.fontWeight = "500", i.appendChild(a);
	let o = document.createElement("span");
	return o.style.fontSize = "10px", o.style.opacity = "0.7", o.style.wordBreak = "break-all", o.textContent = I("status.path", "Path") + `: ${r || I("status.pathAuto", "auto / not configured")}`, i.appendChild(o), i;
}
function Sh(e, t) {
	let n = e.querySelector("#mjr-status-body"), r = e.querySelector("#mjr-status-title-indicator");
	n && r && (t ? (n.style.display = "none", r.textContent = ">") : (n.style.display = "", r.textContent = "v"));
}
function Ch(e, t) {
	let n = !!e?.database?.available, r = t?.diagnostics || {}, i = !!r?.malformed, a = !!r?.locked;
	return !n || i ? I("status.dbHealthError", "DB health: error") : a ? I("status.dbHealthLocked", "DB health: locked") : I("status.dbHealthOk", "DB health: ok");
}
function wh(e, t) {
	let n = Number(e?.total_assets || 0), r = e?.last_index_end, i = e?.last_scan_end, a = t === "all" ? I("scope.all", "Inputs + Outputs") : t === "input" ? I("scope.input", "Inputs") : t === "custom" ? I("scope.custom", "Custom") : t === "workflow" ? I("scope.workflow", "Workflow") : I("scope.output", "Outputs");
	return !Number.isFinite(n) || n <= 0 ? `${I("status.indexHealthEmpty", "Index health: empty")} (${a})` : !r && !i ? `${I("status.indexHealthPartial", "Index health: partial")} (${a})` : `${I("status.indexHealthOk", "Index health: ok")} (${a})`;
}
async function Th(t, n, r = null, i = null, a = null, o = {}) {
	let s = n?.closest?.("#mjr-status-body")?.parentElement || n?.closest?.("div"), c = o?.signal || null, l = !!o?.force;
	try {
		if (!t?.isConnected || !n?.isConnected) return null;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (!l && Qm) return null;
	} catch (e) {
		console.debug?.(e);
	}
	a && typeof a == "object" && (a.lastCode = null, a.lastStatus = null);
	let u = String(i?.scope || "output").toLowerCase(), d = u === "workflow" ? "all" : u, f = i?.customRootId || i?.custom_root_id || i?.root_id || null, p = u === "custom" && !f, m = p ? `${L.HEALTH_COUNTERS}?scope=all` : d === "custom" ? `${L.HEALTH_COUNTERS}?scope=custom&custom_root_id=${encodeURIComponent(String(f || ""))}` : `${L.HEALTH_COUNTERS}?scope=${encodeURIComponent(d || "output")}`, h = !!o?.lightweight, g = !(!l && a && typeof a == "object" && Number(a._scanAuxBackoffUntil || 0) > Date.now()) && (l || !h || !(a && typeof a == "object" && a._auxCached)), _, v, y, b = null;
	if (g) {
		let [t, n, r] = await Promise.all([
			ae(m, c ? { signal: c } : void 0),
			ae(L.HEALTH, c ? { signal: c } : void 0),
			ae(L.HEALTH_DB, c ? { signal: c } : void 0)
		]);
		_ = t, v = n, y = r;
		try {
			let t = await e(c ? { signal: c } : void 0);
			t?.ok && (b = t.data);
		} catch (e) {
			console.debug?.(e);
		}
		a && typeof a == "object" && (a._auxCached = !0, a._healthCache = v, a._dbDiagCache = y, a._toolsCache = b);
	} else _ = await ae(m, c ? { signal: c } : void 0), v = a?._healthCache || null, y = a?._dbDiagCache || null, b = a?._toolsCache || null;
	try {
		if (c?.aborted) return null;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (!t?.isConnected || !n?.isConnected) return null;
	} catch (e) {
		console.debug?.(e);
	}
	if (a && typeof a == "object" && (a.lastCode = _?.code || null, a.lastStatus = typeof _?.status == "number" ? _.status : null), _.ok) {
		let e = _.data;
		a && typeof a == "object" && (a._scanAuxBackoffUntil = e?.scan_active ? Date.now() + 3e4 : 0);
		let i = e.total_assets || 0, o = e.with_workflows - 0, l = e.with_generation_data - 0, d = Math.max(0, Number(o || 0) || 0), m = e.last_scan_end, h = m ? new Date(m).toLocaleString() : "N/A", g = e.tool_availability || {}, x = e.tool_paths || {}, S = I("status.dbSize", "Database size: {size}", { size: ah(e.db_size_bytes || 0) }), C = v?.ok && v?.data && v.data.vector || {}, w = C?.enabled !== !1, T = !!C?.loaded, E = !!C?.degraded, D = String(C?.last_error || "").trim(), O = w ? E ? `AI vector: degraded${D ? ` (${D})` : ""}` : T ? "AI vector: loaded" : "AI vector: initializing" : "AI vector: disabled", k = Ch(v?.data || null, y?.data || null), A = wh(e, p ? "all" : u), j = !!(v?.ok && v?.data?.database?.available), M = y?.ok && y?.data?.diagnostics || {}, N = !!M?.malformed, ee = !!M?.locked, te = !!M?.maintenance_active;
		ih(te);
		let ne = Math.max(0, Number(e?.enrichment_queue_length || 0) || 0), P = Gt().active || ne > 0;
		wn(P, ne);
		let re = Number(i) > 0, ie = !!(e?.last_index_end || e?.last_scan_end), ae = re && ie, F = "success";
		te || P ? F = "info" : !j || N ? F = "error" : (ee || !ae || E) && (F = "warning");
		let oe = u === "workflow", se = p && F !== "error" ? "browser" : oe && F !== "error" ? "workflow" : F, ce = e.watcher;
		try {
			if (!ce || typeof ce.enabled != "boolean") {
				let t = await Re(c ? { signal: c } : void 0);
				t?.ok && t.data && (ce = {
					enabled: !!t.data.enabled,
					scope: e?.watcher?.scope || u,
					custom_root_id: f || null
				});
			}
		} catch (e) {
			console.debug?.(e);
		}
		let le = oe ? I("status.watcher.disabledScoped", "Watcher: disabled ({scope})", { scope: I("scope.workflow", "Workflow") }) : p ? I("status.watcher.disabledScoped", "Watcher: disabled ({scope})", { scope: I("scope.customBrowser", "Browser") }) : fh(ce, u), ue = P ? I("status.enrichmentQueue", "Metadata enrichment queue: {count}", { count: ne }) : I("status.enrichmentIdle", "Metadata enrichment: idle");
		yh(r, g, x), bh(r, b, g);
		let de = u === "all" ? I("scope.allFull", "All (Inputs + Outputs)") : u === "input" ? I("scope.input", "Inputs") : u === "custom" ? I("scope.customBrowser", "Browser") : u === "workflow" ? I("scope.workflow", "Workflow") : I("scope.output", "Outputs");
		return F === "error" ? (t.style.background = "var(--mjr-status-error, #f44336)", uh(s, "error"), lh(n, I("status.dbCorrupted", "Database appears corrupted or unavailable."), [
			k,
			A,
			S,
			le
		].filter(Boolean).join("  |  ")), e) : p ? (t.style.background = "var(--mjr-status-browser, #26A69A)", uh(s, "browser"), lh(n, I("status.ready", "Ready"), [I("status.browserMetricsHidden", "Browser mode: global DB/index metrics hidden"), le].filter(Boolean).join("  |  ")), e) : oe ? (t.style.background = "#d481c3", uh(s, se), oh(n, [
			I("status.workflowsIndexed", `${d.toLocaleString()} workflows indexed (${de})`, {
				count: d.toLocaleString(),
				scope: de
			}),
			I("status.assetsCountReference", `Asset records in DB: ${i.toLocaleString()}`, { count: i.toLocaleString() }),
			ue,
			O,
			k,
			A,
			S,
			le
		], I("status.lastScan", `Last scan: ${h}`, { date: h })), e) : (i === 0 ? (t.style.background = se === "browser" ? "var(--mjr-status-browser, #26A69A)" : F === "info" ? "var(--mjr-status-info, #64B5F6)" : F === "warning" ? "var(--mjr-status-warning, #FFA726)" : "var(--mjr-status-success, #4CAF50)", uh(s, se), lh(n, I("status.noAssets", `No assets indexed yet (${de})`, { scope: de }), [
			I("status.clickToScan", "Click the dot to start a scan"),
			O,
			k,
			A,
			S,
			le
		].filter(Boolean).join("  |  "))) : (t.style.background = se === "browser" ? "var(--mjr-status-browser, #26A69A)" : F === "info" ? "var(--mjr-status-info, #64B5F6)" : F === "warning" ? "var(--mjr-status-warning, #FFA726)" : "var(--mjr-status-success, #4CAF50)", uh(s, se), oh(n, [
			I("status.assetsIndexed", `${i.toLocaleString()} assets indexed (${de})`, {
				count: i.toLocaleString(),
				scope: de
			}),
			jh(e),
			I("status.withWorkflows", `With workflows: ${o}  -  Generation data: ${l}`, {
				workflows: o,
				gendata: l
			}),
			ue,
			O,
			k,
			A,
			S,
			le
		], I("status.lastScan", `Last scan: ${h}`, { date: h })), sh(n, ch(e, {
			totalAssets: i,
			withWorkflows: o,
			withGenerationData: l
		}))), e);
	}
	if (yh(r, {}, {}), bh(r, b), t.style.background = "var(--mjr-status-error, #f44336)", uh(s, "error"), _?.code === "INVALID_RESPONSE" && _?.status === 404) lh(n, I("status.apiNotFound", "Majoor API endpoints not found (404)"), I("status.apiNotFoundHint", "Backend routes are not loaded. Restart ComfyUI and check the terminal for Majoor import errors."));
	else {
		let e = String(_?.error || "").toLowerCase();
		e.includes("malform") || e.includes("corrupt") || e.includes("disk image") ? (lh(n, I("status.dbCorrupted"), I("status.dbCorruptedHint")), globalThis._mjrCorruptToastShown || (globalThis._mjrCorruptToastShown = !0, j(I("toast.resetFailedCorrupt"), "error", 8e3))) : oh(n, [_.error || I("status.errorChecking", "Error checking status")]);
	}
	if (_.code === "SERVICE_UNAVAILABLE") {
		let e = Eh(t, n, r, i);
		n.appendChild(document.createElement("br")), n.appendChild(e);
	}
	return null;
}
function Eh(e, t, n = null, r = null) {
	let i = document.createElement("button");
	return i.textContent = I("btn.retryServices"), i.style.cssText = "\n        padding: 4px 10px;\n        margin-top: 6px;\n        font-size: 11px;\n        border-radius: 4px;\n        border: 1px solid rgba(255,255,255,0.3);\n        background: transparent;\n        color: white;\n        cursor: pointer;\n    ", i.onclick = async () => {
		i.disabled = !0, i.textContent = I("btn.retrying");
		let a = await it(L.RETRY_SERVICES, {});
		i.disabled = !1, i.textContent = I("btn.retryServices"), a.ok ? Th(e, t, n, r) : (oh(t, [a.error || I("status.retryFailed", "Retry failed")]), t.appendChild(document.createElement("br")), t.appendChild(i));
	}, i;
}
function Dh() {
	try {
		let e = localStorage?.getItem?.(th);
		if (!e) return null;
		let t = JSON.parse(e);
		return t && typeof t == "object" ? t : null;
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function Oh(e) {
	try {
		if (!e || typeof e != "object") return;
		localStorage?.setItem?.(th, JSON.stringify(e));
	} catch (e) {
		console.debug?.(e);
	}
}
function kh(e) {
	let t = [], n = (e, r = 0) => {
		if (!(!e || r > 2)) {
			if (typeof e == "number" && Number.isFinite(e)) t.push(e);
			else if (Array.isArray(e)) for (let t of e) n(t, r + 1);
			else if (typeof e == "object") for (let [t, i] of Object.entries(e)) {
				let e = String(t || "").toLowerCase();
				(e.includes("queue") || e.includes("progress") || e.includes("pending") || e.includes("running") || e.includes("active") || e.includes("scan") || e.includes("index")) && n(i, r + 1);
			}
		}
	};
	return n(e, 0), t;
}
function Ah(e) {
	if (!e || typeof e != "object") return !1;
	if (Qm) return !0;
	try {
		if (Gt()?.active) return !0;
	} catch (e) {
		console.debug?.(e);
	}
	return kh(e).some((e) => Number(e) > 0);
}
function jh(e) {
	let t = [];
	e.images && t.push(`Images: ${e.images}`), e.videos && t.push(`Videos: ${e.videos}`), e.audio && t.push(`Audio: ${e.audio}`);
	let n = e.model3d || e.by_kind?.model3d || 0;
	return n && t.push(`3D: ${n}`), t.length ? t.join("  -  ") : "Images: 0  -  Videos: 0";
}
function Mh(e) {
	if (!e || typeof e != "object") return "";
	let t = (e) => e == null ? null : typeof e == "number" ? Number.isFinite(e) ? e : null : typeof e == "boolean" || typeof e == "string" ? e : null;
	return JSON.stringify({
		total_assets: t(e.total_assets),
		last_scan_end: t(e.last_scan_end),
		last_index_end: t(e.last_index_end),
		enrichment_queue_length: t(e.enrichment_queue_length),
		images: t(e.images),
		videos: t(e.videos),
		audio: t(e.audio),
		model3d: t(e.model3d ?? e.by_kind?.model3d),
		watcher: {
			enabled: t(e?.watcher?.enabled),
			scope: t(e?.watcher?.scope)
		}
	});
}
function Nh(e, t, n) {
	let r = Dh();
	if (!r) return !1;
	try {
		yh(n, r.tool_availability || {}, r.tool_paths || {});
	} catch (e) {
		console.debug?.(e);
	}
	try {
		return e.style.background = "var(--mjr-status-info, #64B5F6)", lh(t, I("status.cached", "Last known status"), I("status.checking", "Checking status...")), !0;
	} catch (e) {
		return console.debug?.(e), !1;
	}
}
function Ph(e, t, n) {
	let r = Mh(t), i = r && r !== String(n?.lastSignature || ""), a = Ah(t), o = e || nh.ACTIVE, s = Number(n?.cooldownStablePolls || 0) || 0;
	return a || i ? (o = nh.ACTIVE, s = 0) : o === nh.ACTIVE ? (o = nh.COOLDOWN, s = 0) : o === nh.COOLDOWN ? (s += 1, s >= 3 && (o = nh.IDLE, s = 0)) : (o = i ? nh.ACTIVE : nh.IDLE, s = 0), {
		nextState: o,
		signature: r,
		hasChange: i,
		hasActiveWork: a,
		cooldownStablePolls: s
	};
}
function Fh(e, t, n, r = null, i = null, a = null) {
	let o = "__MJR_STATUS_POLL_DISPOSE__", s = {
		lastCode: null,
		lastStatus: null,
		_pollTick: 0,
		_auxCached: !1
	}, c = {
		mode: nh.ACTIVE,
		cooldownStablePolls: 0,
		lastSignature: ""
	}, l = typeof AbortController < "u" ? new AbortController() : null, u = async () => {
		try {
			if (l?.signal?.aborted) return null;
		} catch (e) {
			console.debug?.(e);
		}
		s._pollTick = Number(s._pollTick || 0) + 1;
		let n = s._pollTick > 1 && s._pollTick % 4 != 0, o = await Th(e, t, r, typeof a == "function" ? a() : null, s, {
			signal: l?.signal || null,
			lightweight: n,
			force: !!Qm || s._pollTick <= 1
		});
		if (o && typeof o == "object") {
			Oh(o);
			let e = Ph(c.mode, o, c);
			c.mode = e.nextState, c.lastSignature = e.signature, c.cooldownStablePolls = e.cooldownStablePolls;
		}
		if (o && typeof i == "function") try {
			await i(o);
		} catch (e) {
			console.debug?.(e);
		}
		return o;
	};
	Nh(e, t, r), u();
	try {
		n._mjrStatusPollDispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let e = window?.[o];
		typeof e == "function" && e();
	} catch (e) {
		console.debug?.(e);
	}
	let d = null, f = 0, p = !1, m = () => {
		try {
			let e = typeof document < "u" && !!document.hidden, t = typeof document < "u" && typeof document.hasFocus == "function" && !document.hasFocus();
			if (e || t) return 4;
		} catch (e) {
			console.debug?.(e);
		}
		return 1;
	}, h = () => {
		let e = rh[c.mode] || Math.max(250, Number(z.STATUS_POLL_INTERVAL) || 2e3), t = p ? Math.max(3e4, e) : f > 0 ? Math.min(6e4, Math.round(e * Math.min(8, 1 + f))) : e, r = Math.min(12e4, Math.round(t * m()));
		d = setTimeout(async () => {
			try {
				if (l?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			let e = await u();
			if (p = s.lastCode === "INVALID_RESPONSE" && s.lastStatus === 404, e ? f = 0 : p ? f = Math.min(999, f + 1) : (f = Math.min(999, f + 1), c.mode = nh.ACTIVE, c.cooldownStablePolls = 0), p && f >= 3) try {
				n._mjrStatusPollDispose?.();
			} catch (e) {
				console.debug?.(e);
			}
			else h();
		}, r);
	};
	n._mjrStatusPollDispose = () => {
		try {
			l?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		d && clearTimeout(d), d = null;
	};
	try {
		window[o] = n._mjrStatusPollDispose;
	} catch (e) {
		console.debug?.(e);
	}
	h();
	for (let i of n.querySelectorAll("#mjr-status-dot, #mjr-status-scan")) i.onclick = (n) => {
		n.stopPropagation(), _h(e, t, r, typeof a == "function" ? a() : null);
	}, i.title = I("btn.scan", "Scan");
}
// ui/vue/composables/useActiveAsset.ts
var Ih = mr(null), Lh = mr(null);
function Rh() {
	return {
		activeAsset: Ih,
		onUpdateCallback: Lh
	};
}
function zh(e, t) {
	Lh.value = typeof t == "function" ? t : null, Ih.value = e ?? null;
}
function Bh() {
	Ih.value = null, Lh.value = null;
}
function Vh(e, t) {
	if (Ih.value && e) {
		Ih.value = {
			...Ih.value,
			...e
		};
		try {
			let e = t ?? Lh.value;
			typeof e == "function" && e(Ih.value);
		} catch {}
	}
}
// ui/components/sidebar/SidebarView.ts
var Hh = 360, Uh = 240, Wh = 640;
function Gh() {
	try {
		let e = Mt(), t = Number(e?.sidebar?.widthPx);
		return Number.isFinite(t) ? Math.max(Uh, Math.min(Wh, Math.round(t))) : Hh;
	} catch {
		return Hh;
	}
}
function Kh(e, t) {
	if (!e) return;
	let n = String(e?.dataset?.position || "right").toLowerCase() === "left", r = "var(--mjr-border, rgba(255,255,255,0.12))";
	if (t) {
		let t = `${Gh()}px`;
		e.style.flex = `0 0 ${t}`, e.style.width = t, e.style.maxWidth = t, e.style.minWidth = "0", e.style.overflow = "hidden", e.style.borderLeft = n ? "none" : `1px solid ${r}`, e.style.borderRight = n ? `1px solid ${r}` : "none";
	} else e.style.flex = "0 0 0px", e.style.width = "0", e.style.maxWidth = "0", e.style.minWidth = "0", e.style.overflow = "hidden", e.style.borderLeft = "none", e.style.borderRight = "none";
}
function qh(e) {
	if (e == null) return !1;
	let t = e;
	if (typeof e == "string") {
		let n = e.trim();
		if (!n || n === "{}" || n === "null") return !1;
		try {
			t = JSON.parse(n);
		} catch {
			return !1;
		}
	}
	if (typeof t == "object") try {
		return t.geninfo || t.prompt || t.positive_prompt || t.parameters ? !0 : t.metadata_raw && typeof t.metadata_raw == "object" ? !!(t.metadata_raw.geninfo || t.metadata_raw.prompt || t.metadata_raw.positive_prompt || t.metadata_raw.parameters) : !1;
	} catch {
		return !1;
	}
	return !1;
}
function Jh(e) {
	return e ? !!(e.geninfo || e.prompt || qh(e.metadata_raw)) : !1;
}
async function Yh(e, t, n) {
	if (!e || !t) return;
	let r = String(t?.kind || "").toLowerCase() === "folder";
	try {
		e._closeTimer &&= (clearTimeout(e._closeTimer), null);
	} catch (e) {
		console.debug?.(e);
	}
	let i = e._requestSeq = (e._requestSeq || 0) + 1;
	e._currentFetchAbortController?.abort?.(), e._currentFetchAbortController = null, e.classList.add("is-open"), Kh(e, !0), e._currentAsset = t, e._currentFullAsset = t, e._ratingTagsSection = null, zh(t, n);
	let a = () => {
		e._currentFetchAbortController?.abort?.();
		let t = typeof AbortController < "u" ? new AbortController() : null;
		return e._currentFetchAbortController = t, t?.signal ? { signal: t.signal } : {};
	}, o = (r = {}) => {
		e._requestSeq === i && e._currentAsset === t && (e._currentFullAsset = {
			...e._currentFullAsset ?? t,
			...r
		}, Vh(r, n));
	};
	(async () => {
		if (e._requestSeq !== i || e._currentAsset !== t) return;
		let n = a(), s = n.signal;
		if (r) {
			try {
				let e = String(t?.filepath || t?.subfolder || "").trim(), r = String(t?.root_id || t?.rootId || "").trim(), i = r ? String(t?.subfolder || "").trim() : "", a = await Ze({
					filepath: e,
					root_id: r,
					subfolder: i
				}, n);
				!s?.aborted && a?.ok && a.data && o({ folder_info: a.data });
			} catch (e) {
				s?.aborted || console.warn("Failed to load folder details:", e);
			} finally {
				s?.aborted || (e._currentFetchAbortController = null);
			}
			return;
		}
		let c = () => e._currentFullAsset ?? t;
		try {
			if (t.id && !Jh(c())) {
				let e = await ze(t.id, n);
				if (s?.aborted) return;
				e?.ok && e.data && o(e.data);
			}
		} catch (e) {
			s?.aborted || console.warn("Failed to load full asset metadata:", e);
		}
		if (!s?.aborted) {
			if (!Jh(c())) {
				let e = String(c()?.filename || "").trim(), t = String(c()?.type || "output").trim().toLowerCase(), r = String(c()?.subfolder || "").trim(), i = String(c()?.root_id || c()?.rootId || "").trim();
				if (e) try {
					let a = await je({
						type: t,
						filename: e,
						subfolder: r,
						root_id: i
					}, n);
					if (s?.aborted) return;
					if (a?.ok && a.data) {
						let e = a.data;
						o({
							prompt: c().prompt ?? e.prompt,
							workflow: c().workflow ?? e.workflow,
							geninfo: c().geninfo ?? e.geninfo,
							exif: c().exif ?? e.exif,
							ffprobe: c().ffprobe ?? e.ffprobe,
							metadata_raw: c().metadata_raw ?? e
						});
					}
				} catch (e) {
					s?.aborted || console.warn("Failed to load scoped metadata:", e);
				}
			}
			s?.aborted || (e._currentFetchAbortController = null);
		}
	})();
}
function Xh(e) {
	if (e) {
		e._requestSeq = (e._requestSeq || 0) + 1, e.classList.remove("is-open"), Kh(e, !1), e._currentAsset = null, e._currentFullAsset = null, e._currentFetchAbortController?.abort?.(), e._currentFetchAbortController = null, Bh();
		try {
			e.dispatchEvent?.(new CustomEvent("mjr:sidebar-closed", { bubbles: !0 }));
		} catch (e) {
			console.debug?.(e);
		}
	}
}
// ui/stores/usePanelStore.ts
var Zh = "mjr_panel_state", Qh = /* @__PURE__ */ new Set([
	"output",
	"input",
	"all",
	"custom",
	"workflow"
]);
function $h(e, t = !1) {
	if (typeof e == "boolean") return e;
	if (typeof e == "string") {
		let t = e.trim().toLowerCase();
		if ([
			"1",
			"true",
			"yes",
			"on"
		].includes(t)) return !0;
		if ([
			"0",
			"false",
			"no",
			"off"
		].includes(t)) return !1;
	}
	return !!t;
}
function eg(e, t = 0) {
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
function tg(e, t = "") {
	return e == null ? t : String(e);
}
function ng(e, t = 0, n = Infinity) {
	return Math.max(t, Math.min(n, Math.floor(eg(e, t))));
}
function rg(e) {
	let t = tg(e || "output").toLowerCase(), n = t === "outputs" ? "output" : t === "inputs" ? "input" : t;
	return Qh.has(n) ? n : "output";
}
function ig(e) {
	if (!e || typeof e != "object") return {};
	let t = e;
	return {
		scope: rg(t.scope),
		customRootId: tg(t.customRootId),
		customRootLabel: tg(t.customRootLabel),
		currentFolderRelativePath: tg(t.currentFolderRelativePath || t.subfolder),
		collectionId: tg(t.collectionId),
		collectionName: tg(t.collectionName),
		kindFilter: tg(t.kindFilter),
		dateRangeFilter: tg(t.dateRangeFilter),
		dateExactFilter: tg(t.dateExactFilter),
		workflowOnly: $h(t.workflowOnly, !1),
		minRating: ng(t.minRating, 0, 5),
		minSizeMB: Math.max(0, eg(t.minSizeMB, 0)),
		maxSizeMB: Math.max(0, eg(t.maxSizeMB, 0)),
		resolutionCompare: t.resolutionCompare === "lte" ? "lte" : "gte",
		minWidth: ng(t.minWidth),
		minHeight: ng(t.minHeight),
		maxWidth: ng(t.maxWidth),
		maxHeight: ng(t.maxHeight),
		workflowType: tg(t.workflowType),
		workflowId: tg(t.workflowId || t.workflow_id),
		workflowModelFilter: tg(t.workflowModelFilter || t.workflowModel || t.workflow_model),
		workflowRunsOnFilter: tg(t.workflowRunsOnFilter || t.workflowRunsOn || t.runs_on),
		sort: tg(t.sort || "mtime_desc"),
		searchQuery: tg(t.searchQuery),
		metadataSearchMode: String(t.metadataSearchMode || "AND").toUpperCase() === "OR" ? "OR" : "AND",
		scrollTop: ng(t.scrollTop),
		activeAssetId: tg(t.activeAssetId),
		selectedAssetIds: Array.isArray(t.selectedAssetIds) ? t.selectedAssetIds.map((e) => tg(e).trim()).filter(Boolean).slice(0, 5e3) : [],
		sidebarOpen: $h(t.sidebarOpen, !1)
	};
}
function ag() {
	try {
		let e = localStorage.getItem(Zh);
		if (e) return ig(JSON.parse(e));
	} catch {}
	return {};
}
function og(e) {
	try {
		let t = { ...e };
		delete t.lastGridCount, delete t.lastGridTotal, delete t.viewScope, delete t.similarResults, delete t.similarTitle, delete t.similarSourceAssetId, localStorage.setItem(Zh, JSON.stringify(t));
	} catch {}
}
var sg = kr("mjr-panel", () => {
	let e = ag(), t = Q(e.scope || "output"), n = Q(e.customRootId || ""), r = Q(e.customRootLabel || ""), i = Q(e.currentFolderRelativePath || ""), a = Q(e.collectionId || ""), o = Q(e.collectionName || ""), s = Q(e.kindFilter || ""), c = Q(e.dateRangeFilter || ""), l = Q(e.dateExactFilter || ""), u = Q(e.workflowOnly || !1), d = Q(e.minRating || 0), f = Q(e.minSizeMB || 0), p = Q(e.maxSizeMB || 0), m = Q(e.resolutionCompare || "gte"), h = Q(e.minWidth || 0), g = Q(e.minHeight || 0), _ = Q(e.maxWidth || 0), v = Q(e.maxHeight || 0), y = Q(e.workflowType || ""), b = Q(e.workflowId || ""), x = Q(e.workflowModelFilter || ""), S = Q(e.workflowRunsOnFilter || ""), C = Q(e.sort || "mtime_desc"), w = Q(e.searchQuery || ""), T = Q(e.metadataSearchMode || "AND"), E = Q(e.scrollTop || 0), D = Q(e.activeAssetId || ""), O = Q(e.selectedAssetIds || []), k = Q(e.sidebarOpen || !1), A = Q(0), j = Q(0), M = Q(""), N = Q([]), ee = Q(""), te = Q(""), ne = null;
	or([
		t,
		n,
		r,
		i,
		a,
		o,
		s,
		c,
		l,
		u,
		d,
		f,
		p,
		m,
		h,
		g,
		_,
		v,
		y,
		b,
		x,
		S,
		C,
		w,
		T,
		E,
		D,
		O,
		k
	], () => {
		ne && clearTimeout(ne), ne = setTimeout(() => {
			ne = null, og({
				scope: t.value,
				customRootId: n.value,
				customRootLabel: r.value,
				currentFolderRelativePath: i.value,
				collectionId: a.value,
				collectionName: o.value,
				kindFilter: s.value,
				dateRangeFilter: c.value,
				dateExactFilter: l.value,
				workflowOnly: u.value,
				minRating: d.value,
				minSizeMB: f.value,
				maxSizeMB: p.value,
				resolutionCompare: m.value,
				minWidth: h.value,
				minHeight: g.value,
				maxWidth: _.value,
				maxHeight: v.value,
				workflowType: y.value,
				workflowId: b.value,
				workflowModelFilter: x.value,
				workflowRunsOnFilter: S.value,
				sort: C.value,
				searchQuery: w.value,
				metadataSearchMode: T.value,
				scrollTop: E.value,
				activeAssetId: D.value,
				selectedAssetIds: O.value,
				sidebarOpen: k.value
			});
		}, 750);
	}, { deep: !0 });
	let P = (e) => {
		if (e.key === Zh && e.newValue) try {
			let n = ig(JSON.parse(e.newValue));
			n.scope !== void 0 && (t.value = n.scope), n.customRootLabel !== void 0 && (r.value = n.customRootLabel), n.searchQuery !== void 0 && (w.value = n.searchQuery), n.metadataSearchMode !== void 0 && (T.value = n.metadataSearchMode), n.sort !== void 0 && (C.value = n.sort), n.sidebarOpen !== void 0 && (k.value = n.sidebarOpen);
		} catch {}
	};
	try {
		window.addEventListener("storage", P);
	} catch {}
	cr(() => {
		try {
			window.removeEventListener("storage", P);
		} catch {}
	});
	function re() {
		s.value = "", c.value = "", l.value = "", u.value = !1, d.value = 0, f.value = 0, p.value = 0, m.value = "gte", h.value = 0, g.value = 0, _.value = 0, v.value = 0, y.value = "", b.value = "", x.value = "", S.value = "", w.value = "";
	}
	function ie() {
		O.value = [], D.value = "";
	}
	function F(e, t = "") {
		O.value = Array.isArray(e) ? e.map(String).filter(Boolean) : [], D.value = t || O.value[0] || "";
	}
	function oe(e, s = {}) {
		t.value = e, i.value = s.folder || "", a.value = s.collectionId || "", o.value = s.collectionName || "", n.value = s.customRootId || "", r.value = s.customRootLabel || "", M.value = "", N.value = [], ee.value = "", te.value = "", ie();
	}
	async function se() {
		let e = String(n.value || "").trim();
		if (e) try {
			let a = await ae("/mjr/am/custom-roots"), o = (Array.isArray(a?.data) ? a.data : []).find((t) => String(t?.id || "") === e);
			if (!o) {
				n.value = "", r.value = "", t.value === "custom" && (t.value = "output", i.value = "");
				return;
			}
			let s = String(o.label || "").trim();
			s && s !== r.value && (r.value = s);
		} catch {}
	}
	return {
		scope: t,
		customRootId: n,
		customRootLabel: r,
		currentFolderRelativePath: i,
		collectionId: a,
		collectionName: o,
		kindFilter: s,
		dateRangeFilter: c,
		dateExactFilter: l,
		workflowOnly: u,
		minRating: d,
		minSizeMB: f,
		maxSizeMB: p,
		resolutionCompare: m,
		minWidth: h,
		minHeight: g,
		maxWidth: _,
		maxHeight: v,
		workflowType: y,
		workflowId: b,
		workflowModelFilter: x,
		workflowRunsOnFilter: S,
		sort: C,
		searchQuery: w,
		metadataSearchMode: T,
		scrollTop: E,
		activeAssetId: D,
		selectedAssetIds: O,
		sidebarOpen: k,
		lastGridCount: A,
		lastGridTotal: j,
		viewScope: M,
		similarResults: N,
		similarTitle: ee,
		similarSourceAssetId: te,
		resetFilters: re,
		clearSelection: ie,
		setSelection: F,
		navigateToScope: oe,
		validatePersistedCustomRoot: se
	};
});
// ui/stores/getOptionalPanelStore.ts
function cg() {
	try {
		return Ar() ? sg() : null;
	} catch {
		return null;
	}
}
// ui/stores/panelStateBridge.ts
function lg(e, t = []) {
	let n = cg();
	return {
		panelStore: n,
		hydrateStoreFromLegacy: () => {},
		read: (e, t = "") => {
			try {
				if (n && e in n) {
					let t = n[e];
					if (t !== void 0) return t;
				}
			} catch (e) {
				console.debug?.(e);
			}
			return t;
		},
		write: (e, t) => {
			try {
				n && e in n && (n[e] = t);
			} catch (e) {
				console.debug?.(e);
			}
		},
		controllerState: () => n,
		isPiniaOnly: !0
	};
}
// ui/features/panel/messages/messageCenter.ts
var ug = "mjr_panel_messages_v1", dg = "mjr_panel_messages_last_read_v1", fg = "mjr_panel_messages_dismissed_builtin_ids_v1", pg = 120, mg = "/mjr/am/user-guide", hg = /* @__PURE__ */ new Set([
	"info",
	"success",
	"warning",
	"error"
]), gg = "mjr:panel-messages-changed", _g = !1, vg = [], yg = Object.freeze([
	{
		id: "whats-new-2026-12-28-version-2-6-1-removed-features",
		title: "New Version 2.6.1 - Some features were removed",
		titleKey: "msg.whatsNew.title.version261",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "warning",
		createdAt: Date.parse("2026-12-28T09:00:00Z"),
		body: "The Comfy Registry flagged earlier versions under its security policy, so version 2.6.1 removes some features. Removed: (1) Open in folder and Show in Explorer - use Copy folder path (Ctrl+Shift+E) instead; (2) browsing the whole computer from the Custom tab - add the folders you need; (3) adding a whole drive, a system folder or a complete home folder - choose a folder inside it; (4) choosing folders from another computer - on a remote server, set MAJOOR_ALLOW_REMOTE_LIBRARY_ROOTS=1. Folders you already added still work. Your files, ratings, tags and collections are not affected.",
		bodyKey: "msg.whatsNew.body.version261",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-12-27-native-ai",
		title: "Use local ComfyUI models in Majoor",
		titleKey: "msg.whatsNew.title.nativeAI",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "info",
		createdAt: Date.parse("2026-12-27T09:00:00Z"),
		body: "In Majoor settings, open Configure models to choose local ComfyUI models for visual similarity and captions. Save your choices, enable AI search, then test the models. Run backfill to process missing items. Switching back to a previous model reuses its index.",
		bodyKey: "msg.whatsNew.body.nativeAI",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-11-09-version-2-5-4-curation-trash",
		title: "New Version 2.5.4 - Bulk Curation & Empty Trash",
		titleKey: "msg.whatsNew.title.version254",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-11-09T09:00:00Z"),
		body: "Version 2.5.4 released. Bulk curation: rate (0-5), tag and delete whole multi-card selections in batched requests; the tag editor shows each tag's coverage across the selection. Empty trash: new button in the Status panel (Linux/BSD) that only removes files Majoor sent to the trash. Save nodes: Majoor Save Image adds png 16-bit, exr and avif; Majoor Save Video adds MKV/WebM, AV1 and 10-bit/HDR. Indexing: EXR, TIFF, SVG, BMP, AVI, M4V and .opus files, plus JPEG/TIFF metadata. Fixed: Windows startup failure that prevented Majoor routes from loading, search by part of a file name, renamed files keeping their ratings and tags, trashed images reappearing in the grid, and the grid reloading twice.",
		bodyKey: "msg.whatsNew.body.version254",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-07-09-version-2-5-0",
		title: "New Version 2.5.0",
		titleKey: "msg.whatsNew.title.version250",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-07-09T09:00:00Z"),
		body: "Version 2.5.0 released. New Features: experimental JPEG XL support, native nested subgraphs in Graph Map, extended technical metadata, new viewer playback speeds, source-file actions, and an expanded Find Similar menu. Improved: runtime metadata ingestion, Rodin 3D grouping, output color management, prompt extraction, workflow matching, sidebar presentation, viewer rendering, and ComfyUI toolbar integration. Fixed: tags shortcuts, viewer playback and Floating Viewer controls, source-file loading, popover dismissal, generation information stability, Open in Folder, and subgraph workflow parsing.",
		bodyKey: "msg.whatsNew.body.version250",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-06-11-workflow-tab-guide",
		title: "Workflow Tab Guide",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-06-11T10:00:00Z"),
		body: "The Workflow tab now has a dedicated guide. It explains how saved ComfyUI workflow JSON files are discovered, saved, imported, loaded back into ComfyUI, inspected in Graph Map, categorized, tagged, and assigned thumbnails.",
		actionLabel: "Workflow Guide",
		actionUrl: "docs/WORKFLOWS.md"
	},
	{
		id: "whats-new-2026-06-08-global-release-update",
		title: "What's New - Global Update",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-06-08T10:00:00Z"),
		body: "Global update: Graph Map node UI and widget parsing were improved, GenInfo metadata parsing is more reliable, drag-and-drop behavior was refined, and quick media filter buttons now let you instantly toggle Images, Videos, Audio, and 3D. A new Majoor GenInfo Override node was added for custom/manual GenInfo injection through Majoor Save nodes. Frontend refactoring to TypeScript continues to align with ComfyUI, alongside broader integration improvements, easier AI settings access from panel/MFV, and multiple bug fixes.",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-05-17-dnd-graph-map-settings",
		title: "New Version 2.4.9 - DnD, Graph Map & Settings",
		titleKey: "msg.whatsNew.title.dndGraphMapSettings",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-05-17T21:30:00Z"),
		body: "Version 2.4.9 released: Drag and Drop has been fixed and clarified, including canvas/node drops, staging behavior, visual feedback, and ComfyUI workflow-drop interactions. Graph Map in the Floating Viewer now lets you inspect embedded workflows without opening them on the canvas, copy nodes or attributes, and transfer node attributes to a similar selected node in the canvas. Settings access and explanations were also improved, with easier access from the panel gear icon and the Floating Viewer.",
		bodyKey: "msg.whatsNew.body.dndGraphMapSettings",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-03-29-version-2-4-3",
		title: "New Version 2.4.3",
		titleKey: "msg.whatsNew.title.version243",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-03-29T09:00:00Z"),
		body: "Version 2.4.3 released: Improved assets metadata parsing, Grid Compare capability in floating viewer up to 4 Assets, ping pong loop in main Viewer player, job id and stack id in DB for better assets management, stack assets generated from same workflow job with same job ID, generated feed feature, lite version of grid in bottom tab. Code refactor for maintainability and various bug fixes. See CHANGELOG for details.",
		bodyKey: "msg.whatsNew.body.version243"
	},
	{
		id: "whats-new-2026-03-09-version-2-4-1",
		title: "New Version 2.4.1",
		titleKey: "msg.whatsNew.title.version241",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-03-09T09:00:00Z"),
		body: "Version 2.4.1 released: CLIP-based semantic search with AI toggle, rgthree/easy node support, shortcut guide tab, upscaler model extraction. Fixed MFV memory leaks, workflow filters, SQL placeholders. Enhanced geninfo extraction, tag handling, calendar. See CHANGELOG for details.",
		bodyKey: "msg.whatsNew.body.version241"
	},
	{
		id: "whats-new-2026-03-06-floating-viewer-shortcuts",
		title: "What's New",
		titleKey: "msg.whatsNew.title.floatingViewerShortcuts",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-03-06T09:00:00Z"),
		body: "Floating Viewer keyboard shortcuts added: Open/close MFV with V, compare with C, Live Stream with L, and KSampler Preview with K. See the Shortcut Guide tab for the full list.",
		bodyKey: "msg.whatsNew.body.floatingViewerShortcuts"
	},
	{
		id: "whats-new-2026-03-05-pin-reference",
		title: "What's New",
		titleKey: "msg.whatsNew.title.pinReference",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-03-05T10:00:00Z"),
		body: "Floating Viewer: new Pin Reference feature. You can now pin A or B, then compare quickly with selected assets in the grid while keeping the fixed reference.",
		bodyKey: "msg.whatsNew.body.pinReference"
	},
	{
		id: "whats-new-2026-03-05-vector-reset-keep-vectors",
		title: "What's New",
		titleKey: "msg.whatsNew.title.vectorResetKeepVectors",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-03-05T12:00:00Z"),
		body: "Reset index and Delete DB now first ask whether to keep AI vectors. If you already have older indexed assets, keeping the vectors is recommended: a full reset without them can trigger a long Vector Backfill for old assets and temporarily increase RAM usage.",
		bodyKey: "msg.whatsNew.body.vectorResetKeepVectors"
	},
	{
		id: "whats-new-2026-03-05-local-user-guide",
		title: "What's New",
		titleKey: "msg.whatsNew.title.localUserGuide",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-03-05T13:00:00Z"),
		body: "Open the local User Guide directly from your Assets Manager custom_nodes folder.",
		bodyKey: "msg.whatsNew.body.localUserGuide",
		actionLabel: "User Guide",
		actionLabelKey: "label.userGuide",
		actionUrl: mg
	},
	{
		id: "tip-2026-04-07-output-folder-override",
		title: "Tip",
		titleKey: "msg.tip.title.outputFolderOverride",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-07T10:00:00Z"),
		body: "You can override the Generation Output Directory used by Majoor for generated files via Settings -> Majoor Assets Manager > Advanced. Leave it empty to keep the current backend default, or set MJR_AM_OUTPUT_DIRECTORY / MAJOOR_OUTPUT_DIRECTORY before launching ComfyUI.",
		bodyKey: "msg.tip.body.outputFolderOverride",
		actionLabel: "Installation Guide",
		actionUrl: "docs/INSTALLATION.md"
	},
	{
		id: "tip-2026-04-07-index-folder-override",
		title: "Tip",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-07T10:05:00Z"),
		body: "You can override the Index Database Directory used by Majoor for its SQLite database via Settings -> Majoor Assets Manager > Advanced. This is useful when your assets stay on a NAS or slow drive and you want the index on a local SSD. Restart ComfyUI after changing it, or set MJR_AM_INDEX_DIRECTORY / MAJOOR_INDEX_DIRECTORY before launch.",
		actionLabel: "DB Maintenance Guide",
		actionUrl: "docs/DB_MAINTENANCE.md"
	},
	{
		id: "development-2026-04-03-vue-refactoring",
		title: "Vue 3 Refactoring",
		titleKey: "msg.development.title.vueRefactoring",
		category: "Development",
		categoryKey: "msg.category.development",
		level: "info",
		createdAt: Date.parse("2026-04-03T10:00:00Z"),
		body: "Frontend modernization ongoing: Core UI components are being migrated to Vue 3 for better maintainability and compatibility with new ComfyUI frontend. This ensures long-term support and cleaner architecture.",
		bodyKey: "msg.development.body.vueRefactoring",
		actionLabel: "View Progress",
		actionLabelKey: "label.viewProgress",
		actionUrl: "docs/MIGRATION_TS_TRACKER.md"
	},
	{
		id: "whats-new-2026-04-10-mfv-multi-pin-sidebar",
		title: "What's New  -  Floating Viewer",
		titleKey: "msg.whatsNew.title.mfvMultiPinSidebar",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-10T09:00:00Z"),
		body: "Floating Viewer upgraded: Multi-Pin references (A/B/C/D toggle buttons) let you pin up to 4 images and compare them side-by-side. A new Node Parameters sidebar shows the widgets of the workflow node that produced the current image  -  edit prompts, seeds, and samplers directly inside the viewer. Expandable text areas, Run button, and toolbar layout improvements.",
		bodyKey: "msg.whatsNew.body.mfvMultiPinSidebar",
		actionLabel: "Viewer Tutorial",
		actionLabelKey: "label.viewerTutorial",
		actionUrl: "docs/VIEWER_FEATURE_TUTORIAL.md"
	},
	{
		id: "whats-new-2026-04-10-mfv-sidebar-position-setting",
		title: "What's New  -  Sidebar Position Setting",
		titleKey: "msg.whatsNew.title.mfvSidebarPositionSetting",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-10T09:05:00Z"),
		body: "New setting: Node Parameters sidebar position. Go to Settings -> Majoor Assets Manager > Viewer and choose where to place the Node Parameters sidebar  -  right (default), left, or bottom. The change applies immediately without page reload.",
		bodyKey: "msg.whatsNew.body.mfvSidebarPositionSetting"
	},
	{
		id: "tip-2026-04-12-generation-time-persistence",
		title: "Tip  -  Generation Time After Reset",
		titleKey: "msg.tip.title.generationTimePersistence",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "warning",
		createdAt: Date.parse("2026-04-12T10:00:00Z"),
		body: "Generation time (generation_time_ms) is computed at runtime and stored in the index database. After a Reset Index or Delete DB, this value is lost unless it was persisted inside the file itself. To keep generation time across resets, use the Majoor Save Image or Majoor Save Video nodes instead of the built-in Save nodes  -  they embed generation_time_ms directly in PNG text chunks and MP4 container metadata, so it is re-extracted automatically on re-index.",
		bodyKey: "msg.tip.body.generationTimePersistence",
		actionLabel: "Custom Nodes Docs",
		actionLabelKey: "label.customNodesDocs",
		actionUrl: "docs/CUSTOM_NODES.md"
	},
	{
		id: "whats-new-2026-04-12-topbar-mfv-button",
		title: "What's New  -  Floating Viewer Topbar Button",
		titleKey: "msg.whatsNew.title.topbarMfvButton",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-12T10:05:00Z"),
		body: "A new MFV button now appears in the ComfyUI top action bar. Click it to toggle the Majoor Floating Viewer on or off without opening the sidebar. The button uses the same stacked-images icon as the rest of the MFV entry points, highlights when the viewer is active, and updates in real time.",
		bodyKey: "msg.whatsNew.body.topbarMfvButton"
	},
	{
		id: "whats-new-2026-04-20-version-2-4-6",
		title: "New Version 2.4.6",
		titleKey: "msg.whatsNew.title.version246",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-04-20T09:00:00Z"),
		body: "Version 2.4.6 released: Various bug fixes and performance & fluidity improvements. Improved concatenate support for default and custom nodes (by Forsion07). Added support helpers for Api Node and Ernie Image. Live Stream in Floating Viewer is now disabled by default. See CHANGELOG for details.",
		bodyKey: "msg.whatsNew.body.version246",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-05-01-grid-mfv-toolbox",
		title: "What's New  -  Grid & MFV Upgrade",
		titleKey: "msg.whatsNew.title.gridMfvToolboxUpgrade",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-05-01T09:00:00Z"),
		body: "Grid performance and fluidity have been improved. The Majoor Floating Viewer is no longer a light viewer only: it now includes advanced features such as Node Stream, Node Parameters, and direct node editing from inside the viewer. New tools were also added to the toolbox, alongside broader code corrections and cleanup.",
		bodyKey: "msg.whatsNew.body.gridMfvToolboxUpgrade",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "tip-2026-05-01-majoor-imageops-node-pack",
		title: "Do you know this node pack ?",
		titleKey: "msg.tip.title.majoorImageOpsNodePack",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-05-01T10:00:00Z"),
		body: "Discover Majoor ImageOps, a ComfyUI node pack with practical image operation nodes for your workflows.",
		bodyKey: "msg.tip.body.majoorImageOpsNodePack",
		actionLabel: "Open Node Pack",
		actionLabelKey: "label.openNodePack",
		actionUrl: "https://github.com/MajoorWaldi/ComfyUI-Majoor-ImageOps"
	},
	{
		id: "tip-2026-05-10-graph-map-guide",
		title: "Tip  -  Graph Map Guide",
		titleKey: "msg.tip.title.graphMapGuide",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-05-10T18:30:00Z"),
		body: "Graph Map now has its own documentation page with screenshots and a quick walkthrough. Open the guide to see how to read the workflow map, inspect selected nodes, and use the node detail actions.",
		bodyKey: "msg.tip.body.graphMapGuide",
		actionLabel: "Graph Map Guide",
		actionLabelKey: "label.graphMapGuide",
		actionUrl: "docs/GRAPH_MAP.md"
	},
	{
		id: "tip-2026-05-10-mfv-guide",
		title: "Tip  -  MFV Guide",
		titleKey: "msg.tip.title.mfvGuide",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-05-10T18:45:00Z"),
		body: "MFV now has its own illustrated guide covering compare modes, A/B/C/D pins, streams, node parameters, run/stop, pop-out, and how Graph Map complements the viewer workflow.",
		bodyKey: "msg.tip.body.mfvGuide",
		actionLabel: "MFV Guide",
		actionLabelKey: "label.mfvGuide",
		actionUrl: "docs/MFV_GUIDE.md"
	},
	{
		id: "tip-2026-04-20-mfv-live-stream-preview-defaults",
		title: "Tip  -  Floating Viewer Auto-Open",
		titleKey: "msg.tip.title.mfvLivePreviewDefaults",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-20T10:00:00Z"),
		body: "Live Stream (green button in the viewer) and KSampler Preview can be activated by default via Settings -> Majoor Assets Manager > Viewer. Live Stream follows final generation outputs after execution. KSampler Preview streams denoising frames during execution. Selected-node previews are handled by Node Stream.",
		bodyKey: "msg.tip.body.mfvLivePreviewDefaults",
		actionLabel: "Settings Guide",
		actionLabelKey: "label.settingsGuide",
		actionUrl: "docs/SETTINGS_CONFIGURATION.md"
	}
]), bg = new Set(yg.map((e) => String(e?.id || "").trim()).filter(Boolean));
function xg(e, t = 0) {
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
function Sg() {
	return Date.now();
}
function Cg() {
	return nt(`msg-${Sg()}-`, 6);
}
function wg(e) {
	let t = String(e || "").trim().toLowerCase();
	return t === "warn" ? "warning" : t === "danger" ? "error" : hg.has(t) ? t : "info";
}
function Tg(e) {
	return bg.has(String(e || "").trim());
}
function Eg(e = {}) {
	return {
		id: String(e?.id || "").trim() || Cg(),
		title: String(e?.title || "").trim() || "Info",
		titleKey: String(e?.titleKey || "").trim(),
		emoji: String(e?.emoji || "").trim(),
		body: String(e?.body || "").trim(),
		bodyKey: String(e?.bodyKey || "").trim(),
		category: String(e?.category || "").trim() || "Info",
		categoryKey: String(e?.categoryKey || "").trim(),
		createdAt: xg(e?.createdAt, Sg()),
		level: wg(e?.level),
		actionLabel: String(e?.actionLabel || "").trim(),
		actionLabelKey: String(e?.actionLabelKey || "").trim(),
		actionUrl: String(e?.actionUrl || "").trim()
	};
}
function Dg(e, t) {
	try {
		let n = localStorage.getItem(e);
		return n ? JSON.parse(n) : t;
	} catch {
		return t;
	}
}
function Og(e, t) {
	try {
		localStorage.setItem(e, JSON.stringify(t));
	} catch {}
}
function kg() {
	try {
		return xg(localStorage.getItem(dg), 0);
	} catch {
		return 0;
	}
}
function Ag(e) {
	try {
		localStorage.setItem(dg, String(xg(e, Sg())));
	} catch {}
}
function jg() {
	let e = Dg(fg, []);
	return new Set((Array.isArray(e) ? e : []).map((e) => String(e || "").trim()).filter((e) => Tg(e)));
}
function Mg() {
	vg.sort((e, t) => Number(t.createdAt || 0) - Number(e.createdAt || 0)), vg.length > pg && (vg = vg.slice(0, pg));
}
function Ng() {
	Og(ug, vg);
}
var Pg = /* @__PURE__ */ new Set(["whats-new-2026-11-09-version-2-5-3-curation-trash"]);
function Fg() {
	let e = jg(), t = vg.length;
	vg = vg.filter((e) => !Pg.has(e.id));
	let n = vg.length !== t;
	for (let t of yg) {
		let r = Eg(t);
		if (e.has(r.id)) continue;
		let i = vg.findIndex((e) => e.id === r.id);
		if (i < 0) {
			vg.push(r), n = !0;
			continue;
		}
		let a = vg[i], o = {
			...a,
			...r,
			createdAt: xg(a?.createdAt, r.createdAt)
		};
		JSON.stringify(a) !== JSON.stringify(o) && (vg[i] = o, n = !0);
	}
	return n ? (Mg(), Ng(), !0) : !1;
}
function Ig() {
	try {
		window.dispatchEvent(new CustomEvent(gg, { detail: {
			total: vg.length,
			unread: Bg()
		} }));
	} catch (e) {
		console.debug?.(e);
	}
}
function Lg() {
	if (_g) return;
	_g = !0;
	let e = Dg(ug, []);
	vg = (Array.isArray(e) ? e : []).map(Eg), Mg();
}
function Rg() {
	Lg(), Fg() && Ig();
}
function zg() {
	return Lg(), vg.map((e) => ({ ...e }));
}
function Bg() {
	Lg();
	let e = kg();
	return vg.reduce((t, n) => t + +(Number(n.createdAt || 0) > e), 0);
}
function Vg() {
	return Lg(), kg();
}
function Hg({ upTo: e = Sg() } = {}) {
	Lg(), Ag(xg(e, Sg())), Ig();
}
// ui/features/panel/messages/shortcutGuide.ts
var Ug = Object.freeze([
	{
		id: "panel",
		titleKey: "msg.shortcuts.section.panel",
		title: "Global / Panel",
		items: Object.freeze([
			{
				keys: "Ctrl+S / Cmd+S",
				description: "Trigger index scan"
			},
			{
				keys: "Ctrl+F / Ctrl+K",
				description: "Focus search input"
			},
			{
				keys: "Ctrl+H",
				description: "Clear search input"
			},
			{
				keys: "D",
				description: "Toggle details sidebar"
			},
			{
				keys: "V",
				description: "Toggle Floating Viewer"
			}
		])
	},
	{
		id: "grid",
		titleKey: "msg.shortcuts.section.grid",
		title: "Grid View",
		items: Object.freeze([
			{
				keys: "Arrow Keys",
				description: "Navigate selection"
			},
			{
				keys: "Enter / Space",
				description: "Open viewer"
			},
			{
				keys: "V",
				description: "Open selected asset in Floating Viewer"
			},
			{
				keys: "Ctrl+A / Cmd+A",
				description: "Select all"
			},
			{
				keys: "Ctrl+D / Cmd+D",
				description: "Deselect all"
			},
			{
				keys: "S",
				description: "Download selected asset"
			},
			{
				keys: "C",
				description: "Compare A/B (2 selected)"
			},
			{
				keys: "G",
				description: "Side-by-side compare (2-4 selected)"
			},
			{
				keys: "T",
				description: "Edit tags"
			},
			{
				keys: "B / Shift+B",
				description: "Add or remove from collection"
			},
			{
				keys: "Ctrl+Shift+C / Cmd+Shift+C",
				description: "Copy selected asset path"
			},
			{
				keys: "Ctrl+Shift+E / Cmd+Shift+E",
				description: "Copy the folder path of the selected asset"
			},
			{
				keys: "Delete",
				description: "Delete selected file"
			},
			{
				keys: "F2",
				description: "Rename file"
			}
		])
	},
	{
		id: "viewer",
		titleKey: "msg.shortcuts.section.viewer",
		title: "Standard Viewer",
		items: Object.freeze([
			{
				keys: "Esc",
				description: "Close viewer"
			},
			{
				keys: "F",
				description: "Toggle fullscreen"
			},
			{
				keys: "D",
				description: "Toggle info panel"
			},
			{
				keys: "I",
				description: "Toggle pixel probe"
			},
			{
				keys: "Z",
				description: "Toggle zebra exposure overlay"
			},
			{
				keys: "G",
				description: "Cycle grid overlays"
			},
			{
				keys: "Space",
				description: "Play or pause video"
			},
			{
				keys: "Left / Right",
				description: "Previous or next asset"
			},
			{
				keys: "S",
				description: "Download original asset from context menu"
			}
		])
	},
	{
		id: "dnd",
		titleKey: "msg.shortcuts.section.dnd",
		title: "Drag & Drop",
		items: Object.freeze([{
			keys: "S+Drag to OS",
			description: "Export without ComfyUI metadata"
		}, {
			keys: "L+Drop on canvas",
			description: "Load selected asset(s) as media loader node(s)"
		}])
	},
	{
		id: "mfv",
		titleKey: "msg.shortcuts.section.mfv",
		title: "Floating Viewer",
		items: Object.freeze([
			{
				keys: "Esc",
				description: "Close Floating Viewer"
			},
			{
				keys: "V",
				description: "Open or close Floating Viewer"
			},
			{
				keys: "C",
				description: "Cycle compare modes: A/B, Side-by-side, Off (Simple mode)"
			},
			{
				keys: "K",
				description: "Toggle KSampler denoising preview"
			},
			{
				keys: "L",
				description: "Toggle final-output Live Stream"
			},
			{
				keys: "N",
				description: "Toggle selected-node Node Stream"
			}
		])
	},
	{
		id: "video",
		titleKey: "msg.shortcuts.section.video",
		title: "Video Playback",
		items: Object.freeze([
			{
				keys: "Space",
				description: "Play or pause"
			},
			{
				keys: "I / O",
				description: "Set In / Out points"
			},
			{
				keys: "Home / End",
				description: "Jump to In / Out points"
			},
			{
				keys: "[ / ]",
				description: "Decrease or increase playback speed"
			},
			{
				keys: "\\",
				description: "Reset playback speed to 1x"
			},
			{
				keys: "Mouse Wheel",
				description: "Zoom in or out when supported"
			}
		])
	}
]);
function Wg() {
	return Ug.map((e) => ({
		...e,
		items: Array.isArray(e.items) ? e.items.map((e) => ({ ...e })) : []
	}));
}
function Gg() {
	let e = document.createElement("div");
	e.className = "mjr-shortcut-guide";
	let t = document.createElement("div");
	t.className = "mjr-shortcut-guide-intro", t.textContent = I("msg.shortcuts.intro", "Current keyboard shortcuts grouped by section for quick reference."), e.appendChild(t);
	for (let t of Wg()) {
		let n = document.createElement("section");
		n.className = "mjr-shortcut-section";
		let r = document.createElement("div");
		r.className = "mjr-shortcut-section-title", r.textContent = I(t.titleKey, t.title), n.appendChild(r);
		let i = document.createElement("div");
		i.className = "mjr-shortcut-list";
		for (let e of t.items) {
			let t = document.createElement("div");
			t.className = "mjr-shortcut-row";
			let n = document.createElement("kbd");
			n.className = "mjr-shortcut-key", n.textContent = String(e.keys || "").trim();
			let r = document.createElement("div");
			r.className = "mjr-shortcut-desc", r.textContent = String(e.description || "").trim(), t.appendChild(n), t.appendChild(r), i.appendChild(t);
		}
		n.appendChild(i), e.appendChild(n);
	}
	return e;
}
// ui/features/panel/messages/messagePopoverController.ts
var Kg = /* @__PURE__ */ new Set([
	"info",
	"success",
	"warning",
	"error"
]), qg = 2200, Jg = /* @__PURE__ */ new Set([
	"started",
	"queued",
	"running",
	"pending",
	"in_progress"
]), Yg = /* @__PURE__ */ new Set([
	"succeeded",
	"success",
	"complete",
	"completed",
	"done",
	"failed",
	"error",
	"cancelled",
	"canceled"
]);
function Xg(e) {
	let t = Number(e);
	if (!Number.isFinite(t) || t <= 0) return "";
	try {
		return new Date(t).toLocaleString([], {
			year: "numeric",
			month: "short",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return "";
	}
}
function Zg(e, t, n, r) {
	let i = String(e?.[t] || "").trim(), a = String(e?.[n] || r || "").trim() || String(r || "");
	return i ? I(i, a) : a;
}
function Qg(e) {
	let t = String(e || "").trim().toLowerCase();
	return t === "warn" ? "warning" : t === "danger" ? "error" : Kg.has(t) ? t : "info";
}
function $g(e) {
	let t = String(e || "").trim();
	if (!t) return "";
	try {
		let e = String(globalThis?.window?.location?.href || "http://127.0.0.1/"), n = t.replace(/\\/g, "/").match(/(?:^|\/)(docs\/[^?#]+\.md)([?#].*)?$/i), r = n ? `/mjr/am/${n[1]}${n[2] || ""}` : t, i = new URL(r, e), a = String(i.protocol || "").toLowerCase();
		return a === "http:" || a === "https:" ? i.href : "";
	} catch {
		return "";
	}
}
function e_(e) {
	let t = String(e?.emoji || "").trim();
	if (t) return t;
	let n = Qg(e?.level);
	return n === "success" ? "OK" : n === "warning" ? "WARN" : n === "error" ? "ERR" : "INFO";
}
function t_(e) {
	switch (String(e || "").toLowerCase()) {
		case "success": return "OK";
		case "warning": return "WARN";
		case "error": return "ERR";
		default: return "Tip";
	}
}
function n_(e) {
	if (e?.persistent) return "persistent";
	let t = Number(e?.durationMs);
	return !Number.isFinite(t) || t <= 0 ? "" : t < 1e4 ? `${(t / 1e3).toFixed(1)}s` : `${Math.round(t / 1e3)}s`;
}
function r_(e) {
	let t = String(e || "").trim().toLowerCase();
	return t ? t.replace(/[_-]+/g, " ") : "";
}
function i_(e) {
	let t = e?.progress;
	if (!t || typeof t != "object") return "";
	let n = String(t.label || "").trim(), r = Number(t.current), i = Number(t.total), a = Number(t.indexed), o = Number(t.skipped), s = Number(t.errors), c = [];
	return n && c.push(n), Number.isFinite(r) && Number.isFinite(i) && i > 0 && c.push(`${r}/${i}`), Number.isFinite(a) && c.push(`indexed ${a}`), Number.isFinite(o) && c.push(`skipped ${o}`), Number.isFinite(s) && s > 0 && c.push(`errors ${s}`), c.join(" | ");
}
function a_(e) {
	let t = e?.progress;
	if (!t || typeof t != "object") return null;
	let n = Number(t.percent);
	if (Number.isFinite(n)) return Math.max(0, Math.min(100, Math.round(n)));
	let r = Number(t.current), i = Number(t.total);
	return Number.isFinite(r) && Number.isFinite(i) && i > 0 ? Math.max(0, Math.min(100, Math.round(r / i * 100))) : null;
}
function o_(e) {
	return String(e?.trackId || "").trim() || [
		String(e?.operation || "").trim(),
		String(e?.source || "").trim(),
		String(e?.title || "").trim()
	].filter(Boolean).join(":");
}
function s_({ activeTab: e = "messages", title: t = null, messagePopover: n = null, messageTabBtn: r = null, historyTabBtn: i = null, shortcutsTabBtn: a = null, messageList: o = null, historyPanel: s = null, shortcutsPanel: c = null, markReadBtn: l = null } = {}) {
	let u = e === "messages", d = e === "history", f = e === "shortcuts", p = u ? I("label.messages", "Messages") : d ? I("label.toastHistory", "History") : I("msg.shortcuts.title", "Shortcut Guide");
	try {
		r?.classList.toggle("is-active", u), r?.setAttribute("aria-selected", u ? "true" : "false"), r?.setAttribute("tabindex", u ? "0" : "-1"), i?.classList.toggle("is-active", d), i?.setAttribute("aria-selected", d ? "true" : "false"), i?.setAttribute("tabindex", d ? "0" : "-1"), a?.classList.toggle("is-active", f), a?.setAttribute("aria-selected", f ? "true" : "false"), a?.setAttribute("tabindex", f ? "0" : "-1");
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t && (t.textContent = p), n?.setAttribute?.("aria-label", p), o && (o.hidden = !u, o.style.display = u ? "" : "none", o.setAttribute("aria-hidden", u ? "false" : "true")), s && (s.hidden = !d, s.style.display = d ? "" : "none", s.setAttribute("aria-hidden", d ? "false" : "true")), c && (c.hidden = !f, c.style.display = f ? "" : "none", c.setAttribute("aria-hidden", f ? "false" : "true")), l && (l.hidden = !u);
	} catch (e) {
		console.debug?.(e);
	}
}
function c_({ messageBtn: e = null, messagePopover: t = null, title: n = null, messageList: r = null, historyTabBtn: i = null, historyTabBadge: a = null, historyTabCount: o = null, historyPanel: s = null, shortcutsPanel: c = null, messageTabBtn: l = null, messageTabBadge: u = null, shortcutsTabBtn: d = null, markReadBtn: f = null, popovers: p = null, onBeforeToggle: m = null, signal: g = null } = {}) {
	Rg();
	let _ = "messages", v = !1, y = null, b = /* @__PURE__ */ new Set(), x = () => {
		if (y) {
			try {
				clearTimeout(y);
			} catch (e) {
				console.debug?.(e);
			}
			y = null;
		}
	}, S = () => {
		if (!v || _ !== "history" || t?.style?.display !== "block") return;
		let e = M();
		for (let n of e) {
			let e = o_(n);
			if (!e || !b.has(e)) continue;
			let r = String(n?.status || "").trim().toLowerCase();
			if (Yg.has(r)) {
				x(), y = setTimeout(() => {
					y = null, v && _ === "history" && t?.style?.display === "block" && (p?.close?.(t), v = !1, b.clear(), C(), A());
				}, qg);
				return;
			}
		}
	}, C = () => {
		let n = t?.style?.display === "block";
		try {
			e?.setAttribute("aria-expanded", n ? "true" : "false");
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t?.setAttribute("aria-hidden", n ? "false" : "true");
		} catch (e) {
			console.debug?.(e);
		}
	}, w = () => {
		if (!r) return;
		let e = zg(), t = Vg();
		if (r.replaceChildren(), !e.length) {
			let e = document.createElement("div");
			e.className = "mjr-messages-empty", e.textContent = I("msg.noMessages", "No messages for now."), r.appendChild(e);
		} else for (let n of e) {
			let e = document.createElement("article");
			e.className = "mjr-message-item";
			let i = Qg(n?.level);
			e.classList.add(`mjr-message-item--${i}`);
			let a = Number(n?.createdAt || 0);
			a > Number(t || 0) && e.classList.add("mjr-message-item--unread");
			let o = document.createElement("div");
			o.className = "mjr-message-item-head";
			let s = document.createElement("div");
			s.className = "mjr-message-item-title-wrap";
			let c = document.createElement("span");
			c.className = "mjr-message-item-emoji", c.textContent = e_(n), c.setAttribute("aria-hidden", "true");
			let l = document.createElement("div");
			l.className = "mjr-message-item-title", l.textContent = Zg(n, "titleKey", "title", I("label.info", "Info"));
			let u = document.createElement("span");
			u.className = "mjr-message-item-category", u.textContent = Zg(n, "categoryKey", "category", I("label.info", "Info")), s.appendChild(c), s.appendChild(l), o.appendChild(s), o.appendChild(u);
			let d = document.createElement("div");
			d.className = "mjr-message-item-meta", d.textContent = Xg(a);
			let f = document.createElement("div");
			f.className = "mjr-message-item-body", f.textContent = Zg(n, "bodyKey", "body", ""), e.appendChild(o), d.textContent && e.appendChild(d), f.textContent && e.appendChild(f);
			let p = $g(n?.actionUrl), m = Zg(n, "actionLabelKey", "actionLabel", I("label.readMe", "Read Me"));
			if (p && m) {
				let t = document.createElement("a");
				t.className = "mjr-message-item-action", t.href = p, t.target = "_blank", t.rel = "noopener noreferrer", t.textContent = m, e.appendChild(t);
			}
			r.appendChild(e);
		}
	}, T = () => {
		if (!s) return;
		let e = M(), t = s.querySelector(".mjr-history-list");
		if (!t) {
			let e = document.createElement("div");
			e.className = "mjr-history-head";
			let n = document.createElement("span");
			n.className = "mjr-history-head-label", n.textContent = I("label.recentActivity", "Recent activity");
			let r = document.createElement("button");
			r.type = "button", r.className = "mjr-btn mjr-history-clear-btn", r.textContent = I("btn.clearHistory", "Clear"), r.title = I("tooltip.clearToastHistory", "Clear toast history"), r.addEventListener("click", (e) => {
				e.stopPropagation(), h(), T();
			}, g ? { signal: g } : void 0), e.appendChild(n), e.appendChild(r), t = document.createElement("div"), t.className = "mjr-history-list", s.replaceChildren(e, t);
		}
		if (t.replaceChildren(), !e.length) {
			let e = document.createElement("div");
			e.className = "mjr-messages-empty", e.textContent = I("msg.noHistory", "No recent activity."), t.appendChild(e);
		} else for (let n of e) {
			let e = document.createElement("div");
			e.className = `mjr-history-item mjr-history-item--${String(n.type || "info")}`;
			let r = document.createElement("span");
			r.className = "mjr-history-item-icon", r.textContent = t_(n.type), r.setAttribute("aria-hidden", "true");
			let i = document.createElement("div");
			i.className = "mjr-history-item-content";
			let a = String(n.title || "").trim(), o = String(n.detail || "").trim(), s = String(n.message || "").trim(), c = a || s, l = a && o ? o : a ? "" : o, u = document.createElement("div");
			u.className = a ? "mjr-history-item-title" : "mjr-history-item-msg", u.textContent = c;
			let d = document.createElement("div");
			d.className = "mjr-history-item-detail", d.textContent = l;
			let f = document.createElement("div");
			f.className = "mjr-history-item-meta";
			let p = document.createElement("span");
			p.className = "mjr-history-item-time", p.textContent = Xg(n.createdAt);
			let m = document.createElement("span");
			m.className = "mjr-history-item-chip", m.textContent = n_(n);
			let h = document.createElement("span");
			h.className = "mjr-history-item-chip", h.textContent = String(n.source || "").trim();
			let g = document.createElement("span");
			g.className = "mjr-history-item-chip", g.textContent = r_(n.status), i.appendChild(u), d.textContent && i.appendChild(d), p.textContent && f.appendChild(p), m.textContent && f.appendChild(m), g.textContent && f.appendChild(g), h.textContent && f.appendChild(h), f.childNodes.length && i.appendChild(f);
			let _ = i_(n), v = a_(n);
			if (_ || v !== null) {
				let e = document.createElement("div");
				if (e.className = "mjr-history-item-progress", _) {
					let t = document.createElement("div");
					t.className = "mjr-history-item-progress-summary", t.textContent = _, e.appendChild(t);
				}
				if (v !== null) {
					let t = document.createElement("div");
					t.className = "mjr-history-item-progress-bar";
					let n = document.createElement("div");
					n.className = "mjr-history-item-progress-fill", n.style.width = `${v}%`, t.appendChild(n), e.appendChild(t);
				}
				i.appendChild(e);
			}
			let y = $g(n?.actionUrl), b = String(n?.actionLabel || "").trim();
			if (y && b) {
				let e = document.createElement("a");
				e.className = "mjr-history-item-action", e.href = y, e.target = "_blank", e.rel = "noopener noreferrer", e.textContent = b, i.appendChild(e);
			}
			e.appendChild(r), e.appendChild(i), t.appendChild(e);
		}
	}, E = (e, t) => {
		if (!e) return;
		let n = Math.max(0, Number(t || 0) || 0);
		n <= 0 ? (e.style.display = "none", e.textContent = "") : (e.style.display = "inline-flex", e.textContent = n > 99 ? "99+" : String(n));
	}, D = () => {
		let e = ee();
		a && (a.style.display = e > 0 ? "inline-block" : "none"), E(o, e);
	}, O = () => {
		c && (c.childNodes.length > 0 || c.replaceChildren(Gg()));
	}, k = () => {
		if (!f) return;
		let e = Math.max(0, Number(Bg() || 0) || 0);
		f.disabled = e <= 0, f.title = e > 0 ? I("tooltip.markMessagesRead", "Mark all messages as read") : I("tooltip.noUnreadMessages", "No unread messages");
	}, A = () => {
		let t = Math.max(0, Number(Bg() || 0) || 0);
		if (e) {
			let n = e.querySelector(".mjr-message-badge"), r = t > 0 ? I("tooltip.openMessagesUnread", "Messages ({count} unread)", { count: t }) : I("tooltip.openMessages", "Messages and updates");
			e.classList.toggle("mjr-message-has-unread", t > 0), e.title = r, e.setAttribute("aria-label", r), n && (t <= 0 ? (n.style.display = "none", n.textContent = "") : (n.style.display = "inline-flex", n.textContent = t > 9 ? "9+" : String(t)));
		}
		E(u, t), k();
	}, j = () => {
		A(), D(), t?.style?.display === "block" && (_ === "messages" && w(), _ === "history" && T());
	}, N = g ? { signal: g } : void 0;
	try {
		window.addEventListener(gg, j, N);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener(Ke, () => {
			if (D(), t?.style?.display === "block" && _ === "history" && T(), v) {
				for (let e of M()) {
					let t = String(e?.status || "").trim().toLowerCase(), n = o_(e);
					n && Jg.has(t) && b.add(n);
				}
				S();
			}
		}, N);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e && t && (t.id ||= "mjr-messages-popover", e.setAttribute("aria-haspopup", "dialog"), e.setAttribute("aria-controls", t.id));
	} catch (e) {
		console.debug?.(e);
	}
	let te = null;
	try {
		typeof MutationObserver < "u" && t && (te = new MutationObserver(C), te.observe(t, {
			attributes: !0,
			attributeFilter: ["style"]
		}));
	} catch (e) {
		console.debug?.(e);
	}
	try {
		g?.addEventListener?.("abort", () => te?.disconnect?.(), { once: !0 });
	} catch (e) {
		console.debug?.(e);
	}
	A(), D(), C(), s_({
		activeTab: _,
		title: n,
		messagePopover: t,
		messageTabBtn: l,
		historyTabBtn: i,
		shortcutsTabBtn: d,
		messageList: r,
		historyPanel: s,
		shortcutsPanel: c,
		markReadBtn: f
	});
	let P = () => {
		_ = "messages", s_({
			activeTab: _,
			title: n,
			messagePopover: t,
			messageTabBtn: l,
			historyTabBtn: i,
			shortcutsTabBtn: d,
			messageList: r,
			historyPanel: s,
			shortcutsPanel: c,
			markReadBtn: f
		}), w(), Hg(), A();
	}, re = () => {
		_ = "history", s_({
			activeTab: _,
			title: n,
			messagePopover: t,
			messageTabBtn: l,
			historyTabBtn: i,
			shortcutsTabBtn: d,
			messageList: r,
			historyPanel: s,
			shortcutsPanel: c,
			markReadBtn: f
		}), T(), ne(), D();
	}, ie = () => {
		_ = "shortcuts", s_({
			activeTab: _,
			title: n,
			messagePopover: t,
			messageTabBtn: l,
			historyTabBtn: i,
			shortcutsTabBtn: d,
			messageList: r,
			historyPanel: s,
			shortcutsPanel: c,
			markReadBtn: f
		}), O();
	}, ae = (e) => {
		e === "messages" ? P() : e === "history" ? re() : ie();
	}, F = () => {
		if (t && p && e) {
			if (t?.style?.display !== "block") {
				try {
					typeof m == "function" && m();
				} catch (e) {
					console.debug?.(e);
				}
				p.toggle(t, e);
			}
			re(), v = !0, x(), b.clear();
			for (let e of M()) {
				let t = String(e?.status || "").trim().toLowerCase(), n = o_(e);
				n && Jg.has(t) && b.add(n);
			}
			S(), C(), A();
		}
	};
	try {
		window.addEventListener(B.OPEN_MESSAGE_HISTORY, () => {
			F();
		}, N);
	} catch (e) {
		console.debug?.(e);
	}
	let oe = [
		"messages",
		"history",
		"shortcuts"
	], se = (e, t) => {
		let n = String(e?.key || "").toLowerCase(), r = oe.indexOf(String(t || "").toLowerCase());
		if (!(r < 0)) {
			if (n === "arrowright") {
				e.preventDefault();
				let t = oe[(r + 1) % oe.length];
				ae(t), t === "messages" && l?.focus?.(), t === "history" && i?.focus?.(), t === "shortcuts" && d?.focus?.();
			} else if (n === "arrowleft") {
				e.preventDefault();
				let t = oe[(r + oe.length - 1) % oe.length];
				ae(t), t === "messages" && l?.focus?.(), t === "history" && i?.focus?.(), t === "shortcuts" && d?.focus?.();
			} else n === "home" ? (e.preventDefault(), P(), l?.focus?.()) : n === "end" ? (e.preventDefault(), ie(), d?.focus?.()) : (n === " " || n === "enter") && (e.preventDefault(), ae(t));
		}
	};
	return e?.addEventListener("click", (a) => {
		if (t && p && e) {
			a.stopPropagation(), v = !1, b.clear(), x(), _ = "messages", w(), O(), s_({
				activeTab: _,
				title: n,
				messagePopover: t,
				messageTabBtn: l,
				historyTabBtn: i,
				shortcutsTabBtn: d,
				messageList: r,
				historyPanel: s,
				shortcutsPanel: c,
				markReadBtn: f
			});
			try {
				typeof m == "function" && m();
			} catch (e) {
				console.debug?.(e);
			}
			p.toggle(t, e), t?.style?.display === "block" && Hg(), C(), A();
		}
	}, N), l?.addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), P();
	}, N), l?.addEventListener("keydown", (e) => se(e, "messages"), N), i?.addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), v = !1, b.clear(), x(), re();
	}, N), i?.addEventListener("keydown", (e) => se(e, "history"), N), d?.addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), ie();
	}, N), d?.addEventListener("keydown", (e) => se(e, "shortcuts"), N), f?.addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Hg(), w(), A();
	}, N), {
		refresh: j,
		render: w,
		updateButtonState: A,
		showMessagesTab: P,
		showHistoryTab: re,
		showShortcutsTab: ie,
		openHistoryPopover: F,
		close: () => {
			t && p && (p.close(t), v = !1, b.clear(), x(), C());
		}
	};
}
// ui/features/panel/controllers/query.ts
function l_(e) {
	let t = e;
	for (let e = 0; e < 3 && t && typeof t == "object" && "value" in t; e += 1) {
		let e = t.value;
		if (!e || typeof e != "object") break;
		t = e;
	}
	return t;
}
function u_(e) {
	let t = l_(e);
	if (!t) return null;
	let n = String(t?.tagName || "").toUpperCase();
	if (n === "INPUT" || n === "TEXTAREA") return t;
	try {
		if (typeof t?.querySelector == "function") {
			let e = t.querySelector("#mjr-search-input") || t.querySelector("input.mjr-input") || t.querySelector("input[type='text']") || t.querySelector("textarea");
			if (e) return e;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return null;
}
function d_(e) {
	let t = u_(e), n = t ? t.value : typeof e?.value == "string" ? e.value : "";
	return String(n || "").trim() || "*";
}
// ui/features/panel/controllers/gridController.ts
function f_({ gridContainer: e, loadAssets: t, loadAssetsFromList: n, getCollectionAssets: r, disposeGrid: a, getQuery: o, searchInputEl: s, state: c }) {
	let { read: l, write: u } = lg(c, /* @__PURE__ */ "scope.customRootId.currentFolderRelativePath.kindFilter.workflowOnly.minRating.minSizeMB.maxSizeMB.resolutionCompare.minWidth.minHeight.maxWidth.maxHeight.workflowType.workflowId.workflowModelFilter.workflowRunsOnFilter.dateRangeFilter.dateExactFilter.sort.activeAssetId.selectedAssetIds.collectionId.collectionName.viewScope.similarResults.similarTitle.similarSourceAssetId.lastGridCount.lastGridTotal".split(".")), d = !1, f = !1, p = {}, m = 0, h = 0, g = 3e4, _ = async (e, t = g) => {
		let n = null;
		try {
			let r = new Promise((e, r) => {
				n = setTimeout(() => {
					let e = /* @__PURE__ */ Error(`Grid reload watchdog timeout (${t}ms)`);
					e.name = "GridReloadTimeout", r(e);
				}, t);
			});
			return await Promise.race([e(), r]);
		} finally {
			n && clearTimeout(n);
		}
	}, v = () => {
		try {
			return s?.dataset?.mjrSemanticMode === "1";
		} catch {
			return !1;
		}
	}, y = () => {
		try {
			return !!(Mt()?.ai?.vectorSearchEnabled ?? !0);
		} catch {
			return !0;
		}
	}, b = (e, t = "") => {
		try {
			if (e && typeof e == "object") return String(e.error || e.message || t || "").trim();
		} catch {}
		try {
			return String(e || t || "").trim();
		} catch {
			return String(t || "").trim();
		}
	}, x = (e = []) => !Array.isArray(e) || e.length === 0 ? !1 : e.some((e) => {
		if (String(e?._matchType || e?.matchType || "").trim().toLowerCase().includes("semantic")) return !0;
		let t = Number(e?._vectorScore ?? e?.vectorScore ?? NaN);
		return Number.isFinite(t) && t > 0;
	}), S = () => {
		let e = String(l("currentFolderRelativePath", "") || "").trim();
		return {
			subfolder: (l("scope", "output") !== "custom" || l("customRootId", "")) && e ? e : null,
			kind: l("kindFilter", "") || null,
			hasWorkflow: l("workflowOnly", !1) ? !0 : null,
			minRating: Number(l("minRating", 0) || 0) > 0 ? Number(l("minRating", 0) || 0) : null,
			minSizeMB: Number(l("minSizeMB", 0) || 0) > 0 ? Number(l("minSizeMB", 0) || 0) : null,
			maxSizeMB: Number(l("maxSizeMB", 0) || 0) > 0 ? Number(l("maxSizeMB", 0) || 0) : null,
			minWidth: Number(l("minWidth", 0) || 0) > 0 ? Number(l("minWidth", 0) || 0) : null,
			minHeight: Number(l("minHeight", 0) || 0) > 0 ? Number(l("minHeight", 0) || 0) : null,
			maxWidth: Number(l("maxWidth", 0) || 0) > 0 ? Number(l("maxWidth", 0) || 0) : null,
			maxHeight: Number(l("maxHeight", 0) || 0) > 0 ? Number(l("maxHeight", 0) || 0) : null,
			workflowType: String(l("workflowType", "") || "").trim().toUpperCase() || null,
			workflowId: String(l("workflowId", "") || "").trim() || null,
			workflowModel: String(l("workflowModelFilter", "") || "").trim() || null,
			runsOn: String(l("workflowRunsOnFilter", "") || "").trim().toLowerCase() || null,
			dateRange: String(l("dateRangeFilter", "") || "").trim().toLowerCase() || null,
			dateExact: String(l("dateExactFilter", "") || "").trim() || null
		};
	}, C = async (e = "") => {
		let t = Date.now();
		if (t - Number(h || 0) < 15e3) return;
		h = t;
		try {
			let e = await i();
			if (e?.ok && e?.data) {
				let t = Number(e.data?.total || 0) || 0, n = Number(e.data?.eligible_total || 0) || 0, r = Number(e.data?.coverage_ratio ?? NaN);
				if (t <= 10) {
					j(I("toast.aiSearchNeedsBackfill", "AI search index is almost empty ({count} vectors). Run Enrich, then Vector Backfill for existing assets.", { count: t }), "warn", 6500);
					return;
				}
				if (n > 0 && Number.isFinite(r) && r > 0 && r < .75) {
					j(I("toast.aiSearchPartiallyIndexed", "AI search index is only partially built ({indexed}/{eligible}, {percent}%). Run Vector Backfill for existing assets.", {
						indexed: t,
						eligible: n,
						percent: Math.round(r * 100)
					}), "warn", 7e3);
					return;
				}
			}
		} catch {}
		let n = b(e, I("toast.aiSearchUnavailable", "AI search is currently unavailable. Falling back to normal search."));
		j(n, "warn", 5200);
	}, w = async (r, i = {}) => {
		let a = String(r || "").trim(), o = /^ai:\s*/i.test(a);
		o && (a = a.replace(/^ai:\s*/i, "").trim());
		let s = y(), c = s && v();
		if (!s) return await t(e, a || "*", i);
		let u = c || o, d = !1, f = "";
		if (u && a && a !== "*") {
			d = !0;
			let t = S();
			try {
				let r = await Te(a, {
					topK: 100,
					scope: l("scope", "output") || "output",
					customRootId: l("customRootId", "") || "",
					...t
				});
				if (r?.ok && Array.isArray(r.data) && r.data.length > 0 && x(r.data)) return await n(e, r.data, {
					title: `AI Search: "${a}" (${r.data.length} results)`,
					reset: !0,
					...i
				});
				r?.ok === !1 && (f = b(r?.error || r?.message, f));
			} catch (e) {
				f = b(e, f), console.debug?.("[Majoor] Hybrid search failed, trying pure semantic", e);
			}
			try {
				let r = await st(a, {
					topK: 100,
					scope: l("scope", "output") || "output",
					customRootId: l("customRootId", "") || "",
					...t
				});
				if (r?.ok && Array.isArray(r.data) && r.data.length > 0) return await n(e, r.data, {
					title: `AI Search: "${a}" (${r.data.length} results)`,
					reset: !0,
					...i
				});
				r?.ok === !1 && (f = b(r?.error || r?.message, f));
			} catch (e) {
				f = b(e, f), console.debug?.("[Majoor] Semantic search failed, falling back to FTS", e);
			}
		}
		let p = await t(e, a || "*", i);
		return d && f && (Number(p?.count || 0) || 0) === 0 && C(f), p;
	}, T = async (t = {}) => {
		let i = String(e.dataset.mjrViewScope || "").trim().toLowerCase(), a = String(l("viewScope", c?.viewScope || "") || "").trim().toLowerCase();
		e.dataset.mjrScope = l("scope", "output"), e.dataset.mjrViewScope = a, e.dataset.mjrCustomRootId = l("customRootId", "") || "";
		let s = l("currentFolderRelativePath", "") || "";
		e.dataset.mjrSubfolder = s, e.dataset.mjrFilterKind = l("kindFilter", "") || "", e.dataset.mjrFilterWorkflowOnly = l("workflowOnly", !1) ? "1" : "0", e.dataset.mjrFilterMinRating = String(l("minRating", 0) || 0), e.dataset.mjrFilterMinSizeMB = String(l("minSizeMB", 0) || 0), e.dataset.mjrFilterMaxSizeMB = String(l("maxSizeMB", 0) || 0), e.dataset.mjrFilterResolutionCompare = String(l("resolutionCompare", "gte") || "gte"), e.dataset.mjrFilterMinWidth = String(l("minWidth", 0) || 0), e.dataset.mjrFilterMinHeight = String(l("minHeight", 0) || 0), e.dataset.mjrFilterMaxWidth = String(l("maxWidth", 0) || 0), e.dataset.mjrFilterMaxHeight = String(l("maxHeight", 0) || 0), e.dataset.mjrFilterWorkflowType = String(l("workflowType", "") || ""), e.dataset.mjrFilterWorkflowId = String(l("workflowId", "") || ""), e.dataset.mjrFilterWorkflowModel = String(l("workflowModelFilter", "") || ""), e.dataset.mjrFilterWorkflowRunsOn = String(l("workflowRunsOnFilter", "") || ""), e.dataset.mjrFilterDateRange = l("dateRangeFilter", "") || "", e.dataset.mjrFilterDateExact = l("dateExactFilter", "") || "", e.dataset.mjrSort = l("sort", "mtime_desc") || "mtime_desc", e.dataset.mjrCollectionId = l("collectionId", "") || "", e.dataset.mjrSemanticMode = v() ? "1" : "0";
		try {
			e.dataset.mjrQuery = String(o?.() ?? "*") || "*";
		} catch (e) {
			console.debug?.(e);
		}
		e.dataset.mjrGroupStacks = z.EXECUTION_GROUPING_ENABLED && (l("scope", "output") === "output" || l("scope", "output") === "all") ? "1" : "0";
		try {
			let t = Array.isArray(l("selectedAssetIds", [])) ? l("selectedAssetIds", []).filter(Boolean).map(String) : [];
			t.length ? (e.dataset.mjrSelectedAssetIds = JSON.stringify(t), e.dataset.mjrSelectedAssetId = String(l("activeAssetId", "") || t[0] || "")) : (delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId);
		} catch (e) {
			console.debug?.(e);
		}
		if (l("scope", "output") === "custom" && !l("customRootId", "") && !l("currentFolderRelativePath", "") && u("currentFolderRelativePath", ""), l("collectionId", "")) {
			let t = await r?.(l("collectionId", ""));
			if (t?.ok && t.data && Array.isArray(t.data.assets)) {
				let r = l("collectionName", "") ? `Collection: ${l("collectionName", "")}` : "Collection", i = await n(e, t.data.assets, {
					title: r,
					reset: !0
				});
				try {
					u("lastGridCount", Number(i?.count || 0) || 0), u("lastGridTotal", Number(i?.total || 0) || 0), e.dispatchEvent?.(new CustomEvent("mjr:grid-stats", { detail: i || {} }));
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
			u("collectionId", ""), u("collectionName", "");
		}
		let d = a;
		if (d === "similar") {
			let r = Array.isArray(l("similarResults", [])) ? l("similarResults", []) : [], i = Array.isArray(c?.similarResults) ? c.similarResults : [], a = r.length > 0 ? r : i, o = String(l("similarSourceAssetId", c?.similarSourceAssetId || "") || "").trim(), s = await n(e, a, {
				title: String(l("similarTitle", c?.similarTitle || "") || I("search.similarResults", "Similar to asset #{id} ({n} results)", {
					id: o || "?",
					n: a.length
				})).trim() || "Similar",
				reset: !0,
				...t
			});
			try {
				u("lastGridCount", Number(s?.count || 0) || 0), u("lastGridTotal", Number(s?.total || 0) || 0), e.dispatchEvent?.(new CustomEvent("mjr:grid-stats", { detail: s || {} }));
			} catch (e) {
				console.debug?.(e);
			}
			return;
		}
		let f = i === "similar" && d !== "similar", p = await w(o(), {
			...t,
			preserveVisibleUntilReady: t.preserveVisibleUntilReady ?? !f
		});
		try {
			let e = window.MajoorMetrics?.hasTimer?.("searchQuery") ? window.MajoorMetrics?.endTimer?.("searchQuery", "searchQuery") : 0;
			typeof e == "number" && e > 0 && window.MajoorMetrics?.trackSearchQuery?.(e);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			u("lastGridCount", Number(p?.count || 0) || 0), u("lastGridTotal", Number(p?.total || 0) || 0), e.dispatchEvent?.(new CustomEvent("mjr:grid-stats", { detail: p || {} }));
		} catch (e) {
			console.debug?.(e);
		}
	}, E = null, D = async () => {
		if (f = !0, !d) {
			d = !0;
			try {
				for (; f;) {
					let e = { ...p || {} };
					p = {}, f = !1;
					try {
						let t = y() && (v() || String(o?.() || "").length >= 12);
						await _(() => T(e), t ? 15e4 : g);
					} catch (e) {
						try {
							let t = Date.now();
							t - Number(m || 0) > 2e3 && (m = t, console.warn("[Majoor] Grid reload failed", e));
						} catch (e) {
							console.debug?.(e);
						}
					}
				}
			} finally {
				d = !1;
			}
		}
	};
	return { reloadGrid: (e = {}) => new Promise((t, n) => {
		p = {
			...p || {},
			...e || {}
		}, E && clearTimeout(E), E = setTimeout(() => {
			E = null, D().then(t).catch(n);
		}, 30);
	}) };
}
// ui/features/panel/controllers/browserNavigationController.ts
function p_({ state: e, gridContainer: t, folderBreadcrumb: n, folderBreadcrumbController: r = null, customSelect: i, reloadGrid: a, clearSelection: o = null, onContextChanged: s = null, lifecycleSignal: c = null } = {}) {
	let { read: l, write: u } = lg(e, [
		"scope",
		"customRootId",
		"currentFolderRelativePath"
	]), d = [], f = (e) => String(e || "").trim().replaceAll("\\", "/"), p = (e) => /^[a-zA-Z]:$/.test(String(e || "").trim()), m = () => f(l("currentFolderRelativePath", "") || ""), h = (e, t) => {
		let n = f(t);
		Array.isArray(e) && (n || n === "") && (e.length ? f(e[e.length - 1]) : null) !== n && e.push(n);
	}, g = (e, t) => {
		let n = f(t);
		if (!Array.isArray(e)) return null;
		for (; e.length;) {
			let t = f(e.pop());
			if (t !== n) return t;
		}
		return null;
	}, _ = (e) => {
		let n = f(e);
		u("currentFolderRelativePath", n);
		try {
			t?.dataset && (t.dataset.mjrSubfolder = n);
		} catch (e) {
			console.debug?.(e);
		}
	}, v = (e) => {
		if (f(e?.filename || "") === "..") return y(m());
		let t = f(e?.subfolder || "");
		if (t) return t;
		let n = f(e?.filepath || e?.path || "");
		if (n) return String(e?.kind || "").toLowerCase() === "folder" ? n : y(n) || n;
		let r = f(e?.filename || "");
		if (!r) return m();
		let i = m();
		return i ? `${i}/${r}`.replace(/\/{2,}/g, "/") : r;
	}, y = (e) => {
		let t = f(e);
		if (!t) return "";
		let n = t.split("/").filter(Boolean);
		return n.length ? n.length === 1 ? p(n[0]) ? `${n[0]}/` : "" : (n.pop(), n.length === 1 && p(n[0]) ? `${n[0]}/` : n.join("/")) : "";
	}, b = () => {
		try {
			s?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			T();
		} catch (e) {
			console.debug?.(e);
		}
	}, x = () => {
		try {
			t && typeof t.scrollTop == "number" && (t.scrollTop = 0);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let e = t?.parentElement || null;
			e && typeof e.scrollTop == "number" && (e.scrollTop = 0);
		} catch (e) {
			console.debug?.(e);
		}
	}, S = async (e, { pushHistory: t = !0 } = {}) => {
		let n = m(), r = f(e);
		if (n !== r) {
			t && h(d, n), _(r), x(), b();
			try {
				o?.();
			} catch (e) {
				console.debug?.(e);
			}
			await a?.();
		}
	}, C = async () => {
		u("customRootId", ""), _(""), x(), b();
		try {
			o?.();
		} catch (e) {
			console.debug?.(e);
		}
		await a?.();
	}, w = (e) => {
		if (typeof r?.setFolderBreadcrumb != "function") return !1;
		try {
			return r.setFolderBreadcrumb(e), !0;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, T = () => {
		let e = String(l("scope", "") || "") === "custom", t = String(l("currentFolderRelativePath", "") || "").trim().replaceAll("\\", "/"), r = e || !!t, a = String(l("customRootId", "") || "").trim(), o = (() => {
			if (!a) return "";
			try {
				let e = i?.selectedOptions?.[0] || null;
				return String(e?.textContent || "").trim();
			} catch {
				return "";
			}
		})();
		if (!r) {
			if (d.length = 0, w({ visible: !1 })) return;
			n.style.display = "none", n.replaceChildren();
			return;
		}
		let s = !!String(l("customRootId", "") || "").trim(), u = s && !t, f = !!t, h = d.length === 0 && !u && !f, _ = !t || y(m()) === m(), v = async () => {
			let e = g(d, m());
			if (e != null) {
				await S(e, { pushHistory: !1 });
				return;
			}
			let t = m();
			if (t) {
				let e = y(t);
				if (e === t) {
					s && await C();
					return;
				}
				await S(e, { pushHistory: !1 });
			} else u && await C();
		}, b = async () => {
			let e = y(m());
			e === m() ? s && await C() : await S(e);
		}, x = (e, t, n = !1, r = !1) => ({
			label: String(e || ""),
			target: String(t || ""),
			current: !!n,
			isHome: r,
			onClick: async () => {
				r && String(l("customRootId", "") || "").trim() ? await C() : await S(t);
			}
		}), T = [x(I("label.computer", "Folders"), "", !t && !a, !0)];
		if (a && T.push(x(o || a, "", !t)), t) {
			let e = t.split("/").filter(Boolean), n = "";
			for (let t = 0; t < e.length; t++) n = n ? `${n}/${e[t]}`.replace(/\/{2,}/g, "/") : p(e[t]) ? `${e[t]}/` : e[t], T.push(x(e[t], n, t === e.length - 1));
		}
		if (w({
			visible: !0,
			back: {
				label: I("btn.back", "Back"),
				disabled: h,
				onClick: v
			},
			up: {
				label: I("btn.up", "Up"),
				disabled: _,
				onClick: b
			},
			items: T
		})) return;
		n.style.display = "flex", n.replaceChildren();
		let E = document.createElement("button");
		E.type = "button", E.textContent = I("btn.back", "Back"), E.className = "mjr-btn-link mjr-folder-breadcrumb-action", E.disabled = h, E.addEventListener("click", v, { signal: c || void 0 }), n.appendChild(E);
		let D = document.createElement("button");
		D.type = "button", D.textContent = I("btn.up", "Up"), D.className = "mjr-btn-link mjr-folder-breadcrumb-action", D.disabled = _, D.addEventListener("click", b, { signal: c || void 0 }), n.appendChild(D);
		let O = document.createElement("span");
		O.textContent = "|", O.className = "mjr-folder-breadcrumb-separator", n.appendChild(O);
		let k = (e, t, n = !1, r = !1) => {
			let i = document.createElement("button");
			return i.type = "button", i.textContent = e, i.className = n ? "mjr-btn-link mjr-folder-breadcrumb-segment is-current" : "mjr-btn-link mjr-folder-breadcrumb-segment", n ? i.disabled = !0 : i.addEventListener("click", async () => {
				r && String(l("customRootId", "") || "").trim() ? await C() : await S(t);
			}, { signal: c || void 0 }), i;
		};
		for (let e = 0; e < T.length; e++) {
			if (e > 0) {
				let e = document.createElement("span");
				e.textContent = "/", e.className = "mjr-folder-breadcrumb-separator", n.appendChild(e);
			}
			let t = T[e];
			n.appendChild(k(t.label, t.target, t.current, t.isHome));
		}
	};
	return {
		renderBreadcrumb: T,
		resetHistory: () => {
			d.length = 0;
		},
		bindGridFolderNavigation: () => {
			let e = async (e) => {
				let t = e?.detail?.asset || null, n = String(t?.root_id || "").trim();
				if (n && !String(l("customRootId", "") || "").trim() && i && (i.value = n, i.value === n)) {
					d.length = 0, i.dispatchEvent(new Event("change"));
					return;
				}
				let r = v(t || {}), s = m();
				if (r !== s) {
					h(d, s), _(r), x(), b();
					try {
						o?.();
					} catch (e) {
						console.debug?.(e);
					}
					try {
						await a?.();
					} catch (e) {
						console.debug?.(e);
					}
				}
			}, n = async (e) => {
				let t = String(e?.detail?.subfolder || "").trim().replaceAll("\\", "/"), n = m();
				if (t !== n) {
					h(d, n), _(t), x(), b();
					try {
						o?.();
					} catch (e) {
						console.debug?.(e);
					}
					try {
						await a?.();
					} catch (e) {
						console.debug?.(e);
					}
				}
			};
			t?.addEventListener?.("mjr:custom-subfolder-changed", n, { signal: c || void 0 }), t?.addEventListener?.("mjr:open-folder-asset", e, { signal: c || void 0 });
			try {
				t._mjrHasCustomSubfolderHandler = !0;
			} catch (e) {
				console.debug?.(e);
			}
			return () => {
				try {
					t?.removeEventListener?.("mjr:custom-subfolder-changed", n);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					t?.removeEventListener?.("mjr:open-folder-asset", e);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					t._mjrHasCustomSubfolderHandler = !1;
				} catch (e) {
					console.debug?.(e);
				}
			};
		},
		notifyContext: b
	};
}
// ui/features/panel/controllers/scopeController.ts
function m_({ state: e, tabButtons: t, customMenuBtn: n, customPopover: r, popovers: i, reloadGrid: a, reconcileSelection: o = null, onChanged: s = null, onScopeChanged: c = null, onBeforeReload: l = null }) {
	let u = 0, { panelStore: d, read: f, write: p, controllerState: m } = lg(e, [
		"scope",
		"customRootId",
		"currentFolderRelativePath",
		"workflowType",
		"workflowId",
		"sort",
		"collectionId",
		"collectionName",
		"viewScope",
		"similarResults",
		"similarTitle",
		"similarSourceAssetId"
	]), h = ({ viewScope: e = "", similarResults: t = [], similarTitle: n = "", similarSourceAssetId: r = "" } = {}) => {
		p("viewScope", e), p("similarResults", t), p("similarTitle", n), p("similarSourceAssetId", r);
	}, g = () => {
		try {
			return !!(String(f("viewScope", "") || "").trim().toLowerCase() === "similar" || Array.isArray(f("similarResults", [])) && f("similarResults", []).length > 0 || String(f("similarTitle", "") || "").trim());
		} catch {
			return !1;
		}
	}, _ = () => {
		h();
	}, v = () => {
		let e = Object.values(t || {}), a = String(f("viewScope", "") || f("scope", "output")).toLowerCase();
		e.forEach((e) => {
			let t = e?.dataset?.scope === a;
			e?.classList?.toggle?.("is-active", t);
		});
		try {
			let e = t?.tabSimilar;
			e && (e.style.display = g() ? "" : "none");
		} catch (e) {
			console.debug?.(e);
		}
		n.style.display = "none", r.style.display = "none", i.close(r);
	};
	return {
		setScope: async (e) => {
			let t = ++u, n = /* @__PURE__ */ new Set([
				"output",
				"outputs",
				"input",
				"inputs",
				"all",
				"custom",
				"workflow",
				"similar"
			]), r = String(e || "").toLowerCase();
			if (!n.has(r)) return;
			if (r === "similar") {
				if (!g()) return;
				p("viewScope", "similar"), v();
				try {
					s?.();
				} catch (e) {
					console.debug?.(e);
				}
				try {
					await l?.(m());
				} catch (e) {
					console.debug?.(e);
				}
				await a();
				return;
			}
			p("collectionId", ""), p("collectionName", ""), p("searchQuery", ""), _();
			let i = r === "outputs" ? "output" : r === "inputs" ? "input" : r;
			if (d?.navigateToScope) try {
				d.navigateToScope(i, { folder: "" });
			} catch (e) {
				console.debug?.(e), p("scope", i), p("currentFolderRelativePath", "");
			}
			else p("scope", i), p("currentFolderRelativePath", "");
			String(f("scope", i)) !== "custom" && p("customRootId", ""), v();
			try {
				s?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await c?.(m());
			} catch (e) {
				console.debug?.(e);
			}
			if (t === u) {
				try {
					await l?.(m());
				} catch (e) {
					console.debug?.(e);
				}
				if (t === u) {
					try {
						o?.();
					} catch (e) {
						console.debug?.(e);
					}
					await a();
				}
			}
		},
		setActiveTabStyles: v,
		clearSimilarScope: async ({ reload: e = !0 } = {}) => {
			let t = g();
			_(), p("searchQuery", ""), v();
			try {
				s?.();
			} catch (e) {
				console.debug?.(e);
			}
			t && e && await a();
		}
	};
}
// ui/features/panel/controllers/contextController.ts
var h_ = (e, t) => {
	if (e) try {
		e.value = t;
	} catch (e) {
		console.debug?.(e);
	}
}, g_ = (e, t) => {
	if (e) try {
		e.checked = !!t;
	} catch (e) {
		console.debug?.(e);
	}
};
function __({ state: e, gridContainer: t, filterBtn: n, sortBtn: r, collectionsBtn: i, searchInputEl: a, kindSelect: o, wfCheckbox: s, workflowTypeSelect: c, workflowIdInput: l, workflowModelInput: u, workflowRunsOnSelect: d, ratingSelect: f, minSizeInput: p, maxSizeInput: m, minWidthInput: h, minHeightInput: g, maxWidthInput: _, maxHeightInput: v, resolutionPresetSelect: y, dateRangeSelect: b, dateExactInput: x, scopeController: S, sortController: C, updateSummaryBar: w, reloadGrid: T, extraActions: E = null, getExtraContext: D = null } = {}) {
	let O = e && typeof e == "object" ? e : {}, { read: k, write: A, controllerState: j } = lg(e, /* @__PURE__ */ "searchQuery.scope.collectionId.collectionName.customRootId.customRootLabel.currentFolderRelativePath.kindFilter.workflowOnly.minRating.minSizeMB.maxSizeMB.minWidth.minHeight.maxWidth.maxHeight.resolutionCompare.workflowType.workflowId.workflowModelFilter.workflowRunsOnFilter.dateRangeFilter.dateExactFilter.sort.viewScope.similarResults.similarTitle.similarSourceAssetId".split(".")), M = (e, t) => {
		A(e, t);
	}, N = (e, t = "") => k(e, t), ee = () => ({
		...O || {},
		...j?.() || {},
		customRootLabel: N("customRootLabel", "")
	}), te = () => {
		try {
			E?.resetBrowserHistory?.();
		} catch (e) {
			console.debug?.(e);
		}
	}, ne = () => {
		try {
			let e = t?.closest?.(".mjr-assets-manager") || document.querySelector?.(".mjr-assets-manager") || document.documentElement;
			if (!e?.style?.setProperty) return;
			e.style.setProperty("--mjr-star-active", String(z.BADGE_STAR_COLOR || "#FFD45A")), e.style.setProperty("--mjr-badge-image", String(z.BADGE_IMAGE_COLOR || "#2196F3")), e.style.setProperty("--mjr-badge-video", String(z.BADGE_VIDEO_COLOR || "#9C27B0")), e.style.setProperty("--mjr-badge-audio", String(z.BADGE_AUDIO_COLOR || "#FF9800")), e.style.setProperty("--mjr-badge-model3d", String(z.BADGE_MODEL3D_COLOR || "#4CAF50")), e.style.setProperty("--mjr-badge-duplicate-alert", String(z.BADGE_DUPLICATE_ALERT_COLOR || "#FF1744"));
		} catch (e) {
			console.debug?.(e);
		}
	}, P = {
		clearQuery: async () => {
			try {
				h_(a, ""), M("searchQuery", "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearCollection: async () => {
			try {
				M("collectionId", ""), M("collectionName", "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearScope: async () => {
			try {
				if (String(e?.viewScope || "").trim().toLowerCase() === "similar" && typeof E?.clearSimilarScope == "function") {
					await E.clearSimilarScope();
					return;
				}
			} catch (e) {
				console.debug?.(e);
			}
			let n = !1;
			try {
				M("customRootId", ""), M("customRootLabel", ""), M("currentFolderRelativePath", ""), delete t?.dataset?.mjrSubfolder, te(), typeof S?.setScope == "function" ? (await S.setScope("output"), n = !0) : (M("scope", "output"), S?.setActiveTabStyles?.());
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n || await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearCustomRoot: async () => {
			try {
				M("customRootId", ""), M("customRootLabel", ""), M("currentFolderRelativePath", ""), delete t?.dataset?.mjrSubfolder, te();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearFolder: async () => {
			try {
				M("currentFolderRelativePath", ""), delete t?.dataset?.mjrSubfolder, te();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearKind: async () => {
			try {
				M("kindFilter", ""), h_(o, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearMinRating: async () => {
			try {
				M("minRating", 0), h_(f, "0");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowOnly: async () => {
			try {
				M("workflowOnly", !1), g_(s, !1);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowType: async () => {
			try {
				M("workflowType", ""), h_(c, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowId: async () => {
			try {
				M("workflowId", ""), h_(l, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowModel: async () => {
			try {
				M("workflowModelFilter", ""), h_(u, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowRunsOn: async () => {
			try {
				M("workflowRunsOnFilter", ""), h_(d, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearSize: async () => {
			try {
				M("minSizeMB", 0), M("maxSizeMB", 0), h_(p, ""), h_(m, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearResolution: async () => {
			try {
				M("minWidth", 0), M("minHeight", 0), M("maxWidth", 0), M("maxHeight", 0), h_(h, ""), h_(g, ""), h_(_, ""), h_(v, ""), h_(y, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearDateRange: async () => {
			try {
				M("dateRangeFilter", ""), h_(b, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearDateExact: async () => {
			try {
				M("dateExactFilter", ""), h_(x, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearSort: async () => {
			try {
				M("sort", "mtime_desc"), C?.setSortIcon?.(N("sort", "mtime_desc")), C?.renderSortMenu?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearAll: async () => {
			let e = !1;
			try {
				h_(a, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				M("collectionId", ""), M("collectionName", ""), M("kindFilter", ""), M("workflowOnly", !1), M("minRating", 0), M("minSizeMB", 0), M("maxSizeMB", 0), M("minWidth", 0), M("minHeight", 0), M("maxWidth", 0), M("maxHeight", 0), M("resolutionCompare", "gte"), M("workflowType", ""), M("workflowId", ""), M("workflowModelFilter", ""), M("workflowRunsOnFilter", ""), M("dateRangeFilter", ""), M("dateExactFilter", ""), M("sort", "mtime_desc"), M("customRootId", ""), M("customRootLabel", ""), M("currentFolderRelativePath", ""), delete t?.dataset?.mjrSubfolder, te();
				try {
					await E?.clearTransientContext?.();
				} catch (e) {
					console.debug?.(e);
				}
				typeof S?.setScope == "function" ? (await S.setScope("output"), e = !0) : (M("scope", "output"), S?.setActiveTabStyles?.());
			} catch (e) {
				console.debug?.(e);
			}
			try {
				h_(o, ""), g_(s, !1), h_(c, ""), h_(l, ""), h_(u, ""), h_(d, ""), h_(f, "0"), h_(p, ""), h_(m, ""), h_(h, ""), h_(g, ""), h_(_, ""), h_(v, ""), h_(y, ""), h_(b, ""), h_(x, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				C?.setSortIcon?.(N("sort", "mtime_desc")), C?.renderSortMenu?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				e || await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	if (E && typeof E == "object") {
		let e = /* @__PURE__ */ new Set([
			"__proto__",
			"constructor",
			"prototype"
		]);
		for (let [t, n] of Object.entries(E)) e.has(String(t)) || (P[t] = n);
	}
	return {
		update: () => {
			let e = String(a?.value || "").trim(), o = d_(a), s = ee(), c = !!(N("kindFilter", "") || N("workflowOnly", !1) || (Number(N("minRating", 0) || 0) || 0) > 0 || (Number(N("minSizeMB", 0) || 0) || 0) > 0 || (Number(N("maxSizeMB", 0) || 0) || 0) > 0 || (Number(N("minWidth", 0) || 0) || 0) > 0 || (Number(N("minHeight", 0) || 0) || 0) > 0 || (Number(N("maxWidth", 0) || 0) || 0) > 0 || (Number(N("maxHeight", 0) || 0) || 0) > 0 || String(N("workflowType", "") || "").trim().length > 0 || String(N("workflowId", "") || "").trim().length > 0 || String(N("workflowModelFilter", "") || "").trim().length > 0 || String(N("workflowRunsOnFilter", "") || "").trim().length > 0 || N("dateRangeFilter", "") || N("dateExactFilter", "")), l = String(N("sort", "mtime_desc") || "mtime_desc") !== "mtime_desc", u = !!N("collectionId", "");
			try {
				n?.classList?.toggle?.("mjr-context-active", c), r?.classList?.toggle?.("mjr-context-active", l), i?.classList?.toggle?.("mjr-context-active", u);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let n = typeof D == "function" && D() || {};
				w?.({
					state: s,
					gridContainer: t,
					context: {
						rawQuery: e || o,
						...n
					},
					actions: P
				});
			} catch (e) {
				console.debug?.(e);
			}
			ne();
		},
		actions: P
	};
}
// ui/features/panel/controllers/customRootsController.ts
function v_({ state: e, customSelect: t, customRemoveBtn: n, comfyConfirm: r, comfyPrompt: i, comfyToast: a, get: o, post: s, ENDPOINTS: c, reloadGrid: l, onRootChanged: u = null }) {
	let d = e && typeof e == "object" ? e : {}, { read: f, write: p } = lg(e, [
		"customRootId",
		"customRootLabel",
		"currentFolderRelativePath"
	]), m = (e) => {
		p("customRootLabel", String(e || ""));
	}, h = async (e = null) => {
		let r = t.querySelector("option[value=\"\"]")?.textContent || I("label.selectFolder", "Select folder...");
		t.innerHTML = "";
		let i = document.createElement("option");
		i.value = "", i.textContent = I("msg.loading"), i.disabled = !0, t.appendChild(i), t.disabled = !0;
		try {
			let i = await o(c.CUSTOM_ROOTS), a = i && i.ok && Array.isArray(i.data) ? i.data : [];
			t.innerHTML = "";
			let s = document.createElement("option");
			s.value = "", s.textContent = r, t.appendChild(s), a.forEach((e) => {
				let n = document.createElement("option");
				n.value = e.id, n.textContent = e.name || e.path || e.id, t.appendChild(n);
			});
			let l = e || f("customRootId", "");
			if (l && a.some((e) => e.id === l)) {
				t.value = l, p("customRootId", l);
				try {
					let e = t.options[t.selectedIndex];
					m(String(e?.text || "").trim());
				} catch {
					m("");
				}
			} else t.value = "", p("customRootId", ""), m("");
			n.disabled = !f("customRootId", "");
		} catch (e) {
			console.warn("Majoor: failed to load custom roots", e), t.innerHTML = "";
			let n = document.createElement("option");
			n.value = "", n.textContent = I("msg.errorLoadingFolders"), n.disabled = !0, t.appendChild(n);
		} finally {
			t.disabled = !1;
		}
	};
	return {
		refreshCustomRoots: h,
		bind: ({ customAddBtn: n, customRemoveBtn: o }) => {
			let g = [], _ = (e, t, n) => {
				if (e?.addEventListener && typeof n == "function") {
					try {
						e.addEventListener(t, n);
					} catch {
						return;
					}
					g.push(() => {
						try {
							e.removeEventListener(t, n);
						} catch (e) {
							console.debug?.(e);
						}
					});
				}
			};
			return _(t, "change", async () => {
				if (!t.disabled) {
					p("customRootId", t.value || "");
					try {
						let e = t.options[t.selectedIndex];
						m(String(e?.text || "").trim());
					} catch {
						m("");
					}
					p("currentFolderRelativePath", ""), o.disabled = !f("customRootId", "");
					try {
						await u?.(d);
					} catch (e) {
						console.debug?.(e);
					}
					await l();
				}
			}), n && (n.disabled = !1, n.title = I("btn.add", "Add")), _(n, "click", async () => {
				let t = "";
				try {
					let e = await s(c.BROWSE_FOLDER, {});
					e?.ok && (t = String(e?.data?.path || "").trim());
				} catch (e) {
					console.debug?.(e);
				}
				if (!t) {
					let e = await i(I("dialog.enterFolderPath", "Enter folder path"), "");
					t = String(e || "").trim();
				}
				if (!t) return;
				let n = await i(I("dialog.folderLabelOptional", "Folder label (optional)"), ""), r = await s(c.CUSTOM_ROOTS, {
					path: t,
					label: String(n || "").trim() || void 0
				});
				if (!r?.ok) {
					a(r?.error || I("toast.failedAddFolder", "Failed to add browser folder"), "error");
					return;
				}
				let o = String(r?.data?.id || "").trim() || null;
				await h(o);
				try {
					await u?.(e);
				} catch (e) {
					console.debug?.(e);
				}
				await l(), a(I("toast.folderAdded", "Folder added"), "success");
			}), _(o, "click", async () => {
				if (!f("customRootId", "")) return;
				let e = t.options[t.selectedIndex], n = e ? e.text : I("label.thisFolder", "this folder");
				if (await r(I("dialog.removeFolder", `Remove the browser folder "${n}"?`, { name: n }), I("dialog.customFoldersTitle", "Majoor: Browser Folders"))) {
					o.disabled = !0, o.textContent = I("btn.removing");
					try {
						let e = await s(c.CUSTOM_ROOTS_REMOVE, { id: f("customRootId", "") });
						if (!e?.ok) {
							a(e?.error || I("toast.failedRemoveFolder", "Failed to remove browser folder"), "error");
							return;
						}
						a(I("toast.folderRemoved", "Folder removed"), "success"), p("customRootId", ""), m(""), p("currentFolderRelativePath", ""), await h(), await l();
					} catch (e) {
						console.warn("Majoor: remove custom root failed", e), a(I("toast.errorRemovingFolder", "An error occurred while removing the browser folder"), "error");
					} finally {
						o.disabled = !f("customRootId", ""), o.textContent = I("btn.remove");
					}
				}
			}), () => {
				for (let e of g.splice(0)) try {
					e();
				} catch (e) {
					console.debug?.(e);
				}
			};
		}
	};
}
// ui/features/panel/controllers/sortController.ts
function y_({ state: e, sortBtn: t, sortMenu: n, sortPopover: r, popovers: i, reloadGrid: a, onChanged: o = null }) {
	let { read: s, write: c } = lg(e, ["sort"]), l = () => [
		{
			key: "mtime_desc",
			label: I("sort.newest")
		},
		{
			key: "mtime_asc",
			label: I("sort.oldest")
		},
		{
			key: "name_asc",
			label: I("sort.nameAZ")
		},
		{
			key: "name_desc",
			label: I("sort.nameZA")
		},
		{
			key: "rating_desc",
			label: I("sort.ratingHigh")
		},
		{
			key: "size_desc",
			label: I("sort.sizeDesc")
		},
		{
			key: "size_asc",
			label: I("sort.sizeAsc")
		}
	], u = (e) => {
		let n = t.querySelector("i");
		n && (n.className = e === "name_asc" ? "pi pi-sort-alpha-down" : e === "name_desc" ? "pi pi-sort-alpha-up" : e === "mtime_asc" ? "pi pi-sort-amount-up-alt" : e === "rating_desc" ? "pi pi-star-fill" : e === "size_desc" ? "pi pi-sort-numeric-down-alt" : e === "size_asc" ? "pi pi-sort-numeric-up-alt" : "pi pi-sort-amount-down");
	}, d = () => {
		n.replaceChildren();
		let e = l();
		for (let t of e) {
			let e = t.key === s("sort", "mtime_desc"), l = document.createElement("button");
			l.type = "button", l.className = "mjr-menu-item", l.style.cssText = `
                display:flex;
                align-items:center;
                justify-content:space-between;
                width:100%;
                gap:10px;
                padding:9px 10px;
                border-radius:9px;
                border:1px solid ${e ? "rgba(120,190,255,0.68)" : "rgba(120,190,255,0.18)"};
                background:${e ? "linear-gradient(135deg, rgba(70,130,255,0.28), rgba(20,95,185,0.22))" : "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))"};
                box-shadow:${e ? "0 0 0 1px rgba(160,210,255,0.22) inset, 0 8px 18px rgba(35,95,185,0.26)" : "none"};
                transition: border-color 120ms ease, background 120ms ease, box-shadow 120ms ease;
            `;
			let f = document.createElement("span");
			f.className = "mjr-menu-item-label", f.textContent = t.label, f.style.cssText = `font-weight:${e ? "700" : "600"}; color:${e ? "rgba(208,234,255,0.98)" : "var(--fg-color, #e6edf7)"};`;
			let p = document.createElement("i");
			p.className = "pi pi-check mjr-menu-item-check", p.style.cssText = `opacity:${e ? "1" : "0"}; color: rgba(133,203,255,0.98);`, l.appendChild(f), l.appendChild(p), l.addEventListener("mouseenter", () => {
				e || (l.style.borderColor = "rgba(145,205,255,0.4)", l.style.background = "linear-gradient(135deg, rgba(80,140,255,0.18), rgba(32,100,200,0.14))");
			}), l.addEventListener("mouseleave", () => {
				e || (l.style.borderColor = "rgba(120,190,255,0.18)", l.style.background = "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))");
			}), l.addEventListener("click", async () => {
				c("sort", t.key), u(s("sort", "mtime_desc")), d();
				try {
					o?.();
				} catch (e) {
					console.debug?.(e);
				}
				r.style.display = "none", i.close(r), await a();
			}), n.appendChild(l);
		}
	};
	return {
		bind: ({ onBeforeToggle: e } = {}) => {
			u(s("sort", "mtime_desc")), d(), t.addEventListener("click", (n) => {
				n.stopPropagation();
				try {
					e?.();
				} catch (e) {
					console.debug?.(e);
				}
				d(), i.toggle(r, t);
			});
		},
		renderSortMenu: d,
		setSortIcon: u
	};
}
// ui/features/panel/controllers/sidebarController.ts
var b_ = "_mjrRescanning", x_ = 1500, S_ = (e) => /^\d+$/.test(String(e ?? "").trim());
async function C_({ card: e, asset: t, sidebar: n, onAssetUpdated: r }) {
	if (!e || !t || globalThis._mjrMaintenanceActive) return;
	try {
		let t = Date.now();
		if (t - (Number(e[b_] || 0) || 0) < x_) return;
		e[b_] = t;
	} catch (e) {
		console.debug?.(e);
	}
	let i = e.querySelector(".mjr-workflow-dot");
	try {
		i && (Qt(i, "pending", "Pending: metadata refresh in progress", { asset: t }), i.classList.add("mjr-pulse-animation"), i.style.cursor = "progress", i.title = I("tooltip.pendingRefresh", "Pending: metadata refresh in progress"));
	} catch (e) {
		console.debug?.(e);
	}
	try {
		j(I("toast.rescanUpdatingAiIndex", "Rescanning file + updating AI index..."), "info", 2200);
	} catch (e) {
		console.debug?.(e);
	}
	let a = {
		filename: t.filename,
		subfolder: t.subfolder || "",
		type: String(t.type || "output").toLowerCase(),
		root_id: l(t) || void 0
	}, o = null, s = !1, c = !1, u = !1;
	try {
		if (s = !!(await it(L.INDEX_FILES, {
			files: [a],
			incremental: !1
		}))?.ok, !s && i && (Qt(i, "error", "Error: metadata refresh failed", { asset: t }), i.classList.remove("mjr-pulse-animation"), i.style.cursor = ""), S_(t?.id)) {
			c = !0;
			try {
				u = !!(await w(t.id))?.ok;
			} catch (e) {
				console.debug?.(e);
			}
		}
		if (s && t.id != null) {
			let e = await ze(t.id);
			e?.ok && e.data && (o = {
				...t,
				...e.data
			});
		}
	} catch {
		try {
			i && (Qt(i, "error", "Error: metadata refresh failed", { asset: t }), i.classList.remove("mjr-pulse-animation"), i.style.cursor = "");
		} catch (e) {
			console.debug?.(e);
		}
	}
	try {
		if (o) {
			e._mjrAsset = o, typeof r == "function" && r(o);
			try {
				if (n?.classList?.contains?.("is-open")) {
					let e = n?._currentAsset?.id ?? n?._currentFullAsset?.id ?? null;
					e != null && String(e) === String(o.id) && (n._mjrNeedsRefresh = !0);
				}
			} catch (e) {
				console.debug?.(e);
			}
		}
	} finally {
		try {
			if (i && i.isConnected) {
				let e = tn(o || t);
				e && i.replaceWith(e);
			}
		} catch {
			try {
				i && (i.style.cursor = "");
			} catch (e) {
				console.debug?.(e);
			}
		}
	}
	try {
		s && u ? j(I("toast.metadataVectorUpdated", "Metadata + AI vector index updated for this asset."), "success", 2200) : s && c && !u && j(I("toast.metadataUpdatedVectorFailed", "Metadata updated. AI vector index could not be updated."), "warning", 2600);
	} catch (e) {
		console.debug?.(e);
	}
	return o;
}
function w_(e, t) {
	if (e) {
		try {
			let n = e.querySelector(".mjr-asset-card.is-selected");
			n && n !== t && (n.classList.remove("is-selected"), n.setAttribute?.("aria-selected", "false"));
		} catch (e) {
			console.debug?.(e);
		}
		if (t) {
			t.classList.add("is-selected"), t.setAttribute?.("aria-selected", "true");
			try {
				let n = t.dataset?.mjrAssetId;
				n && (e.dataset.mjrSelectedAssetId = String(n));
			} catch (e) {
				console.debug?.(e);
			}
			try {
				t.focus?.({ preventScroll: !0 });
			} catch {
				try {
					t.focus?.();
				} catch (e) {
					console.debug?.(e);
				}
			}
			try {
				t.scrollIntoView?.({
					block: "nearest",
					inline: "nearest"
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}
}
var T_ = (e) => {
	if (e == null) return "";
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(String(e));
	} catch (e) {
		console.debug?.(e);
	}
	return String(e).replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
};
function E_(e, t) {
	if (!e || !t) return null;
	try {
		return e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${T_(t)}"]`);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		return e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${T_(t)}"]`);
	} catch (e) {
		console.debug?.(e);
	}
	return null;
}
function D_(e) {
	if (!e) return null;
	let t = e.dataset?.mjrSelectedAssetId;
	if (t) {
		let n = E_(e, t);
		if (n) return n;
	}
	let n = e.dataset?.mjrSelectedAssetIds;
	if (n) try {
		let t = JSON.parse(n);
		if (Array.isArray(t) && t.length) {
			let n = E_(e, t[0]);
			if (n) return n;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return e.querySelector(".mjr-asset-card.is-selected");
}
function O_(e, { preventScroll: t = !0 } = {}) {
	if (e) try {
		e.focus?.({ preventScroll: t });
	} catch {
		try {
			e.focus?.();
		} catch (e) {
			console.debug?.(e);
		}
	}
}
function k_(e, { force: t = !1 } = {}) {
	if (!e || !t && !e._mjrFocusWithin) return;
	let n = D_(e);
	n && (O_(n), e._mjrFocusWithin = !0);
}
function A_(e) {
	if (e) try {
		let t = D_(e);
		if (!t) return;
		let n = e.parentElement;
		if (n && typeof n.getBoundingClientRect == "function" && typeof t.getBoundingClientRect == "function") {
			let e = n.getBoundingClientRect(), r = t.getBoundingClientRect();
			if (r.top >= e.top && r.bottom <= e.bottom) return;
		}
		t.scrollIntoView?.({
			block: "nearest",
			inline: "nearest"
		});
	} catch (e) {
		console.debug?.(e);
	}
}
function j_(e) {
	if (e) try {
		e._mjrAutoRevealSelectionUntil = Date.now() + 900;
	} catch (e) {
		console.debug?.(e);
	}
	let t = () => {
		try {
			A_(e);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			k_(e);
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		requestAnimationFrame(() => {
			t(), setTimeout(() => {
				t();
			}, 50);
		});
	} catch {
		t();
	}
}
function M_(e, t) {
	e && (t ? (e.classList.add("is-selected"), e.setAttribute?.("aria-selected", "true")) : (e.classList.remove("is-selected"), e.setAttribute?.("aria-selected", "false")));
}
function N_(e) {
	try {
		if (typeof e?._mjrGetRenderedCards == "function") {
			let t = e._mjrGetRenderedCards();
			if (Array.isArray(t) && t.length) return t;
		}
	} catch {
		return [];
	}
	try {
		return Array.from(e.querySelectorAll(".mjr-asset-card"));
	} catch {
		return [];
	}
}
function P_(e) {
	if (e) try {
		let t = N_(e).filter((e) => e?.classList?.contains?.("is-selected")).map((e) => e?.dataset?.mjrAssetId).filter(Boolean);
		t.length ? (e.dataset.mjrSelectedAssetIds = JSON.stringify(t), !e.dataset.mjrSelectedAssetId && t[0] && (e.dataset.mjrSelectedAssetId = String(t[0]))) : (delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId);
	} catch (e) {
		console.debug?.(e);
	}
}
function F_(e, t, n = "") {
	if (!e) return [];
	let r = Array.from(t || []).map(String).filter(Boolean);
	try {
		if (typeof e?._mjrSetSelection == "function") return e._mjrSetSelection(r, n || r[0] || ""), r;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.dataset.mjrSelectedAssetIds = r.length ? JSON.stringify(r) : "", r.length ? e.dataset.mjrSelectedAssetId = String(n || r[0] || "") : (delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		for (let t of N_(e)) {
			let e = t?.dataset?.mjrAssetId;
			M_(t, !!(e && r.includes(String(e))));
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.dispatchEvent?.(new CustomEvent("mjr:selection-changed", { detail: {
			selectedIds: r,
			activeId: n || r[0] || ""
		} }));
	} catch (e) {
		console.debug?.(e);
	}
	return r;
}
function I_({ gridContainer: e, state: t, activeId: n, readState: r = null, writeState: i = null } = {}) {
	if ((t || i) && e) try {
		let a = [];
		if (e.dataset?.mjrSelectedAssetIds) try {
			let t = JSON.parse(e.dataset.mjrSelectedAssetIds);
			Array.isArray(t) && (a = t.map(String).filter(Boolean));
		} catch (e) {
			console.debug?.(e);
		}
		else a = e.dataset?.mjrSelectedAssetId ? [String(e.dataset.mjrSelectedAssetId)].filter(Boolean) : N_(e).filter((e) => e?.classList?.contains?.("is-selected")).map((e) => e?.dataset?.mjrAssetId).filter(Boolean).map(String);
		typeof i == "function" ? i("selectedAssetIds", a) : t.selectedAssetIds = a;
		let o = String(typeof r == "function" ? r("activeAssetId", "") || "" : t?.activeAssetId || "");
		n == null ? o && a.includes(o) || (typeof i == "function" ? i("activeAssetId", a[0] || "") : t.activeAssetId = a[0] || "") : typeof i == "function" ? i("activeAssetId", String(n)) : t.activeAssetId = String(n);
	} catch (e) {
		console.debug?.(e);
	}
}
function L_({ gridContainer: e, sidebar: t, createRatingBadge: n, createTagsBadge: r, showAssetInSidebar: i, closeSidebar: a, state: o }) {
	let { read: s, write: c } = lg(o, [
		"activeAssetId",
		"selectedAssetIds",
		"sidebarOpen"
	]);
	if (!e) return { dispose: () => {} };
	if (e._mjrSidebarOpenBound) return { dispose: e._mjrSidebarOpenDispose || (() => {}) };
	e._mjrSidebarOpenBound = !0;
	let l = (t) => {
		e._mjrFocusWithin = !0;
		let n = Lt(t.target, ".mjr-asset-card");
		if (n) try {
			e._mjrLastFocusedCardId = n.dataset?.mjrAssetId || "";
		} catch (e) {
			console.debug?.(e);
		}
	}, u = (t) => {
		let n = t?.relatedTarget;
		n && e.contains(n) || (e._mjrFocusWithin = !1);
	};
	try {
		e.addEventListener("focusin", l), e.addEventListener("focusout", u);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (!e._mjrSelectionResizeObserver) {
			let t = e.parentElement, n = null, r = null, i = () => {
				try {
					return Date.now() <= Number(e?._mjrAutoRevealSelectionUntil || 0);
				} catch {
					return !1;
				}
			}, a = () => {
				n && cancelAnimationFrame(n), r && clearTimeout(r), n = requestAnimationFrame(() => {
					n = null, i() && A_(e);
				}), r = setTimeout(() => {
					r = null, i() && A_(e);
				}, 160);
			}, o = new ResizeObserver(() => a());
			t && o.observe(t), o.observe(e), e._mjrSelectionResizeObserver = o;
		}
	} catch (e) {
		console.debug?.(e);
	}
	let d = (e, t, i) => {
		try {
			let n = i?.has_workflow ?? i?.hasWorkflow ?? t.has_workflow, r = i?.has_generation_data ?? i?.hasGenerationData ?? t.has_generation_data;
			n !== void 0 && (t.has_workflow = n), r !== void 0 && (t.has_generation_data = r);
			let a = e.querySelector(".mjr-workflow-dot"), o = tn(t);
			a && o && a.replaceWith(o);
		} catch (e) {
			console.debug?.(e);
		}
		if (i?.rating !== void 0 && i.rating !== t.rating) {
			t.rating = i.rating;
			let r = e.querySelector(".mjr-thumb"), a = e.querySelector(".mjr-rating-badge"), o = n(i.rating || 0);
			a && o ? a.replaceWith(o) : a && !o ? a.remove() : !a && o && r && r.appendChild(o);
		}
		if (i?.tags && JSON.stringify(i.tags) !== JSON.stringify(t.tags)) {
			t.tags = i.tags;
			let n = e.querySelector(".mjr-tags-badge");
			if (n) {
				let e = r(i.tags || []);
				n.replaceWith(e);
			}
		}
	}, f = async (n) => {
		if (n.defaultPrevented) return;
		let r = Lt(n.target, ".mjr-asset-card");
		if (!r) return;
		let a = Lt(n.target, ".mjr-workflow-dot");
		if (a && r.contains(a)) {
			let a = r._mjrAsset;
			if (!a) return;
			n.preventDefault(), n.stopPropagation();
			let l = r?.dataset?.mjrAssetId || "";
			F_(e, l ? [l] : [], l), I_({
				gridContainer: e,
				state: o,
				activeId: l,
				readState: s,
				writeState: c
			});
			let u = await C_({
				card: r,
				asset: a,
				sidebar: t,
				onAssetUpdated: (e) => d(r, a, e)
			});
			try {
				let e = t?._currentAsset?.id ?? t?._currentFullAsset?.id ?? null;
				u && t?.classList?.contains?.("is-open") && e != null && String(e) === String(u.id) && await i(t, u, (e) => d(r, a, e));
			} catch (e) {
				console.debug?.(e);
			}
			return;
		}
		let l = Lt(n.target, "a, button, input, textarea, select, label");
		if (l && r.contains(l)) return;
		let u = r._mjrAsset;
		if (u) {
			if (e?._mjrSelectionManagedByVue) {
				I_({
					gridContainer: e,
					state: o,
					activeId: String(r?.dataset?.mjrAssetId || "").trim(),
					readState: s,
					writeState: c
				});
				try {
					if (t?.classList?.contains?.("is-open")) {
						await i(t, u, (e) => d(r, u, e));
						try {
							c("sidebarOpen", !0);
						} catch (e) {
							console.debug?.(e);
						}
					}
				} catch (e) {
					console.debug?.(e);
				}
			} else if (n.preventDefault(), n.stopPropagation(), n.ctrlKey || n.metaKey || n.shiftKey) {
				let t = N_(e), i = t.indexOf(r);
				if (n.shiftKey) {
					let t = [];
					try {
						typeof e?._mjrGetAssets == "function" && (t = e._mjrGetAssets() || []);
					} catch (e) {
						console.debug?.(e);
					}
					if (Array.isArray(t) && t.length) {
						let n = r?.dataset?.mjrAssetId || "", i = t.findIndex((e) => String(e?.id || "") === String(n)), a = Number(e._mjrLastSelectedIndex), l = Number.isFinite(a) ? a : i;
						if (i >= 0 && l >= 0) {
							let r = Math.min(l, i), a = Math.max(l, i), u = t.slice(r, a + 1).map((e) => String(e?.id || "")).filter(Boolean);
							F_(e, u, n || u[0] || ""), e._mjrLastSelectedIndex = i, I_({
								gridContainer: e,
								state: o,
								activeId: n || "",
								readState: s,
								writeState: c
							});
							return;
						}
					}
				}
				let a = String(r?.dataset?.mjrAssetId || "").trim();
				i >= 0 && (e._mjrLastSelectedIndex = i);
				let l = /* @__PURE__ */ new Set();
				try {
					let t = e.dataset?.mjrSelectedAssetIds;
					if (t) {
						let e = JSON.parse(t);
						if (Array.isArray(e)) for (let t of e) {
							let e = String(t || "").trim();
							e && l.add(e);
						}
					} else {
						let t = String(e.dataset?.mjrSelectedAssetId || "").trim();
						t && l.add(t);
					}
				} catch (e) {
					console.debug?.(e);
				}
				if (!l.size) for (let e of t) {
					let t = String(e?.dataset?.mjrAssetId || "").trim();
					t && e.classList?.contains?.("is-selected") && l.add(t);
				}
				a && (l.has(a) ? l.delete(a) : l.add(a));
				let u = Array.from(l), d = l.has(a) ? a : u[0] || "";
				F_(e, u, d), I_({
					gridContainer: e,
					state: o,
					activeId: d,
					readState: s,
					writeState: c
				});
			} else {
				{
					if (r.classList.contains("is-selected")) {
						F_(e, [], ""), I_({
							gridContainer: e,
							state: o,
							activeId: "",
							readState: s,
							writeState: c
						});
						return;
					}
					let n = r?.dataset?.mjrAssetId;
					F_(e, n ? [n] : [], n || ""), I_({
						gridContainer: e,
						state: o,
						activeId: n || "",
						readState: s,
						writeState: c
					});
					try {
						t?.classList?.contains?.("is-open") && i(t, u, (e) => d(r, u, e));
					} catch (e) {
						console.debug?.(e);
					}
				}
				try {
					A_(e), r?.focus?.({ preventScroll: !0 });
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
	};
	e.addEventListener("click", f);
	let p = async () => {
		let n = String(s("activeAssetId", "") || ""), r = null;
		if (n) try {
			r = e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${T_(n)}"]`);
		} catch {
			try {
				r = e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${T_(n)}"]`);
			} catch (e) {
				console.debug?.(e);
			}
		}
		r ||= e.querySelector(".mjr-asset-card.is-selected");
		let l = r?._mjrAsset;
		if (l) {
			w_(e, r), P_(e), I_({
				gridContainer: e,
				state: o,
				activeId: r?.dataset?.mjrAssetId,
				readState: s,
				writeState: c
			});
			try {
				let n = !!t?.classList?.contains?.("is-open"), r = t?._currentAsset?.id ?? t?._currentFullAsset?.id ?? null;
				if (n && r != null && String(r) === String(l.id) && typeof a == "function") {
					a(t);
					try {
						c("sidebarOpen", !1);
					} catch (e) {
						console.debug?.(e);
					}
					k_(e, { force: !0 }), j_(e);
					return;
				}
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await i(t, l, (e) => d(r, l, e));
				try {
					c("sidebarOpen", !0);
				} catch (e) {
					console.debug?.(e);
				}
				j_(e), r?.focus?.({ preventScroll: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, m = async () => {
		try {
			if (!t?.classList?.contains?.("is-open")) return !1;
		} catch {
			return !1;
		}
		let n = String(s("activeAssetId", "") || "").trim();
		if (!n) return !1;
		let r = null;
		try {
			r = E_(e, n);
		} catch (e) {
			console.debug?.(e);
		}
		let a = r?._mjrAsset;
		if (!a) return !1;
		try {
			await i(t, a, (e) => d(r, a, e));
			try {
				c("sidebarOpen", !0);
			} catch (e) {
				console.debug?.(e);
			}
			return !0;
		} catch (e) {
			console.debug?.(e);
		}
		return !1;
	}, h = !1, g = () => {
		try {
			if (!t?.classList?.contains?.("is-open")) return;
		} catch {
			return;
		}
		h || (h = !0, queueMicrotask(async () => {
			h = !1;
			try {
				await m();
			} catch (e) {
				console.debug?.(e);
			}
		}));
	};
	e.addEventListener("mjr:selection-changed", g);
	let _ = (t) => {
		if (t.defaultPrevented || (t.key?.toLowerCase?.() || "") !== "d" || t.ctrlKey || t.metaKey || t.altKey || t.target?.isContentEditable || t.target?.closest?.("input, textarea, select, [contenteditable='true']")) return;
		let n = Lt(t.target, ".mjr-asset-card");
		n && n._mjrAsset && (t.preventDefault(), t.stopPropagation(), w_(e, n), P_(e), I_({
			gridContainer: e,
			state: o,
			activeId: n?.dataset?.mjrAssetId,
			readState: s,
			writeState: c
		}), p());
	};
	e.addEventListener("keydown", _);
	let v = () => {
		try {
			c("sidebarOpen", !1);
		} catch (e) {
			console.debug?.(e);
		}
	};
	t?.addEventListener?.("mjr:sidebar-closed", v);
	try {
		e._mjrOpenDetails = p;
	} catch (e) {
		console.debug?.(e);
	}
	let y = () => {
		try {
			e.removeEventListener("click", f);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("focusin", l);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("focusout", u);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("keydown", _);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("mjr:selection-changed", g);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t?.removeEventListener?.("mjr:sidebar-closed", v);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrOpenDetails === p && delete e._mjrOpenDetails;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrSelectionResizeObserver?.disconnect?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			delete e._mjrSelectionResizeObserver;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			delete e._mjrSidebarOpenBound;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			delete e._mjrSidebarOpenDispose;
		} catch (e) {
			console.debug?.(e);
		}
	};
	return e._mjrSidebarOpenDispose = y, {
		dispose: y,
		toggleDetails: p,
		refreshActiveAsset: m
	};
}
// ui/features/panel/controllers/panelHotkeysController.ts
function R_({ onTriggerScan: e, getScanContext: t, onToggleDetails: n, onToggleFloatingViewer: r, onFocusSearch: i, onClearSearch: a, allowListKeys: o } = {}) {
	let s = !1, c = !1, l = null, u = o instanceof Set ? o : /* @__PURE__ */ new Set([
		" ",
		"ArrowUp",
		"ArrowDown",
		"ArrowLeft",
		"ArrowRight",
		"PageUp",
		"PageDown",
		"Home",
		"End",
		"Enter",
		"Escape",
		"Tab"
	]), d = () => s || c, f = (e) => {
		if (d()) return !0;
		try {
			let t = e?.target;
			if (l && t && typeof l.contains == "function" && (l === t || l.contains(t))) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let e = document.activeElement;
			return !!(l?.isConnected && e && e !== document.body && l.contains?.(e));
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, p = (e) => {
		try {
			if (e?.target?.closest?.(".mjr-grid")) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let e = ht();
			return e && (document.activeElement === document.body || e.contains?.(document.activeElement)) || !1;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, m = {
		focusin: () => {
			s = !0;
		},
		focusout: () => {
			s = !1;
		},
		mouseenter: () => {
			c = !0;
		},
		mouseleave: () => {
			c = !1;
		},
		keydown: (o) => {
			if (vt() || gt().scope === "viewer") return;
			if (o.key?.toLowerCase?.() === "v" && !o.ctrlKey && !o.metaKey && !o.altKey && !o.shiftKey && !(o.target?.isContentEditable || o.target?.closest?.("input, textarea, select, [contenteditable='true']")) && l?.isConnected && f(o)) {
				let e = !1;
				try {
					let t = document.activeElement;
					t && t !== document.body && !l.contains?.(t) && (e = t.matches?.("input, textarea, select, [contenteditable='true']") || t.isContentEditable);
				} catch (e) {
					console.debug?.(e);
				}
				if (!e) {
					o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
					try {
						r?.();
					} catch (e) {
						console.debug?.(e);
					}
					return;
				}
			}
			if (!f(o)) return;
			let s = o.key?.toLowerCase?.() || "", c = o.target?.isContentEditable || o.target?.closest?.("input, textarea, select, [contenteditable='true']");
			if (s === "s" && (o.ctrlKey || o.metaKey)) {
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					let n = typeof t == "function" ? t() : null;
					e?.(n);
				} catch (e) {
					console.debug?.(e);
				}
			} else if ((s === "f" || s === "k") && (o.ctrlKey || o.metaKey)) {
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					i?.();
				} catch (e) {
					console.debug?.(e);
				}
			} else if (s === "h" && (o.ctrlKey || o.metaKey)) {
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					a?.();
				} catch (e) {
					console.debug?.(e);
				}
			} else if (s === "d" && !o.ctrlKey && !o.metaKey && !o.altKey) {
				if (c) return;
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					n?.();
				} catch (e) {
					console.debug?.(e);
				}
			} else if (s === "v" && !o.ctrlKey && !o.metaKey && !o.altKey && !o.shiftKey) {
				if (c) return;
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					r?.();
				} catch (e) {
					console.debug?.(e);
				}
			} else if (u.has(o.key) && f(o)) {
				if (c || p(o)) return;
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
			}
		}
	}, h = (e) => {
		if (e && l !== e) {
			l && g(), l = e;
			try {
				l.addEventListener("focusin", m.focusin), l.addEventListener("focusout", m.focusout), l.addEventListener("mouseenter", m.mouseenter), l.addEventListener("mouseleave", m.mouseleave);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.addEventListener("keydown", m.keydown, { capture: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			lt("panel");
		}
	}, g = () => {
		if (l) {
			try {
				l.removeEventListener("focusin", m.focusin), l.removeEventListener("focusout", m.focusout), l.removeEventListener("mouseenter", m.mouseenter), l.removeEventListener("mouseleave", m.mouseleave);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.removeEventListener("keydown", m.keydown, { capture: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			gt().scope === "panel" && lt(null), l = null;
		}
	};
	return {
		bind: h,
		dispose: g
	};
}
// ui/vue/composables/useGridSelection.ts
function z_(e) {
	return Array.isArray(e) ? e.map((e) => String(e || "").trim()).filter(Boolean) : [];
}
function B_({ gridContainer: e, readSelectedAssetIds: t = () => [], readActiveAssetId: n = () => "", writeSelectedAssetIds: r = (e) => {}, writeActiveAssetId: i = (e) => {}, onSelectionChanged: a = () => {}, lifecycleSignal: o = null } = {}) {
	if (!e) return {
		restoreSelectionState() {},
		dispose() {}
	};
	let s = (e) => {
		try {
			let t = e?.detail || {}, n = z_(t.selectedIds);
			r(n), i(String(t.activeId || n[0] || "").trim());
		} catch (e) {
			console.debug?.(e);
		}
		try {
			a(e?.detail || {});
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		e.addEventListener("mjr:selection-changed", s, { signal: o || void 0 });
	} catch (e) {
		console.debug?.(e);
	}
	return {
		restoreSelectionState: ({ scrollTop: r = 0 } = {}) => {
			let i = z_(t()), a = String(n() || i[0] || "").trim();
			if (i.length || a) {
				try {
					typeof e?._mjrSetSelection == "function" && e._mjrSetSelection(i, a);
				} catch (e) {
					console.debug?.(e);
				}
				if (a) {
					try {
						if (typeof e?._mjrScrollToAssetId == "function") {
							e._mjrScrollToAssetId(a);
							return;
						}
					} catch (e) {
						console.debug?.(e);
					}
					try {
						mu(e, a)?.scrollIntoView?.({
							block: "nearest",
							behavior: "instant"
						});
					} catch (e) {
						console.debug?.(e);
					}
				}
			}
		},
		dispose() {
			try {
				e.removeEventListener("mjr:selection-changed", s);
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
}
// ui/vue/composables/useAssetsQuery.ts
function V_(e) {
	try {
		if (typeof requestAnimationFrame == "function") {
			requestAnimationFrame(e);
			return;
		}
	} catch (e) {
		console.debug?.(e);
	}
	setTimeout(e, 0);
}
function H_(e = {}, t = "*") {
	return e.scope === "output" && !e.collectionId && t === "*" && !e.kindFilter && !e.workflowOnly && !(Number(e.minRating || 0) > 0) && !(Number(e.minSizeMB || 0) > 0) && !(Number(e.maxSizeMB || 0) > 0) && !(Number(e.minWidth || 0) > 0) && !(Number(e.minHeight || 0) > 0) && !(Number(e.maxWidth || 0) > 0) && !(Number(e.maxHeight || 0) > 0) && !String(e.workflowType || "").trim() && !String(e.workflowId || "").trim() && !e.dateRangeFilter && !e.dateExactFilter;
}
function U_({ gridContainer: e, gridWrapper: t, readScrollElement: n = () => null, gridController: r, captureAnchor: i, restoreAnchor: a, restoreGridUiState: o = null, readScrollTop: s = () => 0, restoreSelectionState: c = () => {}, readActiveAssetId: l = () => "", isSidebarOpen: u = () => !1, toggleSidebarDetails: d = () => {}, getQuery: f = () => "*", getScope: p = () => "output", loadAssets: m = null, lifecycleSignal: h = null } = {}) {
	let g = 0, _ = !1, v = null, y = null, b = null, x = 0, S = !0, C = "", w = Date.now(), T = () => {
		try {
			return Wc(e, (typeof n == "function" ? n() : t) || t || null);
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, E = (e = null, { resumeQueuedReload: t = !0 } = {}) => {
		if (S = typeof e == "boolean" ? e : T(), !S) return v &&= (clearTimeout(v), null), S;
		if (t && C && !_) {
			let e = C;
			C = "", k({ reason: e }).catch((e) => console.debug?.(e));
		}
		if (b && !v) {
			let e = b, t = x || 50;
			b = null, x = 0, te(e, Math.min(t, 50));
		}
		return t && g > 0 && !_ && k().catch((e) => console.debug?.(e)), S;
	}, D = () => {
		try {
			let t = e?._mjrGetGridState?.();
			if (Array.isArray(t?.assets) && t.assets.length > 0) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = e?._mjrGetAssets?.();
			if (Array.isArray(t) && t.length > 0) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			return e?.querySelector?.(".mjr-asset-card") != null;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, O = () => {
		try {
			return !!e?._mjrGetGridState?.()?.loading;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, k = async (t = {}) => {
		if (e && r?.reloadGrid && (g += 1, E(null, { resumeQueuedReload: !1 }) && !_)) {
			_ = !0;
			try {
				for (; g > 0;) {
					if (!E(null, { resumeQueuedReload: !1 })) return;
					g = 0;
					let t = typeof i == "function" ? i(e) : null;
					if (await r.reloadGrid(), !E(null, { resumeQueuedReload: !1 })) return;
					if (t && typeof a == "function") try {
						if ((Number(s() || 0) || 0) > (Number(t?.scrollTop || 0) || 0) + 8) continue;
						await a(e, t);
					} catch (e) {
						console.debug?.(e);
					}
				}
			} finally {
				_ = !1;
			}
		}
	}, A = (e = "external") => {
		C = String(e || "external");
		try {
			let e = globalThis?.window ?? globalThis;
			e.__mjrGridDirty = !0;
		} catch (e) {
			console.debug?.(e);
		}
		if (E(null, { resumeQueuedReload: !1 }) && !_) {
			let e = C;
			C = "", k({ reason: e }).catch((e) => console.debug?.(e));
		}
	}, j = (e) => {
		e?.detail?.source !== "assets-query-controller" && A(e?.detail?.reason || "external");
	}, M = (e) => {
		globalThis?._mjrMaintenanceActive || A(e?.detail?.reason || "manual");
	};
	try {
		let e = globalThis?.window ?? globalThis;
		e?.addEventListener?.("mjr-grid-dirty", j, { signal: h || void 0 }), e?.addEventListener?.("mjr:reload-grid", M, { signal: h || void 0 });
	} catch (e) {
		console.debug?.(e);
	}
	let N = async (e) => {
		if (typeof o == "function") return o(e);
		try {
			await e;
		} catch (e) {
			console.debug?.(e);
		}
		V_(() => {
			let e = Number(s() || 0) || 0;
			if (e > 0) try {
				t.scrollTop = e;
			} catch (e) {
				console.debug?.(e);
			}
			try {
				c({ scrollTop: e });
			} catch (e) {
				console.debug?.(e);
			}
			if (u() && l()) try {
				d();
			} catch (e) {
				console.debug?.(e);
			}
		});
	}, ee = async (t) => {
		try {
			await t;
		} catch (e) {
			console.debug?.(e);
		}
		if (e && typeof m == "function" && !h?.aborted) {
			if (!E()) b = t, x = 50;
			else if (!D() && !O() && String(p() || "output") === "output" && String(f() || "*") === "*") try {
				let t = await ae(`${L.HEALTH_COUNTERS}?scope=output`, { signal: h || void 0 });
				t?.ok && (t.data?.total_assets || 0) > 0 && await m(e);
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, te = (e, t = 2e3) => (v && clearTimeout(v), E() ? (b = null, x = 0, v = setTimeout(() => {
		v = null, ee(e).catch(() => {});
	}, t), v) : (b = e, x = t, null));
	return {
		queuedReload: k,
		restoreUiState: N,
		scheduleAutoLoad: te,
		createCountersUpdateHandler: ({ state: t = {}, getStableQuery: n = () => String(e?.dataset?.mjrQuery || "*").trim() || "*", getRecentUserInteractionAt: r = () => 0 } = {}) => {
			let i = globalThis?.window ?? globalThis, a = null, o = null, s = null, c = !1;
			return async (e = {}) => {
				if (!c) {
					c = !0, a = e.last_scan_end, o = e.last_index_end, s = Number(e.total_assets ?? null);
					return;
				}
				let l = e.last_scan_end && e.last_scan_end !== a, u = e.last_index_end && e.last_index_end !== o, d = Number(e.total_assets ?? null), f = H_(t, String(n() || "*").trim() || "*"), p = Date.now() - w < 8e3, m = Number.isFinite(d) && Number.isFinite(s) ? d - s : 0, h = Math.max(0, Number(i?.__mjrLastAssetUpsertCount || 0) || 0), g = m >= 20;
				if (Number.isFinite(d) && (s = d), !f || p && D() && !u && !g) {
					a = e.last_scan_end, o = e.last_index_end;
					return;
				}
				let _ = Date.now() - Number(i?.__mjrLastAssetUpsert || 0) < 15e3, v = _ && m > 0 && h > 0 && m <= h + 8, y = g && !l && !u && D();
				u && (o = e.last_index_end);
				let b = u && !l && !g && !_;
				if (v) {
					a = e.last_scan_end, o = e.last_index_end;
					try {
						i.__mjrLastAssetUpsertCount = 0;
					} catch (e) {
						console.debug?.(e);
					}
					return;
				}
				if (y) {
					a = e.last_scan_end, o = e.last_index_end;
					return;
				}
				if (_ || !l && !g && !b) return;
				a = e.last_scan_end, o = e.last_index_end;
				let x = l ? "scan" : u ? "index" : "total";
				try {
					i.__mjrGridDirty = !0, i.dispatchEvent?.(new CustomEvent("mjr-grid-dirty", { detail: {
						source: "assets-query-controller",
						reason: x,
						counters: e
					} }));
				} catch (e) {
					console.debug?.(e);
				}
				try {
					let e = Date.now() - Math.max(0, Number(r() || 0) || 0);
					D() || (e > 1500 ? A(x) : C = x);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					i.__mjrLastAssetUpsertCount = 0;
				} catch (e) {
					console.debug?.(e);
				}
			};
		},
		bindSearchInput: ({ searchInputEl: e, lifecycleSignal: t = null, debounceMs: n = 200, onQueryChanged: r = (e) => {}, onBeforeReload: i = () => {}, startSearchTimer: a = () => {}, reloadGrid: o = () => {} } = {}) => {
			if (!e) return () => {};
			let s = "", c = () => {
				try {
					i();
				} catch (e) {
					console.debug?.(e);
				}
				try {
					a();
				} catch (e) {
					console.debug?.(e);
				}
				try {
					o();
				} catch (e) {
					console.debug?.(e);
				}
			}, l = (e) => {
				let t = e?.target?.value ?? "";
				if (t !== s) {
					s = t;
					try {
						r(t);
					} catch (e) {
						console.debug?.(e);
					}
					y && clearTimeout(y), t.length === 0 || t === "*" ? c() : y = setTimeout(() => {
						y = null, c();
					}, n);
				}
			}, u = (e) => {
				e?.key === "Enter" && (y &&= (clearTimeout(y), null), c());
			};
			return e.addEventListener("input", l, { signal: t || void 0 }), e.addEventListener("keypress", u, { signal: t || void 0 }), () => {
				y &&= (clearTimeout(y), null);
				try {
					e.removeEventListener("input", l);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					e.removeEventListener("keypress", u);
				} catch (e) {
					console.debug?.(e);
				}
			};
		},
		markGridDirty: A,
		setVisibility(e = null) {
			return E(e);
		},
		dispose() {
			try {
				let e = globalThis?.window ?? globalThis;
				e?.removeEventListener?.("mjr-grid-dirty", j), e?.removeEventListener?.("mjr:reload-grid", M);
			} catch (e) {
				console.debug?.(e);
			}
			v &&= (clearTimeout(v), null), b = null, x = 0, y &&= (clearTimeout(y), null);
		}
	};
}
// ui/features/panel/panelBootstrap.ts
function W_(e, { useComfyThemeUI: t }) {
	t ? e.classList.add("mjr-assets-manager") : e.classList.remove("mjr-assets-manager");
	let n = e.parentElement || null, r = n ? {
		height: n.style.height,
		minHeight: n.style.minHeight,
		width: n.style.width
	} : null;
	try {
		n && (n.style.height = "100%", n.style.minHeight = "0", n.style.width = "100%");
	} catch (e) {
		console.debug?.(e);
	}
	_t();
	for (let t of [
		() => e._eventCleanup?.(),
		() => e._mjrPopoverManager?.dispose?.(),
		() => e._mjrHotkeys?.dispose?.(),
		() => e._mjrRatingHotkeys?.dispose?.(),
		() => e._mjrSidebarController?.dispose?.(),
		() => e._mjrGridContextMenuUnbind?.()
	]) try {
		t();
	} catch (e) {
		console.debug?.(e);
	}
	e.replaceChildren(), e.classList.add("mjr-am-container");
	let i = Ri(e);
	try {
		e._mjrPopoverManager = i;
	} catch (e) {
		console.debug?.(e);
	}
	return {
		popovers: i,
		hostWrapper: n,
		hostWrapperPrevStyle: r
	};
}
// ui/features/panel/panelSettingsSync.ts
function G_({ container: e, state: t, sidebar: n, browseSection: r, gridWrapper: i, similarBtn: a, setSemanticEnabled: o, similarEnabledTitle: s, similarDisabledTitle: c, refreshGridFn: l, isSidebarOpen: u, readActiveAssetId: d, getSidebarController: f, panelLifecycleAC: p }) {
	let m = "", h = () => {
		try {
			return !!(Mt()?.ai?.vectorSearchEnabled ?? !0);
		} catch {
			return !0;
		}
	}, g = (t) => {
		let n = !!t;
		try {
			e.classList.toggle("mjr-ai-disabled", !n);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			a.disabled = !n, a.title = n ? s : c;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			o?.(n);
		} catch (e) {
			console.debug?.(e);
		}
	}, _ = (e) => {
		let t = String(e || "right").toLowerCase() === "left" ? "left" : "right", a = t === "left" ? n?.nextElementSibling === i : i?.nextElementSibling === n;
		if (m === t && a) return;
		m = t;
		let o = 0, s = 0;
		try {
			o = Number(i?.scrollTop || 0) || 0, s = Number(i?.scrollLeft || 0) || 0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			n.dataset.position = t;
			let e = n.classList?.contains?.("is-open"), r = "var(--mjr-border, rgba(255,255,255,0.12))";
			n.style.borderLeft = t === "left" ? "none" : e ? `1px solid ${r}` : "none", n.style.borderRight = t === "left" && e ? `1px solid ${r}` : "none";
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t === "left" ? (r.appendChild(n), r.appendChild(i), r.insertBefore(n, r.firstChild)) : (r.appendChild(i), r.appendChild(n));
		} catch (e) {
			console.debug?.(e);
		}
		try {
			requestAnimationFrame(() => {
				try {
					i.scrollTop = o, i.scrollLeft = s;
				} catch (e) {
					console.debug?.(e);
				}
			});
		} catch {
			try {
				i.scrollTop = o, i.scrollLeft = s;
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, v = async (e) => {
		let n = String(e || t.scope || "output").toLowerCase(), r = !!Mt()?.watcher?.enabled;
		if (n === "custom") try {
			await De(!1);
		} catch (e) {
			console.debug?.(e);
		}
		else {
			try {
				await De(r);
			} catch (e) {
				console.debug?.(e);
			}
			if (r) try {
				await x({
					scope: n,
					customRootId: ""
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, y = (e) => {
		let n = String(e?.detail?.key || "").trim(), r = n === "__init__", i = r || n.startsWith("grid.") || n.startsWith("infiniteScroll.") || n.startsWith("siblings.") || n.startsWith("search.") || n.startsWith("rtHydrate.") || n.startsWith("workflowMinimap."), a = r || n.startsWith("sidebar.") || n.startsWith("ai."), o = n.startsWith("watcher.");
		try {
			let e = Mt(), t = !!(e?.ai?.vectorSearchEnabled ?? !0), o = String(e?.ui?.cardHoverColor || "").trim(), s = String(e?.ui?.cardSelectionColor || "").trim(), c = String(e?.ui?.ratingColor || "").trim(), p = String(e?.ui?.tagColor || "").trim();
			if (/^#[0-9a-fA-F]{3,8}$/.test(o) && document.documentElement.style.setProperty("--mjr-card-hover-color", o), /^#[0-9a-fA-F]{3,8}$/.test(s) && document.documentElement.style.setProperty("--mjr-card-selection-color", s), /^#[0-9a-fA-F]{3,8}$/.test(c) && document.documentElement.style.setProperty("--mjr-rating-color", c), /^#[0-9a-fA-F]{3,8}$/.test(p) && document.documentElement.style.setProperty("--mjr-tag-color", p), _(e.sidebar?.position || "right"), g(t), i) {
				let e = ht() || null;
				if (!r && n.startsWith("siblings.")) try {
					e?.dispatchEvent(new CustomEvent("mjr:reload-grid"));
				} catch {
					e && l(e);
				}
				else (n.startsWith("grid.") || n.startsWith("workflowMinimap.")) && e && l(e);
			}
			a && u() && d() && f()?.refreshActiveAsset?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			if (!o) return;
			v(t.scope);
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		y({ detail: { key: "__init__" } });
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener?.("mjr-settings-changed", y, { signal: p?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	return {
		applyWatcherForScope: v,
		isAiEnabled: h,
		applyAiUiState: g,
		applySidebarPosition: _
	};
}
// ui/features/panel/panelGridEventBindings.ts
function K_({ gridContainer: e, panelLifecycleAC: t, requestQueuedReload: n, notifyContextChanged: r, markUserInteraction: i, writePanelValue: a, popovers: o, collectionsPopover: s, gridController: c, registerSummaryDispose: l }) {
	let u = null;
	try {
		u = () => n(), e.addEventListener("mjr:reload-grid", u, { signal: t?.signal }), l(() => {
			try {
				u && e.removeEventListener("mjr:reload-grid", u);
			} catch (e) {
				console.debug?.(e);
			}
			u = null;
		});
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = (t) => {
			try {
				let n = t?.detail || {}, a = String(n?.filenameKey || "").trim().toLowerCase();
				if (!a || !e) return;
				let o = Array.from(e.querySelectorAll(".mjr-asset-card")).filter((e) => String(e?.dataset?.mjrFilenameKey || "").trim().toLowerCase() === a);
				if (!o.length) return;
				let s = o.map((e) => String(e?.dataset?.mjrAssetId || "").trim()).filter(Boolean), c = String(o[0]?.dataset?.mjrAssetId || s[0] || "").trim();
				s.length && typeof e?._mjrSetSelection == "function" && e._mjrSetSelection(s, c), o[0]?.scrollIntoView?.({
					block: "nearest",
					behavior: "smooth"
				}), i(), r();
				let l = Number(n?.count || s.length || o.length || 0);
				try {
					j(I("toast.nameCollisionInView", "Name collision in view: {n} item(s) selected", { n: l }), "info", 1800);
				} catch (e) {
					console.debug?.(e);
				}
			} catch (e) {
				console.debug?.(e);
			}
		};
		e.addEventListener("mjr:badge-duplicates-focus", n, { signal: t?.signal }), l(() => {
			try {
				e.removeEventListener("mjr:badge-duplicates-focus", n);
			} catch (e) {
				console.debug?.(e);
			}
		});
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener("mjr:sort-changed", () => {
			try {
				if (t?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r();
			} catch (e) {
				console.debug?.(e);
			}
			c.reloadGrid().catch(() => {});
		}, { signal: t?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener("mjr:collections-changed", (e) => {
			try {
				if (t?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			let n = e?.detail && typeof e.detail == "object" ? e.detail : {}, i = String(n.collectionId || "").trim(), l = String(n.collectionName || "").trim();
			try {
				a("collectionId", i), a("collectionName", l);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n.close !== !1 && o.close(s);
			} catch (e) {
				console.debug?.(e);
			}
			n.reload !== !1 && c.reloadGrid().catch(() => {});
		}, { signal: t?.signal });
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/panel/panelSimilarSearch.ts
var q_ = 500;
function J_(e) {
	return Number(e?.status || 0) === 404 && String(e?.error || "").toLowerCase().includes("non-json");
}
function Y_(e, t = "") {
	let n = Array.isArray(e) ? e : [];
	return n.length <= q_ ? {
		list: n,
		title: t,
		truncated: !1,
		total: n.length
	} : {
		list: n.slice(0, q_),
		title: `${String(t || "").trim() || "Generation group"} - showing first ${q_}/${n.length}`,
		truncated: !0,
		total: n.length
	};
}
function X_(e = {}) {
	let t = String(e?.stackId || e?.stack_id || "").trim();
	if (t) return `stack:${t}`;
	let n = String(e?.asset?.id || "").trim();
	return e?.isDupGroup ? n ? `duplicates:${n}` : "duplicates" : n ? `group:${n}` : "group";
}
function Z_(e, t) {
	return String(e?.[t] ?? e?.file_info?.[t] ?? "").trim();
}
function Q_({ similarBtn: e, similarPopover: t, similarFindBtn: n, similarDuplicatesBtn: r, similarSameNodeBtn: i, similarSameWorkflowBtn: a, gridContainer: o, state: s, panelLifecycleAC: c, isAiEnabled: l, similarDisabledTitle: u, readActiveAssetId: f, readSelectedAssetIds: p, readPanelValue: m, writePanelValue: h, scopeController: g, closePopovers: _, closePeerPopovers: v, popovers: y, workflowIdInput: b, reloadGrid: x, getDuplicatesAlert: S }) {
	let C = () => String(f() || p()[0] || "").trim(), w = () => {
		let e = Number(C());
		return Number.isFinite(e) && e > 0 ? e : 0;
	}, T = () => {
		let e = C();
		if (!e) return null;
		try {
			let t = o?._mjrGetAssets, n = typeof t == "function" ? t() : [];
			return Array.isArray(n) && n.find((t) => String(t?.id || "") === e) || null;
		} catch (e) {
			return console.debug?.(e), null;
		}
	}, E = async () => {
		let e = T();
		if (e) return e;
		let t = w();
		return t ? D(t) : null;
	}, D = async (e = w()) => {
		if (!e) return null;
		try {
			let t = await ze(e, { timeoutMs: 3e4 });
			return t?.ok && t.data || null;
		} catch (e) {
			return console.debug?.(e), null;
		}
	}, O = async (e, t) => e && t.some((t) => Z_(e, t)) ? e : await D() || e, k = (e = {}) => (Array.isArray(e?.files) ? e.files : []).map((e) => ({
		filename: String(e?.filename || "").trim(),
		subfolder: String(e?.subfolder || "").trim().replace(/\\/g, "/"),
		type: String(e?.type || "").trim().toLowerCase()
	})).filter((e) => e.filename), A = async (e, t) => {
		let n = [], r = /* @__PURE__ */ new Set();
		for (let e of t.slice(0, 4)) {
			let t = e.type === "input" ? "input" : "output";
			try {
				let i = await ae(ye({
					q: e.filename,
					scope: t,
					limit: 50,
					includeTotal: !1
				}), { timeoutMs: 3e4 });
				if (!i?.ok) continue;
				let a = Array.isArray(i?.data?.assets) ? i.data.assets : Array.isArray(i?.data) ? i.data : [], o = e.filename.toLowerCase(), s = (e.subfolder ? `${e.subfolder}/${e.filename}` : e.filename).toLowerCase();
				for (let t of a) {
					let i = String(t?.filename || "").toLowerCase();
					if (i !== o) continue;
					let a = String(t?.filepath || t?.path || "").replace(/\\/g, "/").toLowerCase();
					if (e.subfolder && a && !a.endsWith(s)) continue;
					let c = String(t?.id || a || i);
					r.has(c) || (r.add(c), n.push(t));
				}
			} catch (e) {
				console.debug?.(e);
			}
		}
		if (!n.length) {
			j(I("nodeContext.fileNotIndexed", "The node file is not indexed yet. Run a scan first."), "info", 3200);
			return;
		}
		let i = String(e?.title || e?.sourceNodeType || e?.source_node_type || t[0]?.filename || "").trim();
		h("similarResults", n), h("similarSourceAssetId", `node-file:${t[0]?.filename || ""}`), h("similarTitle", I("nodeContext.fileResultsTitle", "Node {node} file ({n} assets)", {
			node: i || t[0]?.filename || "",
			n: n.length
		})), await g?.setScope?.("similar");
	}, M = async (e = {}) => {
		let t = String(e?.sourceNodeId || e?.source_node_id || "").trim(), n = k(e);
		if (t || n.length) {
			try {
				_?.();
			} catch (e) {
				console.debug?.(e);
			}
			if (!t) await A(e, n);
			else try {
				let r = await ae(re(t, {
					jobId: e?.jobId || e?.job_id || "",
					latest: e?.latest !== !1,
					limit: 500
				}), { timeoutMs: 3e4 });
				if (!r?.ok) {
					if (J_(r)) {
						if (n.length) {
							await A(e, n);
							return;
						}
						let t = window.MajoorAssetsManager ||= {};
						t.nodeContextRouteMissingToastShown || (t.nodeContextRouteMissingToastShown = !0, j(I("nodeContext.routeMissing", "Node context backend route is not loaded yet. Restart ComfyUI after updating Majoor Assets Manager."), "warn", 7e3));
						return;
					}
					if (n.length) {
						await A(e, n);
						return;
					}
					j(String(r?.error || I("nodeContext.loadFailed", "Failed to load node assets")), "error", 3e3);
					return;
				}
				let i = Array.isArray(r?.data) ? r.data : [];
				if (!i.length) {
					if (n.length) {
						await A(e, n);
						return;
					}
					j(I("nodeContext.noAssets", "No indexed assets found for this node yet."), "info", 2600);
					return;
				}
				let a = String(e?.title || e?.sourceNodeType || e?.source_node_type || t).trim();
				h("similarResults", i), h("similarSourceAssetId", `node:${t}`), h("similarTitle", I("nodeContext.resultsTitle", "Node {node} outputs ({n} assets)", {
					node: a || t,
					n: i.length
				})), await g?.setScope?.("similar");
			} catch (e) {
				console.debug?.(e), j(I("nodeContext.loadFailed", "Failed to load node assets"), "error", 3e3);
			}
		}
	}, N = async () => {
		if (!l()) {
			j(u, "info", 2200);
			return;
		}
		try {
			_();
		} catch (e) {
			console.debug?.(e);
		}
		let t = w();
		if (!t) {
			j(I("search.selectAssetForSimilar", "Select an asset first to find similar images/videos."), "info", 2500);
			return;
		}
		let n = e.title;
		e.disabled = !0, e.title = I("search.findingSimilar", "Finding similar assets...");
		try {
			let e = await d(t, {
				topK: 100,
				scope: s.scope || "output",
				customRootId: s.customRootId || ""
			});
			if (!e?.ok) {
				j(String(e?.error || I("search.findSimilarFailed", "Failed to find similar assets")), "error", 3e3);
				return;
			}
			let n = Array.isArray(e?.data) ? e.data : [];
			h("similarResults", n), h("similarSourceAssetId", String(t)), h("similarTitle", I("search.similarResults", "Similar to asset #{id} ({n} results)", {
				id: t,
				n: n.length
			})), await g?.setScope?.("similar");
		} catch (e) {
			console.debug?.(e), j(I("search.findSimilarFailed", "Failed to find similar assets"), "error", 3e3);
		} finally {
			e.disabled = !1, e.title = n;
		}
	}, ee = async () => {
		try {
			_?.();
		} catch (e) {
			console.debug?.(e);
		}
		let e = await E(), t = String(e?.id || C() || "").trim(), n = Nd(Array.isArray(e?._mjrDupMembers) ? e._mjrDupMembers : []);
		if (n.length >= 2) {
			h("similarResults", n), h("similarSourceAssetId", t ? `duplicates:${t}` : "duplicates"), h("similarTitle", I("search.duplicateResults", "Duplicates ({n} assets)", { n: n.length })), await g?.setScope?.("similar");
			return;
		}
		let r = (S?.() || {})?.firstGroup;
		r && Array.isArray(r.assets) && r.assets.length >= 2 ? (h("similarResults", r.assets), h("similarSourceAssetId", "duplicates"), h("similarTitle", I("search.duplicateResults", "Duplicates ({n} assets)", { n: r.assets.length })), await g?.setScope?.("similar")) : j(I("search.noKnownDuplicates", "No duplicate group is available yet. Run duplicate analysis from the duplicate alert first."), "info", 3200);
	}, te = async () => {
		let e = await O(await E(), ["source_node_id", "source_node_type"]), t = Z_(e, "source_node_id");
		t ? await M({
			sourceNodeId: t,
			sourceNodeType: Z_(e, "source_node_type"),
			jobId: Z_(e, "job_id"),
			title: Z_(e, "source_node_type") || t
		}) : j(I("search.noSourceNode", "Selected asset has no persisted source node id."), "info", 2600);
	}, ne = async () => {
		try {
			_?.();
		} catch (e) {
			console.debug?.(e);
		}
		let e = Z_(await O(await E(), ["workflow_id"]), "workflow_id");
		if (!e) j(I("search.noWorkflowId", "Selected asset has no persisted workflow id."), "info", 2600);
		else {
			h("workflowId", e);
			try {
				b && (b.value = e);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await g?.setScope?.(s.scope || "output");
			} catch (e) {
				console.debug?.(e);
			}
			await x?.();
		}
	};
	e?.addEventListener("click", (n) => {
		n.stopPropagation();
		try {
			v?.();
		} catch (e) {
			console.debug?.(e);
		}
		y?.toggle?.(t, e);
	}, { signal: c?.signal });
	let P = (e, t) => {
		e?.addEventListener("click", (e) => {
			e.stopPropagation(), t();
		}, { signal: c?.signal });
	};
	P(n, N), P(r, ee), P(i, te), P(a, ne), o?.addEventListener(B.OPEN_STACK_GROUP, async (e) => {
		try {
			let t = e?.detail || {}, n = Array.isArray(t?.members) ? t.members : [], r = `Generation group (${n.length} assets)`, i = Y_(n, String(t?.title || "").trim() || r);
			i.truncated && j(`Large stack truncated to ${q_}/${i.total} assets to keep the grid responsive.`, "warn", 5e3), h("similarResults", i.list), h("similarSourceAssetId", X_(t)), h("similarTitle", i.title || r), await Promise.resolve(), await g?.setScope?.("similar");
		} catch (e) {
			console.debug?.(e);
		}
	}, { signal: c?.signal }), window.addEventListener(B.OPEN_NODE_CONTEXT, (e) => {
		try {
			let e = window.MajoorAssetsManager;
			e?.pendingNodeContext && (e.pendingNodeContext = null);
		} catch (e) {
			console.debug?.(e);
		}
		M(e?.detail || {});
	}, { signal: c?.signal });
	try {
		let e = window.MajoorAssetsManager?.pendingNodeContext || null;
		e && (window.MajoorAssetsManager.pendingNodeContext = null, setTimeout(() => {
			M(e);
		}, 0));
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/panel/panelPinnedFolders.ts
function $_({ pinnedFoldersBtn: e, pinnedFoldersController: t = null, pinnedFoldersMenu: n = null, pinnedFoldersPopover: r, popovers: i, closeOtherPopovers: a, state: o, gridContainer: s, customSelect: c, scopeController: l, customRootsController: u, gridController: d, applyWatcherForScope: f, refreshDuplicateAlerts: p, notifyContextChanged: m, panelLifecycleAC: h }) {
	let g = (e) => {
		let t = String(e?.id || "").trim();
		if (!t) return null;
		let n = String(e?.path || "").trim();
		return {
			id: t,
			label: String(e?.name || n || t).trim() || t,
			path: n
		};
	}, _ = async () => {
		try {
			let e = await ae(L.CUSTOM_ROOTS, h?.signal ? { signal: h.signal } : void 0);
			return e?.ok && Array.isArray(e.data) ? e.data.map(g).filter(Boolean) : [];
		} catch (e) {
			return console.debug?.(e), [];
		}
	}, v = async (e) => {
		let t = String(e?.id || "").trim();
		if (!t) return;
		let n = String(e?.label || e?.path || t).trim();
		o.scope = "custom";
		try {
			s && (s.dataset.mjrScope = "custom");
		} catch (e) {
			console.debug?.(e);
		}
		o.customRootId = t, o.customRootLabel = n, o.currentFolderRelativePath = "";
		try {
			c && (c.value = t);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			l?.setActiveTabStyles?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			await f(o.scope);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			await p();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			m();
		} catch (e) {
			console.debug?.(e);
		}
		i.close(r), await d.reloadGrid();
	}, y = async (e, t = null) => {
		t?.preventDefault?.(), t?.stopPropagation?.();
		let n = String(e?.id || "").trim();
		if (!n) return;
		let r = String(e?.label || e?.path || n).trim();
		if (!await jt(I("dialog.unpinFolder", "Unpin folder \"{name}\"?", { name: r }))) return;
		let i = await it(L.CUSTOM_ROOTS_REMOVE, { id: n });
		if (!i?.ok) j(i?.error || I("toast.unpinFolderFailed", "Failed to unpin folder"), "error");
		else {
			String(o.customRootId || "") === n && (o.customRootId = "", o.customRootLabel = "", o.currentFolderRelativePath = "");
			try {
				await u.refreshCustomRoots();
			} catch (e) {
				console.debug?.(e);
			}
			await S(), await d.reloadGrid();
		}
	}, b = (e) => typeof t?.setPinnedFolders == "function" && (t.setPinnedFolders({
		roots: e,
		emptyLabel: I("msg.noPinnedFolders", "No pinned folders"),
		loadingLabel: I("status.loading", "Loading..."),
		unpinLabel: I("ctx.unpinFolder", "Unpin folder"),
		onOpen: v,
		onUnpin: y,
		loading: !1
	}), !0), x = (e) => {
		if (n) {
			try {
				n.replaceChildren();
			} catch (e) {
				console.debug?.(e);
			}
			if (e.length) for (let t of e) {
				let e = document.createElement("div");
				e.className = "mjr-pinned-folder-row";
				let r = document.createElement("button");
				r.type = "button", r.className = "mjr-menu-item mjr-pinned-folder-open", r.textContent = t.label, r.addEventListener("click", () => v(t), { signal: h?.signal });
				let i = document.createElement("button");
				i.type = "button", i.className = "mjr-menu-item mjr-pinned-folder-unpin", i.title = I("ctx.unpinFolder", "Unpin folder"), i.textContent = "x", i.addEventListener("click", (e) => y(t, e), { signal: h?.signal }), e.appendChild(r), e.appendChild(i), n.appendChild(e);
			}
			else {
				let e = document.createElement("div");
				e.className = "mjr-muted", e.style.cssText = "padding:10px 12px; opacity:0.75;", e.textContent = I("msg.noPinnedFolders", "No pinned folders"), n.appendChild(e);
			}
		}
	};
	async function S() {
		try {
			t?.setPinnedFoldersLoading?.(!0, I("status.loading", "Loading..."));
		} catch (e) {
			console.debug?.(e);
		}
		let e = await _();
		b(e) || x(e);
	}
	e?.addEventListener("click", async (t) => {
		t.stopPropagation();
		try {
			await S();
		} catch (e) {
			console.debug?.(e);
		}
		a(), i.toggle(r, e);
	}, { signal: h?.signal });
}
// ui/features/filters/calendar/AgendaCalendar.ts
var ev = (e) => String(e).padStart(2, "0");
function tv(e) {
	try {
		let t = String(e || "").trim();
		if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) return null;
		let [n, r, i] = t.split("-").map((e) => Number(e));
		if (!n || !r || !i) return null;
		let a = new Date(n, r - 1, i);
		return Number.isNaN(a.getTime()) || a.getFullYear() !== n || a.getMonth() !== r - 1 || a.getDate() !== i ? null : a;
	} catch {
		return null;
	}
}
function nv(e) {
	try {
		let t = e.getFullYear(), n = e.getMonth() + 1, r = e.getDate();
		return `${t}-${ev(n)}-${ev(r)}`;
	} catch {
		return "";
	}
}
function rv(e) {
	try {
		return `${e.getFullYear()}-${ev(e.getMonth() + 1)}`;
	} catch {
		return "";
	}
}
function iv(e) {
	try {
		return new Date(e.getFullYear(), e.getMonth(), 1);
	} catch {
		return /* @__PURE__ */ new Date();
	}
}
function av(e, t) {
	try {
		return new Date(e.getFullYear(), e.getMonth() + t, 1);
	} catch {
		return /* @__PURE__ */ new Date();
	}
}
function ov(e) {
	try {
		return new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate();
	} catch {
		return 31;
	}
}
function sv(e) {
	try {
		return (e.getDay() + 6) % 7;
	} catch {
		return 0;
	}
}
function cv(e, t) {
	if (e) try {
		let n = String(e.value || "");
		e.value = t || "", n !== e.value && e.dispatchEvent?.(new Event("change", { bubbles: !0 }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function lv({ state: e, monthKey: t }) {
	try {
		let n = String(e?.scope || "output");
		if (n === "collection") return {
			ok: !0,
			days: {}
		};
		let r = String(e?.currentFolderRelativePath || "").trim(), i = n === "custom" && !e?.customRootId ? null : r || null, a = Fe({
			scope: n,
			customRootId: e?.customRootId || null,
			subfolder: i,
			month: t,
			kind: e?.kindFilter || null,
			hasWorkflow: e?.workflowOnly ? !0 : null,
			minRating: Number(e?.minRating || 0) || 0,
			minSizeMB: Number(e?.minSizeMB || 0) || 0,
			maxSizeMB: Number(e?.maxSizeMB || 0) || 0,
			minWidth: Number(e?.minWidth || 0) || 0,
			minHeight: Number(e?.minHeight || 0) || 0,
			maxWidth: Number(e?.maxWidth || 0) || 0,
			maxHeight: Number(e?.maxHeight || 0) || 0,
			workflowType: String(e?.workflowType || "").trim().toUpperCase() || null,
			dateRange: null,
			dateExact: null
		}), o = await ae(a);
		return !o || !o.ok ? {
			ok: !1,
			error: o?.error || "Histogram error"
		} : {
			ok: !0,
			days: o?.data?.days && typeof o.data.days == "object" ? o.data.days : {}
		};
	} catch (e) {
		return {
			ok: !1,
			error: e?.message || "Histogram error"
		};
	}
}
function uv({ container: e, hiddenInput: t, state: n, onRequestReloadGrid: r = null } = {}) {
	if (!e || !(e instanceof HTMLElement) || !t) return {
		dispose() {},
		refresh() {}
	};
	let i = document.createElement("div");
	i.className = "mjr-agenda-calendar";
	let a = document.createElement("div");
	a.className = "mjr-agenda-header";
	let o = document.createElement("button");
	o.type = "button", o.className = "mjr-btn mjr-agenda-nav", o.textContent = "<";
	let s = document.createElement("div");
	s.className = "mjr-agenda-month", s.textContent = "";
	let c = document.createElement("button");
	c.type = "button", c.className = "mjr-btn mjr-agenda-nav", c.textContent = ">", a.appendChild(o), a.appendChild(s), a.appendChild(c);
	let l = document.createElement("div");
	l.className = "mjr-agenda-grid";
	let u = document.createElement("div");
	u.className = "mjr-agenda-footer";
	let d = document.createElement("button");
	d.type = "button", d.className = "mjr-btn mjr-agenda-clear", d.textContent = I("action.clear", "Clear");
	let f = document.createElement("button");
	f.type = "button", f.className = "mjr-btn mjr-agenda-refresh", f.textContent = I("action.refresh", "Refresh"), u.appendChild(d), u.appendChild(f), i.appendChild(a), i.appendChild(l), i.appendChild(u), e.appendChild(i);
	let p = iv(tv(t.value) || /* @__PURE__ */ new Date()), m = {}, h = 0, g = !1, _ = () => {
		if (g) return;
		let e = p.getFullYear(), n = p.getMonth();
		s.textContent = p.toLocaleString(void 0, {
			month: "long",
			year: "numeric"
		}), l.innerHTML = "";
		let r = [
			I("weekday.monShort", "Mon"),
			I("weekday.tueShort", "Tue"),
			I("weekday.wedShort", "Wed"),
			I("weekday.thuShort", "Thu"),
			I("weekday.friShort", "Fri"),
			I("weekday.satShort", "Sat"),
			I("weekday.sunShort", "Sun")
		];
		for (let e of r) {
			let t = document.createElement("div");
			t.className = "mjr-agenda-weekday", t.textContent = e, l.appendChild(t);
		}
		let i = sv(new Date(e, n, 1)), a = ov(p), o = tv(t.value), c = o ? nv(o) : "";
		for (let e = 0; e < i; e++) {
			let e = document.createElement("div");
			e.className = "mjr-agenda-day mjr-agenda-day--blank", l.appendChild(e);
		}
		for (let r = 1; r <= a; r++) {
			let i = nv(new Date(e, n, r)), a = Number(m?.[i] || 0) || 0, o = document.createElement("button");
			if (o.type = "button", o.className = "mjr-agenda-day", o.textContent = String(r), o.dataset.date = i, a > 0) {
				o.classList.add("mjr-agenda-day--has-assets");
				let e = I(a === 1 ? "tooltip.assetsDaySingular" : "tooltip.assetsDayPlural", a === 1 ? "{count} asset" : "{count} assets", { count: a });
				o.title = e;
				let t = document.createElement("span");
				t.className = "mjr-agenda-day-badge", t.textContent = a > 99 ? "99+" : String(a), t.setAttribute("aria-label", e), o.appendChild(t);
			} else o.title = I("tooltip.noAssetsDay", "No assets on this day");
			i === c && o.classList.add("mjr-agenda-day--selected"), o.addEventListener("click", () => {
				cv(t, String(t.value || "").trim() === i ? "" : i);
			}), l.appendChild(o);
		}
	}, v = async () => {
		if (g) return;
		let e = rv(p);
		if (!e) return;
		h += 1;
		let t = h, r = await lv({
			state: n,
			monthKey: e
		});
		g || t === h && (m = r.ok && r.days || {}, _());
	};
	return o.addEventListener("click", async () => {
		p = av(p, -1), await v();
	}), c.addEventListener("click", async () => {
		p = av(p, 1), await v();
	}), d.addEventListener("click", () => {
		cv(t, "");
		try {
			r?.();
		} catch (e) {
			console.debug?.(e);
		}
	}), f.addEventListener("click", async () => {
		await v();
	}), t.addEventListener("change", () => {
		let e = tv(t.value);
		if (e) {
			let t = iv(e);
			(t.getFullYear() !== p.getFullYear() || t.getMonth() !== p.getMonth()) && (p = t);
		}
		_();
	}), _(), v(), {
		refresh: v,
		dispose() {
			g = !0;
			try {
				i.remove();
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
}
// ui/features/panel/controllers/filtersController.ts
var dv = (e) => {
	let t = String(e ?? "").trim();
	if (!t) return 0;
	let n = t.replace(",", "."), r = Number(n);
	return Number.isFinite(r) ? r : 0;
};
function fv({ state: e, kindSelect: t, wfCheckbox: n, workflowTypeSelect: r, workflowIdInput: i, workflowModelInput: a, workflowRunsOnSelect: o, ratingSelect: s, minSizeInput: c, maxSizeInput: l, resolutionPresetSelect: u, minWidthInput: d, minHeightInput: f, maxWidthInput: p, maxHeightInput: m, dateRangeSelect: h, dateExactInput: g, reloadGrid: _, reconcileSelection: v = null, onFiltersChanged: y = null, lifecycleSignal: b = null }) {
	let { write: x } = lg(e, [
		"kindFilter",
		"workflowOnly",
		"minRating",
		"workflowType",
		"workflowId",
		"workflowModelFilter",
		"workflowRunsOnFilter",
		"minSizeMB",
		"maxSizeMB",
		"minWidth",
		"minHeight",
		"maxWidth",
		"maxHeight",
		"dateRangeFilter",
		"dateExactFilter"
	]), S = null, C = () => {
		S && clearTimeout(S), S = setTimeout(() => {
			S = null;
			try {
				v?.();
			} catch (e) {
				console.debug?.(e);
			}
			_().catch(() => {});
		}, 250);
	}, w = [];
	w.push(() => {
		S &&= (clearTimeout(S), null);
	});
	let T = (e, t, n, r) => {
		if (e?.addEventListener && typeof n == "function") {
			try {
				e.addEventListener(t, n, r);
			} catch {
				try {
					e.addEventListener(t, n);
				} catch {
					return;
				}
			}
			w.push(() => {
				try {
					e.removeEventListener(t, n, r);
				} catch {
					try {
						e.removeEventListener(t, n);
					} catch (e) {
						console.debug?.(e);
					}
				}
			});
		}
	};
	T(t, "change", () => {
		x("kindFilter", t.value || "");
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), T(n, "change", () => {
		x("workflowOnly", !!n.checked);
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), T(s, "change", () => {
		x("minRating", Number(s.value || 0) || 0);
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), r && T(r, "change", () => {
		x("workflowType", String(r.value || "").trim().toUpperCase());
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), i && T(i, "change", () => {
		x("workflowId", String(i.value || "").trim());
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), a && T(a, "change", () => {
		x("workflowModelFilter", String(a.value || "").trim());
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), o && T(o, "change", () => {
		x("workflowRunsOnFilter", String(o.value || "").trim().toLowerCase());
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0);
	let E = () => {
		let e = dv(c?.value || 0), t = dv(l?.value || 0), n = Number.isFinite(e) && e > 0 ? e : 0, r = Number.isFinite(t) && t > 0 ? t : 0;
		r > 0 && n > 0 && r < n && (r = n, l && (l.value = String(r))), x("minSizeMB", n), x("maxSizeMB", r);
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	};
	T(c, "change", E, b ? { signal: b } : void 0), T(l, "change", E, b ? { signal: b } : void 0);
	let D = () => {
		let e = dv(d?.value || 0), t = dv(f?.value || 0), n = dv(p?.value || 0), r = dv(m?.value || 0), i = Number.isFinite(e) && e > 0 ? Math.round(e) : 0, a = Number.isFinite(t) && t > 0 ? Math.round(t) : 0, o = Number.isFinite(n) && n > 0 ? Math.round(n) : 0, s = Number.isFinite(r) && r > 0 ? Math.round(r) : 0;
		o > 0 && i > 0 && o < i && (o = i, p && (p.value = String(o))), s > 0 && a > 0 && s < a && (s = a, m && (m.value = String(s))), x("minWidth", i), x("minHeight", a), x("maxWidth", o), x("maxHeight", s);
		try {
			u && (u.value = {
				"1280x720": "hd",
				"1920x1080": "fhd",
				"2560x1440": "qhd",
				"3840x2160": "uhd"
			}[`${i}x${a}`] || "");
		} catch (e) {
			console.debug?.(e);
		}
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	};
	if (T(d, "change", D, b ? { signal: b } : void 0), T(f, "change", D, b ? { signal: b } : void 0), T(p, "change", D, b ? { signal: b } : void 0), T(m, "change", D, b ? { signal: b } : void 0), u && T(u, "change", () => {
		let e = {
			hd: [1280, 720],
			fhd: [1920, 1080],
			qhd: [2560, 1440],
			uhd: [3840, 2160]
		}[String(u.value || "")] || [0, 0], t = Number(e[0] || 0), n = Number(e[1] || 0);
		x("minWidth", t), x("minHeight", n), x("maxWidth", 0), x("maxHeight", 0), d && (d.value = t > 0 ? String(t) : ""), f && (f.value = n > 0 ? String(n) : ""), p && (p.value = ""), m && (m.value = "");
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), h && T(h, "change", () => {
		x("dateRangeFilter", h.value || ""), e.dateRangeFilter && e.dateExactFilter && (x("dateExactFilter", ""), g && (g.value = ""));
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), g) {
		let t = (e) => {
			g.classList.toggle("mjr-agenda-filled", e === "filled"), g.classList.toggle("mjr-agenda-empty", e === "empty");
		};
		T(g, "change", () => {
			x("dateExactFilter", g.value ? String(g.value) : ""), e.dateExactFilter && e.dateRangeFilter && (x("dateRangeFilter", ""), h && (h.value = "")), e.dateExactFilter || t("");
			try {
				y?.();
			} catch (e) {
				console.debug?.(e);
			}
			C();
		}, b ? { signal: b } : void 0);
		let n = (e) => {
			if (!e?.detail) return;
			let { date: n, hasResults: r } = e.detail;
			g.value ? n === g.value && t(r ? "filled" : "empty") : t("");
		};
		try {
			let e = b ? {
				passive: !0,
				signal: b
			} : { passive: !0 }, t = typeof window < "u" ? window : null;
			t?.addEventListener?.("MJR:AgendaStatus", n, e), w.push(() => {
				try {
					t?.removeEventListener?.("MJR:AgendaStatus", n, e);
				} catch (e) {
					console.debug?.(e);
				}
			});
		} catch (e) {
			console.debug?.(e);
		}
	}
	return () => {
		for (let e of w.splice(0)) try {
			e();
		} catch (e) {
			console.debug?.(e);
		}
	};
}
// ui/features/panel/panelFiltersInit.ts
function pv({ state: e, hasVueHeaderSection: t, kindSelect: n, wfCheckbox: r, workflowTypeSelect: i, workflowIdInput: a, workflowModelInput: o, workflowRunsOnSelect: s, ratingSelect: c, minSizeInput: l, maxSizeInput: u, resolutionPresetSelect: d, minWidthInput: f, minHeightInput: p, maxWidthInput: m, maxHeightInput: h, dateRangeSelect: g, dateExactInput: _, agendaContainer: v, gridController: y, reconcileVisibleSelection: b, exitSimilarViewIfActive: x, notifyContextChanged: S, panelLifecycleAC: C, popovers: w = null, filterPopover: T = null }) {
	let E = null;
	try {
		try {
			n.value = e.kindFilter || "", r.checked = !!e.workflowOnly, i.value = String(e.workflowType || "").trim().toUpperCase(), a && (a.value = String(e.workflowId || "").trim()), o && (o.value = String(e.workflowModelFilter || "").trim()), s && (s.value = String(e.workflowRunsOnFilter || "").trim().toLowerCase()), c.value = String(Number(e.minRating || 0) || 0), l.value = Number(e.minSizeMB || 0) > 0 ? String(e.minSizeMB) : "", u.value = Number(e.maxSizeMB || 0) > 0 ? String(e.maxSizeMB) : "", f.value = Number(e.minWidth || 0) > 0 ? String(e.minWidth) : "", p.value = Number(e.minHeight || 0) > 0 ? String(e.minHeight) : "", m.value = Number(e.maxWidth || 0) > 0 ? String(e.maxWidth) : "", h.value = Number(e.maxHeight || 0) > 0 ? String(e.maxHeight) : "";
			let t = Number(e.minWidth || 0) || 0, v = Number(e.minHeight || 0) || 0;
			d.value = t >= 3840 && v >= 2160 ? "uhd" : t >= 2560 && v >= 1440 ? "qhd" : t >= 1920 && v >= 1080 ? "fhd" : t >= 1280 && v >= 720 ? "hd" : "", g.value = e.dateRangeFilter || "", _.value = e.dateExactFilter || "";
		} catch (e) {
			console.debug?.(e);
		}
		E = uv({
			container: v,
			hiddenInput: _,
			state: e,
			onRequestReloadGrid: () => y.reloadGrid()
		});
	} catch (e) {
		console.debug?.(e);
	}
	let D = () => {};
	if (t) {
		let e = null, t = () => {
			try {
				if (C?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			x({ reload: !1 });
			try {
				E?.refresh?.();
			} catch (e) {
				console.debug?.(e);
			}
			S(), e && clearTimeout(e), e = setTimeout(() => {
				e = null;
				try {
					b();
				} catch (e) {
					console.debug?.(e);
				}
				y.reloadGrid().catch(() => {});
			}, 250);
		};
		try {
			window.addEventListener("mjr:filters-changed", t, { signal: C?.signal });
		} catch (e) {
			console.debug?.(e);
		}
		D = () => {
			e &&= (clearTimeout(e), null);
		};
	} else D = fv({
		state: e,
		kindSelect: n,
		wfCheckbox: r,
		workflowTypeSelect: i,
		workflowIdInput: a,
		workflowModelInput: o,
		workflowRunsOnSelect: s,
		ratingSelect: c,
		minSizeInput: l,
		maxSizeInput: u,
		resolutionPresetSelect: d,
		minWidthInput: f,
		minHeightInput: p,
		maxWidthInput: m,
		maxHeightInput: h,
		dateRangeSelect: g,
		dateExactInput: _,
		reloadGrid: y.reloadGrid,
		reconcileSelection: b,
		lifecycleSignal: C?.signal || null,
		onFiltersChanged: () => {
			x({ reload: !1 });
			try {
				E?.refresh?.();
			} catch (e) {
				console.debug?.(e);
			}
			S();
		}
	});
	return {
		agendaCalendar: E,
		disposeFilters: D
	};
}
// ui/features/panel/panelContextMenuExtraActions.ts
function mv({ state: e, scopeController: t, browserNav: r, gridController: i, getDuplicatesAlert: a, refreshDuplicateAlerts: o }) {
	return {
		clearSimilarScope: async () => {
			try {
				await t?.clearSimilarScope?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearTransientContext: async () => {
			try {
				e.viewScope = "", e.similarResults = [], e.similarTitle = "", e.similarSourceAssetId = "";
			} catch (e) {
				console.debug?.(e);
			}
		},
		resetBrowserHistory: () => {
			try {
				r?.resetHistory?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		onDuplicateAlertClick: async (e) => {
			let t = (e || a() || {}).firstGroup;
			if (t && Array.isArray(t.assets) && t.assets.length >= 2) {
				let e = t.assets[0] || {}, n = t.assets.slice(1).map((e) => Number(e?.id || 0)).filter((e) => e > 0);
				if (n.length) {
					if (await jt(I("dialog.mergeDuplicateTags", "Exact duplicates detected ({count}). Merge tags into \"{target}\"?", {
						count: t.assets.length,
						target: e?.filename || e?.id
					}))) {
						let t = await Xe(Number(e?.id || 0), n);
						t?.ok ? j(I("toast.tagsMerged", "Tags merged"), "success", 2200) : j(I("toast.tagMergeFailed", "Tag merge failed: {error}", { error: t?.error || "error" }), "warning", 3500);
					}
					if (await jt(I("dialog.deleteExactDuplicates", "Delete {count} exact duplicate(s)?", { count: n.length }))) {
						let e = await u(n);
						e?.ok ? (j(I("toast.duplicatesDeleted", "Duplicates deleted"), "success", 2200), await i.reloadGrid()) : j(I("toast.deleteFailed", "Delete failed: {error}", { error: e?.error || "error" }), "warning", 3500);
					}
					await o();
					return;
				}
			}
			if (!await jt(I("dialog.startDuplicateAnalysis", "Start duplicate analysis in background?"))) return;
			let r = await n(500);
			r?.ok ? j(I("toast.dupAnalysisStarted", "Duplicate analysis started"), "info", 2200) : j(I("toast.analysisNotStarted", "Analysis not started: {error}", { error: r?.error || "error" }), "warning", 3500), await o();
		}
	};
}
// ui/features/panel/panelRuntime.ts
async function hv(e, { useComfyThemeUI: t = !0, external: n = {} } = {}) {
	return gv(e, {
		useComfyThemeUI: t,
		external: n
	});
}
async function gv(e, { useComfyThemeUI: t = !0, external: n = {} } = {}) {
	Nm("panelRender"), Im("panelRender");
	let i = typeof AbortController < "u" ? new AbortController() : null, { popovers: a, hostWrapper: o, hostWrapperPrevStyle: s } = W_(e, { useComfyThemeUI: t }), c = cg();
	if (!c) throw Error("[Majoor] mountAssetsManagerPanelRuntime requires an active Pinia panel store");
	for (let e of [
		"statusSection",
		"statusDot",
		"statusText",
		"capabilitiesSection",
		"headerSection",
		"summaryBar",
		"updateSummaryBar",
		"folderBreadcrumb",
		"browseSection",
		"gridWrapper",
		"gridContainer",
		"sidebar"
	]) if (!n?.[e]) throw Error(`[Majoor] mountAssetsManagerPanelRuntime now requires external.${e}`);
	let l = lg(null, [
		"searchQuery",
		"scrollTop",
		"scope",
		"customRootId",
		"customRootLabel",
		"currentFolderRelativePath",
		"sort",
		"lastGridCount",
		"lastGridTotal",
		"activeAssetId",
		"selectedAssetIds",
		"sidebarOpen",
		"collectionId",
		"collectionName",
		"viewScope",
		"similarResults",
		"similarTitle",
		"similarSourceAssetId"
	]);
	c.viewScope = String(c.viewScope || "").trim().toLowerCase() === "similar" ? "similar" : "", c.similarResults = Array.isArray(c.similarResults) ? c.similarResults : [], c.similarTitle = String(c.similarTitle || ""), c.similarSourceAssetId = String(c.similarSourceAssetId || "");
	let u = (e, t = "") => l.read(e, c?.[e] ?? t), d = (e, t) => l.write(e, t), f = () => {
		let e = u("selectedAssetIds", []);
		return Array.isArray(e) ? e.map(String).filter(Boolean) : [];
	}, p = () => String(u("activeAssetId", "") || "").trim(), m = () => !!u("sidebarOpen", !1), { header: h, tabButtons: g, customMenuBtn: _, filterBtn: v, sortBtn: y, collectionsBtn: b, pinnedFoldersBtn: x, messageBtn: S, settingsBtn: C, customPopover: w, customSelect: T, customAddBtn: E, customRemoveBtn: D, filterPopover: O, kindSelect: k, wfCheckbox: A, workflowTypeSelect: M, workflowIdInput: N, workflowModelInput: ee, workflowRunsOnSelect: te, ratingSelect: ne, minSizeInput: P, maxSizeInput: re, resolutionPresetSelect: ie, minWidthInput: F, minHeightInput: oe, maxWidthInput: se, maxHeightInput: ce, dateRangeSelect: le, dateExactInput: ue, agendaContainer: de, sortPopover: fe, sortMenu: pe, collectionsPopover: me, pinnedFoldersPopover: he, pinnedFoldersController: ge, pinnedFoldersMenu: _e, messagePopoverTitle: ve, messagePopover: ye, messageTabBtn: be, messageTabBadge: xe, historyTabBtn: Se, historyTabBadge: Ce, historyTabCount: we, historyPanel: Te, shortcutsTabBtn: Ee, messageList: De, shortcutsPanel: Oe, markReadBtn: ke, searchSection: Ae, searchInputEl: je, similarBtn: Me, similarPopover: Ne, similarFindBtn: Pe, similarDuplicatesBtn: Fe, similarSameNodeBtn: Ie, similarSameWorkflowBtn: Le, setSemanticEnabled: Re, _headerDispose: ze } = n.headerSection, Be = !!n?.headerSection?.isVueHeader;
	l.read("searchQuery", "") && (je.value = l.read("searchQuery", "")), je.addEventListener("input", (e) => {
		l.write("searchQuery", e.target.value);
	}, { signal: i?.signal });
	let Ve = n.summaryBar, He = n.updateSummaryBar, Ue = n.folderBreadcrumb, We = n.folderBreadcrumbController || null, Ge = n.statusSection, Ke = n.statusDot, qe = n.statusText, Je = n.capabilitiesSection, Ye = n.browseSection, Xe = n.gridWrapper, Ze = n.sidebar;
	Mt();
	let Qe = document.createElement("div");
	Qe.classList.add("mjr-am-content");
	let R = null, $e = null;
	e.tabIndex = -1;
	let et = null, tt = 0, nt = () => {
		try {
			tt = Date.now();
		} catch {
			tt = 0;
		}
	}, rt = typeof n?.bindGridHostState == "function" && typeof n?.restoreGridUiState == "function", at = !rt;
	Xe.addEventListener("scroll", () => {
		nt(), at && (et && clearTimeout(et), et = setTimeout(() => {
			try {
				l.write("scrollTop", Xe.scrollTop);
			} catch (e) {
				console.debug?.(e);
			}
		}, 100));
	}, {
		passive: !0,
		signal: i?.signal
	}), R = n.gridContainer, R.parentElement !== Xe && Xe.appendChild(R), pt(R);
	try {
		R.dataset.mjrScope = String(u("scope", c.scope || "output") || "output");
	} catch (e) {
		console.debug?.(e);
	}
	let st = [], z = (e) => {
		typeof e == "function" && st.push(e);
	};
	R._mjrSummaryBarDispose = () => {
		for (let e of st.splice(0)) try {
			e();
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		let e = () => {
			try {
				He?.({
					state: c,
					gridContainer: R
				});
			} catch (e) {
				console.debug?.(e);
			}
		};
		R.addEventListener("mjr:grid-stats", e, { signal: i?.signal }), z(() => {
			try {
				R.removeEventListener("mjr:grid-stats", e);
			} catch (e) {
				console.debug?.(e);
			}
		});
	} catch (e) {
		console.debug?.(e);
	}
	let ct = n.loadAssets ?? di, ut = n.loadAssetsFromList ?? fi, dt = n.prepareGridForScopeSwitch ?? pi, ft = n.disposeGrid ?? mi, mt = n.refreshGrid ?? hi, ht = n.captureAnchor ?? gi, vt = n.restoreAnchor ?? _i, yt = n.hydrateGridFromSnapshot ?? ui;
	if (typeof n?.onGridContainerReady == "function") try {
		n.onGridContainerReady(R, { getState: () => c });
	} catch (e) {
		console.debug?.(e);
	}
	else e._mjrGridContextMenuUnbind = So({
		gridContainer: R,
		getState: () => c
	});
	let bt = I("search.findSimilar", "Find Similar"), xt = I("search.similarDisabled", "AI features are disabled in settings"), { applyWatcherForScope: St, isAiEnabled: Ct } = G_({
		container: e,
		state: c,
		sidebar: Ze,
		browseSection: Ye,
		gridWrapper: Xe,
		similarBtn: Me,
		setSemanticEnabled: Re,
		similarEnabledTitle: bt,
		similarDisabledTitle: xt,
		refreshGridFn: mt,
		isSidebarOpen: m,
		readActiveAssetId: p,
		getSidebarController: () => $e,
		panelLifecycleAC: i
	});
	Qe.appendChild(Ge), Qe.appendChild(Ae), Qe.appendChild(Ue), Qe.appendChild(Ve), Qe.appendChild(Ye), e.appendChild(h);
	try {
		e._mjrVersionUpdateCleanup?.();
	} catch (e) {
		console.debug?.(e);
	}
	e._mjrVersionUpdateCleanup = ze || h._mjrVersionUpdateCleanup, e.appendChild(Qe);
	let Tt = () => d_(je), Et = f_({
		gridContainer: R,
		loadAssets: ct,
		loadAssetsFromList: ut,
		getCollectionAssets: ot,
		disposeGrid: ft,
		getQuery: Tt,
		searchInputEl: je,
		state: c
	}), Dt = null, Ot = null, kt = null, At = null, Nt = null, Pt = null, Ft = null, It = null, Lt = null, Rt = !1, Bt = (e) => !!e && String(e?.style?.display || "").toLowerCase() === "block", Vt = () => {
		let e = [
			[v, O],
			[y, fe],
			[b, me],
			[x, he],
			[S, ye],
			[Me, Ne]
		];
		for (let [t, n] of e) try {
			t?.classList?.toggle?.("mjr-popover-open", Bt(n)), t?.setAttribute?.("aria-expanded", Bt(n) ? "true" : "false");
		} catch (e) {
			console.debug?.(e);
		}
		try {
			C?.classList?.toggle?.("mjr-popover-open", Rt), C?.setAttribute?.("aria-expanded", Rt ? "true" : "false");
		} catch (e) {
			console.debug?.(e);
		}
	}, Ht = () => {
		try {
			Ot?.update?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Pt?.renderBreadcrumb?.();
		} catch (e) {
			console.debug?.(e);
		}
		Vt();
	};
	rt || (It = B_({
		gridContainer: R,
		readSelectedAssetIds: f,
		readActiveAssetId: () => p(),
		writeSelectedAssetIds: (e) => d("selectedAssetIds", e),
		writeActiveAssetId: (e) => d("activeAssetId", e),
		onSelectionChanged: () => {
			nt(), Ht();
		},
		lifecycleSignal: i?.signal || null
	})), Pt = p_({
		state: c,
		gridContainer: R,
		folderBreadcrumb: Ue,
		folderBreadcrumbController: We,
		customSelect: T,
		reloadGrid: () => Et.reloadGrid(),
		clearSelection: () => {
			try {
				R?._mjrSetSelection?.([], "");
			} catch (e) {
				console.debug?.(e);
			}
		},
		onContextChanged: () => {
			try {
				Ot?.update?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		lifecycleSignal: i?.signal || null
	});
	try {
		Ft = Pt.bindGridFolderNavigation();
	} catch (e) {
		console.debug?.(e);
	}
	let Ut = async () => {
		let e = String(u("scope", c.scope || "output") || "output").toLowerCase(), t = String(u("customRootId", c.customRootId || "") || "").trim();
		if (e === "custom" && !t) kt = null, Ht();
		else try {
			let n = await r({
				scope: e,
				customRootId: t,
				maxGroups: 4,
				maxPairs: 4
			}, { signal: i?.signal });
			if (!n?.ok) return;
			let a = n.data || {};
			kt = {
				exactCount: Array.isArray(a.exact_groups) ? a.exact_groups.length : 0,
				similarCount: Array.isArray(a.similar_pairs) ? a.similar_pairs.length : 0,
				firstGroup: Array.isArray(a.exact_groups) ? a.exact_groups[0] : null,
				firstPair: Array.isArray(a.similar_pairs) ? a.similar_pairs[0] : null
			}, Ht();
		} catch (e) {
			console.debug?.(e);
		}
	}, Wt = null;
	K_({
		gridContainer: R,
		panelLifecycleAC: i,
		requestQueuedReload: () => {
			try {
				Wt && clearTimeout(Wt);
			} catch (e) {
				console.debug?.(e);
			}
			Wt = setTimeout(() => {
				Wt = null, an().catch((e) => {
					try {
						console.warn("[Majoor] queuedReload failed", e);
					} catch (e) {
						console.debug?.(e);
					}
				});
			}, 120);
		},
		notifyContextChanged: Ht,
		markUserInteraction: nt,
		writePanelValue: d,
		popovers: a,
		collectionsPopover: me,
		gridController: Et,
		registerSummaryDispose: z
	});
	let Gt = v_({
		state: c,
		customSelect: T,
		customRemoveBtn: D,
		comfyConfirm: jt,
		comfyPrompt: wt,
		comfyToast: j,
		get: ae,
		post: it,
		ENDPOINTS: L,
		reloadGrid: Et.reloadGrid,
		onRootChanged: async () => {
			try {
				Pt?.resetHistory?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await St(c.scope);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await Ut();
			} catch (e) {
				console.debug?.(e);
			}
		}
	}), Kt = Gt.bind({
		customAddBtn: E,
		customRemoveBtn: D
	});
	try {
		window.addEventListener("mjr:custom-roots-changed", async (e) => {
			let t = String(e?.detail?.preferredId || "").trim() || null;
			await Gt.refreshCustomRoots(t);
		}, { signal: i?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	let qt = () => {
		try {
			let e = R?._mjrGetAssets, t = R?._mjrSetSelection;
			if (typeof e != "function" || typeof t != "function") return;
			let n = (Array.isArray(e()) ? e() : []).map((e) => String(e?.id ?? "").trim()).filter(Boolean), r = f(), i = r.filter((e) => n.includes(e)), a = r.length - i.length;
			if (a <= 0) return;
			let o = p();
			t(i, i.includes(o) ? o : i[0] || ""), j(I("toast.selectionPruned", "{count} items deselected - not visible in current view", { count: a }), "info", 2600, { noHistory: !0 });
		} catch (e) {
			console.debug?.(e);
		}
	};
	Dt = m_({
		state: c,
		tabButtons: g,
		customMenuBtn: _,
		customPopover: w,
		popovers: a,
		refreshCustomRoots: Gt.refreshCustomRoots,
		reloadGrid: Et.reloadGrid,
		reconcileSelection: qt,
		onChanged: () => {
			try {
				R && (R.dataset.mjrScope = String(u("scope", c.scope || "output") || "output"));
			} catch (e) {
				console.debug?.(e);
			}
			Ht();
		},
		onScopeChanged: async () => {
			try {
				await St(String(u("scope", c.scope || "output") || "output"));
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await Ut();
			} catch (e) {
				console.debug?.(e);
			}
		},
		onBeforeReload: async () => {
			try {
				R.dataset.mjrScope = u("scope", "output"), R.dataset.mjrCustomRootId = u("customRootId", "") || "", R.dataset.mjrSubfolder = u("currentFolderRelativePath", "") || "", R.dataset.mjrCollectionId = u("collectionId", "") || "", R.dataset.mjrViewScope = u("viewScope", "") || "";
			} catch (e) {
				console.debug?.(e);
			}
			try {
				dt(R);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await Th(Ke, qe, Je, {
					scope: u("scope", c.scope || "output"),
					customRootId: u("customRootId", c.customRootId || "")
				}, null, { signal: i?.signal || null });
			} catch (e) {
				console.debug?.(e);
			}
		}
	});
	let Jt = async ({ reload: e = !1 } = {}) => {
		try {
			if (String(u("viewScope", c.viewScope || "") || "").trim().toLowerCase() !== "similar") return;
			await Dt?.clearSimilarScope?.({ reload: e });
		} catch (e) {
			console.debug?.(e);
		}
	};
	Object.values(g).forEach((e) => {
		e.addEventListener("click", () => Dt.setScope(e.dataset.scope), { signal: i?.signal });
	}), c_({
		messageBtn: S,
		messagePopover: ye,
		title: ve,
		messageList: De,
		historyTabBtn: Se,
		historyTabBadge: Ce,
		historyTabCount: we,
		historyPanel: Te,
		shortcutsPanel: Oe,
		messageTabBtn: be,
		messageTabBadge: xe,
		shortcutsTabBtn: Ee,
		markReadBtn: ke,
		popovers: a,
		signal: i?.signal,
		onBeforeToggle: () => {
			a.close(w), a.close(O), a.close(fe), a.close(me), a.close(he);
		}
	}), a.setDismissWhitelist([
		w,
		O,
		fe,
		me,
		he,
		ye,
		Ne,
		_,
		v,
		y,
		b,
		x,
		S,
		Me
	]), a.setOnVisibilityChanged?.(() => Vt());
	try {
		window.addEventListener(zt, (e) => {
			Rt = !!e?.detail?.open, Vt();
		}, { signal: i?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	Vt(), _.addEventListener("click", (e) => {
		e.stopPropagation(), a.close(O), a.close(fe), a.close(me), a.close(ye), a.close(Ne), a.toggle(w, _);
	}, { signal: i?.signal }), v.addEventListener("click", (e) => {
		e.stopPropagation(), a.close(w), a.close(fe), a.close(me), a.close(ye), a.close(Ne), a.toggle(O, v);
	}, { signal: i?.signal }), b.addEventListener("click", (e) => {
		e.stopPropagation(), a.close(w), a.close(O), a.close(fe), a.close(ye), a.close(Ne), a.toggle(me, b);
	}, { signal: i?.signal });
	let Yt = Be ? null : y_({
		state: c,
		sortBtn: y,
		sortMenu: pe,
		sortPopover: fe,
		popovers: a,
		reloadGrid: Et.reloadGrid,
		onChanged: () => Ht()
	});
	Yt ? Yt.bind({ onBeforeToggle: () => {
		a.close(w), a.close(O), a.close(me), a.close(ye), a.close(Ne);
	} }) : y.addEventListener("click", (e) => {
		e.stopPropagation(), a.close(w), a.close(O), a.close(me), a.close(ye), a.close(Ne), a.toggle(fe, y);
	}, { signal: i?.signal }), Q_({
		similarBtn: Me,
		similarPopover: Ne,
		similarFindBtn: Pe,
		similarDuplicatesBtn: Fe,
		similarSameNodeBtn: Ie,
		similarSameWorkflowBtn: Le,
		gridContainer: R,
		state: c,
		panelLifecycleAC: i,
		isAiEnabled: Ct,
		similarDisabledTitle: xt,
		readActiveAssetId: p,
		readSelectedAssetIds: f,
		readPanelValue: u,
		writePanelValue: d,
		scopeController: Dt,
		closePopovers: () => {
			a.close(w), a.close(O), a.close(fe), a.close(me), a.close(ye), a.close(Ne);
		},
		closePeerPopovers: () => {
			a.close(w), a.close(O), a.close(fe), a.close(me), a.close(ye), a.close(he);
		},
		popovers: a,
		workflowIdInput: N,
		reloadGrid: () => Et.reloadGrid(),
		getDuplicatesAlert: () => kt
	}), $_({
		pinnedFoldersBtn: x,
		pinnedFoldersController: ge,
		pinnedFoldersMenu: _e,
		pinnedFoldersPopover: he,
		popovers: a,
		closeOtherPopovers: () => {
			a.close(w), a.close(O), a.close(fe), a.close(me), a.close(ye), a.close(Ne);
		},
		state: c,
		gridContainer: R,
		customSelect: T,
		scopeController: Dt,
		customRootsController: Gt,
		gridController: Et,
		applyWatcherForScope: St,
		refreshDuplicateAlerts: Ut,
		notifyContextChanged: Ht,
		panelLifecycleAC: i
	});
	let { agendaCalendar: Xt, disposeFilters: Zt } = pv({
		state: c,
		hasVueHeaderSection: Be,
		kindSelect: k,
		wfCheckbox: A,
		workflowTypeSelect: M,
		workflowIdInput: N,
		workflowModelInput: ee,
		workflowRunsOnSelect: te,
		ratingSelect: ne,
		minSizeInput: P,
		maxSizeInput: re,
		resolutionPresetSelect: ie,
		minWidthInput: F,
		minHeightInput: oe,
		maxWidthInput: se,
		maxHeightInput: ce,
		dateRangeSelect: le,
		dateExactInput: ue,
		agendaContainer: de,
		gridController: Et,
		reconcileVisibleSelection: qt,
		exitSimilarViewIfActive: Jt,
		notifyContextChanged: Ht,
		panelLifecycleAC: i,
		popovers: a,
		filterPopover: O
	}), Qt = mv({
		state: c,
		scopeController: Dt,
		browserNav: Pt,
		gridController: Et,
		getDuplicatesAlert: () => kt,
		refreshDuplicateAlerts: Ut
	});
	try {
		Ot = __({
			state: c,
			gridContainer: R,
			filterBtn: v,
			sortBtn: y,
			collectionsBtn: b,
			searchInputEl: je,
			kindSelect: k,
			wfCheckbox: A,
			workflowTypeSelect: M,
			workflowIdInput: N,
			workflowModelInput: ee,
			workflowRunsOnSelect: te,
			ratingSelect: ne,
			minSizeInput: P,
			maxSizeInput: re,
			minWidthInput: F,
			minHeightInput: oe,
			maxWidthInput: se,
			maxHeightInput: ce,
			resolutionPresetSelect: ie,
			dateRangeSelect: le,
			dateExactInput: ue,
			scopeController: Dt,
			sortController: Yt,
			updateSummaryBar: He,
			reloadGrid: () => Et.reloadGrid(),
			getExtraContext: () => ({ duplicatesAlert: kt }),
			extraActions: Qt
		});
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (Ht(), rt) z(n.bindGridHostState({
			onContextChanged: Ht,
			markUserInteraction: nt
		}));
		else {
			let e = () => Ht();
			R.addEventListener("mjr:grid-stats", e, { signal: i?.signal }), window.addEventListener?.("mjr-settings-changed", e, { signal: i?.signal });
			let t = null, n = null, r = () => {
				n && clearTimeout(n), n = setTimeout(() => {
					n = null, t && cancelAnimationFrame(t), t = requestAnimationFrame(() => {
						t = null, Ht();
					});
				}, 250);
			}, a = new MutationObserver(() => r());
			a.observe(R, { childList: !0 }), R._mjrSummaryBarObserver = a, z(() => {
				try {
					R.removeEventListener("mjr:grid-stats", e);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					window.removeEventListener?.("mjr-settings-changed", e);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					n && clearTimeout(n);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					a.disconnect();
				} catch (e) {
					console.debug?.(e);
				}
			});
		}
	} catch (e) {
		console.debug?.(e);
	}
	$e = L_({
		gridContainer: R,
		sidebar: Ze,
		createRatingBadge: nn,
		createTagsBadge: In,
		showAssetInSidebar: Yh,
		closeSidebar: Xh,
		state: c
	});
	let $t = {
		gridController: Et,
		captureAnchor: ht,
		restoreAnchor: vt,
		restoreGridUiState: rt ? (e) => n.restoreGridUiState(e, { onRestoreSidebar: () => {
			try {
				$e?.toggleDetails?.();
			} catch (e) {
				console.debug?.(e);
			}
		} }) : null,
		readScrollTop: () => l.read("scrollTop", c.scrollTop || 0),
		restoreSelectionState: ({ scrollTop: e } = {}) => {
			It?.restoreSelectionState?.({ scrollTop: e });
		},
		readActiveAssetId: p,
		isSidebarOpen: m,
		toggleSidebarDetails: () => {
			$e?.toggleDetails?.();
		},
		getQuery: Tt,
		getScope: () => l.read("scope", c.scope),
		loadAssets: ct,
		lifecycleSignal: i?.signal || null
	};
	Lt = typeof n?.initAssetsQueryController == "function" ? n.initAssetsQueryController($t) : U_({
		gridContainer: R,
		gridWrapper: Xe,
		...$t
	});
	let en = R_({
		onTriggerScan: (e) => {
			_h(Ke, qe, Je, e || {});
		},
		onToggleDetails: () => {
			$e?.toggleDetails?.();
		},
		onToggleFloatingViewer: () => {
			try {
				window.dispatchEvent(new Event(B.MFV_TOGGLE));
			} catch (e) {
				console.debug?.(e);
			}
		},
		onFocusSearch: () => {
			try {
				je?.focus?.();
				let e = je?.value?.length || 0;
				je?.setSelectionRange?.(e, e);
			} catch (e) {
				console.debug?.(e);
			}
		},
		onClearSearch: () => {
			try {
				if (!je) return;
				d("searchQuery", ""), je.value = "", je.dispatchEvent?.(new Event("input", { bubbles: !0 }));
			} catch (e) {
				console.debug?.(e);
			}
		},
		getScanContext: () => ({
			scope: l.read("scope", c.scope),
			customRootId: l.read("customRootId", c.customRootId)
		})
	}), tn = ko({
		gridContainer: R,
		createRatingBadge: nn
	}), rn = null;
	if (e._eventCleanup) try {
		e._eventCleanup();
	} catch (e) {
		console.debug?.(e);
	}
	en.bind(Qe), tn.bind(), lt("grid");
	try {
		e._mjrHotkeys = en, e._mjrRatingHotkeys = tn, e._mjrSidebarController = $e;
	} catch (e) {
		console.debug?.(e);
	}
	e._eventCleanup = () => {
		try {
			i?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Ge?._mjrStatusPollDispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrVersionUpdateCleanup?.();
		} catch (e) {
			console.debug?.(e);
		}
		e._mjrVersionUpdateCleanup = null;
		try {
			et && clearTimeout(et), et = null;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			en.dispose();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			tn.dispose();
		} catch (e) {
			console.debug?.(e);
		}
		gt().scope === "grid" && lt(null);
		try {
			Xt?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Zt?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			rn?.();
		} catch (e) {
			console.debug?.(e);
		}
		rn = null;
		try {
			Ze?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			$e?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			At && clearInterval(At), At = null;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Nt && clearTimeout(Nt), Nt = null;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Lt?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		Lt = null;
		try {
			It?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		It = null;
		try {
			R?._mjrSummaryBarDispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			R?._mjrSummaryBarObserver?.disconnect?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			R?._mjrGridContextMenuUnbind?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Kt?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Ft?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			R && ft(R);
		} catch (e) {
			console.debug?.(e);
		}
		_t(R), R = null;
		try {
			a.dispose();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrPopoverManager === a && (e._mjrPopoverManager = null);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			o && s && (o.style.height = s.height, o.style.minHeight = s.minHeight, o.style.width = s.width);
		} catch (e) {
			console.debug?.(e);
		}
	};
	let an = async () => {
		await Lt?.queuedReload?.();
	};
	Fh(Ke, qe, Ge, Je, Lt?.createCountersUpdateHandler?.({
		state: c,
		getStableQuery: () => String(R?.dataset?.mjrQuery || "*").trim() || "*",
		getRecentUserInteractionAt: () => Number(tt || 0)
	}) ?? (async () => {
		await an();
	}), () => ({
		scope: l.read("scope", c.scope),
		customRootId: l.read("customRootId", c.customRootId)
	})), Dt.setActiveTabStyles(), Pt?.renderBreadcrumb?.(), Gt.refreshCustomRoots().catch(() => {}), rn = Lt?.bindSearchInput?.({
		searchInputEl: je,
		lifecycleSignal: i?.signal || null,
		debounceMs: 120,
		onQueryChanged: () => {
			Jt({ reload: !1 }), Ht();
		},
		onBeforeReload: () => {
			Jt({ reload: !1 }), Ht();
		},
		startSearchTimer: () => {
			Nm("searchQuery");
		},
		reloadGrid: () => {
			Et.reloadGrid();
		}
	});
	let on = !1;
	try {
		on = await yt(R, {
			scope: u("scope", c.scope || "output") || "output",
			query: String(d_(l.read("searchQuery", c.searchQuery || "*") || "*") || "*"),
			customRootId: u("customRootId", c.customRootId || "") || "",
			subfolder: u("currentFolderRelativePath", c.currentFolderRelativePath || "") || "",
			collectionId: u("collectionId", c.collectionId || "") || "",
			viewScope: u("viewScope", c.viewScope || "") || "",
			kind: u("kindFilter", c.kindFilter || "") || "",
			workflowOnly: !!u("workflowOnly", c.workflowOnly),
			minRating: u("minRating", c.minRating || "") || "",
			minSizeMB: u("minSizeMB", c.minSizeMB || "") || "",
			maxSizeMB: u("maxSizeMB", c.maxSizeMB || "") || "",
			resolutionCompare: u("resolutionCompare", c.resolutionCompare || "") || "",
			minWidth: u("minWidth", c.minWidth || "") || "",
			minHeight: u("minHeight", c.minHeight || "") || "",
			maxWidth: u("maxWidth", c.maxWidth || "") || "",
			maxHeight: u("maxHeight", c.maxHeight || "") || "",
			workflowType: u("workflowType", c.workflowType || "") || "",
			workflowId: u("workflowId", c.workflowId || "") || "",
			workflowModel: u("workflowModelFilter", c.workflowModelFilter || "") || "",
			workflowRunsOn: u("workflowRunsOnFilter", c.workflowRunsOnFilter || "") || "",
			dateRange: u("dateRangeFilter", c.dateRangeFilter || "") || "",
			dateExact: u("dateExactFilter", c.dateExactFilter || "") || "",
			sort: u("sort", c.sort || "mtime_desc") || "mtime_desc"
		}, { title: u("collectionName", c.collectionName || "") || l.read("searchQuery", c.searchQuery || "") || "Cached" });
	} catch (e) {
		console.debug?.(e);
	}
	let sn = !1;
	try {
		sn = !!R?.querySelector?.(".mjr-asset-card");
	} catch (e) {
		console.debug?.(e);
	}
	let cn = zp(), ln = !cn && (on || sn) ? Promise.resolve({
		ok: !0,
		hydrated: !!on,
		cached: !!sn
	}) : Et.reloadGrid({
		reason: cn ? "pending-generated-assets" : "initial-load",
		preserveVisibleUntilReady: !cn
	});
	if (on) try {
		setTimeout(() => {
			try {
				if (i?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			Et.reloadGrid().catch(() => {});
		}, 200);
	} catch (e) {
		console.debug?.(e);
	}
	Ut().catch(() => {});
	try {
		At = setInterval(() => {
			try {
				if (i?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			Ut().catch(() => {});
		}, 15e3);
	} catch (e) {
		console.debug?.(e);
	}
	Lt?.restoreUiState?.(ln);
	try {
		window.__mjrLastAssetUpsert = 0, window.__mjrLastAssetUpsertCount = 0;
	} catch (e) {
		console.debug?.(e);
	}
	return zm(Pm("panelRender", "gridRender") ?? 0), { gridContainer: R };
}
// ui/vue/components/status/StatusSection.vue
var _v = /* @__PURE__ */ tr({
	__name: "StatusSection",
	setup(e, { expose: t }) {
		let n = gh({ getScanContext: null }), r = n.querySelector("#mjr-status-dot"), i = n.querySelector("#mjr-status-text"), a = n.querySelector("#mjr-status-capabilities");
		return ir(() => {
			try {
				n?._mjrStatusPollDispose?.();
			} catch {}
		}), t({
			statusSection: n,
			statusDot: r,
			statusText: i,
			capabilitiesSection: a
		}), (e, t) => null;
	}
}), vv = hr({
	open: !1,
	initial: null,
	resolve: null
});
function yv(e = {}) {
	return vv.open = !0, vv.initial = e || {}, new Promise((e) => {
		vv.resolve = e;
	});
}
function bv(e = null) {
	let t = vv.resolve;
	vv.open = !1, vv.initial = null, vv.resolve = null, t && t(e);
}
// ui/vue/components/panel/SimilarSearchPopover.vue?vue&type=script&setup=true&lang.ts
var xv = {
	class: "mjr-popover mjr-similar-popover",
	style: { display: "none" }
}, Sv = { class: "mjr-menu mjr-similar-menu" }, Cv = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, wv = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, Tv = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, Ev = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, Dv = /* @__PURE__ */ tr({
	__name: "SimilarSearchPopover",
	setup(e, { expose: t }) {
		let n = Q(null), r = Q(null), i = Q(null), a = Q(null), o = (e) => e?.$el || e || null;
		return t({
			get findSimilarBtn() {
				return o(n.value);
			},
			get findDuplicatesBtn() {
				return o(r.value);
			},
			get sameNodeBtn() {
				return o(i.value);
			},
			get sameWorkflowBtn() {
				return o(a.value);
			}
		}), (e, t) => {
			let o = Qn("MButton");
			return q(), Y("div", xv, [H("div", Sv, [
				U(o, {
					ref_key: "findSimilarBtnRef",
					ref: n,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: "",
					title: Z(I)("search.findSimilarWarning", "Find similar assets. This may be heavy on very large libraries.")
				}, {
					default: G(() => [H("span", Cv, [t[0] ||= H("i", {
						class: "pi pi-sparkles",
						"aria-hidden": "true"
					}, null, -1), H("span", null, J(Z(I)("search.findSimilar", "Find Similar")), 1)])]),
					_: 1
				}, 8, ["title"]),
				U(o, {
					ref_key: "findDuplicatesBtnRef",
					ref: r,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: ""
				}, {
					default: G(() => [H("span", wv, [t[1] ||= H("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1), H("span", null, J(Z(I)("search.findDuplicates", "Find Duplicate")), 1)])]),
					_: 1
				}, 512),
				t[4] ||= H("div", { class: "mjr-menu-divider" }, null, -1),
				U(o, {
					ref_key: "sameNodeBtnRef",
					ref: i,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: ""
				}, {
					default: G(() => [H("span", Tv, [t[2] ||= H("i", {
						class: "pi pi-share-alt",
						"aria-hidden": "true"
					}, null, -1), H("span", null, J(Z(I)("search.generatedWithSameSaveNode", "Generated with same save node")), 1)])]),
					_: 1
				}, 512),
				U(o, {
					ref_key: "sameWorkflowBtnRef",
					ref: a,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: ""
				}, {
					default: G(() => [H("span", Ev, [t[3] ||= H("i", {
						class: "pi pi-sitemap",
						"aria-hidden": "true"
					}, null, -1), H("span", null, J(Z(I)("search.generatedFromSameWorkflow", "Generated from same workflow")), 1)])]),
					_: 1
				}, 512)
			])]);
		};
	}
}), Ov = { class: "mjr-am-search-pill" }, kv = ["id"], Av = { class: "mjr-am-search-tools" }, jv = { class: "mjr-popover-anchor" }, Mv = { class: "mjr-popover-anchor" }, Nv = "Ctrl/Cmd+F, Ctrl/Cmd+K, Ctrl/Cmd+H", Pv = "AND", Fv = /* @__PURE__ */ tr({
	__name: "SearchBar",
	emits: ["search-change"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = sg(), a = Q(null), o = Q(null), s = Q(null), c = Q(null), l = Q(null), u = Q(null), d = nt("mjr-search-autocomplete-", 8), f = (e) => e?.$el || e || null, p = () => f(o.value), m = Q(!1), h = Q(!0), g = Q(Pv), _ = null, v = null, y = K(() => m.value ? I("search.semanticPlaceholder", "Describe what you're looking for...") : I("search.placeholder", "Search assets...")), b = K(() => m.value ? Ut(I("search.semanticTitle", "AI semantic search — describe your image in natural language"), Nv) : Ut(I("search.title", "Search by filename, tags, or attributes (e.g. rating:5, ext:png)"), Nv)), x = K(() => m.value ? {
			background: "rgba(0, 188, 212, 0.2)",
			borderColor: "rgba(0, 188, 212, 0.6)",
			color: "#00BCD4",
			boxShadow: "0 0 6px rgba(0, 188, 212, 0.3)"
		} : {
			background: "transparent",
			borderColor: "rgba(0, 188, 212, 0.25)",
			color: "rgba(0, 188, 212, 0.5)",
			boxShadow: "none"
		}), S = () => {
			try {
				let e = p();
				if (!e) return;
				e.dataset.mjrSemanticMode = m.value ? "1" : "0", e.dataset.mjrMetadataMode = g.value;
			} catch (e) {
				console.debug?.(e);
			}
		}, C = (e = {}) => {
			r("search-change", {
				query: p()?.value || "",
				semantic: m.value,
				metadataMode: g.value,
				...e
			});
		}, w = () => {
			if (h.value) {
				m.value = !m.value, S();
				try {
					p()?.dispatchEvent?.(new Event("input", { bubbles: !0 }));
				} catch (e) {
					console.debug?.(e);
				}
				C({ semantic: m.value });
			}
		}, T = async (e) => {
			let t = e.target?.value || "";
			i.searchQuery = t, i.metadataSearchMode = Pv, S(), C({ query: t }), await j();
		}, E = (e) => {
			let t = String(e || "").split(/\s+/);
			return t[t.length - 1] || "";
		};
		async function D() {
			return _ || (v ||= ae(L.METADATA_KEYS, { limit: 600 }).then((e) => {
				let t = e?.data || {};
				return _ = t, t;
			}), v);
		}
		function O(e, t) {
			let n = String(e || "").match(/^(.*?)(\S*)$/);
			return `${n ? n[1] : ""}${t}`.trimStart();
		}
		function k(e, t) {
			let n = E(e), r = n.replace(/^-/, ""), i = Pn();
			if (!r.includes(":")) {
				let t = r.toLowerCase();
				return Object.keys(i).filter((e) => e.startsWith(t)).slice(0, 12).map((t) => O(e, `${n.startsWith("-") ? "-" : ""}${t}:`));
			}
			let [a, o = ""] = r.split(/:(.*)/s);
			if (!Rn(a)) return [];
			let s = o.toLowerCase(), c = Array.isArray(t?.keys) ? t.keys : [], l = t?.workflow_nodes || {};
			return [...c, ...Object.keys(l).flatMap((e) => (l[e] || []).map((t) => `workflow_nodes.${e}.${t}`))].filter((e) => String(e || "").toLowerCase().includes(s)).slice(0, 16).map((t) => O(e, `${n.startsWith("-") ? "-" : ""}${a}:${t}`));
		}
		let A = 0, j = St(async () => {
			let e = (p()?.value || "").trim();
			if (m.value || e.length < 1) return;
			let t = ++A;
			try {
				let n = [], r = await D();
				if (n.push(...k(e, r)), !e.includes(":") && e.length >= 2) {
					let t = await ae("/mjr/am/autocomplete", {
						q: e,
						limit: 10
					});
					t && t.ok && Array.isArray(t.data) && n.push(...t.data);
				}
				if (t !== A) return;
				s.value && (s.value.innerHTML = "", [...new Set(n)].slice(0, 18).forEach((e) => {
					let t = document.createElement("option");
					t.value = e, s.value.appendChild(t);
				}));
			} catch {}
		}, 300);
		return or(() => i.searchQuery, (e) => {
			let t = p();
			t && t.value !== e && (t.value = e);
		}), or(h, (e) => {
			!e && m.value && (m.value = !1), S();
		}), or(m, () => {
			S();
		}), or(() => i.metadataSearchMode, (e) => {
			String(e || "").toUpperCase() !== Pv && (i.metadataSearchMode = Pv), g.value !== Pv && (g.value = Pv), S();
		}), Zn(() => {
			try {
				let e = p();
				e && (e.value = i.searchQuery || ""), i.metadataSearchMode = Pv;
			} catch (e) {
				console.debug?.(e);
			}
			S();
		}), t({
			get searchSection() {
				return a.value;
			},
			get searchInputEl() {
				return p();
			},
			get similarBtn() {
				return f(c.value);
			},
			get similarPopover() {
				return l.value?.$el ?? null;
			},
			get similarFindBtn() {
				return l.value?.findSimilarBtn ?? null;
			},
			get similarDuplicatesBtn() {
				return l.value?.findDuplicatesBtn ?? null;
			},
			get similarSameNodeBtn() {
				return l.value?.sameNodeBtn ?? null;
			},
			get similarSameWorkflowBtn() {
				return l.value?.sameWorkflowBtn ?? null;
			},
			get semanticBtn() {
				return f(u.value);
			},
			setSemanticEnabled: (e) => {
				h.value = !!e, S();
			}
		}), (e, t) => {
			let n = Qn("MInputText"), r = Qn("MButton");
			return q(), Y("div", {
				ref_key: "searchSectionRef",
				ref: a,
				class: "mjr-am-search"
			}, [H("div", Ov, [
				t[0] ||= H("span", { class: "mjr-am-search-icon" }, [H("i", { class: "pi pi-search" })], -1),
				U(n, {
					ref_key: "searchInputRef",
					ref: o,
					id: "mjr-search-input",
					class: "mjr-input",
					type: "text",
					placeholder: y.value,
					title: b.value,
					list: Z(d),
					onInput: T
				}, null, 8, [
					"placeholder",
					"title",
					"list"
				]),
				H("datalist", {
					ref_key: "dataListRef",
					ref: s,
					id: Z(d)
				}, null, 8, kv)
			]), H("div", Av, [
				H("div", jv, [U(r, {
					ref_key: "semanticBtnRef",
					ref: u,
					type: "button",
					class: "mjr-icon-btn mjr-ai-control",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: !h.value,
					"aria-disabled": !h.value,
					title: h.value ? Z(I)("search.semanticToggle", "Toggle AI semantic search (CLIP-based)") : Z(I)("search.semanticDisabled", "AI semantic search is disabled in settings"),
					style: fr(x.value),
					onClick: w
				}, {
					default: G(() => [...t[1] ||= [H("i", { class: "pi pi-sparkles" }, null, -1)]]),
					_: 1
				}, 8, [
					"disabled",
					"aria-disabled",
					"title",
					"style"
				])]),
				H("div", Mv, [U(r, {
					ref_key: "similarBtnRef",
					ref: c,
					type: "button",
					class: "mjr-icon-btn mjr-ai-control",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("search.findSimilar", "Find Similar")
				}, {
					default: G(() => [...t[2] ||= [H("i", { class: "pi pi-search" }, null, -1)]]),
					_: 1
				}, 8, ["title"]), U(Dv, {
					ref_key: "similarPopoverRef",
					ref: l
				}, null, 512)]),
				gr(e.$slots, "filter-anchor"),
				gr(e.$slots, "sort-anchor"),
				gr(e.$slots, "collections-anchor"),
				gr(e.$slots, "pinned-folders-anchor")
			])], 512);
		};
	}
}), Iv = {
	class: "mjr-popover mjr-sort-popover",
	style: { display: "none" }
}, Lv = { class: "mjr-menu-item-label" }, Rv = /* @__PURE__ */ tr({
	__name: "SortPopover",
	setup(e) {
		let t = sg(), n = K(() => t.sort || "mtime_desc"), r = (e) => {
			t.sort = e;
			try {
				window.dispatchEvent(new CustomEvent("mjr:sort-changed", { detail: { sort: e } }));
			} catch (e) {
				console.debug?.(e);
			}
		}, i = K(() => [
			{
				key: "mtime_desc",
				label: I("sort.newest"),
				icon: "pi pi-sort-amount-down"
			},
			{
				key: "mtime_asc",
				label: I("sort.oldest"),
				icon: "pi pi-sort-amount-up-alt"
			},
			{
				key: "name_asc",
				label: I("sort.nameAZ"),
				icon: "pi pi-sort-alpha-down"
			},
			{
				key: "name_desc",
				label: I("sort.nameZA"),
				icon: "pi pi-sort-alpha-up"
			},
			{
				key: "rating_desc",
				label: I("sort.ratingHigh"),
				icon: "pi pi-star-fill"
			},
			{
				key: "size_desc",
				label: I("sort.sizeDesc"),
				icon: "pi pi-sort-numeric-down-alt"
			},
			{
				key: "size_asc",
				label: I("sort.sizeAsc"),
				icon: "pi pi-sort-numeric-up-alt"
			}
		].map((e) => ({
			...e,
			class: { "is-active": n.value === e.key },
			command: () => r(e.key)
		})));
		return (e, t) => {
			let r = Qn("MMenu");
			return q(), Y("div", Iv, [U(r, {
				model: i.value,
				class: "mjr-menu mjr-prime-menu mjr-sort-menu",
				pt: { list: { class: "mjr-menu mjr-prime-menu-list" } }
			}, {
				item: G(({ item: e }) => [H("div", { class: X(["mjr-menu-item", { "is-active": n.value === e.key }]) }, [H("span", Lv, J(e.label), 1), H("i", {
					class: X([e.icon, "mjr-menu-item-check"]),
					style: fr({ opacity: +(n.value === e.key) })
				}, null, 6)], 2)]),
				_: 1
			}, 8, ["model"])]);
		};
	}
}), zv = { class: "mjr-popover mjr-filter-popover mjr-popover--hidden" }, Bv = { class: "mjr-filter-head" }, Vv = { class: "mjr-filter-head-left" }, Hv = { class: "mjr-filter-kicker" }, Uv = { class: "mjr-filter-subtitle" }, Wv = { class: "mjr-filter-head-actions" }, Gv = { class: "mjr-filter-active-count" }, Kv = { class: "mjr-filter-group-title" }, qv = {
	class: "mjr-filter-group-chevron",
	"aria-hidden": "true"
}, Jv = { class: "mjr-filter-group-body" }, Yv = { class: "mjr-filter-card" }, Xv = { class: "mjr-popover-row" }, Zv = { class: "mjr-popover-label" }, Qv = { class: "mjr-popover-row" }, $v = { class: "mjr-popover-label" }, ey = ["title"], ty = { class: "mjr-filter-card" }, ny = { class: "mjr-popover-row" }, ry = { class: "mjr-popover-label" }, iy = { class: "mjr-popover-row" }, ay = { class: "mjr-popover-label" }, oy = { class: "mjr-popover-row" }, sy = { class: "mjr-popover-label" }, cy = { class: "mjr-filter-stack" }, ly = { class: "mjr-popover-row" }, uy = { class: "mjr-popover-label" }, dy = { class: "mjr-popover-row" }, fy = { class: "mjr-popover-label" }, py = { class: "mjr-filter-group-title" }, my = {
	class: "mjr-filter-group-chevron",
	"aria-hidden": "true"
}, hy = { class: "mjr-filter-group-body" }, gy = { class: "mjr-filter-card" }, _y = { class: "mjr-popover-row mjr-popover-row--3col" }, vy = { class: "mjr-popover-label" }, yy = { class: "mjr-popover-row" }, by = { class: "mjr-popover-label" }, xy = { class: "mjr-popover-row mjr-popover-row--3col" }, Sy = { class: "mjr-popover-label" }, Cy = { class: "mjr-popover-row mjr-popover-row--3col" }, wy = { class: "mjr-popover-label" }, Ty = { class: "mjr-filter-group-title" }, Ey = {
	class: "mjr-filter-group-chevron",
	"aria-hidden": "true"
}, Dy = { class: "mjr-filter-group-body" }, Oy = { class: "mjr-filter-card mjr-filter-card--agenda" }, ky = { class: "mjr-popover-row" }, Ay = { class: "mjr-popover-label" }, jy = { class: "mjr-popover-row" }, My = { class: "mjr-popover-label" }, Ny = /* @__PURE__ */ tr({
	__name: "FilterPopover",
	setup(e, { expose: t }) {
		let n = sg(), r = Q(null), i = Q(null), a = Q(null), o = Q(null), s = Q(null), c = Q(null), l = Q(null), u = Q(null), d = Q(null), f = Q(null), p = Q([{
			label: I("filter.any", "Any"),
			value: ""
		}]), m = (e) => e?.$el || e || null, h = (e) => m(e.value)?.value || "", g = (e, t) => {
			let n = m(e.value);
			n && (n.value = String(t ?? ""));
		}, _ = Q({
			core: !0,
			media: !1,
			time: !0
		}), v = K(() => [
			{
				label: I("filter.all"),
				value: ""
			},
			{
				label: I("filter.images", "Images"),
				value: "image"
			},
			{
				label: I("filter.videos", "Videos"),
				value: "video"
			},
			{
				label: I("filter.audio", "Audio"),
				value: "audio"
			},
			{
				label: "3D",
				value: "model3d"
			}
		]), y = K(() => [
			{
				label: I("filter.any", "Any"),
				value: ""
			},
			{
				label: "T2I",
				value: "T2I"
			},
			{
				label: "I2I",
				value: "I2I"
			},
			{
				label: "T2V",
				value: "T2V"
			},
			{
				label: "I2V",
				value: "I2V"
			},
			{
				label: "V2V",
				value: "V2V"
			},
			{
				label: "FLF (First/Last Frame)",
				value: "FLF"
			},
			{
				label: "UPSCL",
				value: "UPSCL"
			},
			{
				label: "INPT",
				value: "INPT"
			},
			{
				label: "TTS (Text to Speech)",
				value: "TTS"
			},
			{
				label: "A2A (Audio to Audio)",
				value: "A2A"
			}
		]), b = K(() => [
			{
				label: I("filter.any", "Any"),
				value: ""
			},
			{
				label: "Local",
				value: "local"
			},
			{
				label: "API",
				value: "api"
			},
			{
				label: "Cloud",
				value: "cloud"
			},
			{
				label: "Unknown",
				value: "unknown"
			}
		]), x = K(() => {
			let e = Array.isArray(p.value) ? p.value.slice() : [{
				label: I("filter.any", "Any"),
				value: ""
			}];
			e.length && String(e[0]?.value || "") === "" || e.unshift({
				label: I("filter.any", "Any"),
				value: ""
			});
			let t = String(n.workflowModelFilter || "").trim();
			return t && !e.some((e) => String(e?.value || "") === t) && e.splice(1, 0, {
				label: t,
				value: t
			}), e;
		}), S = K(() => [
			{
				label: I("filter.anyRating"),
				value: "0"
			},
			{
				label: "★ 1+",
				value: "1"
			},
			{
				label: "★ 2+",
				value: "2"
			},
			{
				label: "★ 3+",
				value: "3"
			},
			{
				label: "★ 4+",
				value: "4"
			},
			{
				label: "★ 5",
				value: "5"
			}
		]), C = K(() => [
			{
				label: I("filter.any", "Any"),
				value: ""
			},
			{
				label: "HD (1280x720)",
				value: "hd"
			},
			{
				label: "FHD (1920x1080)",
				value: "fhd"
			},
			{
				label: "QHD (2560x1440)",
				value: "qhd"
			},
			{
				label: "4K (3840x2160)",
				value: "uhd"
			}
		]), w = K(() => [
			{
				label: I("filter.anytime"),
				value: ""
			},
			{
				label: I("filter.today"),
				value: "today"
			},
			{
				label: I("filter.thisWeek"),
				value: "this_week"
			},
			{
				label: I("filter.thisMonth"),
				value: "this_month"
			}
		]), T = K(() => {
			let e = Number(n.minWidth || 0) || 0, t = Number(n.minHeight || 0) || 0;
			return e >= 3840 && t >= 2160 ? "uhd" : e >= 2560 && t >= 1440 ? "qhd" : e >= 1920 && t >= 1080 ? "fhd" : e >= 1280 && t >= 720 ? "hd" : "";
		}), E = K(() => {
			let e = String(n.dateExactFilter || "").trim().length > 0;
			return {
				"mjr-agenda-filled": e,
				"mjr-agenda-empty": !e
			};
		}), D = (e) => {
			let t = String(e ?? "").trim();
			if (!t) return 0;
			let n = t.replace(",", "."), r = Number(n);
			return Number.isFinite(r) ? r : 0;
		}, O = () => {
			try {
				window.dispatchEvent(new CustomEvent("mjr:filters-changed"));
			} catch (e) {
				console.debug?.(e);
			}
		}, k = async () => {
			try {
				let e = await Ue();
				if (!e?.ok) return;
				let t = (Array.isArray(e.data?.model_families) ? e.data.model_families : []).map((e) => ({
					label: String(e?.label || e?.value || "").trim(),
					value: String(e?.value || e?.label || "").trim()
				})).filter((e) => e.value).slice(0, 200);
				p.value = [{
					label: I("filter.any", "Any"),
					value: ""
				}, ...t];
			} catch (e) {
				console.debug?.(e);
			}
		};
		Zn(() => {
			k();
		});
		let A = (e, { emit: t = !0 } = {}) => {
			n.kindFilter = String(e || ""), t && O();
		}, j = (e, { emit: t = !0 } = {}) => {
			n.workflowOnly = !!e, t && O();
		}, M = (e, { emit: t = !0 } = {}) => {
			n.workflowType = String(e || "").trim().toUpperCase(), t && O();
		}, N = (e, { emit: t = !0 } = {}) => {
			n.workflowId = String(e || "").trim(), t && O();
		}, ee = (e, { emit: t = !0 } = {}) => {
			n.workflowModelFilter = String(e || "").trim(), t && O();
		}, te = (e, { emit: t = !0 } = {}) => {
			n.workflowRunsOnFilter = String(e || "").trim().toLowerCase(), t && O();
		}, ne = (e, { emit: t = !0 } = {}) => {
			n.minRating = Number(e || 0) || 0, t && O();
		}, P = () => {
			let e = D(h(r) || 0), t = D(h(i) || 0);
			t > 0 && e > 0 && t < e && (t = e, g(i, t)), n.minSizeMB = e > 0 ? e : 0, n.maxSizeMB = t > 0 ? t : 0, O();
		}, re = () => {
			let e = Math.max(0, Math.round(D(h(a) || 0))), t = Math.max(0, Math.round(D(h(o) || 0))), r = Math.max(0, Math.round(D(h(s) || 0))), i = Math.max(0, Math.round(D(h(c) || 0)));
			r > 0 && e > 0 && r < e && (r = e, g(s, r)), i > 0 && t > 0 && i < t && (i = t, g(c, i)), n.minWidth = e, n.minHeight = t, n.maxWidth = r, n.maxHeight = i, O();
		}, ie = (e, { emit: t = !0 } = {}) => {
			let [r, i] = {
				hd: [1280, 720],
				fhd: [1920, 1080],
				qhd: [2560, 1440],
				uhd: [3840, 2160]
			}[String(e || "").trim()] || [0, 0];
			n.minWidth = Number(r || 0), n.minHeight = Number(i || 0), n.maxWidth = 0, n.maxHeight = 0, g(a, n.minWidth || ""), g(o, n.minHeight || ""), g(s, ""), g(c, ""), t && O();
		}, ae = (e, { emit: t = !0 } = {}) => {
			n.dateRangeFilter = String(e || ""), n.dateRangeFilter && n.dateExactFilter && (n.dateExactFilter = "", g(u, "")), t && O();
		}, F = (e) => {
			n.dateExactFilter = String(e?.target?.value || "").trim(), n.dateExactFilter && n.dateRangeFilter && (n.dateRangeFilter = ""), O();
		}, oe = (e) => {
			let t = String(e || "").trim().toLowerCase();
			t && t in _.value && (_.value = {
				..._.value,
				[t]: !_.value[t]
			});
		}, se = (e) => !!_.value[String(e || "").trim().toLowerCase()], ce = ({ getValue: e, setValue: t }) => ({
			get value() {
				return e();
			},
			set value(e) {
				t(e, { emit: !1 });
			},
			addEventListener() {},
			removeEventListener() {},
			dispatchEvent() {
				return !0;
			}
		}), le = ({ getChecked: e, setChecked: t }) => ({
			get checked() {
				return e();
			},
			set checked(e) {
				t(e, { emit: !1 });
			},
			addEventListener() {},
			removeEventListener() {},
			dispatchEvent() {
				return !0;
			}
		}), ue = ce({
			getValue: () => String(n.kindFilter || ""),
			setValue: A
		}), de = le({
			getChecked: () => !!n.workflowOnly,
			setChecked: j
		}), fe = ce({
			getValue: () => String(n.workflowType || "").trim().toUpperCase(),
			setValue: M
		}), pe = ce({
			getValue: () => String(n.workflowId || "").trim(),
			setValue: N
		}), me = ce({
			getValue: () => String(n.workflowModelFilter || "").trim(),
			setValue: ee
		}), he = ce({
			getValue: () => String(n.workflowRunsOnFilter || "").trim().toLowerCase(),
			setValue: te
		}), ge = ce({
			getValue: () => String(Number(n.minRating || 0) || 0),
			setValue: ne
		}), _e = ce({
			getValue: () => T.value,
			setValue: ie
		}), ve = ce({
			getValue: () => String(n.dateRangeFilter || ""),
			setValue: ae
		}), ye = K(() => {
			let e = 0;
			return String(n.kindFilter || "").trim() && (e += 1), n.workflowOnly && (e += 1), String(n.workflowType || "").trim() && (e += 1), String(n.workflowId || "").trim() && (e += 1), String(n.workflowModelFilter || "").trim() && (e += 1), String(n.workflowRunsOnFilter || "").trim() && (e += 1), (Number(n.minRating || 0) || 0) > 0 && (e += 1), ((Number(n.minSizeMB || 0) || 0) > 0 || (Number(n.maxSizeMB || 0) || 0) > 0) && (e += 1), ((Number(n.minWidth || 0) || 0) > 0 || (Number(n.minHeight || 0) || 0) > 0 || (Number(n.maxWidth || 0) || 0) > 0 || (Number(n.maxHeight || 0) || 0) > 0) && (e += 1), String(n.dateRangeFilter || "").trim() && (e += 1), String(n.dateExactFilter || "").trim() && (e += 1), e;
		}), be = () => {
			n.kindFilter = "", n.workflowOnly = !1, n.workflowType = "", n.workflowId = "", n.workflowModelFilter = "", n.workflowRunsOnFilter = "", n.minRating = 0, n.minSizeMB = 0, n.maxSizeMB = 0, n.minWidth = 0, n.minHeight = 0, n.maxWidth = 0, n.maxHeight = 0, n.dateRangeFilter = "", n.dateExactFilter = "", g(r, ""), g(i, ""), g(a, ""), g(o, ""), g(s, ""), g(c, ""), g(u, ""), g(d, ""), g(f, ""), O();
		};
		return t({
			get kindSelect() {
				return ue;
			},
			get wfCheckbox() {
				return de;
			},
			get workflowTypeSelect() {
				return fe;
			},
			get workflowIdInput() {
				return pe;
			},
			get workflowModelInput() {
				return me;
			},
			get workflowModelFamilyOptions() {
				return x.value;
			},
			get workflowRunsOnSelect() {
				return he;
			},
			get ratingSelect() {
				return ge;
			},
			get minSizeInput() {
				return m(r.value);
			},
			get maxSizeInput() {
				return m(i.value);
			},
			get resolutionPresetSelect() {
				return _e;
			},
			get minWidthInput() {
				return m(a.value);
			},
			get minHeightInput() {
				return m(o.value);
			},
			get maxWidthInput() {
				return m(s.value);
			},
			get maxHeightInput() {
				return m(c.value);
			},
			get dateRangeSelect() {
				return ve;
			},
			get dateExactInput() {
				return m(u.value);
			},
			get agendaContainer() {
				return l.value;
			}
		}), (e, t) => {
			let p = Qn("MButton"), m = Qn("MSelect"), h = Qn("MCheckbox"), g = Qn("MInputText");
			return q(), Y("div", zv, [
				H("div", Bv, [H("div", Vv, [H("div", Hv, J(Z(I)("label.filters", "Filters")), 1), H("div", Uv, J(Z(I)("label.refineResults", "Refine your results")), 1)]), H("div", Wv, [H("span", Gv, J(ye.value), 1), U(p, {
					type: "button",
					class: "mjr-filter-clear-all",
					severity: "secondary",
					text: "",
					disabled: ye.value === 0,
					onClick: be
				}, {
					default: G(() => [pr(J(Z(I)("action.clearAll", "Clear all")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				H("div", { class: X(["mjr-filter-group mjr-filter-group--core", { "is-open": se("core") }]) }, [U(p, {
					type: "button",
					class: "mjr-filter-group-toggle",
					severity: "secondary",
					text: "",
					"aria-expanded": String(se("core")),
					onClick: t[0] ||= (e) => oe("core")
				}, {
					default: G(() => [H("span", Kv, J(Z(I)("group.core", "Core")), 1), H("span", qv, J(se("core") ? "▾" : "▸"), 1)]),
					_: 1
				}, 8, ["aria-expanded"]), Kn(H("div", Jv, [H("div", Yv, [H("div", Xv, [H("div", Zv, J(Z(I)("label.type")), 1), U(m, {
					class: "mjr-select mjr-filter-select",
					"panel-class": "mjr-filter-select-panel",
					title: Z(I)("tooltip.filterByFileType", "Filter by file type"),
					"model-value": String(Z(n).kindFilter || ""),
					options: v.value,
					"option-label": "label",
					"option-value": "value",
					"onUpdate:modelValue": A
				}, null, 8, [
					"title",
					"model-value",
					"options"
				])]), H("div", Qv, [H("div", $v, J(Z(I)("label.workflow")), 1), H("label", {
					class: "mjr-popover-toggle",
					title: Z(I)("tooltip.filterWorkflowOnly", "Show only assets with embedded workflow data")
				}, [U(h, {
					class: "mjr-checkbox",
					"model-value": !!Z(n).workflowOnly,
					binary: "",
					"onUpdate:modelValue": j
				}, null, 8, ["model-value"]), H("span", null, J(Z(I)("filter.onlyWithWorkflow")), 1)], 8, ey)])]), H("div", ty, [
					H("div", ny, [H("div", ry, J(Z(I)("label.workflowType", "Workflow type")), 1), U(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						"model-value": String(Z(n).workflowType || "").trim().toUpperCase(),
						options: y.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": M
					}, null, 8, ["model-value", "options"])]),
					H("div", iy, [H("div", ay, J(Z(I)("label.sameWorkflow", "Generated with Same Workflow")), 1), U(g, {
						ref_key: "workflowIdInputRef",
						ref: d,
						class: "mjr-input",
						title: Z(I)("tooltip.filterWorkflowId", "Filter assets generated from the same embedded workflow id"),
						placeholder: Z(I)("placeholder.workflowId", "Workflow ID"),
						"model-value": String(Z(n).workflowId || ""),
						"onUpdate:modelValue": N,
						onChange: t[1] ||= (e) => N(e?.target?.value)
					}, null, 8, [
						"title",
						"placeholder",
						"model-value"
					])]),
					H("div", oy, [H("div", sy, J(Z(I)("label.workflowModelFamily", "Model family")), 1), H("div", cy, [U(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						"model-value": String(Z(n).workflowModelFilter || ""),
						options: x.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": ee
					}, null, 8, ["model-value", "options"]), U(g, {
						ref_key: "workflowModelInputRef",
						ref: f,
						class: "mjr-input",
						placeholder: Z(I)("placeholder.workflowModelFamily", "Flux, Wan, SDXL..."),
						"model-value": String(Z(n).workflowModelFilter || ""),
						"onUpdate:modelValue": ee,
						onChange: t[2] ||= (e) => ee(e?.target?.value)
					}, null, 8, ["placeholder", "model-value"])])]),
					H("div", ly, [H("div", uy, J(Z(I)("label.workflowRunsOn", "Runs on")), 1), U(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						"model-value": String(Z(n).workflowRunsOnFilter || "").trim().toLowerCase(),
						options: b.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": te
					}, null, 8, ["model-value", "options"])]),
					H("div", dy, [H("div", fy, J(Z(I)("label.rating")), 1), U(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						title: Z(I)("tooltip.filterMinRating", "Filter by minimum rating"),
						"model-value": String(Number(Z(n).minRating || 0) || 0),
						options: S.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": ne
					}, null, 8, [
						"title",
						"model-value",
						"options"
					])])
				])], 512), [[lr, se("core")]])], 2),
				H("div", { class: X(["mjr-filter-group mjr-filter-group--media", { "is-open": se("media") }]) }, [U(p, {
					type: "button",
					class: "mjr-filter-group-toggle",
					severity: "secondary",
					text: "",
					"aria-expanded": String(se("media")),
					onClick: t[3] ||= (e) => oe("media")
				}, {
					default: G(() => [H("span", py, J(Z(I)("group.media", "Media")), 1), H("span", my, J(se("media") ? "▾" : "▸"), 1)]),
					_: 1
				}, 8, ["aria-expanded"]), Kn(H("div", hy, [H("div", gy, [
					H("div", _y, [
						H("div", vy, J(Z(I)("label.fileSizeMB", "File size (MB)")), 1),
						U(g, {
							ref_key: "minSizeInputRef",
							ref: r,
							type: "number",
							min: "0",
							step: "0.1",
							class: "mjr-input",
							placeholder: Z(I)("label.min", "Min"),
							value: Z(n).minSizeMB || "",
							onChange: P
						}, null, 8, ["placeholder", "value"]),
						U(g, {
							ref_key: "maxSizeInputRef",
							ref: i,
							type: "number",
							min: "0",
							step: "0.1",
							class: "mjr-input",
							placeholder: Z(I)("label.max", "Max"),
							value: Z(n).maxSizeMB || "",
							onChange: P
						}, null, 8, ["placeholder", "value"])
					]),
					H("div", yy, [H("div", by, J(Z(I)("label.resolutionPx", "Resolution (px)")), 1), U(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						"model-value": T.value,
						options: C.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": ie
					}, null, 8, ["model-value", "options"])]),
					H("div", xy, [
						H("div", Sy, J(Z(I)("label.resolutionMinWxH", "Min WxH (px)")), 1),
						U(g, {
							ref_key: "minWidthInputRef",
							ref: a,
							type: "number",
							min: "0",
							step: "1",
							class: "mjr-input",
							placeholder: Z(I)("label.widthPx", "W (px)"),
							title: Z(I)("tooltip.widthPx", "Minimum width in pixels"),
							value: Z(n).minWidth || "",
							onChange: re
						}, null, 8, [
							"placeholder",
							"title",
							"value"
						]),
						U(g, {
							ref_key: "minHeightInputRef",
							ref: o,
							type: "number",
							min: "0",
							step: "1",
							class: "mjr-input",
							placeholder: Z(I)("label.heightPx", "H (px)"),
							title: Z(I)("tooltip.heightPx", "Minimum height in pixels"),
							value: Z(n).minHeight || "",
							onChange: re
						}, null, 8, [
							"placeholder",
							"title",
							"value"
						])
					]),
					H("div", Cy, [
						H("div", wy, J(Z(I)("label.resolutionMaxWxH", "Max WxH (px)")), 1),
						U(g, {
							ref_key: "maxWidthInputRef",
							ref: s,
							type: "number",
							min: "0",
							step: "1",
							class: "mjr-input",
							placeholder: Z(I)("label.widthPx", "W (px)"),
							title: Z(I)("tooltip.widthPx", "Maximum width in pixels"),
							value: Z(n).maxWidth || "",
							onChange: re
						}, null, 8, [
							"placeholder",
							"title",
							"value"
						]),
						U(g, {
							ref_key: "maxHeightInputRef",
							ref: c,
							type: "number",
							min: "0",
							step: "1",
							class: "mjr-input",
							placeholder: Z(I)("label.heightPx", "H (px)"),
							title: Z(I)("tooltip.heightPx", "Maximum height in pixels"),
							value: Z(n).maxHeight || "",
							onChange: re
						}, null, 8, [
							"placeholder",
							"title",
							"value"
						])
					])
				])], 512), [[lr, se("media")]])], 2),
				H("div", { class: X(["mjr-filter-group mjr-filter-group--time", { "is-open": se("time") }]) }, [U(p, {
					type: "button",
					class: "mjr-filter-group-toggle",
					severity: "secondary",
					text: "",
					"aria-expanded": String(se("time")),
					onClick: t[4] ||= (e) => oe("time")
				}, {
					default: G(() => [H("span", Ty, J(Z(I)("group.time", "Time")), 1), H("span", Ey, J(se("time") ? "▾" : "▸"), 1)]),
					_: 1
				}, 8, ["aria-expanded"]), Kn(H("div", Dy, [H("div", Oy, [H("div", ky, [H("div", Ay, J(Z(I)("label.dateRange")), 1), U(m, {
					class: "mjr-select mjr-filter-select",
					"panel-class": "mjr-filter-select-panel",
					title: Z(I)("tooltip.filterByDateRange", "Filter by date range"),
					"model-value": String(Z(n).dateRangeFilter || ""),
					options: w.value,
					"option-label": "label",
					"option-value": "value",
					"onUpdate:modelValue": ae
				}, null, 8, [
					"title",
					"model-value",
					"options"
				])]), H("div", jy, [H("div", My, J(Z(I)("label.agenda")), 1), H("div", {
					ref_key: "agendaContainerRef",
					ref: l,
					class: "mjr-agenda-container"
				}, [U(g, {
					ref_key: "dateExactInputRef",
					ref: u,
					type: "date",
					class: X(["mjr-input mjr-agenda-input", E.value]),
					value: Z(n).dateExactFilter,
					onChange: F
				}, null, 8, ["class", "value"])], 512)])])], 512), [[lr, se("time")]])], 2)
			]);
		};
	}
}), Py = 128, Fy = Object.freeze([
	{
		key: "portraits",
		label: "Portraits",
		query: "portrait photo face person closeup",
		iconClass: "pi pi-user"
	},
	{
		key: "landscapes",
		label: "Landscapes",
		query: "landscape nature scenery mountains outdoor",
		iconClass: "pi pi-image"
	},
	{
		key: "anime",
		label: "Anime / Illustration",
		query: "anime illustration manga cartoon drawing",
		iconClass: "pi pi-palette"
	},
	{
		key: "cyberpunk",
		label: "Cyberpunk / Sci-Fi",
		query: "cyberpunk sci-fi futuristic neon city",
		iconClass: "pi pi-bolt"
	},
	{
		key: "fantasy",
		label: "Fantasy",
		query: "fantasy magic medieval dragon castle",
		iconClass: "pi pi-star"
	},
	{
		key: "abstract",
		label: "Abstract",
		query: "abstract art pattern geometric colors",
		iconClass: "pi pi-circle"
	}
]);
function Iy(e) {
	try {
		let t = String(e ?? "").trim();
		if (!t || t.length > Py || t.includes("\0")) return "";
		for (let e = 0; e < t.length; e += 1) {
			let n = t.charCodeAt(e);
			if (n <= 31 || n === 127) return "";
		}
		return t;
	} catch {
		return "";
	}
}
function Ly(e) {
	if (!e || typeof e != "object") return null;
	let t = String(e.filepath || "").trim();
	return t ? {
		filepath: t,
		filename: String(e.filename || "").trim(),
		subfolder: String(e.subfolder || "").trim(),
		type: String(e.type || "output").trim().toLowerCase() || "output",
		kind: String(e.kind || "").trim().toLowerCase(),
		root_id: String(e.root_id || e.rootId || e.custom_root_id || "").trim() || void 0
	} : null;
}
function Ry(e) {
	let t = [], n = [], r = /* @__PURE__ */ new Set();
	for (let i of Array.isArray(e) ? e : []) {
		let e = Ly(i);
		if (e?.filepath) {
			let n = e.filepath.toLowerCase();
			if (r.has(n)) continue;
			r.add(n), t.push(e);
			continue;
		}
		let a = Number(i?.asset_id ?? i?.id);
		Number.isFinite(a) && a > 0 && n.push(a);
	}
	return {
		assets: t,
		missingIds: n
	};
}
async function zy(e) {
	let t = Array.from(new Set((Array.isArray(e) ? e : []).map((e) => Number(e)).filter((e) => Number.isFinite(e) && e > 0)));
	if (!t.length) return {
		ok: !0,
		data: []
	};
	let n = await Je(t);
	if (!n?.ok) return {
		ok: !1,
		error: String(n?.error || "Failed to fetch assets")
	};
	let { assets: r } = Ry(Array.isArray(n?.data) ? n.data : Array.isArray(n?.data?.assets) ? n.data.assets : []);
	return {
		ok: !0,
		data: r
	};
}
function By(e) {
	let t = String(e?.label || "").trim();
	if (t && !/^group\b/i.test(t)) return t;
	let n = (Array.isArray(e?.dominant_tags) ? e.dominant_tags : []).map((e) => String(e || "").trim()).filter(Boolean);
	if (n.length) return n.slice(0, 2).join(" / ");
	let r = Array.isArray(e?.sample_assets) ? e.sample_assets : [], i = String(r.find((e) => String(e?.subfolder || "").trim())?.subfolder || "").trim(), a = i ? i.split(/[\\/]/).filter(Boolean).pop() : "", o = {
		image: 0,
		video: 0,
		audio: 0,
		other: 0
	};
	for (let e of r) {
		let t = String(e?.kind || "").toLowerCase();
		t in o ? o[t] += 1 : o.other += 1;
	}
	let s = Object.entries(o).sort((e, t) => t[1] - e[1])[0]?.[0] || "other", c = s === "image" ? "Images" : s === "video" ? "Videos" : s === "audio" ? "Audio" : "Media", l = Number(e?.cluster_id), u = Number.isFinite(l) ? ` ${l + 1}` : "";
	return a ? `${a} - ${c}` : `${c} Cluster${u}`;
}
function Vy() {
	try {
		return !!(Mt()?.ai?.vectorSearchEnabled ?? !0);
	} catch {
		return !0;
	}
}
// ui/vue/components/panel/CollectionsPopover.vue?vue&type=script&setup=true&lang.ts
var Hy = { class: "mjr-menu mjr-collections-menu" }, Uy = { class: "mjr-menu-item-label" }, Wy = { class: "mjr-menu-item-label" }, Gy = { class: "mjr-menu-item-right" }, Ky = {
	key: 0,
	class: "mjr-menu-item-hint"
}, qy = {
	key: 1,
	class: "mjr-muted"
}, Jy = {
	key: 2,
	class: "mjr-state-block is-error"
}, Yy = {
	key: 3,
	class: "mjr-muted"
}, Xy = { class: "mjr-collection-row" }, Zy = { class: "mjr-menu-item-label" }, Qy = { class: "mjr-menu-item-right" }, $y = {
	key: 0,
	class: "mjr-menu-item-hint"
}, eb = { class: "mjr-state-block" }, tb = { class: "mjr-section-title mjr-section-title--cyan" }, nb = { class: "mjr-section-hint" }, rb = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, ib = { class: "mjr-section-title mjr-section-title--violet" }, ab = { class: "mjr-section-hint" }, ob = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, sb = {
	key: 0,
	class: "mjr-state-block is-error"
}, cb = { class: "mjr-cluster-thumbs" }, lb = ["src", "alt"], ub = { class: "mjr-cluster-info" }, db = ["title"], fb = { class: "mjr-cluster-count" }, pb = "mjr:collections-changed", mb = /* @__PURE__ */ tr({
	__name: "CollectionsPopover",
	setup(e, { expose: t }) {
		let n = sg(), r = Q(null), a = Q([]), o = Q(!1), s = Q(""), c = Q(!1), l = Q(!0), u = Q(!1), d = Q(!1), f = Q(!1), p = Q([]), h = Q(""), g = Q(""), _ = 0, v = null, y = !1, x = K(() => String(n.collectionId || "").trim()), S = K(() => String(n.collectionName || "").trim()), C = K(() => !!x.value), w = K(() => !l.value || d.value), T = K(() => l.value && u.value), E = K(() => `${Math.max(1, Math.min(a.value.length, 6)) * 48}px`);
		function D() {
			let e = r.value;
			return !!e && String(e.style.display || "").toLowerCase() !== "none";
		}
		function O({ collectionId: e = x.value, collectionName: t = S.value, close: n = !0, reload: r = !0 } = {}) {
			try {
				window.dispatchEvent(new CustomEvent(pb, { detail: {
					collectionId: String(e || ""),
					collectionName: String(t || ""),
					close: n !== !1,
					reload: r !== !1
				} }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		function A(e) {
			try {
				return Qe(e) || "";
			} catch (e) {
				return console.debug?.(e), "";
			}
		}
		async function M() {
			if (!Vy()) return {
				enabled: !1,
				vectorAvailable: !1,
				vectorDisabled: !1
			};
			try {
				let e = await i(), t = !e?.ok && (String(e?.code || "").toUpperCase() === "SERVICE_UNAVAILABLE" || /vector search is not enabled/i.test(String(e?.error || "")));
				return {
					enabled: !0,
					vectorAvailable: !!(e?.ok && e?.data?.total > 0),
					vectorDisabled: t
				};
			} catch (e) {
				return console.debug?.(e), {
					enabled: !0,
					vectorAvailable: !1,
					vectorDisabled: !1
				};
			}
		}
		function N(...e) {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let r of e) for (let e of Array.isArray(r) ? r : []) {
				let r = String(e?.filepath || "").trim().toLowerCase();
				r && !n.has(r) && (n.add(r), t.push(e));
			}
			return t;
		}
		async function ee() {
			let e = ++_;
			o.value = !0, c.value = !0, s.value = "", h.value = "";
			try {
				let [t, n] = await Promise.all([F(), M()]);
				if (e !== _) return;
				t?.ok ? a.value = Array.isArray(t?.data) ? t.data : [] : (s.value = String(t?.error || I("msg.failedLoadCollections", "Failed to load collections")), a.value = []), l.value = !!n.enabled, u.value = !!n.vectorAvailable, d.value = !!n.vectorDisabled, u.value || (p.value = [], f.value = !1);
			} catch (t) {
				if (e !== _) return;
				console.debug?.(t), s.value = I("msg.failedLoadCollections", "Failed to load collections"), a.value = [];
			} finally {
				e === _ && (o.value = !1, c.value = !1);
			}
		}
		function te(e, t) {
			return async (...n) => {
				if (!g.value) {
					g.value = e;
					try {
						await t(...n);
					} finally {
						g.value === e && (g.value = "");
					}
				}
			};
		}
		let ne = te("create", async () => {
			let e = await wt(I("dialog.createCollection", "Create collection"), I("dialog.collectionPlaceholder", "Collection name"));
			if (!e) return;
			let t = Iy(e);
			if (!t) {
				j(I("toast.invalidCollectionName", "Invalid collection name"), "error");
				return;
			}
			let n = await b(t);
			n?.ok ? O({
				collectionId: String(n?.data?.id || ""),
				collectionName: String(n?.data?.name || t)
			}) : j(n?.error || I("toast.failedCreateCollection", "Failed to create collection"), "error");
		}), P = te("exit", async () => {
			O({
				collectionId: "",
				collectionName: ""
			});
		}), re = te("open", async (e) => {
			let t = String(e?.id || ""), n = String(e?.name || t);
			t && (t === x.value ? O({
				collectionId: t,
				collectionName: n,
				reload: !1
			}) : O({
				collectionId: t,
				collectionName: n
			}));
		}), ie = te("delete", async (e) => {
			let t = String(e?.id || ""), n = String(e?.name || t);
			if (!t || !await jt(I("dialog.deleteCollection", "Delete collection \"{name}\"?", { name: n }))) return;
			let r = await m(t);
			r?.ok ? t === x.value ? O({
				collectionId: "",
				collectionName: ""
			}) : await ee() : j(r?.error || I("toast.failedDeleteCollection", "Failed to delete collection"), "error");
		});
		async function ae(e) {
			let t = String(e?.label || "").trim();
			if (!t) return;
			let n = await b(t);
			if (!n?.ok) {
				j(n?.error || I("toast.failedCreateSmartCollection", "Failed to create smart collection"), "error");
				return;
			}
			let r = String(n?.data?.id || "");
			if (!r) return;
			let i = await st(String(e?.query || ""), 50);
			if (i?.ok && Array.isArray(i?.data) && i.data.length > 0) {
				let e = Ry(i.data), n = e.assets;
				if (e.missingIds.length) {
					let t = await zy(e.missingIds);
					t.ok && Array.isArray(t.data) && (n = N(n, t.data));
				}
				if (n.length) {
					let e = await Oe(r, n);
					if (!e?.ok) {
						j(e?.error || I("toast.failedAddAssetsToSmartCollection", "Failed to add assets to smart collection"), "error");
						return;
					}
					let i = Number(e?.data?.added || n.length || 0);
					j(I("toast.smartCollectionCreated", "Smart collection \"{name}\" created with {count} assets!", {
						name: t,
						count: i
					}), "success", 3e3);
				} else j(I("toast.smartCollectionEmpty", "Collection \"{name}\" created but no matching assets found. Index more assets first.", { name: t }), "info", 3e3);
			} else j(I("toast.smartCollectionEmpty", "Collection \"{name}\" created but no matching assets found. Index more assets first.", { name: t }), "info", 3e3);
			O({
				collectionId: r,
				collectionName: t
			});
		}
		async function oe(e) {
			if (!e?.key) return;
			let t = `smart:${e.key}`;
			if (!g.value) {
				g.value = t;
				try {
					await ae(e);
				} catch (e) {
					console.error("[Majoor] Smart collection creation failed:", e), j(I("toast.failedCreateSmartCollection", "Failed to create smart collection"), "error");
				} finally {
					g.value === t && (g.value = "");
				}
			}
		}
		async function se() {
			if (!(f.value || g.value)) {
				f.value = !0, h.value = "", p.value = [];
				try {
					let e = await k(8);
					if (!e?.ok || !Array.isArray(e?.data) || !e.data.length) {
						j(I("toast.noGroupsFoundIndexFirst", "No groups found. Index more assets first."), "info", 3e3);
						return;
					}
					p.value = e.data.map((e) => ({
						...e,
						_label: By(e)
					}));
				} catch (e) {
					console.error("[Majoor] Discover groups failed:", e), h.value = I("toast.clusterAnalysisFailed", "Cluster analysis failed"), j(I("toast.clusterAnalysisFailed", "Cluster analysis failed"), "error");
				} finally {
					f.value = !1;
				}
			}
		}
		async function ce(e) {
			let t = `cluster:${String(e?.cluster_id ?? "")}`;
			if (!g.value) {
				g.value = t;
				try {
					let t = String(e?._label || By(e) || "").trim();
					if (!t) return;
					let n = await b(t);
					if (!n?.ok) {
						j(n?.error || I("toast.failedCreateCollection", "Failed to create collection"), "error");
						return;
					}
					let r = String(n?.data?.id || ""), i = Array.isArray(e?.all_asset_ids) ? e.all_asset_ids : [];
					if (r && i.length) {
						let e = await zy(i);
						if (!e.ok) {
							j(e.error || I("toast.failedLoadClusterAssets", "Failed to load cluster assets"), "error");
							return;
						}
						let n = await Oe(r, e.data || []);
						if (!n?.ok) {
							j(n?.error || I("toast.failedAddAssetsToCollection", "Failed to add assets to collection"), "error");
							return;
						}
						let a = Number(n?.data?.added || e.data?.length || 0);
						j(I("toast.collectionCreatedWithAssets", "Collection \"{name}\" created with {count} assets!", {
							name: t,
							count: a
						}), "success", 3e3);
					} else j(I("toast.collectionCreatedNamed", "Collection \"{name}\" created.", { name: t }), "success", 2200);
					O({
						collectionId: r,
						collectionName: t
					});
				} catch (e) {
					console.error("[Majoor] Cluster collection creation failed:", e), j(I("toast.failedCreateCollection", "Failed to create collection"), "error");
				} finally {
					g.value === t && (g.value = "");
				}
			}
		}
		function le() {
			let e = D();
			e && !y && ee().catch(() => {}), y = e;
		}
		return Zn(() => {
			le(), typeof MutationObserver < "u" && r.value && (v = new MutationObserver(() => le()), v.observe(r.value, {
				attributes: !0,
				attributeFilter: ["style"]
			}));
		}), ir(() => {
			try {
				v?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			v = null;
		}), t({ refresh: ee }), (e, t) => {
			let n = Qn("MButton"), i = Qn("MVirtualScroller");
			return q(), Y("div", {
				ref_key: "rootRef",
				ref: r,
				class: "mjr-popover mjr-collections-popover",
				style: { display: "none" }
			}, [H("div", Hy, [
				U(n, {
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: "",
					disabled: g.value !== "",
					onClick: Z(ne)
				}, {
					default: G(() => [H("span", Uy, J(Z(I)("ctx.createCollection", "Create collection")), 1), t[0] ||= H("i", { class: "pi pi-plus mjr-menu-item-check mjr-menu-item-check--visible" }, null, -1)]),
					_: 1
				}, 8, ["disabled", "onClick"]),
				C.value ? (q(), Jn(n, {
					key: 0,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: "",
					disabled: g.value !== "",
					onClick: Z(P)
				}, {
					default: G(() => [H("span", Wy, J(Z(I)("ctx.exitCollection", "Exit collection")), 1), H("span", Gy, [S.value ? (q(), Y("span", Ky, J(S.value), 1)) : W("", !0), t[1] ||= H("i", { class: "pi pi-times mjr-menu-item-check mjr-menu-item-check--visible" }, null, -1)])]),
					_: 1
				}, 8, ["disabled", "onClick"])) : W("", !0),
				t[9] ||= H("div", { class: "mjr-menu-divider" }, null, -1),
				o.value ? (q(), Y("div", qy, J(Z(I)("label.loading", "Loading...")), 1)) : s.value ? (q(), Y("div", Jy, J(s.value), 1)) : a.value.length ? (q(), Jn(i, {
					key: 4,
					items: a.value,
					"item-size": 48,
					"scroll-height": E.value,
					"num-tolerated-items": 4,
					class: "mjr-collections-virtual-list"
				}, {
					item: G(({ item: e }) => [H("div", Xy, [U(n, {
						type: "button",
						class: X(["mjr-menu-item", { "is-active": x.value === String(e.id || "") }]),
						severity: "secondary",
						text: "",
						disabled: g.value !== "",
						onClick: (t) => Z(re)(e)
					}, {
						default: G(() => [H("span", Zy, J(e.name || e.id), 1), H("span", Qy, [Number(e.count || 0) ? (q(), Y("span", $y, J(Number(e.count || 0)), 1)) : W("", !0), t[2] ||= H("i", { class: "pi pi-check mjr-menu-item-check" }, null, -1)])]),
						_: 2
					}, 1032, [
						"class",
						"disabled",
						"onClick"
					]), U(n, {
						type: "button",
						class: "mjr-menu-item mjr-delete-btn",
						severity: "secondary",
						text: "",
						disabled: g.value !== "",
						title: Z(I)("tooltip.deleteCollection", "Delete collection"),
						onClick: rr((t) => Z(ie)(e), ["stop", "prevent"])
					}, {
						default: G(() => [...t[3] ||= [H("i", { class: "pi pi-trash" }, null, -1)]]),
						_: 1
					}, 8, [
						"disabled",
						"title",
						"onClick"
					])])]),
					_: 1
				}, 8, ["items", "scroll-height"])) : (q(), Y("div", Yy, J(Z(I)("msg.noCollections", "No collections yet")), 1)),
				!c.value && w.value ? (q(), Y(V, { key: 5 }, [t[4] ||= H("div", { class: "mjr-menu-divider" }, null, -1), H("div", eb, J(l.value ? "AI Smart Collections are disabled (enable vector search env var)." : "AI Smart Collections are disabled in settings."), 1)], 64)) : W("", !0),
				!c.value && T.value ? (q(), Y(V, { key: 6 }, [
					t[7] ||= H("div", { class: "mjr-menu-divider" }, null, -1),
					H("div", tb, J(Z(I)("label.smartSuggestions", "Smart Suggestions")), 1),
					H("div", nb, J(Z(I)("label.smartCollectionsHint", "Create collections from AI-detected themes")), 1),
					(q(!0), Y(V, null, $n(Z(Fy), (e) => (q(), Jn(n, {
						key: e.key,
						type: "button",
						class: "mjr-menu-item mjr-menu-item--smart",
						severity: "secondary",
						text: "",
						disabled: g.value !== "",
						onClick: (t) => oe(e)
					}, {
						default: G(() => [H("span", rb, [H("i", { class: X(e.iconClass) }, null, 2), H("span", null, J(e.label), 1)]), t[5] ||= H("i", { class: "pi pi-plus mjr-menu-item-check mjr-menu-item-check--visible" }, null, -1)]),
						_: 2
					}, 1032, ["disabled", "onClick"]))), 128)),
					t[8] ||= H("div", { class: "mjr-menu-divider" }, null, -1),
					H("div", ib, J(Z(I)("label.discoverGroups", "Discover Groups")), 1),
					H("div", ab, J(Z(I)("label.discoverGroupsHint", "AI clusters assets by visual similarity")), 1),
					U(n, {
						type: "button",
						class: "mjr-menu-item mjr-menu-item--cluster",
						severity: "secondary",
						text: "",
						disabled: f.value || g.value !== "",
						onClick: se
					}, {
						default: G(() => [H("span", ob, [t[6] ||= H("i", { class: "pi pi-search" }, null, -1), H("span", null, J(f.value ? Z(I)("label.analyzing", "Analyzing...") : Z(I)("label.analyzeLibrary", "Analyze library")), 1)])]),
						_: 1
					}, 8, ["disabled"]),
					h.value ? (q(), Y("div", sb, J(h.value), 1)) : W("", !0),
					(q(!0), Y(V, null, $n(p.value, (e) => (q(), Y("div", {
						key: e.cluster_id,
						class: "mjr-cluster-row"
					}, [
						H("div", cb, [(q(!0), Y(V, null, $n(Array.isArray(e.sample_assets) ? e.sample_assets.slice(0, 3) : [], (t, n) => (q(), Y("img", {
							key: `${e.cluster_id}-${n}`,
							class: "mjr-cluster-thumb",
							src: A(t),
							alt: String(t?.filename || e._label || ""),
							loading: "lazy"
						}, null, 8, lb))), 128))]),
						H("div", ub, [H("div", {
							class: "mjr-cluster-name",
							title: e._label
						}, J(e._label), 9, db), H("div", fb, J(Number(e.size || 0)) + " " + J(Z(I)("label.assets", "assets")), 1)]),
						U(n, {
							type: "button",
							class: "mjr-cluster-create-btn",
							severity: "secondary",
							disabled: g.value !== "",
							title: Z(I)("ctx.createCollection", "Create collection"),
							onClick: (t) => ce(e)
						}, {
							default: G(() => [pr(J(g.value === `cluster:${String(e.cluster_id ?? "")}` ? Z(I)("label.loading", "Loading...") : Z(I)("label.create", "Create")), 1)]),
							_: 2
						}, 1032, [
							"disabled",
							"title",
							"onClick"
						])
					]))), 128))
				], 64)) : W("", !0)
			])], 512);
		};
	}
}), hb = { class: "mjr-popover mjr-pinned-folders-popover mjr-popover--hidden" }, gb = {
	key: 0,
	class: "mjr-muted mjr-pinned-folders-empty"
}, _b = {
	key: 1,
	class: "mjr-muted mjr-pinned-folders-empty"
}, vb = { class: "mjr-pinned-folder-label" }, yb = {
	key: 0,
	class: "mjr-menu-item-hint mjr-pinned-folder-path"
}, bb = /* @__PURE__ */ tr({
	__name: "PinnedFoldersPopover",
	setup(e, { expose: t }) {
		let n = Q(null), r = Q([]), i = Q(!1), a = Q("No pinned folders"), o = Q("Loading..."), s = Q("Unpin folder"), c = Q(null), l = Q(null);
		function u(e) {
			let t = String(e?.id || "").trim();
			return t ? {
				id: t,
				label: String(e?.label || e?.name || e?.path || t).trim() || t,
				path: String(e?.path || "").trim()
			} : null;
		}
		function d({ roots: e = [], emptyLabel: t = "", loadingLabel: n = "", unpinLabel: d = "", onOpen: f = null, onUnpin: p = null, loading: m = !1 } = {}) {
			r.value = Array.isArray(e) ? e.map(u).filter((e) => e !== null) : [], t && (a.value = String(t)), n && (o.value = String(n)), d && (s.value = String(d)), c.value = typeof f == "function" ? f : null, l.value = typeof p == "function" ? p : null, i.value = !!m;
		}
		function f(e, t = "") {
			i.value = !!e, t && (o.value = String(t));
		}
		function p(e) {
			c.value?.(e);
		}
		function m(e, t) {
			t?.preventDefault?.(), t?.stopPropagation?.(), l.value?.(e, t);
		}
		return t({
			get pinnedFoldersMenu() {
				return n.value;
			},
			setPinnedFolders: d,
			setPinnedFoldersLoading: f
		}), (e, t) => {
			let c = Qn("MButton");
			return q(), Y("div", hb, [H("div", {
				ref_key: "menuRef",
				ref: n,
				class: "mjr-menu mjr-pinned-folders-menu",
				role: "menu"
			}, [i.value ? (q(), Y("div", gb, J(o.value), 1)) : r.value.length ? (q(!0), Y(V, { key: 2 }, $n(r.value, (e) => (q(), Y("div", {
				key: e.id,
				class: "mjr-pinned-folder-row"
			}, [U(c, {
				type: "button",
				class: "mjr-menu-item mjr-pinned-folder-open",
				role: "menuitem",
				severity: "secondary",
				onClick: (t) => p(e)
			}, {
				default: G(() => [H("span", vb, J(e.label), 1), e.path ? (q(), Y("span", yb, J(e.path), 1)) : W("", !0)]),
				_: 2
			}, 1032, ["onClick"]), U(c, {
				type: "button",
				class: "mjr-menu-item mjr-pinned-folder-unpin",
				role: "menuitem",
				severity: "danger",
				title: s.value,
				"aria-label": `${s.value}: ${e.label}`,
				onClick: (t) => m(e, t)
			}, {
				default: G(() => [...t[0] ||= [H("i", {
					class: "pi pi-times",
					"aria-hidden": "true"
				}, null, -1)]]),
				_: 1
			}, 8, [
				"title",
				"aria-label",
				"onClick"
			])]))), 128)) : (q(), Y("div", _b, J(a.value), 1))], 512)]);
		};
	}
}), xb = {
	class: "mjr-popover mjr-custom-popover",
	style: { display: "none" }
}, Sb = { class: "mjr-popover-row" }, Cb = { class: "mjr-popover-label" }, wb = { class: "mjr-popover-row mjr-popover-row--actions" }, Tb = /* @__PURE__ */ tr({
	__name: "CustomRootsPopover",
	setup(e, { expose: t }) {
		let n = Q([{
			label: I("label.selectFolder", "Select folder..."),
			value: "",
			disabled: !1
		}]), r = Q(""), i = Q(!1), a = Q(null), o = Q(null), s = (e) => e?.$el || e || null, c = new EventTarget(), l = (e) => ({
			value: String(e?.value || ""),
			label: String(e?.textContent || e?.text || e?.label || ""),
			text: String(e?.text || e?.textContent || e?.label || ""),
			textContent: String(e?.textContent || e?.text || e?.label || ""),
			disabled: !!e?.disabled
		}), u = (e) => n.value.find((t) => String(t.value || "") === String(e || "")) || null, d = {
			get value() {
				return r.value;
			},
			set value(e) {
				let t = String(e || "");
				r.value = u(t) ? t : "";
			},
			get disabled() {
				return i.value;
			},
			set disabled(e) {
				i.value = !!e;
			},
			get options() {
				return n.value;
			},
			get selectedIndex() {
				return Math.max(0, n.value.findIndex((e) => String(e.value || "") === String(r.value || "")));
			},
			set selectedIndex(e) {
				let t = n.value[Number(e) || 0] || n.value[0];
				r.value = String(t?.value || "");
			},
			get selectedOptions() {
				let e = n.value[this.selectedIndex] || null;
				return e ? [e] : [];
			},
			get innerHTML() {
				return "";
			},
			set innerHTML(e) {
				n.value = [], r.value = "";
			},
			appendChild(e) {
				let t = l(e);
				return n.value = [...n.value, t], e;
			},
			querySelector(e) {
				return e === "option[value=\"\"]" ? u("") : null;
			},
			addEventListener(e, t, n) {
				c.addEventListener(e, t, n);
			},
			removeEventListener(e, t, n) {
				c.removeEventListener(e, t, n);
			},
			dispatchEvent(e) {
				return c.dispatchEvent(e);
			}
		};
		function f(e) {
			d.value = e;
			try {
				d.dispatchEvent(new Event("change"));
			} catch (e) {
				console.debug?.(e);
			}
		}
		return t({
			get customSelect() {
				return d;
			},
			get customAddBtn() {
				return s(a.value);
			},
			get customRemoveBtn() {
				return s(o.value);
			}
		}), (e, t) => {
			let s = Qn("MSelect"), c = Qn("MButton");
			return q(), Y("div", xb, [H("div", Sb, [H("div", Cb, J(Z(I)("label.folder")), 1), U(s, {
				class: "mjr-select",
				"model-value": r.value,
				options: n.value,
				"option-label": "label",
				"option-value": "value",
				disabled: i.value,
				"onUpdate:modelValue": f
			}, null, 8, [
				"model-value",
				"options",
				"disabled"
			])]), H("div", wb, [U(c, {
				ref_key: "customAddBtnRef",
				ref: a,
				type: "button",
				class: "mjr-btn",
				severity: "secondary"
			}, {
				default: G(() => [pr(J(Z(I)("btn.add")), 1)]),
				_: 1
			}, 512), U(c, {
				ref_key: "customRemoveBtnRef",
				ref: o,
				type: "button",
				class: "mjr-btn",
				severity: "secondary",
				disabled: ""
			}, {
				default: G(() => [pr(J(Z(I)("btn.remove")), 1)]),
				_: 1
			}, 512)])]);
		};
	}
}), Eb = ["aria-label"], Db = { class: "mjr-messages-head" }, Ob = { class: "mjr-messages-actions" }, kb = ["title"], Ab = { class: "mjr-messages-star-label" }, jb = {
	class: "mjr-messages-tabs",
	role: "tablist"
}, Mb = { class: "mjr-messages-panels" }, Nb = { class: "mjr-messages-empty" }, Pb = "https://github.com/MajoorWaldi/ComfyUI-Majoor-AssetsManager", Fb = /* @__PURE__ */ tr({
	__name: "MessagePopover",
	setup(e, { expose: t }) {
		let n = Q(null), r = Q(null), i = Q(null), a = Q(null), o = Q(null), s = Q(null), c = Q(null), l = Q(null), u = Q(null), d = Q(null), f = Q(null), p = (e) => e?.$el || e || null;
		return t({
			get title() {
				return n.value;
			},
			get markReadBtn() {
				return p(r.value);
			},
			get messageTabBtn() {
				return p(i.value);
			},
			get messageTabBadge() {
				return a.value;
			},
			get historyTabBtn() {
				return p(o.value);
			},
			get historyTabBadge() {
				return s.value;
			},
			get historyTabCount() {
				return c.value;
			},
			get shortcutsTabBtn() {
				return p(l.value);
			},
			get messageList() {
				return u.value;
			},
			get historyPanel() {
				return d.value;
			},
			get shortcutsPanel() {
				return f.value;
			}
		}), (e, t) => {
			let p = Qn("MButton"), m = Qn("MDialog");
			return q(), Y("div", {
				class: "mjr-popover mjr-messages-popover",
				id: "mjr-messages-popover",
				role: "dialog",
				"aria-label": Z(I)("label.messages", "Messages"),
				"aria-hidden": "true",
				tabindex: "-1",
				style: { display: "none" }
			}, [U(m, {
				visible: !0,
				modal: !1,
				"show-header": !1,
				closable: !1,
				"close-on-escape": !1,
				draggable: !1,
				"auto-z-index": !1,
				"append-to": "self",
				class: "mjr-inline-dialog mjr-messages-dialog",
				"content-class": "mjr-inline-dialog-content",
				pt: {
					mask: { class: "mjr-inline-dialog-mask" },
					root: { class: "mjr-inline-dialog-root" }
				}
			}, {
				default: G(() => [
					H("div", Db, [H("div", {
						ref_key: "titleRef",
						ref: n,
						class: "mjr-messages-title"
					}, J(Z(I)("label.messages", "Messages")), 513), H("div", Ob, [H("a", {
						href: Pb,
						target: "_blank",
						rel: "noopener noreferrer",
						class: "mjr-btn mjr-messages-star-link",
						title: Z(I)("tooltip.starGithub", "Open GitHub and give a star")
					}, [t[0] ||= H("span", {
						class: "mjr-messages-star-icon",
						"aria-hidden": "true"
					}, "★", -1), H("span", Ab, J(Z(I)("btn.giveStar", "Give a star")), 1)], 8, kb), U(p, {
						ref_key: "markReadBtnRef",
						ref: r,
						type: "button",
						class: "mjr-btn mjr-messages-mark-read-btn",
						severity: "secondary",
						title: Z(I)("tooltip.markMessagesRead", "Mark all messages as read")
					}, {
						default: G(() => [pr(J(Z(I)("btn.markAllRead", "Mark all read")), 1)]),
						_: 1
					}, 8, ["title"])])]),
					H("div", jb, [
						U(p, {
							ref_key: "messageTabBtnRef",
							ref: i,
							type: "button",
							class: "mjr-messages-tab is-active",
							severity: "secondary",
							text: "",
							role: "tab",
							"aria-selected": "true",
							"aria-controls": "mjr-messages-panel",
							id: "mjr-messages-tab"
						}, {
							default: G(() => [H("span", null, J(Z(I)("label.messages", "Messages")), 1), H("span", {
								ref_key: "messageTabBadgeRef",
								ref: a,
								class: "mjr-tab-count-badge",
								"aria-hidden": "true",
								style: { display: "none" }
							}, null, 512)]),
							_: 1
						}, 512),
						U(p, {
							ref_key: "historyTabBtnRef",
							ref: o,
							type: "button",
							class: "mjr-messages-tab",
							severity: "secondary",
							text: "",
							role: "tab",
							"aria-selected": "false",
							"aria-controls": "mjr-history-panel",
							id: "mjr-history-tab"
						}, {
							default: G(() => [
								H("span", null, J(Z(I)("label.toastHistory", "History")), 1),
								H("span", {
									ref_key: "historyTabCountRef",
									ref: c,
									class: "mjr-tab-count-badge",
									"aria-hidden": "true",
									style: { display: "none" }
								}, null, 512),
								H("span", {
									ref_key: "historyTabBadgeRef",
									ref: s,
									class: "mjr-tab-unread-dot",
									"aria-hidden": "true",
									style: { display: "none" }
								}, null, 512)
							]),
							_: 1
						}, 512),
						U(p, {
							ref_key: "shortcutsTabBtnRef",
							ref: l,
							type: "button",
							class: "mjr-messages-tab",
							severity: "secondary",
							text: "",
							role: "tab",
							"aria-selected": "false",
							"aria-controls": "mjr-shortcuts-panel",
							id: "mjr-shortcuts-tab"
						}, {
							default: G(() => [pr(J(Z(I)("msg.shortcuts.title", "Shortcut Guide")), 1)]),
							_: 1
						}, 512)
					]),
					H("div", Mb, [
						H("div", {
							ref_key: "messageListRef",
							ref: u,
							class: "mjr-messages-list",
							id: "mjr-messages-panel",
							role: "tabpanel",
							"aria-labelledby": "mjr-messages-tab"
						}, [H("div", Nb, J(Z(I)("msg.noMessages", "No messages for now.")), 1)], 512),
						H("div", {
							ref_key: "historyPanelRef",
							ref: d,
							class: "mjr-messages-history-panel",
							id: "mjr-history-panel",
							role: "tabpanel",
							"aria-labelledby": "mjr-history-tab",
							hidden: ""
						}, null, 512),
						H("div", {
							ref_key: "shortcutsPanelRef",
							ref: f,
							class: "mjr-messages-shortcuts-panel",
							id: "mjr-shortcuts-panel",
							role: "tabpanel",
							"aria-labelledby": "mjr-shortcuts-tab",
							hidden: ""
						}, null, 512)
					])
				]),
				_: 1
			})], 8, Eb);
		};
	}
}), Ib = { class: "mjr-am-header-row" }, Lb = { class: "mjr-am-header-left" }, Rb = ["title"], zb = { class: "mjr-title-full" }, Bb = { class: "mjr-title-short" }, Vb = ["data-mjr-version-channel", "title"], Hb = { class: "mjr-tabs" }, Ub = { class: "mjr-am-header-tools" }, Wb = {
	class: "mjr-popover-anchor",
	style: { display: "none" }
}, Gb = { class: "mjr-popover-anchor" }, Kb = { class: "mjr-popover-anchor" }, qb = { class: "mjr-popover-anchor" }, Jb = { class: "mjr-popover-anchor" }, Yb = { class: "mjr-popover-anchor" }, Xb = "mjr-am-version-badge-label", Zb = "V", Qb = /* @__PURE__ */ tr({
	__name: "HeaderSection",
	setup(e, { expose: t }) {
		let n = null;
		function r() {
			return n ||= Promise.resolve({}).catch((e) => {
				throw n = null, e;
			}), n;
		}
		function i(e, t = "") {
			let n = String(e || "").trim().toLowerCase(), r = String(t || "").trim().toLowerCase();
			return [
				"nightly",
				"dev",
				"alpha",
				"experimental"
			].some((e) => n.includes(e) || r.includes(e)) || n.includes("+") || n.length > 10 && /^[a-f0-9]+$/i.test(n);
		}
		function a() {
			try {
				if (typeof window < "u" && window?.MajoorAssetsManagerBranch) return String(window.MajoorAssetsManagerBranch);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				if (typeof process < "u" && process?.env?.MAJOR_ASSETS_MANAGER_BRANCH) return String(process.env.MAJOR_ASSETS_MANAGER_BRANCH);
			} catch (e) {
				console.debug?.(e);
			}
			return "";
		}
		let o = {
			name_asc: "pi pi-sort-alpha-down",
			name_desc: "pi pi-sort-alpha-up",
			mtime_asc: "pi pi-sort-amount-up-alt",
			rating_desc: "pi pi-star-fill",
			size_desc: "pi pi-sort-numeric-down-alt",
			size_asc: "pi pi-sort-numeric-up-alt"
		}, s = sg(), c = a() === "nightly", l = Q(null), u = Q(null), d = Q(null), f = Q(null), p = Q(null), m = Q(null), h = Q(null), g = Q(null), _ = Q(null), v = Q(null), y = Q(null), b = Q(null), x = Q(null), S = Q(null), C = Q(null), w = Q(null), T = Q(null), E = Q(null), D = Q(null), O = Q(null), k = Q(null), A = Q(null), M = Q(null), N = Q(null), ee = Q(null), te = Q(null), ne = (e) => e?.$el || e || null, P = Q(c ? "nightly" : "v?"), re = Q(c ? "nightly" : "stable"), ie = Q(!1), F = Q(!1), se = K(() => o[s.sort] ?? "pi pi-sort-amount-down"), ce = K(() => String(s.viewScope || s.scope || "output").toLowerCase()), le = K(() => ce.value === "similar" || Array.isArray(s.similarResults) && s.similarResults.length > 0 || !!s.similarTitle), ue = K(() => {
			let e = String(s.similarSourceAssetId || "");
			return e.startsWith("stack:") || e.startsWith("duplicates:") || e.startsWith("group:") || e.startsWith("node:") ? "group" : "similar";
		}), de = K(() => ue.value === "group" ? I("tab.group", "Group") : I("tab.similar", "Similar")), fe = K(() => ue.value === "group" ? I("tooltip.tab.group", "Browse current grouped assets") : I("tooltip.tab.similar", "Browse current similar findings")), pe = {
			get tabAll() {
				return ne(k.value);
			},
			get tabInputs() {
				return ne(A.value);
			},
			get tabOutputs() {
				return ne(M.value);
			},
			get tabCustom() {
				return ne(N.value);
			},
			get tabWorkflow() {
				return ne(ee.value);
			},
			get tabSimilar() {
				return ne(te.value);
			}
		}, me = K(() => ({
			position: "relative",
			fontSize: "10px",
			opacity: ie.value ? "1" : "0.6",
			marginLeft: "6px",
			padding: "2px 5px",
			borderRadius: "4px",
			background: ie.value ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.08)",
			color: "inherit",
			textDecoration: "none",
			cursor: "pointer",
			transition: "opacity 0.2s, background 0.2s",
			verticalAlign: "middle"
		})), he = K(() => F.value ? I("tooltip.closeMFV", "Close Majoor Floating Viewer") : I("tooltip.openMFV", "Open Majoor Floating Viewer")), ge = K(() => "pi pi-eye"), _e = K(() => I("tooltip.openMajoorSettings", "Open Majoor Assets Manager settings"));
		async function ve() {
			let e = Ye();
			if (!e || typeof e != "object") {
				j(I("toast.workflowSerializeFailed", "Could not read the current ComfyUI workflow."), "error");
				return;
			}
			let t = await yv({
				workflow: e,
				name: String(e?.name || e?.title || "workflow").trim()
			}), n = String(t?.name || "").trim();
			if (!n) return;
			let r = await oe({
				workflow: e,
				name: n,
				task: t?.task || "",
				model_family: t?.model_family || "",
				provider: t?.provider || "",
				runs_on: t?.runs_on || "",
				notes: t?.notes || ""
			}, { timeoutMs: 3e4 });
			if (!r?.ok) j(r?.error || I("toast.workflowSaveFailed", "Failed to save workflow."), "error");
			else {
				j(I("toast.workflowSaved", "Workflow saved"), "success", 1800);
				try {
					window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-save" } }));
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		async function ye() {
			let e = "";
			try {
				let t = await it(L.BROWSE_FOLDER, {});
				t?.ok && (e = String(t?.data?.path || "").trim());
			} catch (e) {
				console.debug?.(e);
			}
			if (!e) {
				let t = await wt(I("dialog.enterWorkflowRootPath", "Workflow root folder"), "", I("tab.workflow", "Workflow"));
				e = String(t || "").trim();
			}
			if (!e) return;
			let t = await Ae(e, { timeoutMs: 3e4 });
			if (!t?.ok) j(t?.error || I("toast.failedSetWorkflowRoots", "Failed to set workflow roots"), "error");
			else {
				try {
					let n = Mt();
					n.paths = n.paths || {}, n.paths.workflowRoots = String(t?.data?.workflow_roots_text || e).trim(), bt(n), window.dispatchEvent(new CustomEvent("mjr-settings-changed", { detail: {
						key: "paths.workflowRoots",
						value: e
					} })), window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-root-pick" } }));
				} catch (e) {
					console.debug?.(e);
				}
				j(I("toast.workflowRootsSaved", "Workflow roots saved"), "success", 1800);
			}
		}
		function be() {
			let e = x.value;
			if (e) try {
				e.value = "", e.click();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function xe(e) {
			return new Promise((t, n) => {
				let r = new FileReader();
				r.onload = () => {
					try {
						t(JSON.parse(String(r.result || "")));
					} catch (e) {
						n(e);
					}
				}, r.onerror = () => n(r.error || /* @__PURE__ */ Error("Failed to read workflow file")), r.readAsText(e, "utf-8");
			});
		}
		async function Se(e) {
			let t = Array.from(e?.target?.files || []).filter((e) => String(e?.name || "").toLowerCase().endsWith(".json"));
			if (!t.length) return;
			let n = 0;
			for (let e of t) try {
				let t = await xe(e);
				if (!t || typeof t != "object") {
					j(I("toast.workflowImportInvalid", "Invalid workflow JSON."), "error");
					continue;
				}
				let r = String(e.name || "workflow.json").replace(/\.json$/i, "").trim() || "workflow", i = await oe({
					workflow: t,
					name: r
				}, { timeoutMs: 3e4 });
				if (!i?.ok) {
					j(i?.error || I("toast.workflowSaveFailed", "Failed to save workflow."), "error");
					continue;
				}
				n += 1;
			} catch (e) {
				console.debug?.(e), j(I("toast.workflowImportInvalid", "Invalid workflow JSON."), "error");
			}
			if (n > 0) {
				j(n === 1 ? I("toast.workflowImported", "Workflow imported") : I("toast.workflowsImported", "{count} workflows imported", { count: n }), "success", 1800);
				try {
					window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-import" } }));
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		function Ce(e, { channel: t = "" } = {}) {
			P.value = String(e || ""), t && (re.value = t);
		}
		function we(e) {
			r().then((t) => {
				let n = re.value.toLowerCase() === "nightly" || P.value.toLowerCase() === "nightly";
				if (!e && !n) {
					let e = (typeof t?.version == "string" ? t.version.trim() : "") || "";
					e && Ce(`v${e}`, { channel: "stable" });
				}
			}).catch(() => {
				n = null;
			});
		}
		async function Te(e) {
			try {
				let t = await ae(L.VERSION, { cache: "no-cache" });
				if (!t?.ok) return;
				let n = String(t.data?.version || "").trim();
				if (i(n, String(t.data?.branch || "").trim().toLowerCase()) || e) {
					Ce("nightly", { channel: "nightly" });
					return;
				}
				n && Ce(n.startsWith("v") ? n : `v${n}`, { channel: "stable" });
			} catch {}
		}
		function Ee() {
			try {
				Bt(ne(g.value), he.value, Zb);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function De() {
			try {
				if (typeof document > "u") return;
				F.value = !!document.querySelector(".mjr-mfv.is-visible");
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Oe(e) {
			F.value = !!e?.detail?.visible;
		}
		function ke() {
			window.dispatchEvent(new CustomEvent(B.MFV_TOGGLE));
		}
		function je() {
			Ht();
		}
		function Me() {
			try {
				typeof window < "u" && window.removeEventListener(B.MFV_VISIBILITY_CHANGED, Oe);
			} catch (e) {
				console.debug?.(e);
			}
		}
		return or(F, () => {
			Ee();
		}), Zn(async () => {
			await qn(), De(), Ee(), we(c), Te(c);
			try {
				typeof window < "u" && window.addEventListener(B.MFV_VISIBILITY_CHANGED, Oe);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				l.value._mjrVersionUpdateCleanup = Me;
			} catch (e) {
				console.debug?.(e);
			}
		}), ir(() => {
			Me();
		}), t({
			isVueHeader: !0,
			get header() {
				return l.value;
			},
			get headerActions() {
				return u.value;
			},
			get tabButtons() {
				return pe;
			},
			get customMenuBtn() {
				return ne(d.value);
			},
			get filterBtn() {
				return ne(f.value);
			},
			get sortBtn() {
				return ne(p.value);
			},
			get collectionsBtn() {
				return ne(m.value);
			},
			get pinnedFoldersBtn() {
				return ne(h.value);
			},
			get messageBtn() {
				return ne(_.value);
			},
			get settingsBtn() {
				return ne(v.value);
			},
			get customPopover() {
				return D.value?.$el ?? null;
			},
			get customSelect() {
				return D.value?.customSelect ?? null;
			},
			get customAddBtn() {
				return D.value?.customAddBtn ?? null;
			},
			get customRemoveBtn() {
				return D.value?.customRemoveBtn ?? null;
			},
			get filterPopover() {
				return w.value?.$el ?? null;
			},
			get kindSelect() {
				return w.value?.kindSelect ?? null;
			},
			get wfCheckbox() {
				return w.value?.wfCheckbox ?? null;
			},
			get workflowTypeSelect() {
				return w.value?.workflowTypeSelect ?? null;
			},
			get workflowIdInput() {
				return w.value?.workflowIdInput ?? null;
			},
			get workflowModelInput() {
				return w.value?.workflowModelInput ?? null;
			},
			get workflowRunsOnSelect() {
				return w.value?.workflowRunsOnSelect ?? null;
			},
			get ratingSelect() {
				return w.value?.ratingSelect ?? null;
			},
			get minSizeInput() {
				return w.value?.minSizeInput ?? null;
			},
			get maxSizeInput() {
				return w.value?.maxSizeInput ?? null;
			},
			get resolutionPresetSelect() {
				return w.value?.resolutionPresetSelect ?? null;
			},
			get minWidthInput() {
				return w.value?.minWidthInput ?? null;
			},
			get minHeightInput() {
				return w.value?.minHeightInput ?? null;
			},
			get maxWidthInput() {
				return w.value?.maxWidthInput ?? null;
			},
			get maxHeightInput() {
				return w.value?.maxHeightInput ?? null;
			},
			get dateRangeSelect() {
				return w.value?.dateRangeSelect ?? null;
			},
			get dateExactInput() {
				return w.value?.dateExactInput ?? null;
			},
			get agendaContainer() {
				return w.value?.agendaContainer ?? null;
			},
			get sortPopover() {
				return C.value?.$el ?? null;
			},
			sortMenu: document.createElement("div"),
			get collectionsPopover() {
				return T.value?.$el ?? null;
			},
			get refreshCollectionsPopover() {
				return T.value?.refresh ?? null;
			},
			get pinnedFoldersPopover() {
				return E.value?.$el ?? null;
			},
			get pinnedFoldersController() {
				return E.value ?? null;
			},
			get pinnedFoldersMenu() {
				return E.value?.pinnedFoldersMenu ?? null;
			},
			get messagePopover() {
				return O.value?.$el ?? null;
			},
			get messagePopoverTitle() {
				return O.value?.title ?? null;
			},
			get messageTabBtn() {
				return O.value?.messageTabBtn ?? null;
			},
			get messageTabBadge() {
				return O.value?.messageTabBadge ?? null;
			},
			get historyTabBtn() {
				return O.value?.historyTabBtn ?? null;
			},
			get historyTabBadge() {
				return O.value?.historyTabBadge ?? null;
			},
			get historyTabCount() {
				return O.value?.historyTabCount ?? null;
			},
			get historyPanel() {
				return O.value?.historyPanel ?? null;
			},
			get shortcutsTabBtn() {
				return O.value?.shortcutsTabBtn ?? null;
			},
			get messageList() {
				return O.value?.messageList ?? null;
			},
			get shortcutsPanel() {
				return O.value?.shortcutsPanel ?? null;
			},
			get markReadBtn() {
				return O.value?.markReadBtn ?? null;
			},
			get searchSection() {
				return S.value?.searchSection ?? null;
			},
			get searchInputEl() {
				return S.value?.searchInputEl ?? null;
			},
			get similarBtn() {
				return S.value?.similarBtn ?? null;
			},
			get similarPopover() {
				return S.value?.similarPopover ?? null;
			},
			get similarFindBtn() {
				return S.value?.similarFindBtn ?? null;
			},
			get similarDuplicatesBtn() {
				return S.value?.similarDuplicatesBtn ?? null;
			},
			get similarSameNodeBtn() {
				return S.value?.similarSameNodeBtn ?? null;
			},
			get similarSameWorkflowBtn() {
				return S.value?.similarSameWorkflowBtn ?? null;
			},
			setSemanticEnabled(e) {
				S.value?.setSemanticEnabled?.(e);
			},
			_headerDispose: Me
		}), (e, t) => {
			let n = Qn("MButton");
			return q(), Y(V, null, [H("div", {
				ref_key: "headerRef",
				ref: l,
				class: "mjr-am-header"
			}, [H("div", Ib, [H("div", Lb, [
				t[2] ||= H("i", {
					class: "mjr-am-header-icon pi pi-folder",
					"aria-hidden": "true"
				}, null, -1),
				H("div", {
					class: "mjr-am-header-title",
					title: Z(I)("manager.title")
				}, [H("span", zb, J(Z(I)("manager.title")), 1), H("span", Bb, J(Z(I)("manager.compactTitle", "Assets")), 1)], 8, Rb),
				H("a", {
					href: "https://ko-fi.com/majoorwaldi",
					target: "_blank",
					rel: "noopener noreferrer",
					class: "mjr-am-version-badge",
					"data-mjr-version-channel": re.value,
					title: Z(I)("tooltip.supportKofi"),
					style: fr(me.value),
					onMouseenter: t[0] ||= (e) => ie.value = !0,
					onMouseleave: t[1] ||= (e) => ie.value = !1
				}, [H("span", { class: X(Xb) }, J(P.value), 1)], 44, Vb)
			]), H("div", {
				ref_key: "headerActionsRef",
				ref: u,
				class: "mjr-am-header-actions"
			}, [H("div", Hb, [
				U(n, {
					ref_key: "tabAllRef",
					ref: k,
					type: "button",
					class: X(["mjr-tab", { "is-active": ce.value === "all" }]),
					severity: "secondary",
					text: "",
					"data-scope": "all",
					title: Z(I)("tooltip.tab.all")
				}, {
					default: G(() => [pr(J(Z(I)("tab.all")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				U(n, {
					ref_key: "tabInputsRef",
					ref: A,
					type: "button",
					class: X(["mjr-tab", { "is-active": ce.value === "input" }]),
					severity: "secondary",
					text: "",
					"data-scope": "input",
					title: Z(I)("tooltip.tab.input")
				}, {
					default: G(() => [pr(J(Z(I)("tab.input")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				U(n, {
					ref_key: "tabOutputsRef",
					ref: M,
					type: "button",
					class: X(["mjr-tab", { "is-active": ce.value === "output" }]),
					severity: "secondary",
					text: "",
					"data-scope": "output",
					title: Z(I)("tooltip.tab.output")
				}, {
					default: G(() => [pr(J(Z(I)("tab.output")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				U(n, {
					ref_key: "tabCustomRef",
					ref: N,
					type: "button",
					class: X(["mjr-tab", { "is-active": ce.value === "custom" }]),
					severity: "secondary",
					text: "",
					"data-scope": "custom",
					title: Z(I)("tooltip.tab.custom")
				}, {
					default: G(() => [pr(J(Z(I)("tab.custom")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				U(n, {
					ref_key: "tabWorkflowRef",
					ref: ee,
					type: "button",
					class: X(["mjr-tab", { "is-active": ce.value === "workflow" }]),
					severity: "secondary",
					text: "",
					"data-scope": "workflow",
					title: Z(I)("tooltip.tab.workflow", "Browse saved workflows")
				}, {
					default: G(() => [pr(J(Z(I)("tab.workflow", "Workflow")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				U(n, {
					ref_key: "tabSimilarRef",
					ref: te,
					type: "button",
					class: X(["mjr-tab", { "is-active": ce.value === "similar" }]),
					severity: "secondary",
					text: "",
					"data-scope": "similar",
					style: fr({ display: le.value ? "" : "none" }),
					title: fe.value
				}, {
					default: G(() => [pr(J(de.value), 1)]),
					_: 1
				}, 8, [
					"class",
					"style",
					"title"
				])
			]), H("div", Ub, [
				ce.value === "workflow" ? (q(), Jn(n, {
					key: 0,
					ref_key: "saveWorkflowBtnRef",
					ref: y,
					type: "button",
					class: "mjr-icon-btn mjr-save-workflow-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("tooltip.saveCurrentWorkflow", "Save current workflow"),
					"aria-label": Z(I)("tooltip.saveCurrentWorkflow", "Save current workflow"),
					onClick: ve
				}, {
					default: G(() => [...t[3] ||= [H("i", {
						class: "pi pi-save",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"])) : W("", !0),
				ce.value === "workflow" ? (q(), Jn(n, {
					key: 1,
					ref_key: "pickWorkflowRootBtnRef",
					ref: b,
					type: "button",
					class: "mjr-icon-btn mjr-pick-workflow-root-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("tooltip.pickWorkflowRoot", "Pick saved workflow root"),
					"aria-label": Z(I)("tooltip.pickWorkflowRoot", "Pick saved workflow root"),
					onClick: ye
				}, {
					default: G(() => [...t[4] ||= [H("i", {
						class: "pi pi-folder-plus",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"])) : W("", !0),
				ce.value === "workflow" ? (q(), Jn(n, {
					key: 2,
					type: "button",
					class: "mjr-icon-btn mjr-import-workflow-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("tooltip.importWorkflow", "Import workflow"),
					"aria-label": Z(I)("tooltip.importWorkflow", "Import workflow"),
					onClick: be
				}, {
					default: G(() => [...t[5] ||= [H("i", {
						class: "pi pi-upload",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"])) : W("", !0),
				H("input", {
					ref_key: "importWorkflowInputRef",
					ref: x,
					type: "file",
					accept: ".json,application/json",
					multiple: "",
					style: { display: "none" },
					onChange: Se
				}, null, 544),
				H("div", Wb, [U(n, {
					ref_key: "customMenuBtnRef",
					ref: d,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("tooltip.browserFolders"),
					"aria-label": Z(I)("tooltip.browserFolders")
				}, {
					default: G(() => [...t[6] ||= [H("i", {
						class: "pi pi-folder-open",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), U(Tb, {
					ref_key: "customPopoverRef",
					ref: D
				}, null, 512)]),
				U(n, {
					ref_key: "mfvBtnRef",
					ref: g,
					type: "button",
					class: X(["mjr-icon-btn", { "mjr-mfv-btn-active": F.value }]),
					severity: "secondary",
					text: "",
					rounded: "",
					title: he.value,
					"aria-label": he.value,
					onClick: ke
				}, {
					default: G(() => [H("i", {
						class: X(ge.value),
						"aria-hidden": "true"
					}, null, 2)]),
					_: 1
				}, 8, [
					"class",
					"title",
					"aria-label"
				]),
				H("div", Gb, [U(n, {
					ref_key: "messageBtnRef",
					ref: _,
					type: "button",
					class: "mjr-icon-btn mjr-message-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("tooltip.openMessages", "Messages and updates"),
					"aria-label": Z(I)("tooltip.openMessages", "Messages and updates")
				}, {
					default: G(() => [...t[7] ||= [H("i", {
						class: "pi pi-info-circle",
						"aria-hidden": "true"
					}, null, -1), H("span", {
						class: "mjr-message-badge",
						style: { display: "none" },
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), U(Fb, {
					ref_key: "messagePopoverRef",
					ref: O
				}, null, 512)]),
				U(n, {
					ref_key: "settingsBtnRef",
					ref: v,
					type: "button",
					class: "mjr-icon-btn mjr-settings-shortcut-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: _e.value,
					"aria-label": _e.value,
					onClick: je
				}, {
					default: G(() => [...t[8] ||= [H("i", {
						class: "pi pi-cog",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"])
			])], 512)])], 512), U(Fv, {
				ref_key: "searchBarRef",
				ref: S
			}, {
				"filter-anchor": G(() => [H("div", Kb, [U(n, {
					ref_key: "filterBtnRef",
					ref: f,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("label.filters"),
					"aria-label": Z(I)("label.filters")
				}, {
					default: G(() => [...t[9] ||= [H("i", {
						class: "pi pi-filter",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), U(Ny, {
					ref_key: "filterPopoverRef",
					ref: w
				}, null, 512)])]),
				"sort-anchor": G(() => [H("div", qb, [U(n, {
					ref_key: "sortBtnRef",
					ref: p,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("label.sort"),
					"aria-label": Z(I)("label.sort")
				}, {
					default: G(() => [H("i", {
						class: X(se.value),
						"aria-hidden": "true"
					}, null, 2)]),
					_: 1
				}, 8, ["title", "aria-label"]), U(Rv, {
					ref_key: "sortPopoverRef",
					ref: C
				}, null, 512)])]),
				"collections-anchor": G(() => [H("div", Jb, [U(n, {
					ref_key: "collectionsBtnRef",
					ref: m,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("label.collections"),
					"aria-label": Z(I)("label.collections")
				}, {
					default: G(() => [...t[10] ||= [H("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), U(mb, {
					ref_key: "collectionsPopoverRef",
					ref: T
				}, null, 512)])]),
				"pinned-folders-anchor": G(() => [H("div", Yb, [U(n, {
					ref_key: "pinnedFoldersBtnRef",
					ref: h,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Z(I)("tooltip.pinnedFolders"),
					"aria-label": Z(I)("tooltip.pinnedFolders")
				}, {
					default: G(() => [...t[11] ||= [H("i", {
						class: "pi pi-folder",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), U(bb, {
					ref_key: "pinnedFoldersPopoverRef",
					ref: E
				}, null, 512)])]),
				_: 1
			}, 512)], 64);
		};
	}
}), $b = (e) => {
	try {
		return String(e ?? "");
	} catch {
		return "";
	}
}, ex = (e) => {
	let t = String(e || "");
	return I(t === "name_asc" ? "sort.nameAZ" : t === "name_desc" ? "sort.nameZA" : t === "mtime_asc" ? "sort.oldest" : "sort.newest");
}, tx = (e) => {
	let t = String(e || "").toLowerCase();
	return t === "similar" ? I("scope.similar", "Similar") : t === "custom" ? I("scope.customBrowser") : t === "workflow" ? I("scope.workflow", "Workflow") : I(t === "all" ? "tab.all" : t === "input" || t === "inputs" ? "scope.input" : "scope.output");
};
function nx({ label: e, value: t, onClear: n } = {}) {
	let r = document.createElement("div");
	r.className = "mjr-context-pill";
	let i = document.createElement("span");
	if (i.className = "mjr-context-pill-text", i.textContent = t != null && String(t).length ? `${e}: ${String(t)}` : String(e || ""), r.appendChild(i), typeof n == "function") {
		let t = document.createElement("button");
		t.type = "button", t.className = "mjr-context-pill-x", t.title = I("tooltip.clearFilter", { label: e || I("label.filters") }), t.setAttribute("aria-label", I("tooltip.clearFilter", { label: e || I("label.filters") })), t.textContent = "x", t.addEventListener("click", (e) => {
			try {
				e.preventDefault(), e.stopPropagation();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n();
			} catch (e) {
				console.debug?.(e);
			}
		}), r.appendChild(t);
	}
	return r;
}
function rx() {
	let e = document.createElement("div");
	return e.className = "mjr-am-context-pills", {
		wrap: e,
		update: ({ state: t, rawQuery: n = "", actions: r = null } = {}) => {
			let i = r && typeof r == "object" ? r : {}, a = $b(n || "").trim(), o = a.length > 0 && a !== "*", s = !!($b(t?.kindFilter || "").trim() || t?.workflowOnly || (Number(t?.minRating || 0) || 0) > 0 || (Number(t?.minSizeMB || 0) || 0) > 0 || (Number(t?.maxSizeMB || 0) || 0) > 0 || (Number(t?.minWidth || 0) || 0) > 0 || (Number(t?.minHeight || 0) || 0) > 0 || (Number(t?.maxWidth || 0) || 0) > 0 || (Number(t?.maxHeight || 0) || 0) > 0 || $b(t?.workflowType || "").trim() || $b(t?.workflowId || "").trim() || $b(t?.workflowModelFilter || "").trim() || $b(t?.workflowRunsOnFilter || "").trim() || $b(t?.dateRangeFilter || "").trim() || $b(t?.dateExactFilter || "").trim()), c = $b(t?.sort || "mtime_desc").trim() !== "mtime_desc", l = $b(t?.collectionId || "").trim().length > 0, u = String(t?.viewScope || t?.scope || "output").toLowerCase(), d = u === "similar", f = u === "custom", p = u !== "output", m = $b(t?.similarSourceAssetId || "").trim();
			if (o || s || c || l || p || d || e.childElementCount) {
				try {
					e.replaceChildren();
				} catch (e) {
					console.debug?.(e);
				}
				if (!f && l && e.appendChild(nx({
					label: I("label.collections"),
					value: $b(t?.collectionName || t?.collectionId || "").trim(),
					onClear: () => i?.clearCollection?.()
				})), d && e.appendChild(nx({
					label: I("search.findSimilar", "Find Similar"),
					value: m ? I("search.similarReference", "Reference #{id}", { id: m }) : I("scope.similar", "Similar"),
					onClear: () => i?.clearSimilarScope?.()
				})), p && e.appendChild(nx({
					label: I("label.scope"),
					value: tx(u || "output"),
					onClear: () => d ? i?.clearSimilarScope?.() : i?.clearScope?.()
				})), o && e.appendChild(nx({
					label: I("label.query"),
					value: a,
					onClear: () => i?.clearQuery?.()
				})), $b(t?.kindFilter || "").trim() && e.appendChild(nx({
					label: I("label.type"),
					value: $b(t?.kindFilter || "").trim(),
					onClear: () => i?.clearKind?.()
				})), Number(t?.minRating || 0) > 0 && e.appendChild(nx({
					label: I("label.rating"),
					value: `>= ${Number(t?.minRating || 0)}`,
					onClear: () => i?.clearMinRating?.()
				})), t?.workflowOnly && e.appendChild(nx({
					label: I("label.workflow"),
					value: I("label.only"),
					onClear: () => i?.clearWorkflowOnly?.()
				})), $b(t?.workflowType || "").trim() && e.appendChild(nx({
					label: I("label.workflowType"),
					value: $b(t?.workflowType || "").trim(),
					onClear: () => i?.clearWorkflowType?.()
				})), $b(t?.workflowId || "").trim()) {
					let n = $b(t?.workflowId || "").trim();
					e.appendChild(nx({
						label: I("label.sameWorkflow", "Generated with Same Workflow"),
						value: n.length > 18 ? `${n.slice(0, 8)}...${n.slice(-6)}` : n,
						onClear: () => i?.clearWorkflowId?.()
					}));
				}
				if ($b(t?.workflowModelFilter || "").trim() && e.appendChild(nx({
					label: I("label.workflowModelFamily", "Model family"),
					value: $b(t?.workflowModelFilter || "").trim(),
					onClear: () => i?.clearWorkflowModel?.()
				})), $b(t?.workflowRunsOnFilter || "").trim() && e.appendChild(nx({
					label: I("label.workflowRunsOn", "Runs on"),
					value: $b(t?.workflowRunsOnFilter || "").trim(),
					onClear: () => i?.clearWorkflowRunsOn?.()
				})), (Number(t?.minSizeMB || 0) || 0) > 0 || (Number(t?.maxSizeMB || 0) || 0) > 0) {
					let n = Number(t?.minSizeMB || 0) || 0, r = Number(t?.maxSizeMB || 0) || 0, a = n > 0 && r > 0 ? `${n}-${r} MB` : n > 0 ? `>= ${n} MB` : `<= ${r} MB`;
					e.appendChild(nx({
						label: I("sidebar.size"),
						value: a,
						onClear: () => i?.clearSize?.()
					}));
				}
				if ((Number(t?.minWidth || 0) || 0) > 0 || (Number(t?.minHeight || 0) || 0) > 0 || (Number(t?.maxWidth || 0) || 0) > 0 || (Number(t?.maxHeight || 0) || 0) > 0) {
					let n = String(t?.resolutionCompare || "gte") === "lte", r = Number(n ? t?.maxWidth : t?.minWidth || 0) || 0, a = Number(n ? t?.maxHeight : t?.minHeight || 0) || 0;
					e.appendChild(nx({
						label: I("label.resolution"),
						value: `${n ? "<=" : ">="} ${r || 0}x${a || 0} px`,
						onClear: () => i?.clearResolution?.()
					}));
				}
				$b(t?.dateRangeFilter || "").trim() && e.appendChild(nx({
					label: I("sidebar.date"),
					value: $b(t?.dateRangeFilter || "").trim(),
					onClear: () => i?.clearDateRange?.()
				})), $b(t?.dateExactFilter || "").trim() && e.appendChild(nx({
					label: I("label.day"),
					value: $b(t?.dateExactFilter || "").trim(),
					onClear: () => i?.clearDateExact?.()
				})), c && e.appendChild(nx({
					label: I("label.sort"),
					value: ex(t?.sort),
					onClear: () => i?.clearSort?.()
				}));
			}
		}
	};
}
// ui/vue/components/panel/summaryBarState.ts
var ix = (e, t = "") => I(e, t, void 0), ax = (e) => {
	try {
		return String(e ?? "");
	} catch {
		return "";
	}
}, ox = (e) => {
	let t = String(e || "").toLowerCase();
	return t === "similar" ? ix("scope.similar", "Similar") : t === "workflow" ? ix("scope.workflow", "Workflow") : ix(t === "input" || t === "inputs" ? "scope.input" : t === "custom" ? "scope.customBrowser" : t === "all" ? "tab.all" : "scope.output");
};
function sx(e) {
	try {
		let t = e?._mjrGetRenderedCards;
		if (typeof t == "function") {
			let e = t();
			return Array.isArray(e) ? e : [];
		}
	} catch (e) {
		console.debug?.(e);
	}
	return [];
}
function cx(e) {
	try {
		let t = String(e?.dataset?.mjrSelectedAssetIds || "").trim();
		if (t) {
			let e = JSON.parse(t);
			if (Array.isArray(e)) return e.length;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (String(e?.dataset?.mjrSelectedAssetId || "").trim()) return 1;
	} catch (e) {
		console.debug?.(e);
	}
	return 0;
}
function lx({ state: e, gridContainer: t, context: n = null } = {}) {
	let r = sx(t), i = (() => {
		try {
			let e = 0;
			for (let t of r) String(t?._mjrAsset?.kind || "").toLowerCase() === "folder" && (e += 1);
			return {
				total: r.length,
				folders: e
			};
		} catch {
			return {
				total: 0,
				folders: 0
			};
		}
	})(), a = Number(r.length || 0) || 0, o = (() => {
		try {
			let t = Array.isArray(e?.selectedAssetIds) ? e.selectedAssetIds.length : 0;
			if (t > 0) return t;
		} catch (e) {
			console.debug?.(e);
		}
		return cx(t);
	})(), s = Number(t?.dataset?.mjrTotal || 0) || Math.max(0, Number(e?.lastGridTotal ?? 0) || 0), c = Number(t?.dataset?.mjrShown || 0) || Math.max(0, Number(e?.lastGridCount ?? 0) || 0) || a, l = String(e?.viewScope || e?.scope || t?.dataset?.mjrScope || "output").toLowerCase(), u = s && s >= c ? `${c}/${s}` : `${c}`, d = [`${c > 0 && i.total > 0 && i.folders === i.total ? ix("summary.folders") : ix("summary.assets")}: ${u}`];
	o > 0 && d.push(`${ix("summary.selected")}: ${o}`), d.push(ox(l));
	try {
		let e = Number(t?.dataset?.mjrHiddenPngSiblings || 0) || 0;
		String(t?.dataset?.mjrHidePngSiblingsEnabled || "") === "1" && e > 0 && d.push(`${ix("summary.hidden")}: ${e}`);
	} catch (e) {
		console.debug?.(e);
	}
	let f = n?.duplicatesAlert || null, p = Number(f?.exactCount || 0) || 0, m = Number(f?.similarCount || 0) || 0, h = l !== "similar" && (p > 0 || m > 0);
	return {
		shown: c,
		total: s,
		activeScope: l,
		summaryText: d.filter(Boolean).join(" | "),
		duplicateText: h ? `${ix("summary.duplicates")}: ${p} | ${ix("summary.similar")}: ${m}` : "",
		showDuplicates: h,
		rawQuery: ax(n?.rawQuery || "").trim()
	};
}
// ui/vue/components/panel/SummaryBarSection.vue?vue&type=script&setup=true&lang.ts
var ux = {
	key: 2,
	class: "mjr-folder-breadcrumb-separator"
}, dx = {
	key: 0,
	class: "mjr-folder-breadcrumb-separator"
}, fx = { class: "mjr-am-summary-left" }, px = { class: "mjr-am-summary-text" }, mx = { class: "mjr-am-summary-right" }, hx = ["aria-label"], gx = /* @__PURE__ */ tr({
	__name: "SummaryBarSection",
	setup(e, { expose: t }) {
		let n = sg(), r = Q(null), i = Q(null), a = Q(null), o = Q(""), s = Q(""), c = Q(!1), l = Q(!1), u = Q(null), d = Q(null), f = Q([]), p = rx(), m = K(() => String(n.kindFilter || "").trim().toLowerCase()), h = K(() => {
			let e = I("label.type", "Type");
			return [
				{
					kind: "image",
					icon: "pi pi-image",
					title: `${e}: ${I("filter.images", "Images")}`
				},
				{
					kind: "video",
					icon: "pi pi-video",
					title: `${e}: ${I("filter.videos", "Videos")}`
				},
				{
					kind: "audio",
					icon: "pi pi-volume-up",
					title: `${e}: ${I("filter.audio", "Audio")}`
				},
				{
					kind: "model3d",
					icon: "pi pi-box",
					title: `${e}: 3D`
				}
			];
		}), g = null;
		function _() {
			try {
				g?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function v(e) {
			return m.value === String(e || "").trim().toLowerCase();
		}
		function y() {
			try {
				window.dispatchEvent(new CustomEvent("mjr:filters-changed"));
			} catch (e) {
				console.debug?.(e);
			}
		}
		function b(e) {
			let t = String(e || "").trim().toLowerCase();
			t && (n.kindFilter = v(t) ? "" : t, y());
		}
		function x({ state: e, gridContainer: t, context: r = null, actions: i = null } = {}) {
			let a = lx({
				state: e,
				gridContainer: t,
				context: r
			});
			n.lastGridCount = a.shown, n.lastGridTotal = a.total, n.viewScope = a.activeScope, o.value = a.summaryText, s.value = a.duplicateText, c.value = a.showDuplicates, g = a.showDuplicates ? () => {
				try {
					i?.onDuplicateAlertClick?.(r?.duplicatesAlert || null);
				} catch (e) {
					console.debug?.(e);
				}
			} : null;
			try {
				p.update({
					state: e,
					gridContainer: t,
					rawQuery: a.rawQuery,
					actions: i
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
		function S({ visible: e = !1, back: t = null, up: n = null, items: r = [] } = {}) {
			l.value = !!e, u.value = t && typeof t == "object" ? t : null, d.value = n && typeof n == "object" ? n : null, f.value = Array.isArray(r) ? r.map((e) => ({
				label: String(e?.label || ""),
				target: String(e?.target || ""),
				current: !!e?.current,
				onClick: typeof e?.onClick == "function" ? e.onClick : null
			})).filter((e) => e.label) : [];
		}
		function C(e) {
			if (e && !e.disabled && typeof e.onClick == "function") try {
				e.onClick();
			} catch (e) {
				console.debug?.(e);
			}
		}
		return Zn(() => {
			try {
				a.value?.appendChild?.(p.wrap);
			} catch (e) {
				console.debug?.(e);
			}
		}), t({
			summaryBar: r,
			updateSummaryBar: x,
			folderBreadcrumb: i,
			setFolderBreadcrumb: S
		}), (e, t) => {
			let n = Qn("MButton");
			return q(), Y(V, null, [H("div", {
				ref_key: "folderBreadcrumb",
				ref: i,
				class: X(["mjr-folder-breadcrumb", { "is-visible": l.value }]),
				"aria-label": "Folder breadcrumb"
			}, [
				u.value ? (q(), Jn(n, {
					key: 0,
					type: "button",
					class: "mjr-btn-link mjr-folder-breadcrumb-action",
					severity: "secondary",
					text: "",
					disabled: u.value.disabled,
					onClick: t[0] ||= (e) => C(u.value)
				}, {
					default: G(() => [pr(J(u.value.label), 1)]),
					_: 1
				}, 8, ["disabled"])) : W("", !0),
				d.value ? (q(), Jn(n, {
					key: 1,
					type: "button",
					class: "mjr-btn-link mjr-folder-breadcrumb-action",
					severity: "secondary",
					text: "",
					disabled: d.value.disabled,
					onClick: t[1] ||= (e) => C(d.value)
				}, {
					default: G(() => [pr(J(d.value.label), 1)]),
					_: 1
				}, 8, ["disabled"])) : W("", !0),
				u.value || d.value ? (q(), Y("span", ux, " | ")) : W("", !0),
				(q(!0), Y(V, null, $n(f.value, (e, t) => (q(), Y(V, { key: `${e.target}:${t}` }, [t > 0 ? (q(), Y("span", dx, "/")) : W("", !0), U(n, {
					type: "button",
					class: X(["mjr-btn-link mjr-folder-breadcrumb-segment", { "is-current": e.current }]),
					severity: "secondary",
					text: "",
					disabled: e.current,
					onClick: (t) => C(e)
				}, {
					default: G(() => [pr(J(e.label), 1)]),
					_: 2
				}, 1032, [
					"class",
					"disabled",
					"onClick"
				])], 64))), 128))
			], 2), H("div", {
				ref_key: "summaryBar",
				ref: r,
				class: "mjr-am-summary",
				"aria-live": "polite"
			}, [H("div", fx, [H("div", px, J(o.value), 1)]), H("div", mx, [
				H("div", {
					class: "mjr-media-shortcuts",
					"aria-label": Z(I)("label.type", "Type"),
					role: "group"
				}, [(q(!0), Y(V, null, $n(h.value, (e) => (q(), Jn(n, {
					key: e.kind,
					type: "button",
					class: X(["mjr-icon-btn mjr-media-shortcut-btn", { "mjr-context-active": v(e.kind) }]),
					severity: "secondary",
					text: "",
					rounded: "",
					title: e.title,
					"aria-label": e.title,
					"aria-pressed": String(v(e.kind)),
					onClick: (t) => b(e.kind)
				}, {
					default: G(() => [H("i", {
						class: X(e.icon),
						"aria-hidden": "true"
					}, null, 2)]),
					_: 2
				}, 1032, [
					"title",
					"aria-label",
					"aria-pressed",
					"class",
					"onClick"
				]))), 128))], 8, hx),
				c.value ? (q(), Jn(n, {
					key: 0,
					type: "button",
					class: "mjr-am-dup-alert",
					severity: "secondary",
					text: "",
					title: s.value,
					onClick: _
				}, {
					default: G(() => [pr(J(s.value), 1)]),
					_: 1
				}, 8, ["title"])) : W("", !0),
				H("div", {
					ref_key: "pillsHost",
					ref: a
				}, null, 512)
			])], 512)], 64);
		};
	}
});
// ui/vue/composables/useGridContextMenu.ts
function _x(e, t) {
	let n = null;
	function r(e) {
		if (e && !e._mjrGridContextMenuBound) try {
			n = So({
				gridContainer: e,
				getState: t
			});
		} catch (e) {
			console.debug?.("[useGridContextMenu] bind failed", e);
		}
	}
	function i() {
		try {
			n?.();
		} catch {}
		n = null;
	}
	or(e, (e, t) => {
		t && i(), e && r(e);
	}, { immediate: !0 }), ir(i);
}
// ui/vue/composables/useGridKeyboard.ts
function vx(e) {
	if (!e) return () => {};
	let t = e;
	try {
		let n = ma({
			gridContainer: e,
			getState: () => t._mjrGetGridState?.() || {},
			getSelectedAssets: () => t._mjrGetSelectedAssets?.() || [],
			getActiveAsset: () => t._mjrGetActiveAsset?.() || null,
			onAssetChanged: (e) => {
				t._mjrOnKeyboardAssetChanged?.(e);
			},
			onOpenDetails: () => {
				t._mjrOpenKeyboardDetails?.();
			},
			onOpenTagsEditor: (n) => {
				let r = e.querySelector?.(`.mjr-asset-card[data-mjr-asset-id="${CSS?.escape ? CSS.escape(String(n?.id || "")) : n?.id || ""}"]`) || null, i = null;
				try {
					i = r?.getBoundingClientRect?.() || e.getBoundingClientRect();
				} catch (e) {
					console.debug?.("[useGridKeyboard] rect lookup failed", e);
				}
				bo(Math.round((i?.left || 0) + Math.min((i?.width || 0) * .5, 160)), Math.round((i?.top || 0) + Math.min((i?.height || 0) * .5, 120)), n, () => {
					t._mjrOnKeyboardAssetChanged?.(n);
				});
			}
		});
		return n.bind(), t._mjrGridKeyboard = n, () => {
			try {
				n.dispose?.();
			} catch (e) {
				console.debug?.("[useGridKeyboard] dispose failed", e);
			}
			t._mjrGridKeyboard === n && (t._mjrGridKeyboard = null);
		};
	} catch (e) {
		return console.debug?.("[useGridKeyboard] bind failed", e), () => {};
	}
}
function yx(e) {
	let t = null, n = () => {
		try {
			t?.();
		} catch (e) {
			console.debug?.("[useGridKeyboard] cleanup failed", e);
		}
		t = null;
	};
	or(e, (e, r) => {
		r && n(), e && (t = vx(e));
	}, { immediate: !0 }), ir(n);
}
// ui/vue/components/grid/assetsGridHostState.ts
function bx() {}
function xx() {
	return new Promise((e) => {
		try {
			if (typeof requestAnimationFrame == "function") {
				requestAnimationFrame(() => e());
				return;
			}
		} catch (e) {
			console.debug?.(e);
		}
		e();
	});
}
function Sx(e, ...t) {
	try {
		return typeof e == "function" ? e(...t) : void 0;
	} catch (e) {
		console.debug?.(e);
		return;
	}
}
function Cx(e = {}) {
	let t = Array.isArray(e.selectedIds) ? e.selectedIds.map(String).filter(Boolean) : [];
	return {
		ids: t,
		activeId: String(e.activeId || t[0] || "").trim()
	};
}
function wx(e, t = {}, n = null) {
	return {
		count: Number(t.count ?? t.shown ?? e?.dataset?.mjrShown ?? n?.lastGridCount ?? 0) || 0,
		total: Number(t.total ?? e?.dataset?.mjrTotal ?? n?.lastGridTotal ?? 0) || 0
	};
}
function Tx(e, t = cg()) {
	if (!e || !t) return bx;
	let n = 0, r = () => {
		if (!n) try {
			n = requestAnimationFrame(() => {
				n = 0, t.scrollTop = Math.max(0, Math.floor(Number(e?.scrollTop || 0) || 0));
			});
		} catch (n) {
			console.debug?.(n), t.scrollTop = Math.max(0, Math.floor(Number(e?.scrollTop || 0) || 0));
		}
	};
	return e.addEventListener("scroll", r, { passive: !0 }), () => {
		try {
			e.removeEventListener("scroll", r);
		} catch (e) {
			console.debug?.(e);
		}
		if (n) {
			try {
				cancelAnimationFrame(n);
			} catch (e) {
				console.debug?.(e);
			}
			n = 0;
		}
	};
}
function Ex(e, { panelStore: t = cg(), onContextChanged: n = null, markUserInteraction: r = null } = {}) {
	if (!e) return bx;
	let i = 0, a = () => {
		if (i) try {
			cancelAnimationFrame(i);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			i = requestAnimationFrame(() => {
				i = 0, Sx(n);
			});
		} catch (e) {
			console.debug?.(e), i = 0, Sx(n);
		}
	}, o = (r) => {
		let i = r?.detail || {};
		if (t) {
			let { count: n, total: r } = wx(e, i, t);
			t.lastGridCount = n, t.lastGridTotal = r;
		}
		Sx(n);
	}, s = (e) => {
		if (Sx(r), t) {
			let { ids: n, activeId: r } = Cx(e?.detail || {});
			t.selectedAssetIds = n, t.activeAssetId = r;
		}
		Sx(n);
	};
	e.addEventListener("mjr:grid-stats", o), e.addEventListener("mjr:selection-changed", s);
	try {
		globalThis?.window?.addEventListener?.("mjr-settings-changed", o);
	} catch (e) {
		console.debug?.(e);
	}
	let c = null;
	try {
		typeof MutationObserver == "function" && (c = new MutationObserver(() => a()), c.observe(e, {
			childList: !0,
			subtree: !0
		}));
	} catch (e) {
		console.debug?.(e);
	}
	return () => {
		try {
			e.removeEventListener("mjr:grid-stats", o);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("mjr:selection-changed", s);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			globalThis?.window?.removeEventListener?.("mjr-settings-changed", o);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			c?.disconnect?.();
		} catch (e) {
			console.debug?.(e);
		}
		if (i) {
			try {
				cancelAnimationFrame(i);
			} catch (e) {
				console.debug?.(e);
			}
			i = 0;
		}
	};
}
async function Dx({ initialLoadPromise: e, gridWrapper: t, gridContainer: n, panelStore: r = cg(), onRestoreSidebar: i = null } = {}) {
	if (!t || !n || !r) return;
	try {
		await e;
	} catch (e) {
		console.debug?.(e);
	}
	await xx();
	let a = Number(r.scrollTop || 0) || 0;
	if (a > 0) try {
		t.scrollTop = a;
	} catch (e) {
		console.debug?.(e);
	}
	let o = Array.isArray(r.selectedAssetIds) ? r.selectedAssetIds.map(String).filter(Boolean) : [], s = String(r.activeAssetId || o[0] || "").trim();
	if (o.length || s) {
		try {
			typeof n?._mjrSetSelection == "function" && n._mjrSetSelection(o, s);
		} catch (e) {
			console.debug?.(e);
		}
		if (s) {
			let e = () => {
				try {
					typeof n?._mjrScrollToAssetId == "function" ? n._mjrScrollToAssetId(s) : mu(n, s)?.scrollIntoView?.({
						block: "nearest",
						behavior: "instant"
					});
				} catch (e) {
					console.debug?.(e);
				}
			};
			e(), setTimeout(e, 160);
		}
	}
	r.sidebarOpen && s && Sx(i);
}
// ui/vue/components/grid/AssetsGrid.vue
var Ox = /* @__PURE__ */ tr({
	__name: "AssetsGrid",
	setup(e, { expose: t }) {
		let n = Q(null), r = Q(null), i = Q(null), a = sg(), o = K(() => i.value?.gridContainer ?? null), s = null, c = null, l = null, u = null;
		function d() {
			try {
				l?.setVisibility?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function f() {
			try {
				let e = o.value;
				e && pt(e);
			} catch (e) {
				console.debug?.(e);
			}
			d();
		}
		function p() {
			try {
				u?.();
			} catch (e) {
				console.debug?.(e);
			}
			let e = [], t = 0, i = () => {
				if (!t) try {
					t = requestAnimationFrame(() => {
						t = 0, d();
					});
				} catch (e) {
					console.debug?.(e), t = 0, d();
				}
			};
			try {
				window.addEventListener("resize", i), e.push(() => window.removeEventListener("resize", i));
			} catch (e) {
				console.debug?.(e);
			}
			try {
				if (typeof ResizeObserver == "function") {
					let t = new ResizeObserver(() => {
						i();
					}), a = [
						n.value,
						r.value,
						n.value?.parentElement || null
					].filter((e) => !!e);
					for (let e of a) t.observe(e);
					e.push(() => t.disconnect());
				}
			} catch (e) {
				console.debug?.(e);
			}
			try {
				if (typeof MutationObserver == "function") {
					let t = new MutationObserver(() => {
						i();
					}), a = [
						n.value,
						r.value,
						n.value?.parentElement || null
					].filter((e) => !!e);
					for (let e of a) t.observe(e, {
						attributes: !0,
						attributeFilter: [
							"class",
							"style",
							"hidden",
							"aria-hidden"
						]
					});
					e.push(() => t.disconnect());
				}
			} catch (e) {
				console.debug?.(e);
			}
			u = () => {
				if (t) {
					try {
						cancelAnimationFrame(t);
					} catch (e) {
						console.debug?.(e);
					}
					t = 0;
				}
				for (; e.length;) {
					let t = e.pop();
					try {
						t?.();
					} catch (e) {
						console.debug?.(e);
					}
				}
			};
		}
		Xn("mjr-grid-container-ref", o), _x(o, () => a), yx(o);
		function m() {
			return o.value || null;
		}
		function h(e = {}) {
			let t = m();
			if (t) {
				try {
					c?.();
				} catch (e) {
					console.debug?.(e);
				}
				c = Ex(t, {
					panelStore: a,
					...e
				});
			}
		}
		return Zn(() => {
			s = Tx(r.value, a), r.value && Number(a.scrollTop || 0) > 0 && (r.value.scrollTop = Number(a.scrollTop || 0)), p();
			try {
				window.addEventListener("mjr:keepalive-attached", f), document.addEventListener("visibilitychange", d);
			} catch (e) {
				console.debug?.(e);
			}
			d();
		}), ar(() => {
			try {
				_t(m());
			} catch (e) {
				console.debug?.(e);
			}
			try {
				s?.();
			} catch (e) {
				console.debug?.(e);
			}
			s = null;
			try {
				u?.();
			} catch (e) {
				console.debug?.(e);
			}
			u = null;
			try {
				c?.();
			} catch (e) {
				console.debug?.(e);
			}
			c = null;
			try {
				l?.dispose?.();
			} catch (e) {
				console.debug?.(e);
			}
			l = null;
			try {
				window.removeEventListener("mjr:keepalive-attached", f), document.removeEventListener("visibilitychange", d);
			} catch (e) {
				console.debug?.(e);
			}
		}), or(o, (e, t) => {
			try {
				t && t !== e && _t(t);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				e && pt(e);
			} catch (e) {
				console.debug?.(e);
			}
		}, { immediate: !0 }), t({
			get browseSection() {
				return n.value;
			},
			get gridWrapper() {
				return r.value;
			},
			get gridContainer() {
				return m();
			},
			onGridContainerReady(e) {
				return e && m(), m();
			},
			bindGridHostState(e = {}) {
				return h(e), () => {
					try {
						c?.();
					} catch (e) {
						console.debug?.(e);
					}
					c = null;
				};
			},
			restoreGridUiState(e, t = {}) {
				return Dx({
					initialLoadPromise: e,
					gridWrapper: r.value,
					gridContainer: m(),
					panelStore: a,
					...t
				});
			},
			initAssetsQueryController(e = {}) {
				let t = m();
				if (!t || !r.value) return null;
				try {
					l?.dispose?.();
				} catch (e) {
					console.debug?.(e);
				}
				return l = U_({
					gridContainer: t,
					gridWrapper: r.value,
					...e
				}), d(), l;
			},
			loadAssets(...e) {
				return i.value?.loadAssets?.(...e);
			},
			loadAssetsFromList(...e) {
				return i.value?.loadAssetsFromList?.(...e);
			},
			prepareGridForScopeSwitch(...e) {
				return i.value?.prepareGridForScopeSwitch?.(...e);
			},
			refreshGrid(...e) {
				return i.value?.refreshGrid?.(...e);
			},
			captureAnchor(...e) {
				return i.value?.captureAnchor?.(...e);
			},
			restoreAnchor(...e) {
				return i.value?.restoreAnchor?.(...e);
			},
			hydrateGridFromSnapshot(...e) {
				return i.value?.hydrateFromSnapshot?.(...e);
			},
			upsertAsset(...e) {
				return i.value?.upsertAsset?.(...e);
			},
			removeAssets(...e) {
				return i.value?.removeAssets?.(...e);
			},
			disposeGrid(...e) {
				return i.value?.dispose?.(...e);
			}
		}), (e, t) => (q(), Y("div", {
			ref_key: "browseSectionRef",
			ref: n,
			class: "mjr-am-browse",
			style: {
				flex: "1",
				display: "flex",
				"flex-direction": "row",
				overflow: "hidden"
			}
		}, [H("div", {
			ref_key: "gridWrapperRef",
			ref: r,
			class: "mjr-am-grid-scroll",
			style: {
				flex: "1",
				overflow: "auto",
				position: "relative"
			}
		}, [U(Jd, {
			ref_key: "gridHostRef",
			ref: i,
			"scroll-element": r.value
		}, null, 8, ["scroll-element"])], 512)], 512));
	}
}), kx = {
	class: "mjr-sidebar-header",
	style: {
		display: "flex",
		"align-items": "center",
		"justify-content": "space-between",
		padding: "10px 12px",
		"border-bottom": "1px solid var(--mjr-border,rgba(255,255,255,0.12))",
		"flex-shrink": "0",
		background: "var(--mjr-surface-2,#2e2e2e)"
	}
}, Ax = ["title"], jx = /* @__PURE__ */ tr({
	__name: "SidebarHeaderSection",
	props: { asset: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => {
			let i = Qn("MButton");
			return q(), Y("div", kx, [H("div", {
				class: "mjr-sidebar-filename",
				title: e.asset.filename,
				style: {
					"font-size": "0.9em",
					"font-weight": "600",
					overflow: "hidden",
					"text-overflow": "ellipsis",
					"white-space": "nowrap",
					flex: "1",
					"min-width": "0",
					"padding-right": "8px"
				}
			}, J(e.asset.filename), 9, Ax), U(i, {
				type: "button",
				class: "mjr-sidebar-close",
				severity: "secondary",
				text: "",
				rounded: "",
				title: "Close sidebar (Esc)",
				"aria-label": "Close sidebar (Esc)",
				style: {
					background: "none",
					border: "1px solid transparent",
					"border-radius": "4px",
					color: "var(--mjr-text,#ccc)",
					cursor: "pointer",
					"font-size": "18px",
					"line-height": "1",
					padding: "2px 6px",
					"flex-shrink": "0",
					transition: "background 0.15s,border-color 0.15s"
				},
				onClick: r[0] ||= (e) => n("close"),
				onMouseenter: r[1] ||= (e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)") && (e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"),
				onMouseleave: r[2] ||= (e) => (e.currentTarget.style.background = "none") && (e.currentTarget.style.borderColor = "transparent")
			}, {
				default: G(() => [...r[3] ||= [pr("x", -1)]]),
				_: 1
			})]);
		};
	}
});
// ui/components/sidebar/utils/format.ts
function Mx(e) {
	if (!e) return "Unknown";
	let t = e / 1024;
	if (t < 1024) return `${t.toFixed(1)} KB`;
	let n = t / 1024;
	return n < 1024 ? `${n.toFixed(1)} MB` : `${(n / 1024).toFixed(2)} GB`;
}
function Nx(e) {
	if (!e) return "";
	let t = /* @__PURE__ */ new Date(Number(e) * 1e3);
	if (Number.isNaN(t.getTime())) return "";
	let n = (e) => String(e).padStart(2, "0");
	return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`;
}
// ui/components/VideoControls.ts
function Px(e, t) {
	let n = [];
	try {
		e.controls = !1, e.loop = !0, e.muted = !0, e.playsInline = !0, e.autoplay = !0;
	} catch (e) {
		console.debug?.(e);
	}
	let r = document.createElement("div");
	r.className = "mjr-video-controls mjr-video-controls--preview";
	try {
		r.setAttribute("role", "group"), r.setAttribute("aria-label", I("video.previewControls", "Video preview controls"));
	} catch (e) {
		console.debug?.(e);
	}
	let i = document.createElement("button");
	i.type = "button", i.className = "mjr-video-preview-btn", i.title = I("video.playPause", "Play/Pause");
	try {
		i.setAttribute("aria-label", I("video.playPause", "Play/Pause"));
	} catch (e) {
		console.debug?.(e);
	}
	let a = document.createElement("span");
	a.className = "pi pi-play";
	try {
		a.setAttribute("aria-hidden", "true");
	} catch (e) {
		console.debug?.(e);
	}
	i.appendChild(a), r.appendChild(i);
	let o = () => {
		try {
			let t = !!e?.paused;
			a.className = `pi ${t ? "pi-play" : "pi-pause"}`;
		} catch (e) {
			console.debug?.(e);
		}
	}, s = () => {
		try {
			let t = e.play?.();
			t && typeof t.catch == "function" && t.catch(() => {});
		} catch (e) {
			console.debug?.(e);
		}
	}, c = (t) => {
		try {
			t?.stopPropagation?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.paused ? s() : e.pause?.();
		} catch (e) {
			console.debug?.(e);
		}
		o();
	};
	try {
		t.appendChild(r);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		s();
	} catch (e) {
		console.debug?.(e);
	}
	n.push(kt(e, "loadedmetadata", () => s(), { passive: !0 })), n.push(kt(e, "canplay", () => s(), { passive: !0 })), n.push(kt(i, "click", c)), n.push(kt(e, "play", o, { passive: !0 })), n.push(kt(e, "pause", o, { passive: !0 })), n.push(kt(e, "ended", () => s(), { passive: !0 }));
	try {
		o();
	} catch (e) {
		console.debug?.(e);
	}
	return {
		controlsEl: r,
		destroy: () => {
			try {
				for (let e of n) Ot(() => e?.());
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r.remove?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
}
function Fx(e, t = {}) {
	try {
		let n = t?.hostEl || e?.parentElement;
		return !e || !n ? {
			controlsEl: null,
			destroy: At
		} : Px(e, n);
	} catch (e) {
		return console.debug?.(e), {
			controlsEl: null,
			destroy: At
		};
	}
}
// ui/vue/components/panel/sidebar/SidebarPreviewSection.vue?vue&type=script&setup=true&lang.ts
var Ix = { class: "mjr-sidebar-preview" }, Lx = ["src"], Rx = ["src"], zx = ["src"], Bx = {
	key: 3,
	style: {
		color: "rgba(255, 255, 255, 0.4)",
		"font-size": "14px"
	}
}, Vx = {
	class: "mjr-sidebar-preview-meta",
	style: {
		"margin-top": "10px",
		"font-size": "12px",
		color: "var(--mjr-muted, rgba(255, 255, 255, 0.65))",
		display: "flex",
		"flex-wrap": "wrap",
		gap: "6px",
		"align-items": "center",
		"line-height": "1.3",
		"padding-bottom": "12px",
		"border-bottom": "1px solid var(--mjr-border, rgba(255, 255, 255, 0.12))"
	}
}, Hx = /* @__PURE__ */ tr({
	__name: "SidebarPreviewSection",
	props: {
		asset: {},
		showPreviewThumb: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = Q(null), r = null, i = K(() => Qe(t.asset) || ""), a = K(() => {
			let e = String(t.asset?.filename || ""), n = e.lastIndexOf(".");
			return n === -1 ? "" : e.slice(n + 1).toUpperCase();
		}), o = K(() => {
			let e = [];
			a.value && e.push(a.value), t.asset?.kind && e.push(String(t.asset.kind).toLowerCase());
			let n = Mx(t.asset?.size);
			n && e.push(n);
			let r = Nx(t.asset?.mtime);
			return r && e.push(r), e.join(" | ");
		});
		function s() {
			try {
				r?.destroy?.();
			} catch (e) {
				console.debug?.(e);
			}
			r = null;
		}
		function c(e) {
			try {
				let t = e?.play?.();
				t && typeof t.catch == "function" && t.catch(() => {});
			} catch (e) {
				console.debug?.(e);
			}
		}
		function l() {
			if (s(), !t.showPreviewThumb || String(t.asset?.kind || "").toLowerCase() !== "video") return;
			let e = n.value, i = e?.querySelector?.("video");
			if (e && i) {
				c(i);
				try {
					r = Fx(i, {
						variant: "preview",
						hostEl: e
					});
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		return or(() => [t.asset, t.showPreviewThumb], () => {
			s();
		}, { flush: "post" }), or(i, () => {
			setTimeout(() => {
				l();
			}, 0);
		}), Zn(() => {
			l();
		}), ar(() => {
			s();
		}), (t, r) => (q(), Y("div", Ix, [e.showPreviewThumb ? (q(), Y("div", {
			key: 0,
			ref_key: "previewContainerRef",
			ref: n,
			style: {
				width: "100%",
				"aspect-ratio": "1",
				background: "black",
				"border-radius": "8px",
				overflow: "hidden",
				display: "flex",
				"align-items": "center",
				"justify-content": "center",
				position: "relative"
			}
		}, [e.asset.kind === "image" ? (q(), Y("img", {
			key: 0,
			src: i.value,
			style: {
				"max-width": "100%",
				"max-height": "100%",
				"object-fit": "contain"
			}
		}, null, 8, Lx)) : e.asset.kind === "video" ? (q(), Y("video", {
			key: 1,
			src: i.value,
			muted: !0,
			autoplay: !0,
			loop: !0,
			playsinline: "",
			preload: "metadata",
			style: {
				"max-width": "100%",
				"max-height": "100%",
				"object-fit": "contain"
			}
		}, null, 8, Rx)) : e.asset.kind === "audio" ? (q(), Y("audio", {
			key: 2,
			src: i.value,
			controls: "",
			preload: "metadata",
			style: {
				width: "92%",
				"max-width": "560px"
			}
		}, null, 8, zx)) : (q(), Y("div", Bx, J(String(e.asset.kind || "PREVIEW").toUpperCase()), 1))], 512)) : W("", !0), H("div", Vx, J(o.value), 1)]));
	}
}), Ux = {
	class: "mjr-sidebar-section",
	style: {
		background: "rgba(255, 255, 255, 0.03)",
		border: "1px solid var(--mjr-border, rgba(255, 255, 255, 0.12))",
		"border-radius": "8px",
		padding: "10px"
	}
}, Wx = { style: {
	"font-size": "12px",
	"font-weight": "700",
	color: "#26a69a",
	"margin-bottom": "8px",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Gx = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "6px"
} }, Kx = { style: {
	"font-size": "12px",
	opacity: "0.68",
	"min-width": "92px"
} }, qx = ["title"], Jx = /* @__PURE__ */ tr({
	__name: "SidebarFolderSection",
	props: { asset: {} },
	setup(e) {
		let t = e;
		function n(e) {
			let t = Number(e || 0);
			if (!Number.isFinite(t) || t <= 0) return "0 B";
			let n = [
				"B",
				"KB",
				"MB",
				"GB",
				"TB"
			], r = t, i = 0;
			for (; r >= 1024 && i < n.length - 1;) r /= 1024, i += 1;
			return `${r.toFixed(+(i > 0))} ${n[i]}`;
		}
		let r = K(() => {
			let e = t.asset || {}, r = e.folder_info || e.folderInfo || {}, i = String(r.path || e.filepath || e.subfolder || ""), a = String(r.name || e.filename || "").trim(), o = Number(r.files ?? 0), s = Number(r.folders ?? 0), c = Number(r.size ?? 0), l = Number(r.mtime ?? e.mtime ?? 0), u = Number(r.ctime ?? 0), d = !!r.truncated, f = [
				{
					label: I("sidebar.folder.name", "Name"),
					value: a || "-"
				},
				{
					label: I("sidebar.folder.path", "Path"),
					value: i || "-"
				},
				{
					label: I("sidebar.folder.folders", "Folders"),
					value: Number.isFinite(s) ? String(s) : "-"
				},
				{
					label: I("sidebar.folder.files", "Files"),
					value: Number.isFinite(o) ? String(o) : "-"
				},
				{
					label: I("sidebar.size", "Size"),
					value: n(c)
				}
			];
			return u > 0 && f.push({
				label: I("sidebar.folder.created", "Created"),
				value: `${Sn(u) || "-"} ${Bn(u) || ""}`.trim()
			}), l > 0 && f.push({
				label: I("sidebar.folder.modified", "Modified"),
				value: `${Sn(l) || "-"} ${Bn(l) || ""}`.trim()
			}), d && f.push({
				label: I("sidebar.folder.note", "Note"),
				value: I("sidebar.folder.scanTruncated", "Scan was truncated for performance"),
				valueStyle: "color:#FFB74D;font-weight:600;"
			}), f;
		});
		return (e, t) => (q(), Y("div", Ux, [H("div", Wx, J(Z(I)("sidebar.folder.details", "Folder Details")), 1), H("div", Gx, [(q(!0), Y(V, null, $n(r.value, (e) => (q(), Y("div", {
			key: e.label,
			style: {
				display: "flex",
				gap: "10px",
				"align-items": "flex-start",
				"justify-content": "space-between"
			}
		}, [H("div", Kx, J(e.label), 1), H("div", {
			style: fr(e.valueStyle || "font-size: 12px; text-align: right; word-break: break-word"),
			title: String(e.value || "")
		}, J(e.value), 13, qx)]))), 128))])]));
	}
}), Yx = ["aria-label"], Xx = { class: "mjr-context-menu-title" }, Zx = { class: "mjr-context-menu-item-left" }, Qx = {
	key: 0,
	class: "mjr-context-menu-note"
}, $x = {
	key: 1,
	class: "mjr-context-menu-note is-error"
}, eS = {
	key: 2,
	class: "mjr-context-menu-note"
}, tS = { class: "mjr-context-menu-item-left" }, nS = {
	key: 0,
	class: "mjr-context-menu-hint"
}, rS = /* @__PURE__ */ tr({
	__name: "AddToCollectionMenu",
	setup(e) {
		let t = Q(null), n = Q(!1), r = Q([]), i = Q(""), a = 0, o = null, s = K(() => ({
			position: "fixed",
			left: `${Math.round(Number(Ji.x) || 0)}px`,
			top: `${Math.round(Number(Ji.y) || 0)}px`,
			display: "block",
			zIndex: "10004"
		})), c = K(() => Ji.assets.length || 0), l = K(() => I("ctx.addToCollection", "Add to collection") + (c.value > 1 ? ` (${c.value})` : ""));
		function u({ collectionName: e, selectedCount: t, addRes: n }) {
			let r = Number(n?.data?.added ?? 0) || 0, i = Number(n?.data?.skipped_existing ?? 0) || 0, a = Number(n?.data?.skipped_duplicate ?? 0) || 0, o = String(e || "").trim() || I("label.collection", "collection"), s = I("msg.collectionAdd.added", "Added {added} item(s) to \"{name}\".", {
				added: r,
				name: o
			});
			return i > 0 && (s += `\n\n${I("msg.collectionAdd.skippedExisting", "Skipped {count} item(s): already present in the collection.", { count: i })}`), a > 0 && (s += `\n\n${I("msg.collectionAdd.skippedDuplicate", "Ignored {count} duplicate(s) in selection.", { count: a })}`), r === 0 && i > 0 && t > 0 && (s = I("msg.collectionAdd.noneAddedExisting", "No new items added to \"{name}\" (all exist).", { name: o })), s;
		}
		function d() {
			let e = t.value;
			if (!Ji.open || !e) return;
			let n = e.getBoundingClientRect(), r = Number(window.innerWidth || 0), i = Number(window.innerHeight || 0), a = Number(Ji.x) || 0, o = Number(Ji.y) || 0;
			a + n.width > r && (a = Math.max(8, r - n.width - 10)), o + n.height > i && (o = Math.max(8, i - n.height - 10)), a < 8 && (a = 8), o < 8 && (o = 8), Ji.x = a, Ji.y = o;
		}
		async function f() {
			let e = ++a;
			n.value = !0, i.value = "";
			try {
				let t = await F();
				if (e !== a) return;
				r.value = Array.isArray(t?.data) ? t.data : [];
			} catch (t) {
				if (console.error("[AddToCollectionMenu.vue] listCollections failed:", t), e !== a) return;
				r.value = [], i.value = I("toast.failedLoadCollections", "Failed to load collections.");
			} finally {
				if (e === a) {
					n.value = !1, await qn(), d();
					try {
						t.value?.querySelector?.(".mjr-context-menu-item:not([aria-disabled=\"true\"])")?.focus?.();
					} catch (e) {
						console.debug?.(e);
					}
				}
			}
		}
		async function p(e, t) {
			let n = Array.isArray(Ji.assets) ? Ji.assets : [];
			Zi();
			let r = await Oe(e, n);
			r?.ok ? j(u({
				collectionName: t,
				selectedCount: n.length,
				addRes: r
			}), "success", 4e3) : j(r?.error || I("toast.failedAddAssetsToCollection", "Failed to add assets to collection."), "error");
		}
		async function m() {
			let e = Array.isArray(Ji.assets) ? Ji.assets : [];
			Zi();
			let t = await wt(I("dialog.createCollection", "Create collection"), I("dialog.collectionPlaceholder", "My collection"));
			if (!t) return;
			let n = await b(t);
			if (!n?.ok) {
				j(n?.error || I("toast.failedCreateCollectionDot", "Failed to create collection."), "error");
				return;
			}
			let r = n.data?.id, i = await Oe(r, e);
			i?.ok ? j(u({
				collectionName: n.data?.name || t,
				selectedCount: e.length,
				addRes: i
			}), "success", 4e3) : j(i?.error || I("toast.failedAddAssetsToCollection", "Failed to add assets to collection."), "error");
		}
		function h(e) {
			t.value?.contains?.(e?.target) || Zi();
		}
		function g(e) {
			e?.key === "Escape" && Zi();
		}
		function _() {
			Zi();
		}
		return or(() => Ji.open, async (e) => {
			e && (r.value = [], await f());
		}), Zn(() => {
			o = new AbortController();
			let e = {
				capture: !0,
				passive: !0,
				signal: o.signal
			};
			window.addEventListener("pointerdown", h, e), window.addEventListener("keydown", g, {
				capture: !0,
				signal: o.signal
			}), window.addEventListener("scroll", _, e), window.addEventListener("wheel", _, e), window.addEventListener("resize", _, {
				passive: !0,
				signal: o.signal
			}), window.addEventListener("mjr-close-all-menus", _, { signal: o.signal });
		}), ir(() => {
			try {
				o?.abort();
			} catch (e) {
				console.debug?.(e);
			}
			o = null, Zi();
		}), (e, a) => {
			let o = Qn("MButton");
			return q(), Jn(yr, { to: "body" }, [Z(Ji).open ? (q(), Y("div", {
				key: 0,
				ref_key: "menuRef",
				ref: t,
				class: "mjr-add-to-collection-menu mjr-context-menu",
				style: fr(s.value),
				role: "menu",
				"aria-label": l.value
			}, [
				H("div", Xx, J(l.value), 1),
				U(o, {
					type: "button",
					class: "mjr-context-menu-item",
					severity: "secondary",
					text: "",
					role: "menuitem",
					onClick: m
				}, {
					default: G(() => [H("span", Zx, [a[0] ||= H("i", { class: "pi pi-plus" }, null, -1), H("span", null, J(Z(I)("dialog.createCollection", "Create collection")) + "...", 1)])]),
					_: 1
				}),
				a[2] ||= H("div", { class: "mjr-context-menu-separator" }, null, -1),
				n.value ? (q(), Y("div", Qx, J(Z(I)("msg.loadingCollections", "Loading collections...")), 1)) : i.value ? (q(), Y("div", $x, J(i.value), 1)) : r.value.length ? W("", !0) : (q(), Y("div", eS, J(Z(I)("msg.noCollections", "No collections yet.")), 1)),
				(q(!0), Y(V, null, $n(r.value, (e) => (q(), Jn(o, {
					key: String(e?.id || ""),
					type: "button",
					class: "mjr-context-menu-item",
					severity: "secondary",
					text: "",
					role: "menuitem",
					onClick: (t) => p(String(e?.id || ""), String(e?.name || e?.id || ""))
				}, {
					default: G(() => [H("span", tS, [a[1] ||= H("i", { class: "pi pi-bookmark" }, null, -1), H("span", null, J(String(e?.name || e?.id || "")), 1)]), Number(e?.count || 0) > 0 ? (q(), Y("span", nS, J(Number(e?.count || 0)), 1)) : W("", !0)]),
					_: 2
				}, 1032, ["onClick"]))), 128))
			], 12, Yx)) : W("", !0)]);
		};
	}
}), iS = ["aria-busy"], aS = { class: "mjr-bulk-tags-header" }, oS = ["aria-label"], sS = {
	key: 0,
	class: "mjr-tags-empty"
}, cS = ["title", "onClick"], lS = { class: "mjr-tags-input-wrap" }, uS = 50, dS = 100, fS = 500, pS = 200, mS = /* @__PURE__ */ tr({
	__name: "BulkTagsEditor",
	props: { assets: {} },
	setup(e, { expose: t }) {
		let n = e, r = Q(null), i = Q(""), a = Q(!1), o = Q(!1), c = (e) => e?.$el || e || null, l = (e) => String(e ?? "").trim().toLowerCase();
		function u(e) {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let r of Array.isArray(e) ? e : []) {
				let e = String(r ?? "").trim();
				if (!e) continue;
				let i = l(e);
				i && !n.has(i) && (n.add(i), t.push(e));
			}
			return t;
		}
		function d(e) {
			return String(e?.kind || e?.type || "").trim().toLowerCase() === "workflow";
		}
		let f = K(() => Array.isArray(n.assets) ? n.assets.filter((e) => e && typeof e == "object") : []), p = (e) => !d(e) && Number(e?.id) > 0, m = K(() => f.value.filter((e) => p(e))), h = K(() => f.value.filter((e) => d(e)).length), g = K(() => f.value.filter((e) => !p(e) && !d(e)).length), _ = K(() => h.value + g.value), v = K(() => m.value.length), y = Q(/* @__PURE__ */ new Map()), b = K(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of y.value.values()) for (let n of t) {
				let t = l(n);
				if (!t) continue;
				let r = e.get(t);
				r ? r.count += 1 : e.set(t, {
					tag: n,
					count: 1
				});
			}
			return Array.from(e.values()).sort((e, t) => e.tag.localeCompare(t.tag));
		});
		t({ coverageEntries: b });
		function x(e) {
			y.value = new Map(e);
		}
		function S() {
			let e = /* @__PURE__ */ new Map();
			for (let t of m.value) Array.isArray(t?.tags) && e.set(String(t.id), u(t.tags));
			return e;
		}
		async function C() {
			o.value = !0;
			let e = 0;
			try {
				let t = S(), n = m.value.map((e) => Number(e.id));
				for (let r = 0; r < n.length; r += pS) {
					let i = n.slice(r, r + pS);
					try {
						let n = await Je(i);
						if (!n?.ok) {
							e += i.length;
							continue;
						}
						for (let e of n.data || []) e?.id != null && t.set(String(e.id), u(e?.tags));
					} catch (t) {
						e += i.length, console.debug?.(t);
					}
				}
				x(t);
			} finally {
				o.value = !1;
			}
			e > 0 && j(I("toast.bulkTagsHydrationIncomplete", "Couldn't load tags for {n} cards; counts may be incomplete", { n: e }), "warning", 3500);
			try {
				await qn(), c(r.value)?.focus();
			} catch (e) {
				console.debug?.(e);
			}
		}
		Zn(() => {
			C();
		});
		function w(e, t) {
			let n = [];
			for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
			return n;
		}
		function T() {
			return h.value > 0 && g.value > 0 ? I("toast.bulkTagsSkippedMixed", ", {n} skipped ({workflow} workflow, {invalid} no id)", {
				n: _.value,
				workflow: h.value,
				invalid: g.value
			}) : h.value > 0 ? I("toast.bulkTagsSkippedWorkflow", ", {n} skipped (workflow)", { n: h.value }) : I("toast.bulkTagsSkippedInvalidId", ", {n} skipped (no id)", { n: g.value });
		}
		function E() {
			return h.value > 0 && g.value > 0 ? I("toast.bulkTagsSkippedOnlyMixed", "{n} asset(s) skipped ({workflow} workflow, {invalid} no id)", {
				n: _.value,
				workflow: h.value,
				invalid: g.value
			}) : h.value > 0 ? I("toast.bulkTagsSkippedOnlyWorkflow", "{n} workflow asset(s) skipped", { n: h.value }) : I("toast.bulkTagsSkippedOnlyInvalidId", "{n} asset(s) without id skipped", { n: g.value });
		}
		async function D(e, t) {
			if (a.value || o.value) return;
			let n = m.value.map((e) => Number(e.id));
			if (!n.length) return;
			let r = w(n, fS);
			r.length > 1 && j(I("toast.bulkTagsProgress", "Updating tags on {n} assets...", { n: n.length }), "info", 2500), a.value = !0;
			let i = 0, c = 0, l = "";
			try {
				for (let n of r) {
					let r = await s(n, {
						add: e,
						remove: t
					});
					if (!r?.ok) {
						c += n.length, l = String(r?.error || "");
						continue;
					}
					let a = r.data || {};
					c += Array.isArray(a.failed) ? a.failed.length : 0;
					let o = a.tags || {}, d = new Map(y.value);
					for (let [e, t] of Object.entries(o)) d.set(String(e), u(t));
					for (let e of Array.isArray(a.updated_ids) ? a.updated_ids : []) {
						i += 1;
						let t = String(e), n = d.get(t) || [];
						Tt(Pt, {
							assetId: t,
							tags: n
						}, { warnPrefix: "[BulkTagsEditor]" });
						let r = m.value.find((e) => String(e?.id || "") === t);
						r && (r.tags = [...n]);
					}
					x(d);
				}
			} finally {
				a.value = !1;
			}
			if (i > 0) {
				let e = I("toast.bulkTagsUpdated", "Tags updated on {n} asset(s)", { n: i });
				c > 0 && (e += I("toast.bulkTagsUpdatedWithFailed", ", {n} failed", { n: c })), _.value > 0 && (e += T()), j(e, c > 0 ? "warning" : "success", 2500);
			} else c > 0 ? j(l || I("toast.bulkTagsFailed", "Bulk tag update failed"), "error") : _.value > 0 && j(E(), "info", 2500);
		}
		function O(e) {
			let t = String(e ?? "").trim();
			if (!t || t.length > dS) return null;
			for (let e = 0; e < t.length; e += 1) {
				let n = t.charCodeAt(e);
				if (n <= 31 || n === 127) return null;
			}
			return t;
		}
		function k(e) {
			let t = b.value.find((t) => l(t.tag) === l(e));
			return t && t.count >= v.value ? !1 : !t && b.value.length >= uS ? (j(I("toast.maxTagsReached", "Maximum number of tags reached"), "warning"), !1) : (D([e], []), !0);
		}
		function A(e) {
			D([], [String(e)]);
		}
		function M(e) {
			a.value || o.value || e.count >= v.value || D([e.tag], []);
		}
		function N(e) {
			if (e.key !== "Enter") return;
			e.preventDefault();
			let t = i.value.trim();
			if (!t) return;
			let n = O(t);
			n ? k(n) && (i.value = "") : j(I("toast.bulkTagsInvalidTag", "Tag not added (empty, too long, or invalid characters)"), "warning");
		}
		return (e, t) => {
			let n = Qn("MButton"), s = Qn("MInputText");
			return q(), Y("div", {
				class: X(["mjr-tags-editor mjr-bulk-tags-editor", { "is-disabled": a.value || o.value }]),
				"aria-busy": a.value || o.value
			}, [
				H("div", aS, J(Z(I)("tags.bulkTitle", "Tags across {n} assets", { n: v.value })), 1),
				H("div", {
					class: "mjr-tags-display",
					role: "list",
					"aria-label": Z(I)("tags.label", "Tags")
				}, [b.value.length === 0 ? (q(), Y("span", sS, J(Z(I)("msg.noTagsYet", "No tags yet...")), 1)) : (q(!0), Y(V, { key: 1 }, $n(b.value, (e) => (q(), Y("div", {
					key: e.tag,
					class: X(["mjr-tag-chip", { "is-partial": e.count < v.value }]),
					role: "listitem",
					title: e.count < v.value ? Z(I)("tags.bulkAddMissing", "Add to all assets") : "",
					onClick: (t) => M(e)
				}, [pr(J(e.tag) + " (" + J(e.count) + "/" + J(v.value) + ") ", 1), U(n, {
					type: "button",
					class: "mjr-tag-chip-remove",
					severity: "secondary",
					text: "",
					rounded: "",
					"aria-label": Z(I)("tags.remove", "Remove tag"),
					disabled: a.value || o.value,
					onClick: rr((t) => A(e.tag), ["stop"])
				}, {
					default: G(() => [...t[1] ||= [pr(" x ", -1)]]),
					_: 1
				}, 8, [
					"aria-label",
					"disabled",
					"onClick"
				])], 10, cS))), 128))], 8, oS),
				H("div", lS, [U(s, {
					ref_key: "inputRef",
					ref: r,
					modelValue: i.value,
					"onUpdate:modelValue": t[0] ||= (e) => i.value = e,
					type: "text",
					class: "mjr-tag-input",
					placeholder: Z(I)("tags.bulkAddPlaceholder", "Add tag to all..."),
					disabled: a.value || o.value,
					"aria-label": Z(I)("tags.addLabel", "Add tag"),
					onKeydown: N
				}, null, 8, [
					"modelValue",
					"placeholder",
					"disabled",
					"aria-label"
				])])
			], 10, iS);
		};
	}
}), hS = {
	key: 0,
	class: "mjr-context-menu-separator"
}, gS = { class: "mjr-context-menu-item-left" }, _S = { class: "mjr-context-menu-item-right" }, vS = {
	key: 0,
	class: "mjr-context-menu-hint"
}, yS = {
	key: 1,
	class: "mjr-context-menu-submenu-arrow"
}, bS = {
	key: 0,
	class: "mjr-context-menu-separator"
}, xS = { class: "mjr-context-menu-item-left" }, SS = {
	key: 0,
	class: "mjr-context-menu-hint"
}, CS = /* @__PURE__ */ tr({
	__name: "GridContextMenu",
	setup(e) {
		let t = Q(null), n = Q(null), r = Q(null), i = null, a = null, o = K(() => l(un.main, 10031)), s = K(() => l(un.submenu, 10032)), c = K(() => l(un.tags, 10033));
		function l(e, t) {
			return {
				position: "fixed",
				left: `${Math.round(Number(e?.x) || 0)}px`,
				top: `${Math.round(Number(e?.y) || 0)}px`,
				display: "block",
				zIndex: String(t)
			};
		}
		function u() {
			i &&= (clearTimeout(i), null);
		}
		function d() {
			u(), i = setTimeout(() => {
				rn();
			}, 180);
		}
		function f(e, t) {
			if (!e?.open || !t) return;
			let n = t.getBoundingClientRect(), r = Number(window.innerWidth || 0), i = Number(window.innerHeight || 0), a = Number(e.x) || 0, o = Number(e.y) || 0;
			a + n.width > r && (a = Math.max(8, r - n.width - 10)), o + n.height > i && (o = Math.max(8, i - n.height - 10)), a < 8 && (a = 8), o < 8 && (o = 8), e.x = a, e.y = o;
		}
		async function p(e, t) {
			await qn(), f(e, t?.value || null);
		}
		function m(e) {
			try {
				e?.value?.querySelector?.(".mjr-context-menu-item:not([aria-disabled=\"true\"])")?.focus?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function h(e, t) {
			if (!Array.isArray(e?.submenu) || !e.submenu.length) {
				rn();
				return;
			}
			u();
			let n = (t?.currentTarget)?.getBoundingClientRect?.();
			mn({
				x: Math.round((n?.right || un.main.x || 0) + 6),
				y: Math.round((n?.top || un.main.y || 0) - 4),
				items: e.submenu,
				title: e.label || ""
			});
		}
		async function g(e, t, n = "main") {
			if (e && e.type === "item" && !e.disabled) {
				if (Array.isArray(e.submenu) && e.submenu.length) h(e, t);
				else try {
					await e.action?.();
				} catch (e) {
					console.error("[GridContextMenu.vue] Action failed:", e);
				} finally {
					e.closeOnSelect === !1 ? n === "submenu" && rn() : en();
				}
			}
		}
		function _(e, t) {
			Array.isArray(e?.submenu) && e.submenu.length ? h(e, t) : rn();
		}
		function v(e) {
			Array.isArray(e?.submenu) && e.submenu.length && d();
		}
		function y() {
			u();
		}
		function b() {
			d();
		}
		function x(e) {
			let i = e?.target;
			t.value?.contains?.(i) || n.value?.contains?.(i) || r.value?.contains?.(i) || en();
		}
		function S(e) {
			e?.key === "Escape" && en();
		}
		function C() {
			en();
		}
		function w(e) {
			let t = e?.detail;
			String(t?.source || "") !== "grid" && en();
		}
		function T(e) {
			let t = un.tags.asset;
			t && (t.tags = Array.isArray(e) ? [...e] : []);
		}
		function E(e) {
			let t = Array.isArray(e?.tags) ? e.tags : [];
			try {
				un.tags.onChanged?.(t);
			} catch (e) {
				console.debug?.(e);
			}
		}
		return or(() => un.main.open, async (e) => {
			e && (await p(un.main, t), m(t));
		}), or(() => un.submenu.open, async (e) => {
			e && (await p(un.submenu, n), m(n));
		}), or(() => un.tags.open, async (e) => {
			e && await p(un.tags, r);
		}), Zn(() => {
			a = new AbortController();
			let e = {
				capture: !0,
				passive: !0,
				signal: a.signal
			};
			window.addEventListener("pointerdown", x, e), window.addEventListener("keydown", S, {
				capture: !0,
				signal: a.signal
			}), window.addEventListener("scroll", C, e), window.addEventListener("wheel", C, e), window.addEventListener("resize", C, {
				passive: !0,
				signal: a.signal
			}), window.addEventListener("mjr-close-all-menus", w, { signal: a.signal });
		}), ir(() => {
			u();
			try {
				a?.abort();
			} catch (e) {
				console.debug?.(e);
			}
			a = null, en();
		}), (e, i) => {
			let a = Qn("MButton");
			return q(), Jn(yr, { to: "body" }, [
				Z(un).main.open ? (q(), Y("div", {
					key: 0,
					ref_key: "mainMenuRef",
					ref: t,
					class: "mjr-grid-context-menu mjr-context-menu",
					style: fr(o.value),
					role: "menu",
					"aria-label": "Grid context menu"
				}, [(q(!0), Y(V, null, $n(Z(un).main.items, (e) => (q(), Y(V, { key: e.id }, [e.type === "separator" ? (q(), Y("div", hS)) : (q(), Jn(a, {
					key: 1,
					type: "button",
					class: X(["mjr-context-menu-item", {
						"is-disabled": e.disabled,
						"has-submenu": Array.isArray(e.submenu) && e.submenu.length,
						"is-tone-graph-map": e.tone === "graph-map",
						"is-tone-rename": e.tone === "rename",
						"is-tone-delete": e.tone === "delete",
						"is-tone-floating-viewer": e.tone === "floating-viewer"
					}]),
					severity: "secondary",
					text: "",
					role: "menuitem",
					"aria-disabled": e.disabled ? "true" : "false",
					tabindex: e.disabled ? -1 : 0,
					onClick: (t) => g(e, t),
					onMouseenter: (t) => _(e, t),
					onMouseleave: (t) => v(e)
				}, {
					default: G(() => [H("span", gS, [e.iconClass ? (q(), Y("i", {
						key: 0,
						class: X(e.iconClass)
					}, null, 2)) : W("", !0), H("span", null, J(e.label), 1)]), H("span", _S, [e.rightHint ? (q(), Y("span", vS, J(e.rightHint), 1)) : W("", !0), Array.isArray(e.submenu) && e.submenu.length ? (q(), Y("span", yS, " > ")) : W("", !0)])]),
					_: 2
				}, 1032, [
					"class",
					"aria-disabled",
					"tabindex",
					"onClick",
					"onMouseenter",
					"onMouseleave"
				]))], 64))), 128))], 4)) : W("", !0),
				Z(un).submenu.open ? (q(), Y("div", {
					key: 1,
					ref_key: "submenuRef",
					ref: n,
					class: "mjr-grid-rating-submenu mjr-context-menu",
					style: fr(s.value),
					role: "menu",
					"aria-label": "Grid context submenu",
					onMouseenter: y,
					onMouseleave: b
				}, [(q(!0), Y(V, null, $n(Z(un).submenu.items, (e) => (q(), Y(V, { key: e.id }, [e.type === "separator" ? (q(), Y("div", bS)) : (q(), Jn(a, {
					key: 1,
					type: "button",
					class: X(["mjr-context-menu-item", {
						"is-disabled": e.disabled,
						"is-tone-graph-map": e.tone === "graph-map",
						"is-tone-rename": e.tone === "rename",
						"is-tone-delete": e.tone === "delete",
						"is-tone-floating-viewer": e.tone === "floating-viewer"
					}]),
					severity: "secondary",
					text: "",
					role: "menuitem",
					"aria-disabled": e.disabled ? "true" : "false",
					tabindex: e.disabled ? -1 : 0,
					onClick: (t) => g(e, t, "submenu")
				}, {
					default: G(() => [H("span", xS, [e.iconClass ? (q(), Y("i", {
						key: 0,
						class: X(e.iconClass)
					}, null, 2)) : W("", !0), H("span", null, J(e.label), 1)]), e.rightHint ? (q(), Y("span", SS, J(e.rightHint), 1)) : W("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-disabled",
					"tabindex",
					"onClick"
				]))], 64))), 128))], 36)) : W("", !0),
				Z(un).tags.open && Z(un).tags.assets ? (q(), Y("div", {
					key: 2,
					ref_key: "tagsPopoverRef",
					ref: r,
					class: "mjr-grid-popover",
					style: fr(c.value)
				}, [U(mS, { assets: Z(un).tags.assets }, null, 8, ["assets"])], 4)) : Z(un).tags.open && Z(un).tags.asset ? (q(), Y("div", {
					key: 3,
					ref_key: "tagsPopoverRef",
					ref: r,
					class: "mjr-grid-popover",
					style: fr(c.value)
				}, [U(zn, {
					asset: Z(un).tags.asset,
					"model-value": Z(un).tags.asset?.tags || [],
					"onUpdate:modelValue": T,
					onTagsChange: E
				}, null, 8, ["asset", "model-value"])], 4)) : W("", !0)
			]);
		};
	}
}), wS = { class: "mjr-workflow-picker-dialog mjr-workflow-info-dialog" }, TS = { class: "mjr-workflow-picker-header" }, ES = { class: "mjr-workflow-picker-title" }, DS = { class: "mjr-workflow-picker-subtitle" }, OS = { class: "mjr-workflow-info-form" }, kS = { class: "is-wide" }, AS = { class: "mjr-workflow-picker-footer" }, jS = /* @__PURE__ */ tr({
	__name: "WorkflowInfoDialog",
	setup(e) {
		let t = hr({
			task: "",
			model_family: "",
			provider: "",
			runs_on: "",
			notes: ""
		}), n = K(() => Sa.workflow || null), r = K(() => String(n.value?.display_name || n.value?.filename || "Workflow"));
		or(() => Sa.open, (e) => {
			if (!e) return;
			let r = n.value || {};
			t.task = String(r.user_task || r.task || ""), t.model_family = String(r.user_model_family || r.model_family || ""), t.provider = String(r.user_provider || r.provider || ""), t.runs_on = String(r.user_runs_on || r.runs_on || ""), t.notes = String(r.notes || "");
		});
		function i() {
			wa();
		}
		async function a() {
			let e = String(n.value?.filepath || "").trim();
			if (!e) {
				j(I("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let r = await T({
				filepath: e,
				...t
			}, { timeoutMs: 2e4 });
			r?.ok ? (j(I("toast.workflowUpdated", "Workflow updated"), "success", 1800), window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-info" } })), i()) : j(r?.error || I("toast.workflowSaveFailed", "Failed to save workflow."), "error");
		}
		return (e, n) => (q(), Jn(yr, { to: "body" }, [Z(Sa).open ? (q(), Y("div", {
			key: 0,
			class: "mjr-workflow-picker-backdrop",
			onClick: rr(i, ["self"])
		}, [H("section", wS, [
			H("header", TS, [H("div", null, [H("div", ES, J(Z(I)("ctx.editWorkflowInfo", "Edit infos")), 1), H("div", DS, J(r.value), 1)]), H("button", {
				type: "button",
				class: "mjr-workflow-picker-close",
				onClick: i
			}, [...n[5] ||= [H("i", { class: "pi pi-times" }, null, -1)]])]),
			H("div", OS, [
				H("label", null, [n[6] ||= H("span", null, "Task", -1), Kn(H("input", {
					"onUpdate:modelValue": n[0] ||= (e) => t.task = e,
					type: "text",
					placeholder: "I2V, I2I, T2V, Image Edit..."
				}, null, 512), [[xr, t.task]])]),
				H("label", null, [n[7] ||= H("span", null, "Model family", -1), Kn(H("input", {
					"onUpdate:modelValue": n[1] ||= (e) => t.model_family = e,
					type: "text",
					placeholder: "Flux, Qwen, Wan..."
				}, null, 512), [[xr, t.model_family]])]),
				H("label", null, [n[8] ||= H("span", null, "Provider", -1), Kn(H("input", {
					"onUpdate:modelValue": n[2] ||= (e) => t.provider = e,
					type: "text",
					placeholder: "Google, ByteDance, local..."
				}, null, 512), [[xr, t.provider]])]),
				H("label", null, [n[10] ||= H("span", null, "Runs on", -1), Kn(H("select", { "onUpdate:modelValue": n[3] ||= (e) => t.runs_on = e }, [...n[9] ||= [
					H("option", { value: "" }, "Auto", -1),
					H("option", { value: "local" }, "local", -1),
					H("option", { value: "api" }, "api", -1),
					H("option", { value: "cloud" }, "cloud", -1)
				]], 512), [[vr, t.runs_on]])]),
				H("label", kS, [n[11] ||= H("span", null, "Notes", -1), Kn(H("textarea", {
					"onUpdate:modelValue": n[4] ||= (e) => t.notes = e,
					rows: "5",
					placeholder: "Notes displayed on workflow hover"
				}, null, 512), [[xr, t.notes]])])
			]),
			H("footer", AS, [H("button", {
				type: "button",
				class: "mjr-workflow-picker-secondary",
				onClick: i
			}, J(Z(I)("btn.cancel", "Cancel")), 1), H("button", {
				type: "button",
				class: "mjr-workflow-picker-primary",
				onClick: a
			}, J(Z(I)("btn.apply", "Apply")), 1)])
		])])) : W("", !0)]));
	}
}), MS = { class: "mjr-workflow-picker-header" }, NS = { class: "mjr-workflow-picker-title" }, PS = {
	key: 0,
	class: "mjr-workflow-picker-source"
}, FS = { class: "mjr-workflow-picker-toolbar" }, IS = { class: "mjr-workflow-picker-search" }, LS = ["placeholder"], RS = { value: "" }, zS = ["value"], BS = { value: "" }, VS = ["value"], HS = { value: "" }, US = ["value"], WS = { class: "mjr-workflow-picker-body" }, GS = {
	key: 0,
	class: "mjr-workflow-picker-empty"
}, KS = {
	key: 1,
	class: "mjr-workflow-picker-empty is-error"
}, qS = {
	key: 2,
	class: "mjr-workflow-picker-empty"
}, JS = ["onClick"], YS = { class: "mjr-workflow-picker-thumb" }, XS = ["src", "alt"], ZS = {
	key: 1,
	class: "pi pi-sitemap"
}, QS = { class: "mjr-workflow-picker-card-info" }, $S = ["disabled"], eC = { class: "mjr-workflow-picker-card-info" }, tC = { class: "mjr-workflow-picker-footer" }, nC = ["disabled"], rC = 120, iC = /* @__PURE__ */ tr({
	__name: "WorkflowPickerDialog",
	setup(e) {
		let t = Q(""), n = Q(!1), r = Q(!1), i = Q(""), a = Q([]), o = Q(""), s = Q(0), c = Q(!1), l = 0, u = K(() => yn.sourceAsset || null), d = K(() => yn.workflow || null), f = K(() => String(yn.mode || "") === "asset"), p = K(() => String(u.value?.filename || u.value?.display_name || d.value?.display_name || d.value?.filename || u.value?.filepath || d.value?.filepath || "")), m = K(() => b("task")), h = K(() => b("model_family")), g = K(() => b("runs_on")), _ = Q(""), v = Q(""), y = Q("");
		function b(e) {
			let t = /* @__PURE__ */ new Set();
			for (let n of a.value || []) {
				let r = String(n?.[e] || "").trim();
				r && t.add(r);
			}
			return Array.from(t).sort((e, t) => e.localeCompare(t));
		}
		let x = K(() => {
			let e = t.value.trim().toLowerCase();
			return (a.value || []).filter((t) => !f.value && (_.value && String(t?.task || "") !== _.value || v.value && String(t?.model_family || "") !== v.value || y.value && String(t?.runs_on || "") !== y.value) ? !1 : !e || [
				t?.display_name,
				t?.filename,
				t?.description,
				t?.task,
				t?.model_family,
				t?.provider,
				t?.subfolder,
				t?.kind,
				t?.filepath
			].join(" ").toLowerCase().includes(e));
		}), S = K(() => (a.value || []).find((e) => String(e?.filepath || "") === o.value) || null);
		function C(e) {
			return String(e?.display_name || e?.name || e?.filename || "Workflow");
		}
		function w(e) {
			return f.value ? [e?.kind, e?.mtime ? (/* @__PURE__ */ new Date(Number(e.mtime) * 1e3)).toLocaleString() : ""].map((e) => String(e || "").trim()).filter(Boolean).join(" / ") : [
				e?.task,
				e?.model_family,
				e?.runs_on,
				e?.subfolder
			].map((e) => String(e || "").trim()).filter(Boolean).join(" / ");
		}
		function T(e) {
			return String(e?.thumbnail_url || e?.animated_thumbnail_url || e?.thumb_url || e?.preview_url || e?.graph_map_thumbnail_url || "").trim();
		}
		async function E({ reset: e = !1 } = {}) {
			let t = ++l;
			e && (s.value = 0, c.value = !1);
			let u = e ? 0 : s.value;
			e ? n.value = !0 : r.value = !0, i.value = "";
			try {
				if (f.value) {
					a.value = Array.isArray(yn.items) ? yn.items.filter((e) => String(e?.filepath || "").trim()) : [], !o.value && a.value[0]?.filepath && (o.value = String(a.value[0].filepath));
					return;
				}
				let n = await ve({
					q: "*",
					limit: rC,
					offset: u,
					sort: "mtime"
				}, { timeoutMs: 2e4 });
				if (t !== l) return;
				if (!n?.ok) {
					i.value = String(n?.error || "Failed to load workflows"), e && (a.value = []);
					return;
				}
				let r = (Array.isArray(n?.data?.assets) ? n.data.assets : Array.isArray(n?.data) ? n.data : []).filter((e) => String(e?.filepath || "").trim());
				a.value = e ? r : [...a.value, ...r], s.value = u + r.length, c.value = r.length >= rC, !o.value && a.value[0]?.filepath && (o.value = String(a.value[0].filepath));
			} catch (e) {
				t === l && (i.value = String(e?.message || e || "Failed to load workflows"), a.value = []);
			} finally {
				t === l && (n.value = !1, r.value = !1);
			}
		}
		async function D() {
			return E({ reset: !0 });
		}
		async function O() {
			if (!(n.value || r.value || !c.value)) return E({ reset: !1 });
		}
		function k() {
			S.value && Mn(S.value);
		}
		function A() {
			Mn(null);
		}
		function j(e) {
			e.key === "Escape" && (e.preventDefault(), A());
		}
		return or(() => yn.open, (e) => {
			if (e) {
				o.value = "", s.value = 0, c.value = !1, t.value = "", _.value = "", v.value = "", y.value = "", D();
				try {
					window.addEventListener("keydown", j);
				} catch {}
			} else try {
				window.removeEventListener("keydown", j);
			} catch {}
		}), ar(() => {
			try {
				window.removeEventListener("keydown", j);
			} catch {}
		}), (e, a) => (q(), Jn(yr, { to: "body" }, [Z(yn).open ? (q(), Y("div", {
			key: 0,
			class: "mjr-workflow-picker-backdrop",
			onMousedown: rr(A, ["self"])
		}, [H("section", {
			class: X(["mjr-workflow-picker-dialog", { "is-asset-mode": f.value }]),
			role: "dialog",
			"aria-modal": "true"
		}, [
			H("header", MS, [H("div", NS, [a[4] ||= H("i", { class: "pi pi-sitemap" }, null, -1), H("span", null, J(Z(yn).title), 1)]), H("button", {
				class: "mjr-workflow-picker-icon-btn",
				type: "button",
				onClick: A
			}, [...a[5] ||= [H("i", { class: "pi pi-times" }, null, -1)]])]),
			p.value ? (q(), Y("div", PS, [H("span", null, J(f.value ? Z(I)("tab.workflow", "Workflow") : Z(I)("dialog.workflowThumbnailSource", "Source")), 1), H("strong", null, J(p.value), 1)])) : W("", !0),
			H("div", FS, [
				H("label", IS, [a[6] ||= H("i", { class: "pi pi-search" }, null, -1), Kn(H("input", {
					"onUpdate:modelValue": a[0] ||= (e) => t.value = e,
					type: "search",
					placeholder: Z(I)("search.workflows", "Search workflows...")
				}, null, 8, LS), [[xr, t.value]])]),
				f.value ? W("", !0) : Kn((q(), Y("select", {
					key: 0,
					"onUpdate:modelValue": a[1] ||= (e) => _.value = e
				}, [H("option", RS, J(Z(I)("filter.task", "Task")), 1), (q(!0), Y(V, null, $n(m.value, (e) => (q(), Y("option", {
					key: e,
					value: e
				}, J(e), 9, zS))), 128))], 512)), [[vr, _.value]]),
				f.value ? W("", !0) : Kn((q(), Y("select", {
					key: 1,
					"onUpdate:modelValue": a[2] ||= (e) => v.value = e
				}, [H("option", BS, J(Z(I)("filter.model", "Model")), 1), (q(!0), Y(V, null, $n(h.value, (e) => (q(), Y("option", {
					key: e,
					value: e
				}, J(e), 9, VS))), 128))], 512)), [[vr, v.value]]),
				f.value ? W("", !0) : Kn((q(), Y("select", {
					key: 2,
					"onUpdate:modelValue": a[3] ||= (e) => y.value = e
				}, [H("option", HS, J(Z(I)("filter.runsOn", "Runs on")), 1), (q(!0), Y(V, null, $n(g.value, (e) => (q(), Y("option", {
					key: e,
					value: e
				}, J(e), 9, US))), 128))], 512)), [[vr, y.value]])
			]),
			H("div", WS, [n.value ? (q(), Y("div", GS, J(Z(I)("status.loading", "Loading...")), 1)) : i.value ? (q(), Y("div", KS, J(i.value), 1)) : x.value.length ? (q(), Y(V, { key: 3 }, [(q(!0), Y(V, null, $n(x.value, (e) => (q(), Y("button", {
				key: e.filepath,
				type: "button",
				class: X(["mjr-workflow-picker-card", { "is-selected": o.value === String(e.filepath || "") }]),
				onClick: (t) => o.value = String(e.filepath || ""),
				onDblclick: k
			}, [H("div", YS, [T(e) ? (q(), Y("img", {
				key: 0,
				src: T(e),
				alt: C(e),
				loading: "lazy"
			}, null, 8, XS)) : (q(), Y("i", ZS))]), H("div", QS, [
				H("strong", null, J(C(e)), 1),
				H("span", null, J(w(e)), 1),
				H("small", null, J(e.filename), 1)
			])], 42, JS))), 128)), !f.value && c.value ? (q(), Y("button", {
				key: 0,
				type: "button",
				class: "mjr-workflow-picker-card mjr-workflow-picker-load-more",
				disabled: r.value,
				onClick: O
			}, [a[7] ||= H("div", { class: "mjr-workflow-picker-thumb" }, [H("i", { class: "pi pi-angle-down" })], -1), H("div", eC, [
				H("strong", null, J(r.value ? Z(I)("status.loading", "Loading...") : Z(I)("action.loadMore", "Load more")), 1),
				H("span", null, J(Z(I)("tab.workflow", "Workflow")), 1),
				H("small", null, J(s.value) + " loaded", 1)
			])], 8, $S)) : W("", !0)], 64)) : (q(), Y("div", qS, J(Z(I)("toast.noWorkflowsFound", "No workflows found.")), 1))]),
			H("footer", tC, [H("button", {
				type: "button",
				class: "mjr-workflow-picker-btn",
				onClick: A
			}, J(Z(I)("action.cancel", "Cancel")), 1), H("button", {
				type: "button",
				class: "mjr-workflow-picker-btn is-primary",
				disabled: !S.value,
				onClick: k
			}, J(Z(I)("action.apply", "Apply")), 9, nC)])
		], 2)], 32)) : W("", !0)]));
	}
}), aC = { class: "mjr-workflow-picker-dialog mjr-workflow-info-dialog" }, oC = { class: "mjr-workflow-picker-header" }, sC = { class: "mjr-workflow-picker-title" }, cC = { class: "mjr-workflow-picker-subtitle" }, lC = { class: "mjr-workflow-info-form" }, uC = { class: "is-wide" }, dC = { class: "is-wide" }, fC = { class: "mjr-workflow-picker-footer" }, pC = /* @__PURE__ */ tr({
	__name: "WorkflowSaveInfoDialog",
	setup(e) {
		let t = hr({
			name: "",
			task: "",
			model_family: "",
			provider: "",
			runs_on: "",
			notes: ""
		}), n = K(() => vv.initial || {}), r = K(() => I("dialog.saveWorkflowWithInfo", "Save workflow")), i = K(() => I("dialog.workflowInfoAutoFallback", "Leave fields empty to use automatic workflow detection."));
		or(() => vv.open, (e) => {
			if (!e) return;
			let r = n.value || {};
			t.name = String(r.name || r.workflow?.name || r.workflow?.title || "workflow").trim(), t.task = String(r.task || ""), t.model_family = String(r.model_family || ""), t.provider = String(r.provider || ""), t.runs_on = String(r.runs_on || ""), t.notes = String(r.notes || "");
		});
		function a() {
			bv(null);
		}
		function o() {
			let e = String(t.name || "").trim();
			e && bv({
				name: e,
				task: String(t.task || "").trim(),
				model_family: String(t.model_family || "").trim(),
				provider: String(t.provider || "").trim(),
				runs_on: String(t.runs_on || "").trim(),
				notes: String(t.notes || "").trim()
			});
		}
		return (e, n) => {
			let s = Qn("MButton"), c = Qn("MInputText"), l = Qn("MSelect"), u = Qn("MTextarea");
			return q(), Jn(yr, { to: "body" }, [Z(vv).open ? (q(), Y("div", {
				key: 0,
				class: "mjr-workflow-picker-backdrop",
				onClick: rr(a, ["self"])
			}, [H("section", aC, [
				H("header", oC, [H("div", null, [H("div", sC, J(r.value), 1), H("div", cC, J(i.value), 1)]), U(s, {
					type: "button",
					class: "mjr-workflow-picker-close",
					onClick: a
				}, {
					default: G(() => [...n[6] ||= [H("i", { class: "pi pi-times" }, null, -1)]]),
					_: 1
				})]),
				H("div", lC, [
					H("label", uC, [H("span", null, J(Z(I)("dialog.workflowSaveName", "Workflow name")), 1), U(c, {
						modelValue: t.name,
						"onUpdate:modelValue": n[0] ||= (e) => t.name = e,
						type: "text",
						placeholder: "workflow",
						onKeydown: br(rr(o, ["prevent"]), ["enter"])
					}, null, 8, ["modelValue", "onKeydown"])]),
					H("label", null, [n[7] ||= H("span", null, "Task", -1), U(c, {
						modelValue: t.task,
						"onUpdate:modelValue": n[1] ||= (e) => t.task = e,
						type: "text",
						placeholder: "Auto"
					}, null, 8, ["modelValue"])]),
					H("label", null, [n[8] ||= H("span", null, "Model family", -1), U(c, {
						modelValue: t.model_family,
						"onUpdate:modelValue": n[2] ||= (e) => t.model_family = e,
						type: "text",
						placeholder: "Auto"
					}, null, 8, ["modelValue"])]),
					H("label", null, [n[9] ||= H("span", null, "Provider", -1), U(c, {
						modelValue: t.provider,
						"onUpdate:modelValue": n[3] ||= (e) => t.provider = e,
						type: "text",
						placeholder: "Auto"
					}, null, 8, ["modelValue"])]),
					H("label", null, [n[10] ||= H("span", null, "Runs on", -1), U(l, {
						modelValue: t.runs_on,
						"onUpdate:modelValue": n[4] ||= (e) => t.runs_on = e,
						options: [
							{
								label: "Auto",
								value: ""
							},
							{
								label: "local",
								value: "local"
							},
							{
								label: "api",
								value: "api"
							},
							{
								label: "cloud",
								value: "cloud"
							}
						],
						"option-label": "label",
						"option-value": "value",
						placeholder: "Auto"
					}, null, 8, ["modelValue"])]),
					H("label", dC, [n[11] ||= H("span", null, "Notes", -1), U(u, {
						modelValue: t.notes,
						"onUpdate:modelValue": n[5] ||= (e) => t.notes = e,
						rows: "5",
						placeholder: "Notes displayed on workflow hover"
					}, null, 8, ["modelValue"])])
				]),
				H("footer", fC, [U(s, {
					type: "button",
					class: "mjr-workflow-picker-secondary",
					onClick: a
				}, {
					default: G(() => [pr(J(Z(I)("btn.cancel", "Cancel")), 1)]),
					_: 1
				}), U(s, {
					type: "button",
					class: "mjr-workflow-picker-primary",
					disabled: !String(t.name || "").trim(),
					onClick: o
				}, {
					default: G(() => [pr(J(Z(I)("btn.save", "Save")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])])) : W("", !0)]);
		};
	}
}), mC = /* @__PURE__ */ tr({
	__name: "ContextMenuPortal",
	setup(e) {
		let t = Q(""), n = K(() => Gn(t.value));
		return Zn(() => {
			t.value = Zt();
		}), ir(() => {
			pn(t.value), t.value = "";
		}), (e, t) => n.value ? (q(), Y(V, { key: 0 }, [
			U(CS),
			U(rS),
			U(iC),
			U(jS),
			U(pC)
		], 64)) : W("", !0);
	}
}), hC = {
	class: "mjr-sidebar-content",
	style: {
		flex: "1",
		"overflow-y": "auto",
		padding: "10px 12px",
		display: "flex",
		"flex-direction": "column",
		gap: "16px"
	}
}, gC = {
	class: "mjr-sidebar-rating-tags",
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "10px"
	}
}, _C = { style: {
	display: "flex",
	"align-items": "center",
	gap: "8px"
} }, vC = { style: {
	"font-size": "0.8em",
	opacity: "0.6",
	"min-width": "44px"
} }, yC = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "4px"
} }, bC = { style: {
	"font-size": "0.8em",
	opacity: "0.6"
} }, xC = /* @__PURE__ */ tr({
	__name: "AssetSidebarContent",
	props: {
		asset: {},
		onUpdate: { type: [Function, null] },
		sidebar: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = K(() => String(n.asset?.kind || "").toLowerCase() === "folder"), a = K(() => {
			let e = String(n.asset?.kind || "").toLowerCase(), t = String(n.asset?.source || n.asset?.scope || "").toLowerCase(), r = String(n.asset?.filepath || n.asset?.path || "").toLowerCase();
			return e === "workflow" || t === "workflow" || r.endsWith(".json");
		}), o = K(() => Number(n.asset?.rating) || 0), s = K(() => n.asset?.tags || []), c = K(() => {
			try {
				return !!(Mt()?.sidebar?.showPreviewThumb ?? !0);
			} catch {
				return !0;
			}
		});
		function l() {
			if (n.sidebar) try {
				Xh(n.sidebar);
			} catch (e) {
				console.debug?.(e);
			}
			else r("close");
		}
		let u = Q(!1), d = K(() => String(n.asset?.filepath || n.asset?.path || n.asset?.file_info?.filepath || "").trim());
		async function f() {
			if (!u.value && d.value) {
				u.value = !0;
				try {
					j(I("toast.collectingFiles", "Collecting files..."), "info", 2500);
					let e = await v(d.value);
					if (!e?.ok) {
						j(e?.error || I("toast.collectFilesFailed", "Collect files failed"), "error");
						return;
					}
					let t = e?.data || {}, n = Array.isArray(t.missing) ? t.missing.length : 0, r = t.fallback_used ? I("toast.collectFallbackDir", "output folder (source folder not writable)") : I("toast.collectSameDir", "asset folder"), i = I("toast.collectedFiles", "Collected {name} in {where}", {
						name: String(t.zip_name || "zip"),
						where: r
					});
					n > 0 && (i += ` \u2014 ${n} ${I("toast.collectMissingInputs", "input(s) missing")}`), j(i, n > 0 ? "warning" : "success", 6e3);
				} catch (e) {
					console.debug?.(e), j(I("toast.collectFilesFailed", "Collect files failed"), "error");
				} finally {
					u.value = !1;
				}
			}
		}
		return (t, n) => {
			let r = Qn("MButton");
			return q(), Y(V, null, [
				U(jx, {
					asset: e.asset,
					onClose: l
				}, null, 8, ["asset"]),
				H("div", hC, [i.value ? (q(), Jn(Jx, {
					key: 0,
					asset: e.asset
				}, null, 8, ["asset"])) : (q(), Y(V, { key: 1 }, [a.value ? W("", !0) : (q(), Y(V, { key: 0 }, [
					U(Hx, {
						asset: e.asset,
						"show-preview-thumb": c.value
					}, null, 8, ["asset", "show-preview-thumb"]),
					H("div", gC, [H("div", _C, [H("span", vC, J(Z(I)("sidebar.rating", "Rating")), 1), U(Nn, {
						asset: e.asset,
						"model-value": o.value,
						size: 60
					}, null, 8, ["asset", "model-value"])]), H("div", yC, [H("span", bC, J(Z(I)("sidebar.tags", "Tags")), 1), U(zn, {
						asset: e.asset,
						"model-value": s.value
					}, null, 8, ["asset", "model-value"])])]),
					U(bn, { asset: e.asset }, null, 8, ["asset"]),
					d.value ? (q(), Jn(r, {
						key: 0,
						type: "button",
						class: "mjr-btn mjr-sidebar-collect-btn",
						severity: "secondary",
						disabled: u.value,
						title: Z(I)("sidebar.collectFilesTooltip", "Create a ZIP next to this asset with the workflow JSON, its media inputs and a manifest"),
						style: {
							display: "flex",
							"align-items": "center",
							"justify-content": "center",
							gap: "6px",
							width: "100%"
						},
						onClick: f
					}, {
						default: G(() => [H("i", { class: X(u.value ? "pi pi-spin pi-spinner" : "pi pi-box") }, null, 2), H("span", null, J(u.value ? Z(I)("sidebar.collectingFiles", "Collecting...") : Z(I)("sidebar.collectFiles", "Collect files")), 1)]),
						_: 1
					}, 8, ["disabled", "title"])) : W("", !0),
					U(On, { asset: e.asset }, null, 8, ["asset"])
				], 64)), U(Ln, { asset: e.asset }, null, 8, ["asset"])], 64))]),
				U(mC)
			], 64);
		};
	}
}), SC = {
	key: 1,
	class: "mjr-sidebar-placeholder",
	style: {
		flex: "1",
		display: "flex",
		"align-items": "center",
		"justify-content": "center",
		padding: "20px",
		opacity: "0.4",
		"font-size": "0.85em",
		"text-align": "center"
	}
}, CC = /* @__PURE__ */ tr({
	__name: "SidebarSection",
	setup(e, { expose: t }) {
		let n = Q(null), { activeAsset: r, onUpdateCallback: i } = Rh();
		return Zn(() => {
			let e = n.value;
			if (!e) return;
			e.style.flex = "0 0 0px", e.style.width = "0", e.style.maxWidth = "0", e.style.minWidth = "0", e.style.overflow = "hidden", e.style.borderLeft = "none", e.style.borderRight = "none", e._requestSeq = 0, e._currentAsset = null, e._currentFullAsset = null, e._ratingTagsSection = null;
			let t = (t) => {
				let n = e._currentAsset?.id ?? e._currentFullAsset?.id ?? r.value?.id;
				return n == null || t == null ? !1 : String(n) === String(t);
			}, a = (n) => {
				let r = n?.detail || {}, a = r.assetId ?? r.id ?? null, o = Number(r.rating);
				if (t(a) && Number.isFinite(o)) {
					Vh({ rating: o }, i.value);
					try {
						e._currentAsset && (e._currentAsset.rating = o), e._currentFullAsset && (e._currentFullAsset.rating = o);
					} catch (e) {
						console.debug?.(e);
					}
				}
			}, o = (n) => {
				let r = n?.detail || {}, a = r.assetId ?? r.id ?? null, o = Array.isArray(r.tags) ? r.tags : null;
				if (t(a) && o) {
					Vh({ tags: o }, i.value);
					try {
						e._currentAsset && (e._currentAsset.tags = o), e._currentFullAsset && (e._currentFullAsset.tags = o);
					} catch (e) {
						console.debug?.(e);
					}
				}
			}, s = [], c = typeof AbortController < "u" ? new AbortController() : null;
			e._mjrAbortController = c, e.dispose = () => {
				try {
					c?.abort?.();
				} catch (e) {
					console.debug?.(e);
				}
				for (let e of s.splice(0)) try {
					e?.();
				} catch (e) {
					console.debug?.(e);
				}
			}, e._dispose = e.dispose;
			let l = c ? { signal: c.signal } : void 0;
			try {
				window.addEventListener(Ft, a, l), window.addEventListener(Pt, o, l);
			} catch (e) {
				console.debug?.(e);
				try {
					window.addEventListener(Ft, a), window.addEventListener(Pt, o), s.push(() => window.removeEventListener(Ft, a)), s.push(() => window.removeEventListener(Pt, o));
				} catch (e) {
					console.debug?.(e);
				}
			}
		}), ir(() => {
			try {
				n.value?.dispose?.();
			} catch {}
			try {
				n.value?._currentFetchAbortController?.abort?.();
			} catch {}
		}), t({ get sidebar() {
			return n.value;
		} }), (e, t) => (q(), Y("div", {
			ref_key: "sidebarEl",
			ref: n,
			class: "mjr-inline-sidebar",
			"data-position": "right",
			style: {
				display: "flex",
				"flex-direction": "column",
				background: "var(--mjr-surface-1,#262626)",
				transition: "width 140ms ease,max-width 140ms ease,flex-basis 140ms ease,border-color 140ms ease",
				contain: "layout paint style"
			}
		}, [Z(r) ? (q(), Jn(xC, {
			key: 0,
			asset: Z(r),
			"on-update": Z(i),
			sidebar: n.value
		}, null, 8, [
			"asset",
			"on-update",
			"sidebar"
		])) : (q(), Y("div", SC, J(Z(I)("sidebar.placeholderSelectAsset", "Select an asset to view details")), 1))], 512));
	}
}), wC = /* @__PURE__ */ tr({
	__name: "App",
	setup(e) {
		let t = Q(null), n = Q(null), r = Q(null), i = Q(null), a = Q(null), o = Q(null), s = null;
		return Zn(async () => {
			if (!t.value) return;
			let e = {};
			n.value && (e.statusSection = n.value.statusSection, e.statusDot = n.value.statusDot, e.statusText = n.value.statusText, e.capabilitiesSection = n.value.capabilitiesSection), r.value && (e.headerSection = r.value), i.value && (e.summaryBar = i.value.summaryBar, e.updateSummaryBar = i.value.updateSummaryBar, e.folderBreadcrumb = i.value.folderBreadcrumb, e.folderBreadcrumbController = i.value), a.value && (e.browseSection = a.value.browseSection, e.gridWrapper = a.value.gridWrapper, e.gridContainer = a.value.gridContainer, e.onGridContainerReady = (...e) => a.value?.onGridContainerReady?.(...e), e.bindGridHostState = (...e) => a.value?.bindGridHostState?.(...e), e.restoreGridUiState = (...e) => a.value?.restoreGridUiState?.(...e), e.initAssetsQueryController = (...e) => a.value?.initAssetsQueryController?.(...e), e.loadAssets = (e, t = "*", n = {}) => a.value?.loadAssets?.(t, n), e.loadAssetsFromList = (e, t = [], n = {}) => a.value?.loadAssetsFromList?.(t, n), e.prepareGridForScopeSwitch = (e) => a.value?.prepareGridForScopeSwitch?.(), e.refreshGrid = (e) => a.value?.refreshGrid?.(), e.captureAnchor = (e) => a.value?.captureAnchor?.(), e.restoreAnchor = (e, t) => a.value?.restoreAnchor?.(t), e.hydrateGridFromSnapshot = (e, t = {}, n = {}) => a.value?.hydrateGridFromSnapshot?.(t, n), e.upsertAsset = (e, t) => a.value?.upsertAsset?.(t), e.removeAssets = (e, t = [], n = {}) => a.value?.removeAssets?.(t, n), e.disposeGrid = (e) => a.value?.disposeGrid?.()), o.value && (e.sidebar = o.value.sidebar);
			try {
				s = await hv(t.value, {
					useComfyThemeUI: !0,
					external: e
				});
			} catch (e) {
				console.warn("[Majoor] App.vue: mountAssetsManagerPanelRuntime failed", e);
			}
			try {
				sg().validatePersistedCustomRoot?.();
			} catch {}
		}), ir(() => {
			try {
				s?.dispose?.();
			} catch {}
			s = null;
		}), (e, s) => (q(), Y(V, null, [
			U(_v, {
				ref_key: "statusSectionRef",
				ref: n
			}, null, 512),
			U(Qb, {
				ref_key: "headerSectionRef",
				ref: r
			}, null, 512),
			U(gx, {
				ref_key: "summaryBarSectionRef",
				ref: i
			}, null, 512),
			U(Ox, {
				ref_key: "assetsGridRef",
				ref: a
			}, null, 512),
			U(CC, {
				ref_key: "sidebarSectionRef",
				ref: o
			}, null, 512),
			U(mC),
			H("div", {
				ref_key: "containerRef",
				ref: t,
				class: "mjr-vue-root",
				style: {
					height: "100%",
					width: "100%",
					overflow: "hidden",
					"box-sizing": "border-box"
				}
			}, null, 512)
		], 64));
	}
}), TC = /* @__PURE__ */ tr({
	__name: "GeneratedFeedApp",
	setup(e) {
		let t = Q(null), n = null;
		function r(e) {
			if (!e) return;
			let t = [
				e,
				e.parentElement,
				e.parentElement?.parentElement
			];
			for (let e = 0; e < t.length; e += 1) {
				let n = t[e];
				if (n && n instanceof HTMLElement) try {
					n.style.minHeight = "0", e <= 1 && (n.style.height = "100%", n.style.width = "100%", n.style.overflow = "hidden", n.style.display = "flex", n.style.flexDirection = "column");
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		return Zn(() => {
			if (t.value) try {
				r(t.value), n = qf(t.value);
			} catch (e) {
				console.warn("[Majoor] GeneratedFeedApp.vue: createGeneratedFeedHost failed", e);
			}
		}), ir(() => {
			try {
				Jf(n);
			} catch {}
			n = null;
		}), (e, n) => (q(), Y(V, null, [U(mC), H("div", {
			ref_key: "containerRef",
			ref: t,
			class: "mjr-vue-feed-root",
			style: {
				height: "100%",
				width: "100%",
				"min-height": "0",
				overflow: "hidden",
				display: "flex",
				"flex-direction": "column",
				"box-sizing": "border-box"
			}
		}, null, 512)], 64));
	}
}), EC = "data-mjr-topbar-mfv-host", DC = "data-mjr-topbar-mfv-button", OC = "data-mjr-topbar-mfv-slot", kC = "label.floatingViewer", AC = "Viewer", jC = "V", MC = "viewer.mfvTopbarButton", NC = null, PC = null, FC = null, IC = null, LC = null, RC = null, zC = null, BC = null, VC = !1, HC = null, UC = !1, WC = !1;
function GC(e) {
	if (!e) {
		!LC && typeof MutationObserver < "u" && (LC = new MutationObserver(() => {
			KC() && (LC?.disconnect?.(), LC = null, sw());
		}), LC.observe(document.body, {
			childList: !0,
			subtree: !0
		}));
		return;
	}
	try {
		LC?.disconnect?.();
	} catch {}
	if (LC = null, PC !== e) {
		try {
			NC?.disconnect?.();
		} catch {}
		NC = new MutationObserver(() => {
			YC(e) || sw();
		}), NC.observe(e, {
			childList: !0,
			subtree: !0
		}), PC = e;
	}
	let t = e.parentElement;
	if (t && IC !== t) {
		try {
			FC?.disconnect?.();
		} catch {}
		FC = new MutationObserver(() => sw()), FC.observe(t, { childList: !0 }), IC = t;
	}
}
function KC() {
	return typeof document > "u" ? null : document.querySelector(".actionbar-container");
}
function qC(e = KC()) {
	if (typeof document > "u") return;
	let t = document.documentElement?.style;
	if (!t) return;
	if (!e) {
		t.setProperty("--mjr-mfv-top-offset", "60px");
		return;
	}
	let n = e.getBoundingClientRect(), r = Math.max(60, Math.ceil(n.bottom + 12));
	t.setProperty("--mjr-mfv-top-offset", `${r}px`);
}
function JC(e) {
	return e && e.querySelector(".queue-button-group") || null;
}
function YC(e) {
	try {
		let t = e?.querySelector?.(`[${OC}]`), n = JC(e);
		return !t || !n ? !1 : t.parentElement === n.parentElement && t.previousElementSibling === n && !!t.querySelector(`[${EC}]`);
	} catch {
		return !1;
	}
}
function XC(e) {
	if (!e) return null;
	let t = e.querySelector(`[${OC}]`);
	t || (t = document.createElement("div"), t.setAttribute(OC, "1"), t.className = "flex h-full items-center pointer-events-auto", t.style.position = "relative", t.style.zIndex = "10030", t.style.padding = "0 4px");
	let n = JC(e), r = n?.parentElement || e;
	return t.parentElement === r ? n && r && t.previousElementSibling !== n ? r.insertBefore(t, n.nextSibling) : !n && t !== r.lastElementChild && r.appendChild(t) : n && r ? r.insertBefore(t, n.nextSibling) : r.appendChild(t), t;
}
function ZC(e = "pi pi-eye") {
	let t = document.createElement("i");
	return t.className = e, t.setAttribute("aria-hidden", "true"), t;
}
function QC(e = "Viewer") {
	let t = document.createElement("span");
	return t.className = "mjr-topbar-mfv-label", t.textContent = e, t;
}
function $C(e) {
	if (!e) return;
	let t = UC ? I("tooltip.closeMFV", "Close Floating Viewer") : I("tooltip.openMFV", "Open Floating Viewer");
	Bt(e, t, jC, { ariaLabel: t }), e.setAttribute("aria-pressed", UC ? "true" : "false"), e.classList.toggle("primary", UC), e.classList.toggle("mjr-topbar-mfv-active", UC), e.replaceChildren(ZC(UC ? "pi pi-eye-slash" : "pi pi-eye"), QC(I(kC, AC)));
}
function ew() {
	try {
		window.dispatchEvent(new Event(B.MFV_TOGGLE));
	} catch (e) {
		console.debug?.("[Majoor] top bar MFV launch failed", e);
	}
	sw();
}
function tw() {
	let e = document.createElement("button");
	return e.type = "button", e.setAttribute(DC, "1"), e.className = "comfyui-button mjr-topbar-mfv-button", e.style.position = "relative", e.style.zIndex = "10030", e.style.width = "auto", e.style.height = "32px", e.style.minWidth = "32px", e.style.padding = "0 10px", e.style.gap = "6px", e.style.display = "inline-flex", e.style.alignItems = "center", e.style.justifyContent = "center", e.style.whiteSpace = "nowrap", e.addEventListener("click", ew), $C(e), e;
}
function nw() {
	let e = document.createElement("div");
	return e.setAttribute(EC, "1"), e.className = "mjr-topbar-mfv-button-host", e.style.position = "relative", e.appendChild(tw()), e;
}
function rw() {
	if (typeof document > "u" || WC) return;
	let e = !!document.querySelector(".mjr-mfv.is-visible");
	UC !== e && (UC = e);
}
function iw() {
	return z.MFV_TOPBAR_BUTTON !== !1;
}
function aw() {
	try {
		document.querySelector(`[${EC}]`)?.remove?.(), document.querySelector(`[${OC}]`)?.remove?.();
	} catch (e) {
		console.debug?.(e);
	}
}
function ow() {
	let e = KC();
	if (!e) return qC(null), null;
	if (!iw()) return aw(), qC(e), null;
	GC(e), rw();
	let t = XC(e);
	if (!t) return qC(e), null;
	let n = t.querySelector(`[${EC}]`);
	return n ||= nw(), n.parentElement !== t && t.replaceChildren(n), qC(e), $C(n.querySelector(`[${DC}]`)), t;
}
function sw() {
	VC || (VC = !0, HC = window.setTimeout(() => {
		VC = !1, HC = null, ow();
	}, 32));
}
function cw() {
	return typeof window > "u" || typeof document > "u" || !document.body ? !1 : (sw(), RC || (RC = (e) => {
		UC = !!e?.detail?.visible, WC = !0, sw();
	}, window.addEventListener(B.MFV_VISIBILITY_CHANGED, RC)), zC || (zC = () => sw(), window.addEventListener("resize", zC)), BC || (BC = (e) => {
		let t = e?.detail?.key;
		(t === MC || t === "storage") && sw();
	}, window.addEventListener("mjr-settings-changed", BC)), GC(KC()), !0);
}
function lw() {
	try {
		NC?.disconnect?.();
	} catch (e) {
		console.debug?.(e);
	}
	NC = null, PC = null;
	try {
		FC?.disconnect?.();
	} catch (e) {
		console.debug?.(e);
	}
	FC = null, IC = null;
	try {
		LC?.disconnect?.();
	} catch (e) {
		console.debug?.(e);
	}
	LC = null;
	try {
		HC && window.clearTimeout(HC);
	} catch (e) {
		console.debug?.(e);
	}
	HC = null, RC && typeof window < "u" && window.removeEventListener(B.MFV_VISIBILITY_CHANGED, RC), RC = null, zC && typeof window < "u" && window.removeEventListener("resize", zC), zC = null, BC && typeof window < "u" && window.removeEventListener("mjr-settings-changed", BC), BC = null, VC = !1, UC = !1, WC = !1;
	try {
		document.documentElement?.style?.setProperty("--mjr-mfv-top-offset", "60px"), document.querySelector(`[${EC}]`)?.remove?.(), document.querySelector(`[${OC}]`)?.remove?.();
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/runtime/entryUiRegistration.ts
var uw = "mjr-global-runtime-root", dw = "_mjrGlobalRuntimeVueApp", fw = "_mjrSidebarVueApp", pw = "_mjrFeedVueApp", mw = "majoor-generated-feed", hw = null;
function gw() {
	if (typeof document > "u" || !document?.body) return null;
	let e = document.getElementById(uw);
	return e || (e = document.createElement("div"), e.id = uw, e.setAttribute("role", "presentation"), e.style.cssText = "position:fixed;inset:0;overflow:visible;pointer-events:none;z-index:10020;", document.body.appendChild(e), e);
}
function _w() {
	try {
		let e = gw();
		if (!e) return !1;
		let t = !!Sr(e, Am, dw);
		return cw(), t;
	} catch {
		return !1;
	}
}
function vw() {
	try {
		lw();
		let e = document.getElementById(uw);
		if (!e) return;
		Cr(e, dw), e.remove?.();
	} catch {}
}
function yw(e, n) {
	let r = t(e, n);
	if (Ip(), !r) try {
		window.dispatchEvent(new Event(B.OPEN_ASSETS_MANAGER));
	} catch (e) {
		console.debug?.(e);
	}
	return r;
}
function bw() {
	try {
		window.dispatchEvent(new CustomEvent(B.RELOAD_GRID, { detail: { reason: "command" } }));
	} catch (e) {
		console.debug?.(e);
	}
}
function xw(e) {
	let t = ke(e, mw);
	if (!t) try {
		Af();
	} catch (e) {
		console.debug?.(e);
	}
	return t;
}
async function Sw() {
	try {
		let e = await it(L.BROWSE_FOLDER, {});
		if (e?.ok) return String(e?.data?.path || "").trim();
		let t = String(e?.code || "").trim();
		t && t !== "CANCELLED" && j(e?.error || I("toast.nativeFolderBrowserUnavailable", "Native folder browser unavailable. Please enter path manually."), "warning", 3500);
	} catch (e) {
		console.debug?.(e), j(I("toast.nativeFolderBrowserUnavailable", "Native folder browser unavailable. Please enter path manually."), "warning", 3500);
	}
	return "";
}
async function Cw(e, { settingId: t, settingsPathKey: n, save: r, successMessage: i, restartRequired: a = !1 }) {
	let o = await Sw();
	if (!o) return !1;
	let s = await r(o);
	if (!s?.ok) return j(s?.error || I("toast.settingsPathSaveFailed", "Failed to save path"), "error"), !1;
	try {
		let r = Mt();
		r.paths = r.paths || {}, r.paths[n] = o, bt(r), le(e, t, o), window.dispatchEvent(new CustomEvent(B.SETTINGS_CHANGED, { detail: {
			key: `paths.${n}`,
			value: o
		} }));
	} catch (e) {
		console.debug?.(e);
	}
	return j(a ? `${i} ${I("toast.restartComfyUiToApply", "Restart ComfyUI to apply.")}` : i, "success", 2800), !0;
}
function ww(e) {
	return Kw(e).find(Gw) || null;
}
function Tw(e) {
	let t = String(e?.id ?? e?.nodeId ?? e?.node_id ?? "").trim();
	if (!t) return null;
	let n = String(e?.comfyClass || e?.type || e?.constructor?.type || "").trim();
	return {
		source_node_id: t,
		sourceNodeId: t,
		source_node_type: n,
		sourceNodeType: n,
		title: String(e?.title || e?.properties?.title || e?.properties?.name || n || "").trim()
	};
}
async function Ew(e) {
	if (!e) return [];
	try {
		let t = (await import("./chunks/NodeStreamController-CgXvXp6z.mjs")).extractNodeFileData?.(e), n = String(t?.filename || "").trim();
		return n ? [{
			filename: n,
			subfolder: String(t?.subfolder || ""),
			type: String(t?.type || "output"),
			kind: String(t?.kind || "")
		}] : [];
	} catch (e) {
		return console.debug?.(e), [];
	}
}
function Dw(e) {
	try {
		if (typeof window > "u") return;
		window.MajoorAssetsManager = window.MajoorAssetsManager || {}, window.MajoorAssetsManager.pendingNodeContext = e, window.dispatchEvent(new CustomEvent(B.OPEN_NODE_CONTEXT, { detail: e }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function Ow(e, t, n) {
	yw(e, t);
	let r = Tw(n) || {}, i = await Ew(n);
	i.length && (r.files = i);
	let a = String(n?.comfyClass || n?.type || "").toLowerCase();
	return i.length && /load|upload/.test(a) && (delete r.source_node_id, delete r.sourceNodeId), !r.source_node_id && !i.length ? (j(I("toast.nodeContextMissing", "Select an output node first."), "info", 2200), !1) : (Dw(r), !0);
}
async function kw(e) {
	try {
		let t = await Ew(e);
		if (t.length) {
			let { floatingViewerManager: e } = await import("./chunks/floatingViewerManager-CmKW9CHA.mjs").then((e) => e.n);
			if (await e.openAssets({
				assets: t,
				index: 0
			})) return !0;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.dispatchEvent(new Event(B.MFV_OPEN));
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}
function Aw(e, t) {
	let n = hw;
	return n ? (Ow(e, t, n), !0) : (j(I("toast.nodeContextMissing", "Select an output node first."), "info", 2200), !1);
}
function jw(e, { sidebarTabId: t, triggerStartupScan: n }) {
	return [
		{
			id: "mjr.openAssetsManager",
			label: I("manager.title", "Assets Manager"),
			tooltip: I("tooltip.openAssetsManager", "Open Majoor Assets Manager"),
			title: I("tooltip.openAssetsManager", "Open Majoor Assets Manager"),
			description: I("tooltip.openAssetsManager", "Open Majoor Assets Manager"),
			icon: "pi pi-folder-open",
			function: () => yw(e, t)
		},
		{
			id: "mjr.scanAssets",
			label: I("command.scanAssets", "Scan assets"),
			icon: "pi pi-refresh",
			function: () => n()
		},
		{
			id: "mjr.toggleFloatingViewer",
			label: I("command.toggleFloatingViewer", "Toggle floating viewer"),
			icon: "pi pi-images",
			function: () => {
				try {
					window.dispatchEvent(new Event(B.MFV_TOGGLE));
				} catch (e) {
					console.debug?.(e);
				}
			}
		},
		{
			id: "mjr.refreshAssetsGrid",
			label: I("command.refreshAssetsGrid", "Refresh assets grid"),
			icon: "pi pi-sync",
			function: () => bw()
		},
		{
			id: "mjr.openFloatingViewer",
			label: I("command.openFloatingViewer", "Open floating viewer"),
			tooltip: I("tooltip.openFloatingViewer", "Open Majoor floating viewer"),
			title: I("tooltip.openFloatingViewer", "Open Majoor floating viewer"),
			description: I("tooltip.openFloatingViewer", "Open Majoor floating viewer"),
			icon: "pi pi-window-maximize",
			function: () => {
				try {
					window.dispatchEvent(new Event(B.MFV_OPEN));
				} catch (e) {
					console.debug?.(e);
				}
			}
		},
		{
			id: "mjr.openGeneratedFeed",
			label: I("command.openGeneratedFeed", "Open generated feed"),
			tooltip: I("tooltip.openGeneratedFeed", "Open the Majoor generated feed panel"),
			title: I("tooltip.openGeneratedFeed", "Open the Majoor generated feed panel"),
			description: I("tooltip.openGeneratedFeed", "Open the Majoor generated feed panel"),
			icon: "pi pi-list",
			function: () => xw(e)
		},
		{
			id: "mjr.openSettings",
			label: I("command.openSettings", "Open Majoor settings"),
			icon: "pi pi-cog",
			function: () => Ht(e)
		},
		{
			id: "mjr.pickOutputDirectory",
			label: I("command.pickOutputDirectory", "Pick output directory"),
			tooltip: I("tooltip.pickOutputDirectory", "Use the native folder browser to set Majoor's generation output directory"),
			title: I("tooltip.pickOutputDirectory", "Use the native folder browser to set Majoor's generation output directory"),
			description: I("tooltip.pickOutputDirectory", "Use the native folder browser to set Majoor's generation output directory"),
			icon: "pi pi-folder",
			function: () => Cw(e, {
				settingId: "Majoor.Paths.OutputDirectory",
				settingsPathKey: "outputDirectory",
				save: D,
				successMessage: I("toast.outputDirectorySaved", "Output directory saved.")
			})
		},
		{
			id: "mjr.pickIndexDirectory",
			label: I("command.pickIndexDirectory", "Pick index directory"),
			tooltip: I("tooltip.pickIndexDirectory", "Use the native folder browser to set Majoor's index database directory"),
			title: I("tooltip.pickIndexDirectory", "Use the native folder browser to set Majoor's index database directory"),
			description: I("tooltip.pickIndexDirectory", "Use the native folder browser to set Majoor's index database directory"),
			icon: "pi pi-database",
			function: () => Cw(e, {
				settingId: "Majoor.Paths.IndexDirectory",
				settingsPathKey: "indexDirectory",
				save: ie,
				successMessage: I("toast.indexDirectorySaved", "Index directory saved."),
				restartRequired: !0
			})
		},
		{
			id: "mjr.openNodeContext",
			label: I("command.openNodeContext", "Show assets from selected node"),
			tooltip: I("tooltip.openNodeContext", "Show the latest indexed assets produced by this node"),
			title: I("tooltip.openNodeContext", "Show the latest indexed assets produced by this node"),
			description: I("tooltip.openNodeContext", "Show the latest indexed assets produced by this node"),
			icon: "pi pi-sitemap",
			function: () => Aw(e, t)
		},
		{
			id: "mjr.openNodeInFloatingViewer",
			label: I("command.openNodeInFloatingViewer", "Open node media in floating viewer"),
			tooltip: I("tooltip.openNodeInFloatingViewer", "Open this node's media in the Majoor floating viewer"),
			title: I("tooltip.openNodeInFloatingViewer", "Open this node's media in the Majoor floating viewer"),
			description: I("tooltip.openNodeInFloatingViewer", "Open this node's media in the Majoor floating viewer"),
			icon: "pi pi-window-maximize",
			function: () => {
				kw(hw);
			}
		}
	];
}
function Mw() {
	return [{
		combo: {
			alt: !0,
			shift: !0,
			key: "a"
		},
		commandId: "mjr.openAssetsManager"
	}, {
		combo: {
			alt: !0,
			shift: !0,
			key: "v"
		},
		commandId: "mjr.toggleFloatingViewer"
	}];
}
function Nw() {
	return [{
		path: ["Extensions", "Majoor Assets Manager"],
		commands: [
			"mjr.openAssetsManager",
			"mjr.openFloatingViewer",
			"mjr.openGeneratedFeed",
			"mjr.refreshAssetsGrid",
			"mjr.scanAssets",
			"mjr.openSettings",
			"mjr.pickOutputDirectory",
			"mjr.pickIndexDirectory"
		]
	}];
}
function Pw(e, { sidebarTabId: t, triggerStartupScan: n }) {
	return [null, {
		content: "Majoor Assets Manager",
		submenu: { options: [
			{
				content: I("tooltip.openAssetsManager", "Open Majoor Assets Manager"),
				callback: () => yw(e, t)
			},
			{
				content: I("command.openFloatingViewer", "Open floating viewer"),
				callback: () => {
					try {
						window.dispatchEvent(new Event(B.MFV_OPEN));
					} catch (e) {
						console.debug?.(e);
					}
				}
			},
			{
				content: I("command.openGeneratedFeed", "Open generated feed"),
				callback: () => xw(e)
			},
			null,
			{
				content: I("command.refreshAssetsGrid", "Refresh assets grid"),
				callback: () => bw()
			},
			{
				content: I("command.scanAssets", "Scan assets"),
				callback: () => n()
			},
			{
				content: I("command.openSettings", "Open Majoor settings"),
				callback: () => Ht(e)
			}
		] }
	}];
}
function Fw() {
	return [
		{
			label: "Majoor Assets Manager",
			icon: "pi pi-folder"
		},
		{
			label: "v2.5.1",
			icon: "pi pi-tag"
		},
		{
			label: "Docs",
			icon: "pi pi-book",
			url: "https://github.com/MajoorWaldi/ComfyUI-Majoor-AssetsManager/blob/main/user_guide.html"
		}
	];
}
function Iw(e, t) {
	for (let n of jw(e, t)) qe(e, n);
}
function Lw(e) {
	for (let t of Mw()) we(e, t);
}
function Rw(e, { sidebarTabId: t }) {
	Pp({ sidebarTabId: t });
	try {
		Mt()?.integration?.hideNativeAssetsTab && Dt(!0);
	} catch (e) {
		console.debug?.(e);
	}
	return Ve(e, {
		id: t,
		icon: "pi pi-folder",
		title: I("manager.title"),
		label: I("manager.sidebarLabel"),
		tooltip: I("tooltip.sidebarTab"),
		type: "custom",
		render(e) {
			Ip(), ti({ idleOnly: !0 }).catch(() => null), Sr(e, wC, fw), setTimeout(() => {
				let e = zp();
				if (e) try {
					window.dispatchEvent(new CustomEvent(B.RELOAD_GRID, { detail: {
						reason: "pending-generated-assets",
						pending: e
					} }));
				} catch (e) {
					console.debug?.(e);
				}
			}, 0);
		},
		destroy(e) {}
	});
}
function zw() {
	try {
		Ct();
	} catch {}
	try {
		Cr(null, fw);
	} catch {}
	Bw = !1;
	try {
		document.getElementById(Vw)?.remove?.();
	} catch {}
}
var Bw = !1, Vw = "mjr-sidebar-prewarm-host";
function Hw() {
	return {
		id: mw,
		title: I("bottomFeed.title", "Generated Feed"),
		icon: "pi pi-images",
		type: "custom",
		render(e) {
			Sr(e, TC, pw);
		},
		destroy(e) {}
	};
}
function Uw() {
	return [Hw()];
}
function Ww() {
	try {
		Cr(null, pw);
	} catch {}
}
function Gw(e) {
	let t = String(e?.comfyClass || e?.type || e?.constructor?.type || "").trim();
	return t ? /save|load|preview/i.test(t) : !1;
}
function Kw(e) {
	return e ? Array.isArray(e) ? e.filter(Boolean) : e instanceof Set ? Array.from(e).filter(Boolean) : e instanceof Map ? Array.from(e.values()).filter(Boolean) : Array.isArray(e?.items) ? e.items.filter(Boolean) : Array.isArray(e?.nodes) ? e.nodes.filter(Boolean) : [e] : [];
}
function qw(e) {
	return hw = ww(e), hw ? [
		"mjr.openNodeContext",
		"mjr.openAssetsManager",
		"mjr.openNodeInFloatingViewer"
	] : [];
}
function Jw(e, t) {
	return {
		content: e,
		callback: t
	};
}
function Yw(e, t, { sidebarTabId: n }) {
	return Gw(e) ? [
		Jw("View in Assets Manager", () => {
			Ow(t, n, e);
		}),
		Jw("Open in Floating Viewer", () => {
			kw(e);
		}),
		Jw("Index Output", () => {
			try {
				bw(), j(I("toast.rescanningFile", "Rescanning file..."), "info", 1800);
			} catch (e) {
				console.debug?.(e);
			}
		})
	] : [];
}
// ui/features/runtime/entryRuntimeLifecycle.ts
var Xw = "__MJR_ENTRY_RUNTIME__";
function Zw(e, t) {
	if (e) try {
		e._mjrAssetUpdateReloadTimer &&= (clearTimeout(e._mjrAssetUpdateReloadTimer), null), e._mjrExecutedHandler && e.removeEventListener("executed", e._mjrExecutedHandler), e._mjrAssetAddedHandler && e.removeEventListener("mjr-asset-added", e._mjrAssetAddedHandler), e._mjrAssetUpdatedHandler && e.removeEventListener("mjr-asset-updated", e._mjrAssetUpdatedHandler), e._mjrStructuredEventHandler && e.removeEventListener(B.STRUCTURED_EVENT, e._mjrStructuredEventHandler), e._mjrScanCompleteHandler && e.removeEventListener(B.SCAN_COMPLETE, e._mjrScanCompleteHandler), e._mjrAssetsRemovedHandler && e.removeEventListener(B.ASSETS_REMOVED, e._mjrAssetsRemovedHandler), e._mjrScanProgressHandler && e.removeEventListener(B.SCAN_PROGRESS, e._mjrScanProgressHandler), e._mjrAssetIndexingHandler && e.removeEventListener(B.ASSET_INDEXING, e._mjrAssetIndexingHandler), e._mjrAssetIndexedHandler && e.removeEventListener(B.ASSET_INDEXED, e._mjrAssetIndexedHandler), e._mjrExecutionStartHandler && e.removeEventListener("execution_start", e._mjrExecutionStartHandler), e._mjrExecutionEndHandler && (e.removeEventListener("execution_success", e._mjrExecutionEndHandler), e.removeEventListener("execution_error", e._mjrExecutionEndHandler), e.removeEventListener("execution_interrupted", e._mjrExecutionEndHandler)), e._mjrStacksUpdatedHandler && e.removeEventListener("mjr.stacks.updated", e._mjrStacksUpdatedHandler), e._mjrEnrichmentStatusHandler && e.removeEventListener(B.ENRICHMENT_STATUS, e._mjrEnrichmentStatusHandler), e._mjrDbRestoreStatusHandler && e.removeEventListener(B.DB_RESTORE_STATUS, e._mjrDbRestoreStatusHandler), e._mjrRuntimeStatusHandler && (e.removeEventListener("progress", e._mjrRuntimeStatusHandler), e.removeEventListener("status", e._mjrRuntimeStatusHandler), e.removeEventListener(B.RUNTIME_STATUS, e._mjrRuntimeStatusHandler), e.removeEventListener("execution_cached", e._mjrExecutionCachedHandler));
	} catch (e) {
		t?.(e, "entry.removeApiHandlers");
	}
}
function Qw(e, t) {
	try {
		let t = e?.assetsDeletedHandler;
		t && typeof window < "u" && window.removeEventListener(B.ASSETS_DELETED, t);
	} catch (e) {
		t?.(e, "entry.removeRuntimeWindowHandlers");
	}
}
function $w(e, { reportError: t } = {}) {
	if (e && typeof e == "object") {
		try {
			p();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = Array.isArray(e._listenerCleanupFns) ? e._listenerCleanupFns : [];
			for (let e of t) try {
				e?.();
			} catch (e) {
				console.debug?.(e);
			}
			e._listenerCleanupFns = [];
		} catch (e) {
			console.warn("[MJR teardown]", e);
		}
		try {
			let t = Array.isArray(e._cleanupControllers) ? e._cleanupControllers : [];
			for (let e of t) try {
				e?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			e._cleanupControllers = [];
		} catch (e) {
			console.warn("[MJR teardown]", e);
		}
		try {
			Zw(e.api || null, t), Qw(e, t);
		} catch (e) {
			console.warn("[MJR teardown]", e);
		}
	}
}
function eT(e, t, n, r, i = void 0) {
	if (!e || !t?.addEventListener || typeof r != "function") return null;
	let a = i && typeof i == "object" ? { ...i } : i;
	if (typeof AbortController < "u") try {
		let i = new AbortController(), o = a && typeof a == "object" ? {
			...a,
			signal: i.signal
		} : { signal: i.signal };
		return t.addEventListener(n, r, o), e._cleanupControllers = Array.isArray(e._cleanupControllers) ? e._cleanupControllers : [], e._cleanupControllers.push(i), i;
	} catch (e) {
		console.debug?.(e);
	}
	return t.addEventListener(n, r, a), e._listenerCleanupFns = Array.isArray(e._listenerCleanupFns) ? e._listenerCleanupFns : [], e._listenerCleanupFns.push(() => {
		try {
			t.removeEventListener(n, r, a);
		} catch (e) {
			console.debug?.(e);
		}
	}), null;
}
function tT({ cleanupEntryRuntimeFn: e = $w, teardownLiveStreamTracker: t, teardownNodeStream: n, teardownFloatingViewerManager: r, teardownGeneratedFeed: i, teardownAssetsSidebar: a, teardownGlobalRuntime: o, teardownTopBarMfvButton: s, reportError: c }) {
	try {
		if (typeof window < "u") {
			try {
				let t = window[Xw];
				e(t, { reportError: c });
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				t?.(window.__MJR_RUNTIME_APP__);
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				n?.(window.__MJR_RUNTIME_APP__);
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				r?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				a?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				i?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				s?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				o?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			window[Xw] = {
				api: null,
				assetsDeletedHandler: null,
				_cleanupControllers: [],
				_listenerCleanupFns: []
			}, window.__MJR_RUNTIME_APP__ = null;
		}
	} catch (e) {
		console.warn("[MJR teardown]", e);
	}
}
// ui/entry.ts
var nT = null, rT = null, iT = null;
function aT() {
	return iT ||= import("./chunks/floatingViewerManager-CmKW9CHA.mjs").then((e) => e.n), iT;
}
function oT() {
	iT && iT.then((e) => e?.teardownFloatingViewerManager?.()).catch((e) => console.debug?.("[Majoor] MFV teardown skipped", e));
}
var sT = "majoor-assets", cT = "__MJR_EXECUTION_RUNTIME__", lT = "Majoor.AssetsManager", uT = {
	active: null,
	promptId: ""
}, dT = null, fT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, pT = /^[0-9a-f]{20,}$/i;
function mT(...e) {
	for (let t of e) {
		let e = String(t || "").trim();
		if (e) return e;
	}
	return "";
}
function hT(e) {
	let t = String(e || "").trim();
	return fT.test(t) || pT.test(t);
}
function gT(e) {
	return mT(e?.title, e?.properties?.title, e?.properties?.name, e?.properties?.label, e?.name);
}
function _T(e) {
	if (!e || typeof e != "object") return [];
	if (Array.isArray(e.nodes)) return e.nodes.filter(Boolean);
	if (Array.isArray(e._nodes)) return e._nodes.filter(Boolean);
	let t = e._nodes_by_id ?? e.nodes_by_id ?? null;
	return t instanceof Map ? Array.from(t.values()).filter(Boolean) : t && typeof t == "object" ? Object.values(t).filter(Boolean) : [];
}
function vT(e) {
	return _T(e).length > 0;
}
function yT(e) {
	return !e || typeof e != "object" ? !1 : [
		e.subgraph,
		e._subgraph,
		e.subgraph?.graph,
		e.subgraph?.lgraph,
		e.properties?.subgraph,
		e.subgraph_instance,
		e.subgraph_instance?.graph,
		e.inner_graph,
		e.subgraph_graph
	].some(vT) || Array.isArray(e.nodes) && e.nodes.length > 0 && e.nodes !== e.graph?.nodes ? !0 : hT(e.type) && !!gT(e);
}
function bT(e, t) {
	let n = String(e?.type || t || "").trim(), r = gT(e);
	return hT(n) ? r || "Subgraph" : n || r || "Node";
}
function xT() {
	try {
		return typeof window > "u" ? {
			active_prompt_id: null,
			queue_remaining: null,
			progress_node: null,
			progress_value: null,
			progress_max: null,
			cached_nodes: []
		} : (window[cT] && typeof window[cT] == "object" || (window[cT] = {
			active_prompt_id: null,
			queue_remaining: null,
			progress_node: null,
			progress_value: null,
			progress_max: null,
			cached_nodes: []
		}), window[cT]);
	} catch (e) {
		return console.debug?.(e), {};
	}
}
function ST(e = {}) {
	try {
		let t = xT();
		Object.assign(t, e || {}), window.dispatchEvent(new CustomEvent(B.RUNTIME_STATUS, { detail: { ...t } }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function CT({ active: e, promptId: t = "" } = {}) {
	let n = !!e, r = String(t || "").trim();
	if (uT.active !== n || uT.promptId !== r) {
		uT = {
			active: n,
			promptId: r
		};
		try {
			await it(L.RUNTIME_EXECUTION, {
				active: n,
				prompt_id: r || void 0,
				cooldown_ms: Number(z.EXECUTION_IDLE_GRACE_MS) || 6e3
			});
		} catch (e) {
			ct(e, "entry.execution_state_sync");
		}
	}
}
function wT() {
	try {
		return !!String(xT()?.active_prompt_id || "").trim();
	} catch (e) {
		return console.debug?.(e), !1;
	}
}
function TT(e = 1200) {
	try {
		dT && clearTimeout(dT);
	} catch (e) {
		console.debug?.(e);
	}
	dT = setTimeout(() => {
		if (dT = null, wT()) {
			TT(e);
			return;
		}
		let t = ht();
		t && di(t);
	}, Math.max(250, Number(e) || 0));
}
function ET(e) {
	import("./chunks/LiveStreamTracker-BzIEYG9S.mjs").then((t) => {
		nT = t;
		try {
			t.initLiveStreamTracker(e);
		} catch (e) {
			console.warn("[MJR setup] initLiveStreamTracker failed:", e);
		}
	}).catch((e) => console.warn("[MJR setup] LiveStreamTracker load failed:", e)), import("./chunks/NodeStreamController-CgXvXp6z.mjs").then((t) => {
		rT = t;
		try {
			t.initNodeStream({
				app: e,
				onOutput: (e) => {
					aT().then((t) => t?.floatingViewerManager?.feedNodeStream?.(e)).catch((e) => console.debug?.("[NodeStream] MFV output failed", e));
				},
				onStatus: (t, n) => {
					try {
						let r = (e?.graph ?? e?.canvas?.graph ?? null)?.getNodeById?.(Number(t)), i = yT(r), a = gT(r), o = i ? "Subgraph" : bT(r, n);
						aT().then((e) => {
							e?.floatingViewerManager?.setNodeStreamSelection?.(t, o, i ? a || bT(r, n) : a);
						}).catch((e) => console.debug?.("[NodeStream] MFV status failed", e));
					} catch (e) {
						console.debug?.("[NodeStream] onStatus failed", e);
					}
				}
			});
		} catch (e) {
			console.warn("[MJR setup] initNodeStream failed:", e);
		}
	}).catch((e) => console.warn("[MJR setup] NodeStream load failed:", e));
}
async function DT(e, t) {
	let n = await Se({
		app: e,
		timeoutMs: 4e3
	}) || ge(e);
	if (Ge(n || null), !n) {
		console.warn("Majoor API not available, real-time updates disabled");
		return;
	}
	It({
		api: n,
		app: e
	}).catch((e) => console.debug?.("[Majoor] MFV progress tracking init failed", e));
	let r = null;
	try {
		r = typeof window < "u" && window.__MJR_ENTRY_RUNTIME__ || null;
	} catch (e) {
		console.debug?.(e);
	}
	Zw(r?.api || null, ct), n !== r?.api && Zw(n, ct), Qw(r, ct), await Qp({
		api: n,
		runtime: r,
		executionRuntime: t,
		appRef: jr,
		liveStreamModule: nT,
		ensureExecutionRuntime: xT,
		emitRuntimeStatus: ST,
		getActiveGridContainer: ht,
		pushGeneratedAsset: Kf,
		upsertAsset: yi,
		upsertAssetNow: bi,
		removeAssetsFromGrid: vi,
		getEnrichmentState: Gt,
		setEnrichmentState: wn,
		comfyToast: j,
		t: I,
		reportError: ct,
		registerCleanableListener: eT,
		syncExecutionBackendState: CT
	});
}
var OT = mp({
	post: it,
	ENDPOINTS: L,
	reportError: ct,
	extractOutputFiles: hp,
	ensureExecutionRuntime: xT,
	emitRuntimeStatus: ST,
	refreshGeneratedFeedHosts: Af,
	getActiveGridContainer: ht
});
Ie(jr), Ge(jr.api), pe(jr);
var kT = {
	name: lT,
	settings: xt(jr),
	commands: jw(jr, {
		sidebarTabId: sT,
		triggerStartupScan: $r
	}),
	keybindings: Mw(),
	menuCommands: Nw(),
	aboutPageBadges: Fw(),
	bottomPanelTabs: Uw(),
	async setup() {
		tT({
			cleanupEntryRuntimeFn: $w,
			teardownLiveStreamTracker: (e) => nT?.teardownLiveStreamTracker(e),
			teardownNodeStream: (e) => rT?.teardownNodeStream(e),
			teardownFloatingViewerManager: oT,
			teardownGeneratedFeed: Ww,
			teardownAssetsSidebar: zw,
			teardownGlobalRuntime: vw,
			teardownTopBarMfvButton: lw,
			reportError: ct
		}), Ie(jr);
		let e = await be({ timeoutMs: 12e3 }) || jr;
		Ie(e), Om(e);
		try {
			typeof window < "u" && (window.__MJR_RUNTIME_APP__ = e);
		} catch (e) {
			console.debug?.(e);
		}
		ri(), ai({ enabled: !0 }), _w(), ET(e), Nt(e, () => {
			let e = ht();
			e && (z.DEFER_GRID_FETCH_DURING_EXECUTION && wT() ? TT() : di(e));
		}), Iw(e, {
			sidebarTabId: sT,
			triggerStartupScan: $r
		}), Lw(e), DT(e, OT).catch((e) => ct(e, "entry.api_setup")), Rw(e, { sidebarTabId: sT }) ? ft("[Majoor] Sidebar tab registered (Vue)") : console.warn("Majoor Assets Manager: extensionManager.registerSidebarTab is unavailable"), $p({ resolveNodeStreamModule: async () => (rT ||= await import("./chunks/NodeStreamController-CgXvXp6z.mjs"), rT) });
	},
	onNodeOutputsUpdated(e) {
		try {
			OT.handleNodeOutputsUpdated(e);
		} catch (e) {
			console.debug?.("[Majoor] onNodeOutputsUpdated error", e);
		}
	},
	getNodeMenuItems(e) {
		return Yw(e, jr, { sidebarTabId: sT });
	},
	getCanvasMenuItems(e) {
		return Pw(jr, {
			sidebarTabId: sT,
			triggerStartupScan: $r
		});
	},
	getSelectionToolboxCommands(e) {
		return qw(e);
	}
};
try {
	jr.registerExtension(kT);
} catch (e) {
	console.warn("[Majoor] registerExtension() threw (extension already registered) - re-running setup() directly", e), kT.setup().catch((e) => ct(e, "entry.setup_after_duplicate_registration"));
}
