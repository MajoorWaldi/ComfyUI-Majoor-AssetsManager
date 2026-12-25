import { $ as e, A as t, B as n, C as r, D as i, E as a, H as o, J as s, K as c, M as l, O as u, P as d, Q as f, S as p, T as m, U as h, V as ee, W as g, X as _, Y as v, b as y, gt as b, ht as x, j as S, k as C, lt as w, mt as T, ot as E, pt as D, q as te, rt as O, st as k, w as ne, z as A } from "./mjr-primevue-DsQqTbK4.js";
import { i as j, r as M, t as N } from "./events-1iwo5blr.js";
import { a as P, i as F, r as I } from "./floatingViewerManager-BESp-s1V.js";
import { Gt as L, Xn as R, an as z, ar as re, d as ie, l as ae, o as oe, w as se } from "./client-ClvOFaLi.js";
import { C as B, _ as V, a as ce, b as le, c as H, d as ue, f as de, g as fe, h as pe, i as me, l as he, m as ge, n as _e, o as U, p as ve, r as ye, s as W, t as be, u as xe, v as G, x as Se, y as Ce } from "./genInfo-DfgxTOHe.js";
import { a as we, i as Te, n as Ee, r as De, t as Oe } from "./TagsEditor-BFeySTgS.js";
// ui/vue/components/viewer/FloatingViewerHost.vue
var ke = /* @__PURE__ */ d({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = k(null), n = null;
		return o(() => {
			n = P(t.value);
		}), h(() => {
			n?.(), n = null;
		}), (e, n) => (g(), C("div", {
			ref_key: "hostRef",
			ref: t,
			class: "mjr-viewer-runtime-host mjr-viewer-runtime-host--floating",
			style: {
				position: "fixed",
				inset: "0",
				"pointer-events": "none",
				overflow: "visible"
			}
		}, null, 512));
	}
}), Ae = null, K = null;
function q(e, t, n) {
	let r = e || document.createElement("canvas");
	return r.width !== t && (r.width = t), r.height !== n && (r.height = n), {
		c: r,
		ctx: r.getContext("2d", { willReadFrequently: !0 })
	};
}
function J(e) {
	return e ? e instanceof HTMLVideoElement ? {
		w: e.videoWidth || 0,
		h: e.videoHeight || 0
	} : e instanceof HTMLImageElement ? {
		w: e.naturalWidth || 0,
		h: e.naturalHeight || 0
	} : {
		w: e.width || 0,
		h: e.height || 0
	} : {
		w: 0,
		h: 0
	};
}
function Y(e) {
	return e ? e instanceof HTMLVideoElement ? e.readyState >= 2 && e.videoWidth > 0 : e instanceof HTMLImageElement ? e.complete && e.naturalWidth > 0 : e.width > 0 : !1;
}
function X(e, t = 256) {
	if (!Y(e)) return null;
	let { w: n, h: r } = J(e), i = Se(n, r, t);
	if (!i.w || !i.h) return null;
	try {
		let { c: t, ctx: n } = q(Ae, i.w, i.h);
		return Ae = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
			data: n.getImageData(0, 0, i.w, i.h).data,
			width: i.w,
			height: i.h
		}) : null;
	} catch {
		return null;
	}
}
function je(e, t, n) {
	if (!Y(e)) return null;
	let { w: r, h: i } = J(e), a = Math.floor(t), o = Math.floor(n);
	if (a < 0 || o < 0 || a >= r || o >= i) return null;
	try {
		let { c: t, ctx: n } = q(K, 1, 1);
		if (K = t, !n) return null;
		n.clearRect(0, 0, 1, 1), n.drawImage(e, a, o, 1, 1, 0, 0, 1, 1);
		let r = n.getImageData(0, 0, 1, 1).data;
		return [
			r[0],
			r[1],
			r[2],
			r[3]
		];
	} catch {
		return null;
	}
}
function Me(e, t, n, r, i) {
	if (!Y(t)) return !1;
	let a = e.getContext("2d");
	if (!a) return !1;
	let o = e.width / Math.max(1, i);
	try {
		return a.imageSmoothingEnabled = !1, a.fillStyle = "#111", a.fillRect(0, 0, e.width, e.height), a.drawImage(t, Math.floor(n - o / 2), Math.floor(r - o / 2), Math.ceil(o), Math.ceil(o), 0, 0, e.width, e.height), !0;
	} catch {
		return !1;
	}
}
async function Ne(e) {
	if (!Y(e)) return null;
	let { w: t, h: n } = J(e), r = document.createElement("canvas");
	r.width = t, r.height = n;
	try {
		return r.getContext("2d")?.drawImage(e, 0, 0), await new Promise((e) => r.toBlob(e, "image/png"));
	} catch {
		return null;
	}
}
// ui/features/viewer/studio/studioViewerState.ts
var Z = E({
	open: !1,
	assets: [],
	index: 0,
	session: 0,
	compare: ""
});
function Pe(e = "") {
	let t = String(e || "").trim().toLowerCase();
	return t === "ab" ? "wipe" : t === "sidebyside" ? "side" : "";
}
function Fe(e, t = 0, n = "") {
	let r = (Array.isArray(e) ? e : []).filter(Boolean);
	return r.length ? (Z.assets = r, Z.index = Math.max(0, Math.min(Number(t) || 0, r.length - 1)), Z.compare = r.length > 1 ? Pe(n) : "", Z.session += 1, Z.open = !0, !0) : !1;
}
function Ie() {
	Z.open = !1;
}
function Le(e) {
	let t = Z.assets.length;
	t && (Z.index = (Math.floor(e) % t + t) % t);
}
function Re(e) {
	Le(Z.index + e);
}
// ui/vue/components/viewer/studio/StudioFxDefs.vue?vue&type=script&setup=true&lang.ts
var Q = {
	class: "mjr-studio-fx-defs",
	width: "0",
	height: "0",
	"aria-hidden": "true",
	focusable: "false"
}, ze = ["id"], Be = ["href"], Ve = ["in"], He = ["slope"], Ue = ["slope"], We = ["slope"], Ge = {
	in: "mjrExposed",
	result: "mjrGamma"
}, Ke = ["exponent"], qe = ["exponent"], Je = ["exponent"], Ye = ["values"], Xe = /* @__PURE__ */ d({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let n = e, i = m(() => he(n.channel)), o = m(() => pe(n.exposure)), s = m(() => V(n.gamma));
		return (n, c) => (g(), C("svg", Q, [a("defs", null, [a("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (g(), C(r, { key: 0 }, [a("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, Be), c[0] ||= t("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : u("", !0),
			a("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				a("feFuncR", {
					type: "linear",
					slope: o.value
				}, null, 8, He),
				a("feFuncG", {
					type: "linear",
					slope: o.value
				}, null, 8, Ue),
				a("feFuncB", {
					type: "linear",
					slope: o.value
				}, null, 8, We)
			], 8, Ve),
			a("feComponentTransfer", Ge, [
				a("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, Ke),
				a("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, qe),
				a("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, Je)
			]),
			i.value ? (g(), C("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: i.value
			}, null, 8, Ye)) : u("", !0)
		], 8, ze)])]));
	}
}), Ze = ["viewBox"], Qe = ["d", "fill"], $e = [
	"x",
	"y",
	"width",
	"height"
], et = [
	"x1",
	"y1",
	"x2",
	"y2"
], tt = [
	"x",
	"y",
	"width",
	"height"
], nt = /* @__PURE__ */ d({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = m(() => G(t.width, t.height, t.grid)), i = m(() => H(t.width, t.height, t.aspect)), a = m(() => {
			let e = i.value;
			if (!e) return "";
			let { width: n, height: r } = t;
			return `M0 0H${n}V${r}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), o = m(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!i.value));
		return (t, s) => o.value ? (g(), C("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			a.value ? (g(), C("path", {
				key: 0,
				d: a.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, Qe)) : u("", !0),
			i.value ? (g(), C("rect", {
				key: 1,
				x: i.value.x,
				y: i.value.y,
				width: i.value.w,
				height: i.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, $e)) : u("", !0),
			(g(!0), C(r, null, c(n.value.lines, (e, t) => (g(), C("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, et))), 128)),
			(g(!0), C(r, null, c(n.value.rects, (e, t) => (g(), C("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, tt))), 128))
		], 8, Ze)) : u("", !0);
	}
}), rt = ["src", "alt"], it = ["src"], at = ["src"], ot = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, st = { class: "is-sep" }, ct = {
	key: 1,
	class: "mjr-studio-stage__error"
}, lt = .05, ut = 32, dt = 16, ft = /* @__PURE__ */ d({
	__name: "StudioImageStage",
	props: {
		src: {},
		alt: { default: "" },
		checker: {
			type: Boolean,
			default: !1
		},
		mediaFilter: { default: "" },
		compareSrc: { default: null },
		compare: { default: "off" },
		wipe: { default: 50 }
	},
	emits: [
		"zoom",
		"loaded",
		"update:wipe",
		"dismiss"
	],
	setup(t, { expose: n, emit: r }) {
		let i = t, s = r, c = k(null), l = k(null), d = k(null), f = k({
			w: 0,
			h: 0
		}), h = k(1), v = k({
			x: 0,
			y: 0
		}), S = k(!0), w = k(!1), E = k(!1), D = k(!1), O = null, ne = null, A = m(() => !!i.compareSrc && i.compare !== "off"), j = m(() => A.value && i.compare === "side"), M = m(() => A.value && (i.compare === "wipe" || i.compare === "wipeV")), N = m(() => A.value ? xe(i.compare) : null), P = m(() => A.value && i.compare !== "subtract");
		function F() {
			return j.value ? f.value.w * 2 + dt : f.value.w;
		}
		function I() {
			let e = c.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function L() {
			let { w: e, h: t } = I();
			return !f.value.w || !f.value.h || !e || !t ? 1 : Math.min(e / F(), t / f.value.h);
		}
		function R() {
			S.value = !0, h.value = L(), v.value = {
				x: j.value ? -((f.value.w + dt) / 2) * h.value : 0,
				y: 0
			}, s("zoom", h.value);
		}
		function z(e, t) {
			let n = Math.max(lt, Math.min(ut, e)), { w: r, h: i } = I(), a = t ? t.x - r / 2 : 0, o = t ? t.y - i / 2 : 0, c = n / h.value;
			v.value = {
				x: a - (a - v.value.x) * c,
				y: o - (o - v.value.y) * c
			}, h.value = n, S.value = !1, s("zoom", h.value);
		}
		function re(e) {
			z(h.value * e);
		}
		function ie() {
			z(1), v.value = {
				x: 0,
				y: 0
			};
		}
		function ae() {
			S.value ? ie() : R();
		}
		function oe(e) {
			e.preventDefault();
			let t = c.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			z(h.value * n, t ? {
				x: e.clientX - t.left,
				y: e.clientY - t.top
			} : void 0);
		}
		function se(e) {
			e.button === 0 && (O = {
				x: e.clientX,
				y: e.clientY,
				ox: v.value.x,
				oy: v.value.y,
				id: e.pointerId,
				t: Date.now()
			}, E.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId));
		}
		function B(e) {
			O && (v.value = {
				x: O.ox + e.clientX - O.x,
				y: O.oy + e.clientY - O.y
			}, Math.abs(e.clientX - O.x) + Math.abs(e.clientY - O.y) > 2 && (S.value = !1));
		}
		function V(e) {
			let t = O;
			t && e.currentTarget?.releasePointerCapture?.(t.id), O = null, E.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === c.value && s("dismiss");
		}
		function ce(e) {
			let t = l.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = i.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			s("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function le(e) {
			D.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), ce(e);
		}
		function H(e) {
			D.value && ce(e);
		}
		function ue() {
			D.value = !1;
		}
		function de(e) {
			let t = e.target;
			f.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, w.value = !1, s("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), R();
		}
		let fe = m(() => ({
			width: `${f.value.w}px`,
			height: `${f.value.h}px`,
			transform: `translate(-50%, -50%) translate(${v.value.x}px, ${v.value.y}px) scale(${h.value})`,
			imageRendering: h.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (h.value || 1))
		})), pe = m(() => i.mediaFilter ? { filter: i.mediaFilter } : {}), me = m(() => {
			if (N.value) return { mixBlendMode: N.value };
			if (M.value) {
				let e = Math.max(0, Math.min(100, i.wipe));
				return { clipPath: i.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), he = m(() => i.compare === "wipeV" ? { top: `${i.wipe}%` } : { left: `${i.wipe}%` });
		return _(() => i.src, () => {
			f.value = {
				w: 0,
				h: 0
			}, w.value = !1;
		}), _(j, () => {
			S.value && R();
		}), o(() => {
			try {
				ne = new ResizeObserver(() => {
					S.value && R();
				}), c.value && ne.observe(c.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), ee(() => ne?.disconnect()), n({
			zoomBy: re,
			fit: R,
			actualSize: ie,
			toggleFitActual: ae,
			getSource: () => d.value && !w.value ? d.value : null,
			getBox: () => l.value,
			naturalSize: () => ({ ...f.value })
		}), (n, r) => (g(), C("div", {
			ref_key: "stage",
			ref: c,
			class: T(["mjr-studio-stage", {
				"is-checker": t.checker,
				"is-dragging": E.value
			}]),
			onWheel: oe,
			onPointerdown: se,
			onPointermove: B,
			onPointerup: V,
			onPointercancel: V,
			onDblclick: ae
		}, [
			e(a("div", {
				class: "mjr-studio-stage__box",
				style: x(fe.value)
			}, [
				a("div", {
					ref_key: "box",
					ref: l,
					class: "mjr-studio-stage__layers",
					style: x(pe.value)
				}, [(g(), C("img", {
					ref_key: "img",
					ref: d,
					key: t.src,
					class: "mjr-studio-stage__img",
					src: t.src,
					alt: t.alt,
					draggable: "false",
					onLoad: de,
					onError: r[0] ||= (e) => w.value = !0
				}, null, 40, rt)), P.value && !j.value ? (g(), C("img", {
					key: `b:${t.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: t.compareSrc || "",
					alt: "",
					draggable: "false",
					style: x(me.value)
				}, null, 12, it)) : u("", !0)], 4),
				te(n.$slots, "overlay", {
					width: f.value.w,
					height: f.value.h
				}),
				M.value ? (g(), C("div", {
					key: 0,
					class: T(["mjr-studio-stage__divider", {
						"is-vertical": t.compare === "wipeV",
						"is-active": D.value
					}]),
					style: x(he.value),
					onPointerdown: p(le, ["stop"]),
					onPointermove: H,
					onPointerup: ue,
					onPointercancel: ue,
					onDblclick: r[1] ||= p((e) => s("update:wipe", 50), ["stop"])
				}, [...r[2] ||= [a("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : u("", !0),
				P.value && j.value ? (g(), C("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: x({
						left: `calc(100% + ${dt}px)`,
						filter: t.mediaFilter || void 0
					})
				}, [(g(), C("img", {
					key: `side:${t.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: t.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, at))], 4)) : u("", !0)
			], 4), [[y, !w.value]]),
			A.value ? (g(), C("div", ot, [
				r[3] ||= a("span", null, "A", -1),
				a("span", st, b(t.compare === "wipeV" ? "/" : "|"), 1),
				r[4] ||= a("span", null, "B", -1)
			])) : u("", !0),
			w.value ? (g(), C("div", ct, [r[5] ||= a("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), a("span", null, b(t.alt), 1)])) : u("", !0)
		], 34));
	}
}), pt = /* @__PURE__ */ d({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = k(null), r = null;
		function i() {
			try {
				r?.querySelectorAll?.("canvas").forEach((e) => {
					e?._mjrProc?.destroy?.(), e._mjrProc = null;
				});
			} catch (e) {
				console.debug?.(e);
			}
			r?.remove(), r = null;
		}
		return o(() => {
			if (n.value && t.src) try {
				r = B(t.asset, t.src, {
					hostClassName: "mjr-model3d-host mjr-studio-model3d__host",
					canvasClassName: "mjr-model3d-render-canvas mjr-studio-model3d__canvas",
					hintText: "Rotate: left drag  Pan: right drag  Zoom: wheel or middle drag",
					disableViewerTransform: !0
				}), r && n.value.appendChild(r);
			} catch (e) {
				console.debug?.(e);
			}
		}), ee(i), (e, t) => (g(), C("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= p(() => {}, ["stop"]),
			onPointerdown: t[1] ||= p(() => {}, ["stop"]),
			onContextmenu: t[2] ||= p(() => {}, ["prevent"])
		}, null, 544));
	}
}), mt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, ht = ["width", "height"], gt = { class: "is-dim" }, _t = { class: "is-dim" }, vt = /* @__PURE__ */ d({
	__name: "StudioProbe",
	props: {
		getSource: { type: Function },
		getBox: { type: Function },
		probe: { type: Boolean },
		loupe: { type: Boolean },
		loupeSize: {},
		loupeZoom: {},
		mediaFilter: {}
	},
	setup(e) {
		let t = e, n = k(null), r = k(null), i = w(null), s = 0, c = null;
		function l() {
			s = 0;
			let e = c;
			c = null;
			let a = t.getBox(), o = t.getSource();
			if (!e || !a || !o) return;
			let l = a.getBoundingClientRect();
			if (!(e.clientX >= l.left && e.clientX <= l.right && e.clientY >= l.top && e.clientY <= l.bottom) || l.width <= 0 || l.height <= 0) {
				r.value = null, i.value = null;
				return;
			}
			let { w: u, h: d } = J(o), f = (e.clientX - l.left) / l.width * u, p = (e.clientY - l.top) / l.height * d;
			if (r.value = {
				x: e.clientX,
				y: e.clientY
			}, t.loupe && n.value && Me(n.value, o, f, p, t.loupeZoom), t.probe) {
				let e = je(o, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					...fe(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function d(e) {
			c = e, s ||= requestAnimationFrame(l);
		}
		return o(() => window.addEventListener("pointermove", d, { passive: !0 })), ee(() => {
			window.removeEventListener("pointermove", d), s && cancelAnimationFrame(s);
		}), (t, o) => r.value ? (g(), C("div", mt, [e.loupe ? (g(), C("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: x({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + 18}px`,
				width: `${e.loupeSize}px`,
				height: `${e.loupeSize}px`
			})
		}, [a("canvas", {
			ref_key: "loupeCanvas",
			ref: n,
			width: e.loupeSize,
			height: e.loupeSize,
			style: x(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, ht), o[0] ||= a("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : u("", !0), e.probe && i.value ? (g(), C("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: x({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			a("span", {
				class: "mjr-studio-probe__swatch",
				style: x({ background: i.value.hex })
			}, null, 4),
			a("span", null, b(i.value.hex), 1),
			a("span", gt, b(i.value.rgb), 1),
			a("span", _t, "L " + b(i.value.luma) + " · " + b(i.value.x) + "," + b(i.value.y), 1)
		], 4)) : u("", !0)])) : u("", !0);
	}
}), yt = {
	class: "mjr-studio-scopes",
	"aria-label": "Scopes"
}, bt = {
	key: 0,
	class: "mjr-studio-scopes__panel"
}, xt = { class: "mjr-studio-scopes__label" }, St = {
	key: 1,
	class: "mjr-studio-scopes__panel"
}, Ct = { class: "mjr-studio-scopes__label" }, wt = /* @__PURE__ */ d({
	__name: "StudioScopes",
	props: {
		getSource: { type: Function },
		mode: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = k(null), r = k(null);
		function i(e) {
			let t = n.value, r = t?.getContext("2d");
			if (!t || !r) return;
			let i = ue(e);
			r.clearRect(0, 0, t.width, t.height), r.globalCompositeOperation = "lighter";
			let a = (e, n) => {
				r.fillStyle = n;
				for (let n = 0; n < 256; n++) {
					let a = Math.min(1, e[n] / i.max) * t.height;
					r.fillRect(n / 256 * t.width, t.height - a, t.width / 256 + .5, a);
				}
			};
			a(i.r, "rgba(255,70,70,0.75)"), a(i.g, "rgba(70,255,90,0.75)"), a(i.b, "rgba(80,140,255,0.75)"), r.globalCompositeOperation = "source-over", r.strokeStyle = "rgba(255,255,255,0.85)", r.beginPath();
			for (let e = 0; e < 256; e++) {
				let n = t.height - Math.min(1, i.l[e] / i.max) * t.height;
				e === 0 ? r.moveTo(0, n) : r.lineTo(e / 255 * t.width, n);
			}
			r.stroke();
		}
		function s(e, t, n) {
			let i = r.value, a = i?.getContext("2d");
			if (!i || !a) return;
			let o = de(e, t, n, 256), s = a.createImageData(o.columns, 256);
			for (let e = 0; e < o.columns; e++) for (let t = 0; t < 256; t++) {
				let n = o.bins[e * 256 + t];
				if (!n) continue;
				let r = Math.min(255, 40 + n / o.max * 1200), i = ((255 - t) * o.columns + e) * 4;
				s.data[i] = 120, s.data[i + 1] = 255, s.data[i + 2] = 150, s.data[i + 3] = r;
			}
			i.width = o.columns, i.height = 256, a.putImageData(s, 0, 0);
		}
		function c() {
			if (t.mode === "off") return;
			let e = X(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && i(e.data), (t.mode === "wave" || t.mode === "both") && s(e.data, e.width, e.height));
		}
		return _(() => [t.tick, t.mode], () => requestAnimationFrame(c)), o(c), (t, i) => (g(), C("div", yt, [e.mode === "hist" || e.mode === "both" ? (g(), C("div", bt, [a("span", xt, b(D(z)("viewer.studio.histogram", "Histogram")), 1), a("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : u("", !0), e.mode === "wave" || e.mode === "both" ? (g(), C("div", St, [a("span", Ct, b(D(z)("viewer.studio.waveform", "Waveform")), 1), a("canvas", {
			ref_key: "wave",
			ref: r,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : u("", !0)]));
	}
}), Tt = ["title"], Et = { class: "mjr-studio-slider__head" }, Dt = { class: "mjr-studio-slider__value" }, Ot = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], $ = /* @__PURE__ */ d({
	__name: "StudioSlider",
	props: /*@__PURE__*/ A({
		label: {},
		min: {},
		max: {},
		step: { default: .01 },
		defaultValue: { default: void 0 },
		format: {
			type: Function,
			default: void 0
		}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = v(e, "modelValue"), r = k(null), i = k(!1), o = m(() => (n.value - t.min) / (t.max - t.min) * 100), s = m(() => t.format ? t.format(n.value) : String(n.value));
		function c(e) {
			let n = Math.round((e - t.min) / t.step) * t.step + t.min;
			return Number(Math.max(t.min, Math.min(t.max, n)).toFixed(4));
		}
		function l(e) {
			let i = r.value?.getBoundingClientRect();
			if (!i || i.width <= 0) return;
			let a = Math.max(0, Math.min(1, (e.clientX - i.left) / i.width));
			n.value = c(t.min + a * (t.max - t.min));
		}
		function u(e) {
			i.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), l(e);
		}
		function d(e) {
			i.value && l(e);
		}
		function f() {
			i.value = !1;
		}
		function p(e) {
			let r = e.shiftKey ? 10 : 1;
			if (e.key === "ArrowLeft" || e.key === "ArrowDown") n.value = c(n.value - t.step * r);
			else if (e.key === "ArrowRight" || e.key === "ArrowUp") n.value = c(n.value + t.step * r);
			else return;
			e.preventDefault(), e.stopPropagation();
		}
		function h() {
			t.defaultValue != null && (n.value = t.defaultValue);
		}
		return (t, i) => (g(), C("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: h
		}, [a("div", Et, [a("span", null, b(e.label), 1), a("span", Dt, b(s.value), 1)]), a("div", {
			ref_key: "track",
			ref: r,
			class: "mjr-studio-slider__track",
			role: "slider",
			tabindex: "0",
			"aria-label": e.label,
			"aria-valuemin": e.min,
			"aria-valuemax": e.max,
			"aria-valuenow": n.value,
			onPointerdown: u,
			onPointermove: d,
			onPointerup: f,
			onPointercancel: f,
			onKeydown: p
		}, [a("div", {
			class: "mjr-studio-slider__fill",
			style: x({ width: `${o.value}%` })
		}, null, 4), a("div", {
			class: "mjr-studio-slider__knob",
			style: x({ left: `${o.value}%` })
		}, null, 4)], 40, Ot)], 40, Tt));
	}
}), kt = ["aria-label"], At = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, jt = { class: "mjr-studio-rail__title" }, Mt = { class: "mjr-studio-seg" }, Nt = { class: "mjr-studio-rail__title" }, Pt = { class: "mjr-studio-rail__title" }, Ft = { class: "mjr-studio-seg" }, It = { class: "mjr-studio-rail__title" }, Lt = { class: "mjr-studio-seg is-wrap" }, Rt = { class: "mjr-studio-rail__title" }, zt = { class: "mjr-studio-seg is-wrap" }, Bt = { class: "mjr-studio-rail__title" }, Vt = { class: "mjr-studio-seg is-wrap" }, Ht = { class: "mjr-studio-rail__title" }, Ut = { class: "mjr-studio-rail__title" }, Wt = { class: "mjr-studio-seg is-wrap" }, Gt = { class: "mjr-studio-rail__b" }, Kt = ["title"], qt = { class: "mjr-studio-seg" }, Jt = /* @__PURE__ */ d({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ A({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ A([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: t, emit: n }) {
		let d = v(e, "tools"), h = e, _ = n, y = k(null), w = k(0), E = k(null), te = [
			{
				value: "rgb",
				label: "RGB"
			},
			{
				value: "r",
				label: "R"
			},
			{
				value: "g",
				label: "G"
			},
			{
				value: "b",
				label: "B"
			},
			{
				value: "a",
				label: "A"
			},
			{
				value: "l",
				label: "Luma"
			}
		], O = [
			{
				value: "off",
				label: "Off"
			},
			{
				value: "hist",
				label: "Histogram"
			},
			{
				value: "wave",
				label: "Waveform"
			},
			{
				value: "both",
				label: "Both"
			}
		], ne = [
			{
				value: "off",
				label: "Off"
			},
			{
				value: "thirds",
				label: "Thirds"
			},
			{
				value: "golden",
				label: "Golden"
			},
			{
				value: "center",
				label: "Center"
			},
			{
				value: "safe",
				label: "Safe areas"
			}
		], A = [
			{
				value: "off",
				label: "Off"
			},
			{
				value: "16:9",
				label: "16:9"
			},
			{
				value: "9:16",
				label: "9:16"
			},
			{
				value: "1:1",
				label: "1:1"
			},
			{
				value: "4:3",
				label: "4:3"
			},
			{
				value: "2.39",
				label: "2.39"
			}
		], j = m(() => W.filter((e) => !(h.isVideo && e.imageOnly))), M = m(() => Math.abs(d.value.exposure) > .001 || Math.abs(d.value.gamma - 1) > .001);
		function N(e, t) {
			if (y.value === e) {
				y.value = null;
				return;
			}
			let n = t.currentTarget, r = E.value?.getBoundingClientRect().top ?? 0;
			w.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), y.value = e;
		}
		function P() {
			let e = ge();
			d.value.exposure = e.exposure, d.value.gamma = e.gamma;
		}
		function F() {
			let e = ge();
			Object.assign(d.value, {
				...e,
				loupeSize: d.value.loupeSize,
				loupeZoom: d.value.loupeZoom
			}), y.value = null;
		}
		function I(e) {
			d.value.compare = d.value.compare === e ? "off" : e;
		}
		function L(e) {
			y.value && (E.value?.contains(e.target) || (y.value = null));
		}
		o(() => {
			document.addEventListener("pointerdown", L, !0);
		}), ee(() => {
			document.removeEventListener("pointerdown", L, !0);
		});
		let R = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, re = (e) => e.toFixed(2), ie = (e) => `${Math.round(e * 100)}%`, ae = (e) => `${e}×`, oe = (e) => `${e}px`;
		function se() {
			return y.value ? (y.value = null, !0) : !1;
		}
		return t({ closePanel: se }), (t, n) => {
			let o = s("MButton");
			return g(), C("div", {
				ref_key: "rail",
				ref: E,
				class: "mjr-studio-rail",
				onPointerdown: n[24] ||= p(() => {}, ["stop"]),
				onWheel: n[25] ||= p(() => {}, ["stop"]),
				onDblclick: n[26] ||= p(() => {}, ["stop"])
			}, [a("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": D(z)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (g(), C(r, { key: 0 }, [
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.channel !== "rgb",
							"is-open": y.value === "channels"
						}]),
						title: D(z)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => N("channels", e)
					}, {
						default: f(() => [n[27] ||= a("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), d.value.channel === "rgb" ? u("", !0) : (g(), C("span", At, b(d.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": M.value,
							"is-open": y.value === "exposure"
						}]),
						title: D(z)("viewer.studio.exposure", "Exposure / gamma"),
						onClick: n[1] ||= (e) => N("exposure", e)
					}, {
						default: f(() => [...n[28] ||= [a("i", {
							class: "pi pi-bolt",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.zebra,
							"is-open": y.value === "zebra"
						}]),
						title: D(z)("viewer.studio.zebra", "Zebra highlights (Z)"),
						onClick: n[2] ||= (e) => N("zebra", e)
					}, {
						default: f(() => [...n[29] ||= [a("i", {
							class: "pi pi-exclamation-triangle",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.scopes !== "off",
							"is-open": y.value === "scopes"
						}]),
						title: D(z)("viewer.studio.scopes", "Scopes (S)"),
						onClick: n[3] ||= (e) => N("scopes", e)
					}, {
						default: f(() => [...n[30] ||= [a("i", {
							class: "pi pi-chart-bar",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					n[31] ||= a("span", { class: "mjr-studio-rail__sep" }, null, -1)
				], 64)) : u("", !0),
				l(o, {
					type: "button",
					class: T(["mjr-studio-rail__btn", {
						"is-on": d.value.grid !== "off",
						"is-open": y.value === "grid"
					}]),
					title: D(z)("viewer.studio.grid", "Guides (G)"),
					onClick: n[4] ||= (e) => N("grid", e)
				}, {
					default: f(() => [...n[32] ||= [a("i", {
						class: "pi pi-th-large",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				l(o, {
					type: "button",
					class: T(["mjr-studio-rail__btn", {
						"is-on": d.value.aspect !== "off",
						"is-open": y.value === "aspect"
					}]),
					title: D(z)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => N("aspect", e)
				}, {
					default: f(() => [...n[33] ||= [a("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (g(), C(r, { key: 1 }, [
					n[36] ||= a("span", { class: "mjr-studio-rail__sep" }, null, -1),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", { "is-on": d.value.probe }]),
						title: D(z)("viewer.studio.probe", "Pixel probe (P)"),
						onClick: n[6] ||= (e) => d.value.probe = !d.value.probe
					}, {
						default: f(() => [...n[34] ||= [a("i", {
							class: "pi pi-map-marker",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.loupe,
							"is-open": y.value === "loupe"
						}]),
						title: D(z)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
						onClick: n[7] ||= (e) => d.value.loupe = !d.value.loupe,
						onContextmenu: n[8] ||= p((e) => N("loupe", e), ["prevent"])
					}, {
						default: f(() => [...n[35] ||= [a("i", {
							class: "pi pi-search-plus",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"])
				], 64)) : u("", !0),
				e.canCompare ? (g(), C(r, { key: 2 }, [n[38] ||= a("span", { class: "mjr-studio-rail__sep" }, null, -1), l(o, {
					type: "button",
					class: T(["mjr-studio-rail__btn", {
						"is-on": d.value.compare !== "off",
						"is-open": y.value === "compare"
					}]),
					title: D(z)("viewer.studio.compareTool", "Compare A/B (C)"),
					onClick: n[9] ||= (e) => N("compare", e)
				}, {
					default: f(() => [...n[37] ||= [a("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"])], 64)) : u("", !0),
				n[41] ||= a("span", { class: "mjr-studio-rail__sep" }, null, -1),
				e.canAnalyse ? (g(), i(o, {
					key: 3,
					type: "button",
					class: "mjr-studio-rail__btn",
					title: D(z)("viewer.studio.copy", "Copy image / frame to clipboard"),
					onClick: n[10] ||= (e) => _("copy")
				}, {
					default: f(() => [...n[39] ||= [a("i", {
						class: "pi pi-copy",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])) : u("", !0),
				l(o, {
					type: "button",
					class: "mjr-studio-rail__btn",
					title: D(z)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: F
				}, {
					default: f(() => [...n[40] ||= [a("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, kt), y.value ? (g(), C("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: x({ top: `${w.value}px` }),
				role: "dialog"
			}, [y.value === "channels" ? (g(), C(r, { key: 0 }, [a("div", jt, b(D(z)("viewer.studio.channels", "Channels")), 1), a("div", Mt, [(g(), C(r, null, c(te, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.channel === e.value }),
				onClick: (t) => d.value.channel = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "exposure" ? (g(), C(r, { key: 1 }, [
				a("div", Nt, b(D(z)("viewer.studio.exposure", "Exposure / gamma")), 1),
				l($, {
					modelValue: d.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => d.value.exposure = e,
					label: D(z)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: R
				}, null, 8, ["modelValue", "label"]),
				l($, {
					modelValue: d.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => d.value.gamma = e,
					label: D(z)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: re
				}, null, 8, ["modelValue", "label"]),
				l(o, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: P
				}, {
					default: f(() => [S(b(D(z)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : y.value === "zebra" ? (g(), C(r, { key: 2 }, [
				a("div", Pt, b(D(z)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				a("div", Ft, [l(o, {
					type: "button",
					class: T({ "is-on": !d.value.zebra }),
					onClick: n[13] ||= (e) => d.value.zebra = !1
				}, {
					default: f(() => [...n[42] ||= [S("Off", -1)]]),
					_: 1
				}, 8, ["class"]), l(o, {
					type: "button",
					class: T({ "is-on": d.value.zebra }),
					onClick: n[14] ||= (e) => d.value.zebra = !0
				}, {
					default: f(() => [...n[43] ||= [S("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				l($, {
					modelValue: d.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => d.value.zebraThreshold = e,
					label: D(z)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "scopes" ? (g(), C(r, { key: 3 }, [a("div", It, b(D(z)("viewer.studio.scopes", "Scopes (S)")), 1), a("div", Lt, [(g(), C(r, null, c(O, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.scopes === e.value }),
				onClick: (t) => d.value.scopes = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "grid" ? (g(), C(r, { key: 4 }, [a("div", Rt, b(D(z)("viewer.studio.grid", "Guides (G)")), 1), a("div", zt, [(g(), C(r, null, c(ne, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.grid === e.value }),
				onClick: (t) => d.value.grid = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "aspect" ? (g(), C(r, { key: 5 }, [
				a("div", Bt, b(D(z)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				a("div", Vt, [(g(), C(r, null, c(A, (e) => l(o, {
					key: e.value,
					type: "button",
					class: T({ "is-on": d.value.aspect === e.value }),
					onClick: (t) => d.value.aspect = e.value
				}, {
					default: f(() => [S(b(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				l($, {
					modelValue: d.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => d.value.maskOpacity = e,
					label: D(z)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "loupe" ? (g(), C(r, { key: 6 }, [
				a("div", Ht, b(D(z)("viewer.studio.loupeTitle", "Loupe")), 1),
				l($, {
					modelValue: d.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => d.value.loupeZoom = e,
					label: D(z)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: ae
				}, null, 8, ["modelValue", "label"]),
				l($, {
					modelValue: d.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => d.value.loupeSize = e,
					label: D(z)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: oe
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "compare" ? (g(), C(r, { key: 7 }, [
				a("div", Ut, b(D(z)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				a("div", Wt, [(g(!0), C(r, null, c(j.value, (e) => (g(), i(o, {
					key: e.value,
					type: "button",
					class: T({ "is-on": d.value.compare === e.value }),
					onClick: (t) => I(e.value)
				}, {
					default: f(() => [S(b(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				a("div", Gt, [
					n[46] ||= a("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					l(o, {
						type: "button",
						class: "mjr-studio-btn",
						title: D(z)("viewer.studio.prevB", "Previous B"),
						onClick: n[19] ||= (e) => _("cycle-b", -1)
					}, {
						default: f(() => [...n[44] ||= [a("i", {
							class: "pi pi-chevron-left",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"]),
					a("span", {
						class: "mjr-studio-rail__b-name",
						title: e.compareName
					}, b(e.compareName || "—"), 9, Kt),
					l(o, {
						type: "button",
						class: "mjr-studio-btn",
						title: D(z)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => _("cycle-b", 1)
					}, {
						default: f(() => [...n[45] ||= [a("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				a("div", qt, [l(o, {
					type: "button",
					title: D(z)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => _("pin-b")
				}, {
					default: f(() => [n[47] ||= a("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), S(" " + b(D(z)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), l(o, {
					type: "button",
					title: D(z)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => _("swap")
				}, {
					default: f(() => [n[48] ||= a("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), S(" " + b(D(z)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				d.value.compare === "wipe" || d.value.compare === "wipeV" ? (g(), i($, {
					key: 0,
					modelValue: d.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => d.value.wipe = e,
					label: D(z)("viewer.studio.wipe", "Wipe"),
					min: 0,
					max: 100,
					step: 1,
					"default-value": 50,
					format: (e) => `${e}%`
				}, null, 8, [
					"modelValue",
					"label",
					"format"
				])) : u("", !0)
			], 64)) : u("", !0)], 4)) : u("", !0)], 544);
		};
	}
}), Yt = /* @__PURE__ */ d({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = k(null), r = 0;
		function i() {
			let e = n.value, i = X(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = ve(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return _(() => [t.tick, t.threshold], i), o(i), (e, t) => (g(), C("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "mjr-studio-zebra",
			"aria-hidden": "true"
		}, null, 512));
	}
}), Xt = ["aria-label"], Zt = { class: "mjr-studio__header" }, Qt = { class: "mjr-studio__nav" }, $t = { class: "mjr-studio__counter" }, en = { class: "mjr-studio__title" }, tn = ["title"], nn = { class: "mjr-studio__summary" }, rn = { class: "mjr-studio__actions" }, an = ["title"], on = { class: "mjr-studio__body" }, sn = {
	key: 4,
	class: "mjr-studio__unsupported"
}, cn = { class: "mjr-studio__review" }, ln = { class: "mjr-studio__review-row" }, un = { class: "mjr-studio__label" }, dn = {
	class: "mjr-studio__tabs",
	role: "tablist"
}, fn = { class: "mjr-studio__tab-body" }, pn = ["aria-label"], mn = ["src"], hn = {
	key: 1,
	class: "pi pi-file",
	"aria-hidden": "true"
}, gn = {
	key: 2,
	class: "pi pi-play mjr-studio__thumb-badge",
	"aria-hidden": "true"
}, _n = /* @__PURE__ */ d({
	__name: "StudioViewer",
	setup(e) {
		let t = k(null), o = k(null), d = k(null), h = k(null), v = k(!0), y = k("generation"), x = k(!1), te = k(1), A = w(null), M = w(null), P = null, F = m(() => Z.assets[Z.index] ?? null), I = m(() => A.value ?? F.value), B = m(() => U(F.value)), V = m(() => F.value ? R(F.value) : ""), H = m(() => Z.assets.length), ue = m(() => ye(I.value)), de = m(() => ce(I.value, M.value)), fe = m(() => Number(M.value?.frame_count) || null), pe = m(() => Number(I.value?.rating) || 0), he = m(() => Array.isArray(I.value?.tags) ? I.value.tags : []), ve = m(() => {
			let { start: e, end: t } = me(H.value, Z.index);
			return Z.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), W = E(ge()), xe = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, G = k(null), Se = k(0), ke = null, Ae = -1, K = m(() => B.value === "image" || B.value === "video"), q = m(() => {
			if (!K.value) return null;
			let e = G.value, t = Z.assets, n = Z.index;
			return e != null && e !== n && t[e] && U(t[e]) === B.value ? e : le(t, n, 1, (e) => U(e) === B.value);
		}), J = m(() => q.value != null), Y = m(() => q.value == null ? null : Z.assets[q.value]), X = m(() => W.compare !== "off" && !!Y.value), je = m(() => X.value && Y.value ? R(Y.value) : null), Me = m(() => X.value && W.compare === "subtract" && B.value === "image" ? je.value : null), Pe = m(() => K.value && (Ce(W) || Me.value) ? `url(#${xe})` : ""), Fe = m(() => K.value && (W.zebra || W.scopes !== "off"));
		function Q() {
			return B.value === "image" ? o.value?.getSource?.() ?? null : B.value === "video" ? d.value?.getSource?.() ?? null : null;
		}
		function ze() {
			return B.value === "image" ? o.value?.getBox?.() ?? null : B.value === "video" ? d.value?.getBox?.() ?? null : null;
		}
		function Be() {
			Se.value += 1;
		}
		function Ve() {
			ke && clearInterval(ke), ke = null;
		}
		_([
			Fe,
			B,
			() => Z.open
		], ([e, t, n]) => {
			Ve(), e && n && t === "video" && (Ae = -1, ke = setInterval(() => {
				let e = Q()?.currentTime ?? -1;
				e !== Ae && (Ae = e, Be());
			}, 120));
		}, { immediate: !0 }), _(Fe, (e) => {
			e && n(Be);
		});
		function He(e) {
			let t = q.value ?? Z.index, n = le(Z.assets, t, e, (e, t) => t !== Z.index && U(e) === B.value);
			n != null && (G.value = n);
		}
		function Ue() {
			G.value = Z.index;
			let e = le(Z.assets, Z.index, 1, (e) => U(e) === B.value);
			e != null && Le(e), W.compare === "off" && (W.compare = "wipe");
		}
		function We() {
			let e = q.value;
			e != null && (G.value = Z.index, Le(e));
		}
		function Ge() {
			J.value && (W.compare = W.compare === "off" ? "wipe" : "off");
		}
		async function Ke() {
			let e = await Ne(Q()), t = window.ClipboardItem;
			if (!e || !t || !navigator.clipboard?.write) L(z("viewer.studio.copyFailed", "Could not copy this image"), "error");
			else try {
				await navigator.clipboard.write([new t({ "image/png": e })]), L(z("viewer.studio.copied", "Copied to clipboard"), "success");
			} catch (e) {
				console.debug?.(e), L(z("viewer.studio.copyFailed", "Could not copy this image"), "error");
			}
		}
		let qe = [
			"off",
			"hist",
			"wave",
			"both"
		], Je = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function Ye(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		_(() => Z.session, () => {
			G.value = null, W.compare = Z.compare || "off", n(() => {
				let e = document.activeElement;
				e && t.value?.contains(e) && rt(e) && e.blur(), t.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function Ze(e) {
			if (P?.abort(), A.value = null, M.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			P = t;
			try {
				let n = await be(e, {
					getAssetMetadata: oe,
					getFileMetadataScoped: ae,
					signal: t?.signal
				});
				P === t && F.value === e && (A.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = U(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await ie(e.id, t ? { signal: t.signal } : {});
				P === t && n?.ok && (M.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		_(F, (e) => void Ze(e), { immediate: !0 }), _(() => Z.open, async (e) => {
			e ? (await n(), t.value?.focus?.(), window.addEventListener("keydown", it, !0)) : (window.removeEventListener("keydown", it, !0), Ve(), d.value?.release?.(), P?.abort(), document.fullscreenElement && t.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), ee(() => {
			window.removeEventListener("keydown", it, !0), Ve(), P?.abort();
		});
		function Qe() {
			let e = F.value;
			Ie(), e?.id != null && window.dispatchEvent(new CustomEvent(j, { detail: { assetId: String(e.id) } }));
		}
		function $e() {
			document.fullscreenElement ? document.exitFullscreen?.() : t.value?.requestFullscreen?.();
		}
		function et() {
			if (!V.value) return;
			let e = document.createElement("a");
			e.href = V.value, e.download = String(F.value?.filename || ""), e.click();
		}
		async function tt(e) {
			let t = F.value;
			if (!t) return;
			let n = Math.max(0, Math.min(5, e)), r = await se(t, n);
			r?.ok ? (t.rating = n, A.value = A.value ? {
				...A.value,
				rating: n
			} : t, window.dispatchEvent(new CustomEvent(N, { detail: {
				assetId: t.id == null ? "" : String(t.id),
				rating: n
			} }))) : L(r?.error || z("toast.ratingUpdateFailed", "Rating update failed"), "error");
		}
		function rt(e) {
			return !!e?.closest?.("input, textarea, select, [contenteditable='true']");
		}
		function it(e) {
			if (!Z.open) return;
			if (rt(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = B.value === "video" || B.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = K.value && i, s = !0;
			n === "Escape" && h.value?.closePanel?.() || (n === "Escape" ? Qe() : r === "c" && (e.ctrlKey || e.metaKey) && K.value ? Ke() : n === "ArrowLeft" && !e.shiftKey ? Re(-1) : n === "ArrowRight" && !e.shiftKey ? Re(1) : n === "ArrowLeft" && e.shiftKey && t ? d.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? d.value?.seekBy?.(5) : n === "Home" ? Le(0) : n === "End" ? Le(H.value - 1) : n === " " && t ? d.value?.togglePlay?.() : n === "," && t ? d.value?.stepFrame?.(-1) : n === "." && t ? d.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? d.value?.setLoopA?.() : (n === "o" || n === "O") && t ? d.value?.setLoopB?.() : (n === "u" || n === "U") && t ? d.value?.clearLoop?.() : (n === "m" || n === "M") && t ? d.value?.toggleMute?.() : n === "]" && t ? d.value?.cycleRate?.(1) : n === "[" && t ? d.value?.cycleRate?.(-1) : n === "Tab" ? v.value = !v.value : n === "f" || n === "F" ? $e() : (n === "+" || n === "=") && B.value === "image" ? o.value?.zoomBy?.(1.25) : n === "-" && B.value === "image" ? o.value?.zoomBy?.(.8) : n === "0" && B.value === "image" && e.altKey ? o.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? tt(Number(n)) : r === "c" && i && J.value ? Ge() : r === "b" && i && J.value ? Ue() : r === "x" && i && X.value ? We() : r === "z" && a ? W.zebra = !W.zebra : r === "s" && a ? W.scopes = Ye(qe, W.scopes) : r === "g" && i && K.value ? W.grid = Ye(Je, W.grid) : r === "p" && a ? W.probe = !W.probe : r === "l" && a ? W.loupe = !W.loupe : r === "r" && a ? Object.assign(W, ge(), {
				loupeSize: W.loupeSize,
				loupeZoom: W.loupeZoom
			}) : s = !1), s && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function at(e) {
			return re(e, 192) || "";
		}
		return (e, n) => {
			let m = s("MButton");
			return g(), i(ne, { to: "body" }, [D(Z).open ? (g(), C("div", {
				key: 0,
				ref_key: "overlay",
				ref: t,
				class: T(["mjr-assets-manager mjr-studio", { "is-inspector-closed": !v.value }]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": D(z)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				a("header", Zt, [
					a("div", Qt, [
						l(m, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(z)("viewer.studio.prev", "Previous (←)"),
							disabled: H.value < 2,
							onClick: n[0] ||= (e) => D(Re)(-1)
						}, {
							default: f(() => [...n[14] ||= [a("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						a("span", $t, b(D(Z).index + 1) + " / " + b(H.value), 1),
						l(m, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(z)("viewer.studio.next", "Next (→)"),
							disabled: H.value < 2,
							onClick: n[1] ||= (e) => D(Re)(1)
						}, {
							default: f(() => [...n[15] ||= [a("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					a("div", en, [a("span", {
						class: "mjr-studio__filename",
						title: I.value?.filepath || I.value?.filename
					}, b(I.value?.filename), 9, tn), a("span", nn, b(ue.value), 1)]),
					a("div", rn, [
						B.value === "image" ? (g(), C(r, { key: 0 }, [
							a("span", {
								class: "mjr-studio-chip",
								title: D(z)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, b(Math.round(te.value * 100)) + "%", 9, an),
							l(m, {
								type: "button",
								class: "mjr-studio-btn",
								title: D(z)("viewer.studio.fit", "Fit"),
								onClick: n[2] ||= (e) => o.value?.fit()
							}, {
								default: f(() => [...n[16] ||= [a("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							l(m, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: D(z)("viewer.studio.actualSize", "Actual size"),
								onClick: n[3] ||= (e) => o.value?.actualSize()
							}, {
								default: f(() => [...n[17] ||= [S("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							l(m, {
								type: "button",
								class: T(["mjr-studio-btn", { "is-on": x.value }]),
								title: D(z)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: n[4] ||= (e) => x.value = !x.value
							}, {
								default: f(() => [...n[18] ||= [a("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : u("", !0),
						J.value ? (g(), i(m, {
							key: 1,
							type: "button",
							class: T(["mjr-studio-btn", { "is-on": X.value }]),
							title: D(z)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: Ge
						}, {
							default: f(() => [...n[19] ||= [a("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : u("", !0),
						l(m, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(z)("viewer.studio.download", "Download"),
							onClick: et
						}, {
							default: f(() => [...n[20] ||= [a("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						l(m, {
							type: "button",
							class: T(["mjr-studio-btn", { "is-on": v.value }]),
							title: D(z)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: n[5] ||= (e) => v.value = !v.value
						}, {
							default: f(() => [...n[21] ||= [a("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						l(m, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(z)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: $e
						}, {
							default: f(() => [...n[22] ||= [a("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						l(m, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: D(z)("viewer.studio.close", "Close (Esc)"),
							onClick: Qe
						}, {
							default: f(() => [...n[23] ||= [a("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				a("main", on, [a("section", { class: T(["mjr-studio__stage", { "has-rail": K.value }]) }, [
					Pe.value ? (g(), i(Xe, {
						key: 0,
						"filter-id": xe,
						channel: D(W).channel,
						exposure: D(W).exposure,
						gamma: D(W).gamma,
						"subtract-src": Me.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : u("", !0),
					B.value === "image" ? (g(), i(ft, {
						ref_key: "imageStage",
						ref: o,
						key: `img:${V.value}`,
						wipe: D(W).wipe,
						"onUpdate:wipe": n[6] ||= (e) => D(W).wipe = e,
						src: V.value,
						alt: F.value?.filename,
						checker: x.value,
						"media-filter": Pe.value,
						"compare-src": je.value,
						compare: D(W).compare,
						class: T({ "is-probing": D(W).probe || D(W).loupe }),
						onZoom: n[7] ||= (e) => te.value = e,
						onLoaded: Be,
						onDismiss: Qe
					}, {
						overlay: f(({ width: e, height: t }) => [D(W).zebra ? (g(), i(Yt, {
							key: 0,
							"get-source": Q,
							threshold: D(W).zebraThreshold,
							tick: Se.value
						}, null, 8, ["threshold", "tick"])) : u("", !0), l(nt, {
							width: e,
							height: t,
							grid: D(W).grid,
							aspect: D(W).aspect,
							"mask-opacity": D(W).maskOpacity
						}, null, 8, [
							"width",
							"height",
							"grid",
							"aspect",
							"mask-opacity"
						])]),
						_: 1
					}, 8, [
						"wipe",
						"src",
						"alt",
						"checker",
						"media-filter",
						"compare-src",
						"compare",
						"class"
					])) : B.value === "video" || B.value === "audio" ? (g(), i(_e, {
						ref_key: "player",
						ref: d,
						key: `media:${V.value}`,
						wipe: D(W).wipe,
						"onUpdate:wipe": n[8] ||= (e) => D(W).wipe = e,
						src: V.value,
						kind: B.value,
						fps: de.value,
						"frame-count": fe.value,
						filename: F.value?.filename,
						"media-filter": Pe.value,
						"compare-src": je.value,
						compare: D(W).compare,
						class: T({ "is-probing": D(W).probe || D(W).loupe }),
						"light-dismiss": "",
						onDismiss: Qe
					}, {
						overlay: f(({ width: e, height: t }) => [D(W).zebra ? (g(), i(Yt, {
							key: 0,
							"get-source": Q,
							threshold: D(W).zebraThreshold,
							tick: Se.value
						}, null, 8, ["threshold", "tick"])) : u("", !0), l(nt, {
							width: e,
							height: t,
							grid: D(W).grid,
							aspect: D(W).aspect,
							"mask-opacity": D(W).maskOpacity
						}, null, 8, [
							"width",
							"height",
							"grid",
							"aspect",
							"mask-opacity"
						])]),
						_: 1
					}, 8, [
						"wipe",
						"src",
						"kind",
						"fps",
						"frame-count",
						"filename",
						"media-filter",
						"compare-src",
						"compare",
						"class"
					])) : B.value === "model3d" ? (g(), i(pt, {
						key: `3d:${V.value}`,
						asset: F.value,
						src: V.value
					}, null, 8, ["asset", "src"])) : (g(), C("div", sn, [n[24] ||= a("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), a("span", null, b(D(z)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					K.value ? (g(), i(Jt, {
						key: 5,
						ref_key: "toolRail",
						ref: h,
						tools: D(W),
						"onUpdate:tools": n[9] ||= (e) => O(W) ? W.value = e : W = e,
						"is-video": B.value === "video",
						"can-analyse": K.value,
						"can-compare": J.value,
						"compare-name": Y.value?.filename,
						onCycleB: He,
						onPinB: Ue,
						onSwap: We,
						onCopy: Ke
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : u("", !0),
					K.value && D(W).scopes !== "off" ? (g(), i(wt, {
						key: 6,
						"get-source": Q,
						mode: D(W).scopes,
						tick: Se.value
					}, null, 8, ["mode", "tick"])) : u("", !0),
					K.value && (D(W).probe || D(W).loupe) ? (g(), i(vt, {
						key: 7,
						"get-source": Q,
						"get-box": ze,
						probe: D(W).probe,
						loupe: D(W).loupe,
						"loupe-size": D(W).loupeSize,
						"loupe-zoom": D(W).loupeZoom,
						"media-filter": Me.value ? "" : Pe.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : u("", !0)
				], 2), v.value && I.value ? (g(), C("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: n[13] ||= p(() => {}, ["stop"])
				}, [
					a("div", cn, [a("div", ln, [a("span", un, b(D(z)("sidebar.rating", "Rating")), 1), (g(), i(Ee, {
						key: `r:${I.value.id}`,
						asset: I.value,
						"model-value": pe.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (g(), i(Oe, {
						key: `t:${I.value.id}`,
						asset: I.value,
						"model-value": he.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					a("nav", dn, [
						l(m, {
							type: "button",
							role: "tab",
							class: T({ "is-active": y.value === "generation" }),
							onClick: n[10] ||= (e) => y.value = "generation"
						}, {
							default: f(() => [S(b(D(z)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						l(m, {
							type: "button",
							role: "tab",
							class: T({ "is-active": y.value === "workflow" }),
							onClick: n[11] ||= (e) => y.value = "workflow"
						}, {
							default: f(() => [S(b(D(z)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						l(m, {
							type: "button",
							role: "tab",
							class: T({ "is-active": y.value === "file" }),
							onClick: n[12] ||= (e) => y.value = "file"
						}, {
							default: f(() => [S(b(D(z)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					a("div", fn, [y.value === "generation" ? (g(), i(Te, {
						key: `g:${I.value.id}`,
						asset: I.value
					}, null, 8, ["asset"])) : y.value === "workflow" ? (g(), i(De, {
						key: `w:${I.value.id}`,
						asset: I.value
					}, null, 8, ["asset"])) : (g(), i(we, {
						key: `f:${I.value.id}`,
						asset: I.value
					}, null, 8, ["asset"]))])
				], 32)) : u("", !0)]),
				H.value > 1 ? (g(), C("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": D(z)("viewer.studio.filmstrip", "Filmstrip")
				}, [(g(!0), C(r, null, c(ve.value, (e) => (g(), i(m, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: T(["mjr-studio__thumb", { "is-current": e.index === D(Z).index }]),
					"aria-selected": e.index === D(Z).index,
					title: e.asset?.filename,
					onClick: (t) => D(Le)(e.index)
				}, {
					default: f(() => [at(e.asset) ? (g(), C("img", {
						key: 0,
						src: at(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, mn)) : (g(), C("i", hn)), D(U)(e.asset) === "video" ? (g(), C("i", gn)) : u("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, pn)) : u("", !0)
			], 10, Xt)) : u("", !0)]);
		};
	}
}), vn = /* @__PURE__ */ d({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function i(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			n.length && Fe(n, Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), String(t?.mode || "").trim().toLowerCase()) && (t.handled = !0);
		}
		return o(() => {
			try {
				I();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.addEventListener(M.OPEN_VIEWER, i);
			} catch (e) {
				console.debug?.(e);
			}
			n("ready");
		}), h(() => {
			try {
				window.removeEventListener(M.OPEN_VIEWER, i);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				F();
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, t) => (g(), C(r, null, [l(_n), l(ke)], 64));
	}
});
export { vn as default };
