import { $ as e, A as t, B as n, C as r, D as i, E as a, H as o, J as s, K as c, M as l, O as u, P as d, Q as f, S as p, T as m, U as h, V as ee, W as g, X as _, Y as v, b as y, gt as b, ht as x, j as S, k as C, lt as w, mt as T, ot as E, pt as D, q as O, rt as k, st as A, w as te, z as j } from "./mjr-primevue-DsQqTbK4.mjs";
import { i as M, r as N, t as P } from "./events-1iwo5blr.mjs";
import { a as F, i as I, r as L } from "./floatingViewerManager-DJO8yV4C.mjs";
import { Wt as R, d as z, in as B, l as ne, o as re, un as ie, w as ae, yn as oe } from "./client-DC0Ns4U9.mjs";
import { a as se, d as ce, f as le, i as ue, n as de, p as fe, r as pe, t as me } from "./TagsEditor-g8It1ysg.mjs";
import { C as V, _ as H, a as he, b as ge, c as U, d as W, f as G, g as _e, h as ve, i as ye, l as be, m as xe, n as Se, o as K, p as Ce, r as we, s as Te, t as Ee, u as De, v as Oe, x as ke, y as Ae } from "./genInfo-kTaLHTOZ.mjs";
// ui/vue/components/viewer/FloatingViewerHost.vue
var q = /* @__PURE__ */ d({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = A(null), n = null;
		return o(() => {
			n = F(t.value);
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
}), je = null, J = null;
function Me(e, t, n) {
	let r = e || document.createElement("canvas");
	return r.width !== t && (r.width = t), r.height !== n && (r.height = n), {
		c: r,
		ctx: r.getContext("2d", { willReadFrequently: !0 })
	};
}
function Y(e) {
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
function X(e) {
	return e ? e instanceof HTMLVideoElement ? e.readyState >= 2 && e.videoWidth > 0 : e instanceof HTMLImageElement ? e.complete && e.naturalWidth > 0 : e.width > 0 : !1;
}
function Z(e, t = 256) {
	if (!X(e)) return null;
	let { w: n, h: r } = Y(e), i = ke(n, r, t);
	if (!i.w || !i.h) return null;
	try {
		let { c: t, ctx: n } = Me(je, i.w, i.h);
		return je = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
			data: n.getImageData(0, 0, i.w, i.h).data,
			width: i.w,
			height: i.h
		}) : null;
	} catch {
		return null;
	}
}
function Ne(e, t, n) {
	if (!X(e)) return null;
	let { w: r, h: i } = Y(e), a = Math.floor(t), o = Math.floor(n);
	if (a < 0 || o < 0 || a >= r || o >= i) return null;
	try {
		let { c: t, ctx: n } = Me(J, 1, 1);
		if (J = t, !n) return null;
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
function Pe(e, t, n, r, i) {
	if (!X(t)) return !1;
	let a = e.getContext("2d");
	if (!a) return !1;
	let o = e.width / Math.max(1, i);
	try {
		return a.imageSmoothingEnabled = !1, a.fillStyle = "#111", a.fillRect(0, 0, e.width, e.height), a.drawImage(t, Math.floor(n - o / 2), Math.floor(r - o / 2), Math.ceil(o), Math.ceil(o), 0, 0, e.width, e.height), !0;
	} catch {
		return !1;
	}
}
async function Fe(e) {
	if (!X(e)) return null;
	let { w: t, h: n } = Y(e), r = document.createElement("canvas");
	r.width = t, r.height = n;
	try {
		return r.getContext("2d")?.drawImage(e, 0, 0), await new Promise((e) => r.toBlob(e, "image/png"));
	} catch {
		return null;
	}
}
// ui/features/viewer/studio/studioViewerState.ts
var Q = E({
	open: !1,
	assets: [],
	index: 0,
	session: 0,
	compare: ""
});
function Ie(e = "") {
	let t = String(e || "").trim().toLowerCase();
	return t === "ab" ? "wipe" : t === "sidebyside" ? "side" : "";
}
function Le(e, t = 0, n = "") {
	let r = (Array.isArray(e) ? e : []).filter(Boolean);
	return r.length ? (Q.assets = r, Q.index = Math.max(0, Math.min(Number(t) || 0, r.length - 1)), Q.compare = r.length > 1 ? Ie(n) : "", Q.session += 1, Q.open = !0, !0) : !1;
}
function Re() {
	Q.open = !1;
}
function ze(e) {
	let t = Q.assets.length;
	t && (Q.index = (Math.floor(e) % t + t) % t);
}
function Be(e) {
	ze(Q.index + e);
}
// ui/vue/components/viewer/studio/StudioFxDefs.vue?vue&type=script&setup=true&lang.ts
var Ve = {
	class: "mjr-studio-fx-defs",
	width: "0",
	height: "0",
	"aria-hidden": "true",
	focusable: "false"
}, He = ["id"], Ue = ["href"], We = ["in"], $ = ["slope"], Ge = ["slope"], Ke = ["slope"], qe = {
	in: "mjrExposed",
	result: "mjrGamma"
}, Je = ["exponent"], Ye = ["exponent"], Xe = ["exponent"], Ze = ["values"], Qe = /* @__PURE__ */ d({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let n = e, i = m(() => be(n.channel)), o = m(() => ve(n.exposure)), s = m(() => H(n.gamma));
		return (n, c) => (g(), C("svg", Ve, [a("defs", null, [a("filter", {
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
			}, null, 8, Ue), c[0] ||= t("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : u("", !0),
			a("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				a("feFuncR", {
					type: "linear",
					slope: o.value
				}, null, 8, $),
				a("feFuncG", {
					type: "linear",
					slope: o.value
				}, null, 8, Ge),
				a("feFuncB", {
					type: "linear",
					slope: o.value
				}, null, 8, Ke)
			], 8, We),
			a("feComponentTransfer", qe, [
				a("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, Je),
				a("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, Ye),
				a("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, Xe)
			]),
			i.value ? (g(), C("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: i.value
			}, null, 8, Ze)) : u("", !0)
		], 8, He)])]));
	}
}), $e = ["viewBox"], et = ["d", "fill"], tt = [
	"x",
	"y",
	"width",
	"height"
], nt = [
	"x1",
	"y1",
	"x2",
	"y2"
], rt = [
	"x",
	"y",
	"width",
	"height"
], it = /* @__PURE__ */ d({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = m(() => Oe(t.width, t.height, t.grid)), i = m(() => U(t.width, t.height, t.aspect)), a = m(() => {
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
			}, null, 8, et)) : u("", !0),
			i.value ? (g(), C("rect", {
				key: 1,
				x: i.value.x,
				y: i.value.y,
				width: i.value.w,
				height: i.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, tt)) : u("", !0),
			(g(!0), C(r, null, c(n.value.lines, (e, t) => (g(), C("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, nt))), 128)),
			(g(!0), C(r, null, c(n.value.rects, (e, t) => (g(), C("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt))), 128))
		], 8, $e)) : u("", !0);
	}
}), at = ["src", "alt"], ot = ["src"], st = ["src"], ct = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, lt = { class: "is-sep" }, ut = {
	key: 1,
	class: "mjr-studio-stage__error"
}, dt = .05, ft = 32, pt = 16, mt = /* @__PURE__ */ d({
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
		let i = t, s = r, c = A(null), l = A(null), d = A(null), f = A({
			w: 0,
			h: 0
		}), h = A(1), v = A({
			x: 0,
			y: 0
		}), S = A(!0), w = A(!1), E = A(!1), D = A(!1), k = null, te = null, j = m(() => !!i.compareSrc && i.compare !== "off"), M = m(() => j.value && i.compare === "side"), N = m(() => j.value && (i.compare === "wipe" || i.compare === "wipeV")), P = m(() => j.value ? De(i.compare) : null), F = m(() => j.value && i.compare !== "subtract");
		function I() {
			return M.value ? f.value.w * 2 + pt : f.value.w;
		}
		function L() {
			let e = c.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function R() {
			let { w: e, h: t } = L();
			return !f.value.w || !f.value.h || !e || !t ? 1 : Math.min(e / I(), t / f.value.h);
		}
		function z() {
			S.value = !0, h.value = R(), v.value = {
				x: M.value ? -((f.value.w + pt) / 2) * h.value : 0,
				y: 0
			}, s("zoom", h.value);
		}
		function B(e, t) {
			let n = Math.max(dt, Math.min(ft, e)), { w: r, h: i } = L(), a = t ? t.x - r / 2 : 0, o = t ? t.y - i / 2 : 0, c = n / h.value;
			v.value = {
				x: a - (a - v.value.x) * c,
				y: o - (o - v.value.y) * c
			}, h.value = n, S.value = !1, s("zoom", h.value);
		}
		function ne(e) {
			B(h.value * e);
		}
		function re() {
			B(1), v.value = {
				x: 0,
				y: 0
			};
		}
		function ie() {
			S.value ? re() : z();
		}
		function ae(e) {
			e.preventDefault();
			let t = c.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			B(h.value * n, t ? {
				x: e.clientX - t.left,
				y: e.clientY - t.top
			} : void 0);
		}
		function oe(e) {
			e.button === 0 && (k = {
				x: e.clientX,
				y: e.clientY,
				ox: v.value.x,
				oy: v.value.y,
				id: e.pointerId,
				t: Date.now()
			}, E.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId));
		}
		function se(e) {
			k && (v.value = {
				x: k.ox + e.clientX - k.x,
				y: k.oy + e.clientY - k.y
			}, Math.abs(e.clientX - k.x) + Math.abs(e.clientY - k.y) > 2 && (S.value = !1));
		}
		function ce(e) {
			let t = k;
			t && e.currentTarget?.releasePointerCapture?.(t.id), k = null, E.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === c.value && s("dismiss");
		}
		function le(e) {
			let t = l.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = i.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			s("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function ue(e) {
			D.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), le(e);
		}
		function de(e) {
			D.value && le(e);
		}
		function fe() {
			D.value = !1;
		}
		function pe(e) {
			let t = e.target;
			f.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, w.value = !1, s("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), z();
		}
		let me = m(() => ({
			width: `${f.value.w}px`,
			height: `${f.value.h}px`,
			transform: `translate(-50%, -50%) translate(${v.value.x}px, ${v.value.y}px) scale(${h.value})`,
			imageRendering: h.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (h.value || 1))
		})), V = m(() => i.mediaFilter ? { filter: i.mediaFilter } : {}), H = m(() => {
			if (P.value) return { mixBlendMode: P.value };
			if (N.value) {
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
		}), _(M, () => {
			S.value && z();
		}), o(() => {
			try {
				te = new ResizeObserver(() => {
					S.value && z();
				}), c.value && te.observe(c.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), ee(() => te?.disconnect()), n({
			zoomBy: ne,
			fit: z,
			actualSize: re,
			toggleFitActual: ie,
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
			onWheel: ae,
			onPointerdown: oe,
			onPointermove: se,
			onPointerup: ce,
			onPointercancel: ce,
			onDblclick: ie
		}, [
			e(a("div", {
				class: "mjr-studio-stage__box",
				style: x(me.value)
			}, [
				a("div", {
					ref_key: "box",
					ref: l,
					class: "mjr-studio-stage__layers",
					style: x(V.value)
				}, [(g(), C("img", {
					ref_key: "img",
					ref: d,
					key: t.src,
					class: "mjr-studio-stage__img",
					src: t.src,
					alt: t.alt,
					draggable: "false",
					onLoad: pe,
					onError: r[0] ||= (e) => w.value = !0
				}, null, 40, at)), F.value && !M.value ? (g(), C("img", {
					key: `b:${t.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: t.compareSrc || "",
					alt: "",
					draggable: "false",
					style: x(H.value)
				}, null, 12, ot)) : u("", !0)], 4),
				O(n.$slots, "overlay", {
					width: f.value.w,
					height: f.value.h
				}),
				N.value ? (g(), C("div", {
					key: 0,
					class: T(["mjr-studio-stage__divider", {
						"is-vertical": t.compare === "wipeV",
						"is-active": D.value
					}]),
					style: x(he.value),
					onPointerdown: p(ue, ["stop"]),
					onPointermove: de,
					onPointerup: fe,
					onPointercancel: fe,
					onDblclick: r[1] ||= p((e) => s("update:wipe", 50), ["stop"])
				}, [...r[2] ||= [a("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : u("", !0),
				F.value && M.value ? (g(), C("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: x({
						left: `calc(100% + ${pt}px)`,
						filter: t.mediaFilter || void 0
					})
				}, [(g(), C("img", {
					key: `side:${t.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: t.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, st))], 4)) : u("", !0)
			], 4), [[y, !w.value]]),
			j.value ? (g(), C("div", ct, [
				r[3] ||= a("span", null, "A", -1),
				a("span", lt, b(t.compare === "wipeV" ? "/" : "|"), 1),
				r[4] ||= a("span", null, "B", -1)
			])) : u("", !0),
			w.value ? (g(), C("div", ut, [r[5] ||= a("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), a("span", null, b(t.alt), 1)])) : u("", !0)
		], 34));
	}
}), ht = /* @__PURE__ */ d({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = A(null), r = null;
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
				r = V(t.asset, t.src, {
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
}), gt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, _t = ["width", "height"], vt = { class: "is-dim" }, yt = { class: "is-dim" }, bt = /* @__PURE__ */ d({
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
		let t = e, n = A(null), r = A(null), i = w(null), s = 0, c = null;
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
			let { w: u, h: d } = Y(o), f = (e.clientX - l.left) / l.width * u, p = (e.clientY - l.top) / l.height * d;
			if (r.value = {
				x: e.clientX,
				y: e.clientY
			}, t.loupe && n.value && Pe(n.value, o, f, p, t.loupeZoom), t.probe) {
				let e = Ne(o, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					..._e(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function d(e) {
			c = e, s ||= requestAnimationFrame(l);
		}
		return o(() => window.addEventListener("pointermove", d, { passive: !0 })), ee(() => {
			window.removeEventListener("pointermove", d), s && cancelAnimationFrame(s);
		}), (t, o) => r.value ? (g(), C("div", gt, [e.loupe ? (g(), C("div", {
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
		}, null, 12, _t), o[0] ||= a("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : u("", !0), e.probe && i.value ? (g(), C("div", {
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
			a("span", vt, b(i.value.rgb), 1),
			a("span", yt, "L " + b(i.value.luma) + " · " + b(i.value.x) + "," + b(i.value.y), 1)
		], 4)) : u("", !0)])) : u("", !0);
	}
}), xt = {
	class: "mjr-studio-scopes",
	"aria-label": "Scopes"
}, St = {
	key: 0,
	class: "mjr-studio-scopes__panel"
}, Ct = { class: "mjr-studio-scopes__label" }, wt = {
	key: 1,
	class: "mjr-studio-scopes__panel"
}, Tt = { class: "mjr-studio-scopes__label" }, Et = /* @__PURE__ */ d({
	__name: "StudioScopes",
	props: {
		getSource: { type: Function },
		mode: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = A(null), r = A(null);
		function i(e) {
			let t = n.value, r = t?.getContext("2d");
			if (!t || !r) return;
			let i = W(e);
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
			let o = G(e, t, n, 256), s = a.createImageData(o.columns, 256);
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
			let e = Z(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && i(e.data), (t.mode === "wave" || t.mode === "both") && s(e.data, e.width, e.height));
		}
		return _(() => [t.tick, t.mode], () => requestAnimationFrame(c)), o(c), (t, i) => (g(), C("div", xt, [e.mode === "hist" || e.mode === "both" ? (g(), C("div", St, [a("span", Ct, b(D(B)("viewer.studio.histogram", "Histogram")), 1), a("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : u("", !0), e.mode === "wave" || e.mode === "both" ? (g(), C("div", wt, [a("span", Tt, b(D(B)("viewer.studio.waveform", "Waveform")), 1), a("canvas", {
			ref_key: "wave",
			ref: r,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : u("", !0)]));
	}
}), Dt = ["title"], Ot = { class: "mjr-studio-slider__head" }, kt = { class: "mjr-studio-slider__value" }, At = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], jt = /* @__PURE__ */ d({
	__name: "StudioSlider",
	props: /*@__PURE__*/ j({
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
		let t = e, n = v(e, "modelValue"), r = A(null), i = A(!1), o = m(() => (n.value - t.min) / (t.max - t.min) * 100), s = m(() => t.format ? t.format(n.value) : String(n.value));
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
		}, [a("div", Ot, [a("span", null, b(e.label), 1), a("span", kt, b(s.value), 1)]), a("div", {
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
		}, null, 4)], 40, At)], 40, Dt));
	}
}), Mt = ["aria-label"], Nt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Pt = { class: "mjr-studio-rail__title" }, Ft = { class: "mjr-studio-seg" }, It = { class: "mjr-studio-rail__title" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-seg" }, zt = { class: "mjr-studio-rail__title" }, Bt = { class: "mjr-studio-seg is-wrap" }, Vt = { class: "mjr-studio-rail__title" }, Ht = { class: "mjr-studio-seg is-wrap" }, Ut = { class: "mjr-studio-rail__title" }, Wt = { class: "mjr-studio-seg is-wrap" }, Gt = { class: "mjr-studio-rail__title" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-seg is-wrap" }, Jt = { class: "mjr-studio-rail__b" }, Yt = ["title"], Xt = { class: "mjr-studio-seg" }, Zt = /* @__PURE__ */ d({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ j({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ j([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: t, emit: n }) {
		let d = v(e, "tools"), h = e, _ = n, y = A(null), w = A(0), E = A(null), O = [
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
		], k = [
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
		], te = [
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
		], j = [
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
		], M = m(() => Te.filter((e) => !(h.isVideo && e.imageOnly))), N = m(() => Math.abs(d.value.exposure) > .001 || Math.abs(d.value.gamma - 1) > .001);
		function P(e, t) {
			if (y.value === e) {
				y.value = null;
				return;
			}
			let n = t.currentTarget, r = E.value?.getBoundingClientRect().top ?? 0;
			w.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), y.value = e;
		}
		function F() {
			let e = xe();
			d.value.exposure = e.exposure, d.value.gamma = e.gamma;
		}
		function I() {
			let e = xe();
			Object.assign(d.value, {
				...e,
				loupeSize: d.value.loupeSize,
				loupeZoom: d.value.loupeZoom
			}), y.value = null;
		}
		function L(e) {
			d.value.compare = d.value.compare === e ? "off" : e;
		}
		function R(e) {
			y.value && (E.value?.contains(e.target) || (y.value = null));
		}
		o(() => {
			document.addEventListener("pointerdown", R, !0);
		}), ee(() => {
			document.removeEventListener("pointerdown", R, !0);
		});
		let z = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, ne = (e) => e.toFixed(2), re = (e) => `${Math.round(e * 100)}%`, ie = (e) => `${e}×`, ae = (e) => `${e}px`;
		function oe() {
			return y.value ? (y.value = null, !0) : !1;
		}
		return t({ closePanel: oe }), (t, n) => {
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
				"aria-label": D(B)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (g(), C(r, { key: 0 }, [
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.channel !== "rgb",
							"is-open": y.value === "channels"
						}]),
						title: D(B)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => P("channels", e)
					}, {
						default: f(() => [n[27] ||= a("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), d.value.channel === "rgb" ? u("", !0) : (g(), C("span", Nt, b(d.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": N.value,
							"is-open": y.value === "exposure"
						}]),
						title: D(B)("viewer.studio.exposure", "Exposure / gamma"),
						onClick: n[1] ||= (e) => P("exposure", e)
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
						title: D(B)("viewer.studio.zebra", "Zebra highlights (Z)"),
						onClick: n[2] ||= (e) => P("zebra", e)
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
						title: D(B)("viewer.studio.scopes", "Scopes (S)"),
						onClick: n[3] ||= (e) => P("scopes", e)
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
					title: D(B)("viewer.studio.grid", "Guides (G)"),
					onClick: n[4] ||= (e) => P("grid", e)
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
					title: D(B)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => P("aspect", e)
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
						title: D(B)("viewer.studio.probe", "Pixel probe (P)"),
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
						title: D(B)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
						onClick: n[7] ||= (e) => d.value.loupe = !d.value.loupe,
						onContextmenu: n[8] ||= p((e) => P("loupe", e), ["prevent"])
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
					title: D(B)("viewer.studio.compareTool", "Compare A/B (C)"),
					onClick: n[9] ||= (e) => P("compare", e)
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
					title: D(B)("viewer.studio.copy", "Copy image / frame to clipboard"),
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
					title: D(B)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: I
				}, {
					default: f(() => [...n[40] ||= [a("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Mt), y.value ? (g(), C("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: x({ top: `${w.value}px` }),
				role: "dialog"
			}, [y.value === "channels" ? (g(), C(r, { key: 0 }, [a("div", Pt, b(D(B)("viewer.studio.channels", "Channels")), 1), a("div", Ft, [(g(), C(r, null, c(O, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.channel === e.value }),
				onClick: (t) => d.value.channel = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "exposure" ? (g(), C(r, { key: 1 }, [
				a("div", It, b(D(B)("viewer.studio.exposure", "Exposure / gamma")), 1),
				l(jt, {
					modelValue: d.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => d.value.exposure = e,
					label: D(B)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: z
				}, null, 8, ["modelValue", "label"]),
				l(jt, {
					modelValue: d.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => d.value.gamma = e,
					label: D(B)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: ne
				}, null, 8, ["modelValue", "label"]),
				l(o, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: F
				}, {
					default: f(() => [S(b(D(B)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : y.value === "zebra" ? (g(), C(r, { key: 2 }, [
				a("div", Lt, b(D(B)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				a("div", Rt, [l(o, {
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
				l(jt, {
					modelValue: d.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => d.value.zebraThreshold = e,
					label: D(B)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: re
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "scopes" ? (g(), C(r, { key: 3 }, [a("div", zt, b(D(B)("viewer.studio.scopes", "Scopes (S)")), 1), a("div", Bt, [(g(), C(r, null, c(k, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.scopes === e.value }),
				onClick: (t) => d.value.scopes = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "grid" ? (g(), C(r, { key: 4 }, [a("div", Vt, b(D(B)("viewer.studio.grid", "Guides (G)")), 1), a("div", Ht, [(g(), C(r, null, c(te, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.grid === e.value }),
				onClick: (t) => d.value.grid = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "aspect" ? (g(), C(r, { key: 5 }, [
				a("div", Ut, b(D(B)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				a("div", Wt, [(g(), C(r, null, c(j, (e) => l(o, {
					key: e.value,
					type: "button",
					class: T({ "is-on": d.value.aspect === e.value }),
					onClick: (t) => d.value.aspect = e.value
				}, {
					default: f(() => [S(b(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				l(jt, {
					modelValue: d.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => d.value.maskOpacity = e,
					label: D(B)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: re
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "loupe" ? (g(), C(r, { key: 6 }, [
				a("div", Gt, b(D(B)("viewer.studio.loupeTitle", "Loupe")), 1),
				l(jt, {
					modelValue: d.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => d.value.loupeZoom = e,
					label: D(B)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: ie
				}, null, 8, ["modelValue", "label"]),
				l(jt, {
					modelValue: d.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => d.value.loupeSize = e,
					label: D(B)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: ae
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "compare" ? (g(), C(r, { key: 7 }, [
				a("div", Kt, b(D(B)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				a("div", qt, [(g(!0), C(r, null, c(M.value, (e) => (g(), i(o, {
					key: e.value,
					type: "button",
					class: T({ "is-on": d.value.compare === e.value }),
					onClick: (t) => L(e.value)
				}, {
					default: f(() => [S(b(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				a("div", Jt, [
					n[46] ||= a("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					l(o, {
						type: "button",
						class: "mjr-studio-btn",
						title: D(B)("viewer.studio.prevB", "Previous B"),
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
					}, b(e.compareName || "—"), 9, Yt),
					l(o, {
						type: "button",
						class: "mjr-studio-btn",
						title: D(B)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => _("cycle-b", 1)
					}, {
						default: f(() => [...n[45] ||= [a("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				a("div", Xt, [l(o, {
					type: "button",
					title: D(B)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => _("pin-b")
				}, {
					default: f(() => [n[47] ||= a("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), S(" " + b(D(B)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), l(o, {
					type: "button",
					title: D(B)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => _("swap")
				}, {
					default: f(() => [n[48] ||= a("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), S(" " + b(D(B)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				d.value.compare === "wipe" || d.value.compare === "wipeV" ? (g(), i(jt, {
					key: 0,
					modelValue: d.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => d.value.wipe = e,
					label: D(B)("viewer.studio.wipe", "Wipe"),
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
}), Qt = /* @__PURE__ */ d({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = A(null), r = 0;
		function i() {
			let e = n.value, i = Z(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = Ce(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return _(() => [t.tick, t.threshold], i), o(i), (e, t) => (g(), C("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "mjr-studio-zebra",
			"aria-hidden": "true"
		}, null, 512));
	}
}), $t = ["aria-label"], en = { class: "mjr-studio__header" }, tn = { class: "mjr-studio__nav" }, nn = { class: "mjr-studio__counter" }, rn = { class: "mjr-studio__title" }, an = ["title"], on = { class: "mjr-studio__summary" }, sn = { class: "mjr-studio__actions" }, cn = ["title"], ln = { class: "mjr-studio__body" }, un = {
	key: 4,
	class: "mjr-studio__unsupported"
}, dn = { class: "mjr-studio__review" }, fn = { class: "mjr-studio__review-row" }, pn = { class: "mjr-studio__label" }, mn = {
	class: "mjr-studio__tabs",
	role: "tablist"
}, hn = { class: "mjr-studio__tab-body" }, gn = ["aria-label"], _n = {
	key: 0,
	alt: "",
	loading: "lazy",
	draggable: "false"
}, vn = {
	key: 1,
	class: "pi pi-file",
	"aria-hidden": "true"
}, yn = {
	key: 2,
	class: "pi pi-play mjr-studio__thumb-badge",
	"aria-hidden": "true"
}, bn = /* @__PURE__ */ d({
	__name: "StudioViewer",
	setup(t) {
		let d = A(null), h = A(null), v = A(null), y = A(null), x = A(!0), O = A("generation"), j = A(!1), N = A(1), F = w(null), I = w(null), L = null, V = m(() => Q.assets[Q.index] ?? null), H = m(() => F.value ?? V.value), U = m(() => K(V.value)), W = ce(() => V.value ? ie(V.value) : ""), G = m(() => Q.assets.length), _e = m(() => we(H.value)), ve = m(() => he(H.value, I.value)), be = m(() => Number(I.value?.frame_count) || null), Ce = m(() => Number(H.value?.rating) || 0), Te = m(() => Array.isArray(H.value?.tags) ? H.value.tags : []), De = A(0), Oe = () => {
			De.value = d.value?.clientWidth || window.innerWidth;
		};
		o(() => {
			Oe(), window.addEventListener("resize", Oe);
		}), ee(() => window.removeEventListener("resize", Oe));
		let ke = m(() => {
			let e = Math.max(3, Math.ceil(De.value / 140) + 2), { start: t, end: n } = ye(G.value, Q.index, e);
			return Q.assets.slice(t, n).map((e, n) => ({
				asset: e,
				index: t + n
			}));
		}), q = E(xe()), je = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, J = A(null), Me = A(0), Y = null, X = -1, Z = m(() => U.value === "image" || U.value === "video"), Ne = m(() => {
			if (!Z.value) return null;
			let e = J.value, t = Q.assets, n = Q.index;
			return e != null && e !== n && t[e] && K(t[e]) === U.value ? e : ge(t, n, 1, (e) => K(e) === U.value);
		}), Pe = m(() => Ne.value != null), Ie = m(() => Ne.value == null ? null : Q.assets[Ne.value]), Le = m(() => q.compare !== "off" && !!Ie.value), Ve = ce(() => Le.value && Ie.value ? ie(Ie.value) : ""), He = m(() => Le.value && q.compare === "subtract" && U.value === "image" ? Ve.value : null), Ue = m(() => Z.value && (Ae(q) || He.value) ? `url(#${je})` : ""), We = m(() => Z.value && (q.zebra || q.scopes !== "off"));
		function $() {
			return U.value === "image" ? h.value?.getSource?.() ?? null : U.value === "video" ? v.value?.getSource?.() ?? null : null;
		}
		function Ge() {
			return U.value === "image" ? h.value?.getBox?.() ?? null : U.value === "video" ? v.value?.getBox?.() ?? null : null;
		}
		function Ke() {
			Me.value += 1;
		}
		function qe() {
			Y && clearInterval(Y), Y = null;
		}
		_([
			We,
			U,
			() => Q.open
		], ([e, t, n]) => {
			qe(), e && n && t === "video" && (X = -1, Y = setInterval(() => {
				let e = $()?.currentTime ?? -1;
				e !== X && (X = e, Ke());
			}, 120));
		}, { immediate: !0 }), _(We, (e) => {
			e && n(Ke);
		});
		function Je(e) {
			let t = Ne.value ?? Q.index, n = ge(Q.assets, t, e, (e, t) => t !== Q.index && K(e) === U.value);
			n != null && (J.value = n);
		}
		function Ye() {
			J.value = Q.index;
			let e = ge(Q.assets, Q.index, 1, (e) => K(e) === U.value);
			e != null && ze(e), q.compare === "off" && (q.compare = "wipe");
		}
		function Xe() {
			let e = Ne.value;
			e != null && (J.value = Q.index, ze(e));
		}
		function Ze() {
			Pe.value && (q.compare = q.compare === "off" ? "wipe" : "off");
		}
		async function $e() {
			let e = await Fe($()), t = window.ClipboardItem;
			if (!e || !t || !navigator.clipboard?.write) R(B("viewer.studio.copyFailed", "Could not copy this image"), "error");
			else try {
				await navigator.clipboard.write([new t({ "image/png": e })]), R(B("viewer.studio.copied", "Copied to clipboard"), "success");
			} catch (e) {
				console.debug?.(e), R(B("viewer.studio.copyFailed", "Could not copy this image"), "error");
			}
		}
		let et = [
			"off",
			"hist",
			"wave",
			"both"
		], tt = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function nt(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		_(() => Q.session, () => {
			J.value = null, q.compare = Q.compare || "off", n(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && dt(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function rt(e) {
			if (L?.abort(), F.value = null, I.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			L = t;
			try {
				let n = await Ee(e, {
					getAssetMetadata: re,
					getFileMetadataScoped: ne,
					signal: t?.signal
				});
				L === t && V.value === e && (F.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = K(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await z(e.id, t ? { signal: t.signal } : {});
				L === t && n?.ok && (I.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		_(V, (e) => void rt(e), { immediate: !0 });
		let at = null;
		function ot() {
			at?.isConnected && at.focus({ preventScroll: !0 }), at = null;
		}
		_(() => Q.open, async (e) => {
			if (e) {
				if (at = document.activeElement instanceof HTMLElement ? document.activeElement : null, await n(), !Q.open) return;
				d.value?.focus?.(), window.addEventListener("keydown", ft, !0);
			} else ot(), window.removeEventListener("keydown", ft, !0), qe(), v.value?.release?.(), L?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.();
		}, { immediate: !0 }), ee(() => {
			ot(), window.removeEventListener("keydown", ft, !0), qe(), L?.abort();
		});
		function st() {
			let e = V.value;
			Re(), e?.id != null && window.dispatchEvent(new CustomEvent(M, { detail: { assetId: String(e.id) } }));
		}
		function ct() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		function lt() {
			if (!W.value) return;
			let e = document.createElement("a");
			e.href = W.value, e.download = String(V.value?.filename || ""), e.click();
		}
		async function ut(e) {
			let t = V.value;
			if (!t) return;
			let n = Math.max(0, Math.min(5, e)), r = await ae(t, n);
			r?.ok ? (t.rating = n, F.value = F.value ? {
				...F.value,
				rating: n
			} : t, window.dispatchEvent(new CustomEvent(P, { detail: {
				assetId: t.id == null ? "" : String(t.id),
				rating: n
			} }))) : R(r?.error || B("toast.ratingUpdateFailed", "Rating update failed"), "error");
		}
		function dt(e) {
			return !!e?.closest?.("input, textarea, select, [contenteditable='true']");
		}
		function ft(e) {
			if (!Q.open) return;
			if (dt(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = U.value === "video" || U.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Z.value && i, o = !0;
			n === "Escape" && y.value?.closePanel?.() || (n === "Escape" ? st() : r === "c" && (e.ctrlKey || e.metaKey) && Z.value ? $e() : n === "ArrowLeft" && !e.shiftKey ? Be(-1) : n === "ArrowRight" && !e.shiftKey ? Be(1) : n === "ArrowLeft" && e.shiftKey && t ? v.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? v.value?.seekBy?.(5) : n === "Home" ? ze(0) : n === "End" ? ze(G.value - 1) : n === " " && t ? v.value?.togglePlay?.() : n === "," && t ? v.value?.stepFrame?.(-1) : n === "." && t ? v.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? v.value?.setLoopA?.() : (n === "o" || n === "O") && t ? v.value?.setLoopB?.() : (n === "u" || n === "U") && t ? v.value?.clearLoop?.() : (n === "m" || n === "M") && t ? v.value?.toggleMute?.() : n === "]" && t ? v.value?.cycleRate?.(1) : n === "[" && t ? v.value?.cycleRate?.(-1) : n === "Tab" ? x.value = !x.value : n === "f" || n === "F" ? ct() : (n === "+" || n === "=") && U.value === "image" ? h.value?.zoomBy?.(1.25) : n === "-" && U.value === "image" ? h.value?.zoomBy?.(.8) : n === "0" && U.value === "image" && e.altKey ? h.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? ut(Number(n)) : r === "c" && i && Pe.value ? Ze() : r === "b" && i && Pe.value ? Ye() : r === "x" && i && Le.value ? Xe() : r === "z" && a ? q.zebra = !q.zebra : r === "s" && a ? q.scopes = nt(et, q.scopes) : r === "g" && i && Z.value ? q.grid = nt(tt, q.grid) : r === "p" && a ? q.probe = !q.probe : r === "l" && a ? q.loupe = !q.loupe : r === "r" && a ? Object.assign(q, xe(), {
				loupeSize: q.loupeSize,
				loupeZoom: q.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function pt(e) {
			let t = Math.min(768, Math.round(320 * (globalThis.devicePixelRatio || 1))), n = oe(e, t);
			return n && fe.hasBlob?.(n) ? n : oe(e, 192) || "";
		}
		return (t, n) => {
			let o = s("MButton");
			return g(), i(te, { to: "body" }, [D(Q).open ? (g(), C("div", {
				key: 0,
				ref_key: "overlay",
				ref: d,
				class: T(["mjr-assets-manager mjr-studio", { "is-inspector-closed": !x.value }]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": D(B)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				a("header", en, [
					a("div", tn, [
						l(o, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(B)("viewer.studio.prev", "Previous (←)"),
							disabled: G.value < 2,
							onClick: n[0] ||= (e) => D(Be)(-1)
						}, {
							default: f(() => [...n[14] ||= [a("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						a("span", nn, b(D(Q).index + 1) + " / " + b(G.value), 1),
						l(o, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(B)("viewer.studio.next", "Next (→)"),
							disabled: G.value < 2,
							onClick: n[1] ||= (e) => D(Be)(1)
						}, {
							default: f(() => [...n[15] ||= [a("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					a("div", rn, [a("span", {
						class: "mjr-studio__filename",
						title: H.value?.filepath || H.value?.filename
					}, b(H.value?.filename), 9, an), a("span", on, b(_e.value), 1)]),
					a("div", sn, [
						U.value === "image" ? (g(), C(r, { key: 0 }, [
							a("span", {
								class: "mjr-studio-chip",
								title: D(B)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, b(Math.round(N.value * 100)) + "%", 9, cn),
							l(o, {
								type: "button",
								class: "mjr-studio-btn",
								title: D(B)("viewer.studio.fit", "Fit"),
								onClick: n[2] ||= (e) => h.value?.fit()
							}, {
								default: f(() => [...n[16] ||= [a("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							l(o, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: D(B)("viewer.studio.actualSize", "Actual size"),
								onClick: n[3] ||= (e) => h.value?.actualSize()
							}, {
								default: f(() => [...n[17] ||= [S("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							l(o, {
								type: "button",
								class: T(["mjr-studio-btn", { "is-on": j.value }]),
								title: D(B)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: n[4] ||= (e) => j.value = !j.value
							}, {
								default: f(() => [...n[18] ||= [a("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : u("", !0),
						Pe.value ? (g(), i(o, {
							key: 1,
							type: "button",
							class: T(["mjr-studio-btn", { "is-on": Le.value }]),
							title: D(B)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: Ze
						}, {
							default: f(() => [...n[19] ||= [a("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : u("", !0),
						l(o, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(B)("viewer.studio.download", "Download"),
							onClick: lt
						}, {
							default: f(() => [...n[20] ||= [a("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						l(o, {
							type: "button",
							class: T(["mjr-studio-btn", { "is-on": x.value }]),
							title: D(B)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: n[5] ||= (e) => x.value = !x.value
						}, {
							default: f(() => [...n[21] ||= [a("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						l(o, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(B)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: ct
						}, {
							default: f(() => [...n[22] ||= [a("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						l(o, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: D(B)("viewer.studio.close", "Close (Esc)"),
							onClick: st
						}, {
							default: f(() => [...n[23] ||= [a("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				a("main", ln, [a("section", { class: T(["mjr-studio__stage", { "has-rail": Z.value }]) }, [
					Ue.value ? (g(), i(Qe, {
						key: 0,
						"filter-id": je,
						channel: D(q).channel,
						exposure: D(q).exposure,
						gamma: D(q).gamma,
						"subtract-src": He.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : u("", !0),
					U.value === "image" ? (g(), i(mt, {
						ref_key: "imageStage",
						ref: h,
						key: `img:${D(W)}`,
						wipe: D(q).wipe,
						"onUpdate:wipe": n[6] ||= (e) => D(q).wipe = e,
						src: D(W),
						alt: V.value?.filename,
						checker: j.value,
						"media-filter": Ue.value,
						"compare-src": D(Ve),
						compare: D(q).compare,
						class: T({ "is-probing": D(q).probe || D(q).loupe }),
						onZoom: n[7] ||= (e) => N.value = e,
						onLoaded: Ke,
						onDismiss: st
					}, {
						overlay: f(({ width: e, height: t }) => [D(q).zebra ? (g(), i(Qt, {
							key: 0,
							"get-source": $,
							threshold: D(q).zebraThreshold,
							tick: Me.value
						}, null, 8, ["threshold", "tick"])) : u("", !0), l(it, {
							width: e,
							height: t,
							grid: D(q).grid,
							aspect: D(q).aspect,
							"mask-opacity": D(q).maskOpacity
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
					])) : U.value === "video" || U.value === "audio" ? (g(), i(Se, {
						ref_key: "player",
						ref: v,
						key: `media:${D(W)}`,
						wipe: D(q).wipe,
						"onUpdate:wipe": n[8] ||= (e) => D(q).wipe = e,
						src: D(W),
						kind: U.value,
						fps: ve.value,
						"frame-count": be.value,
						filename: V.value?.filename,
						"media-filter": Ue.value,
						"compare-src": D(Ve),
						compare: D(q).compare,
						class: T({ "is-probing": D(q).probe || D(q).loupe }),
						"light-dismiss": "",
						onDismiss: st
					}, {
						overlay: f(({ width: e, height: t }) => [D(q).zebra ? (g(), i(Qt, {
							key: 0,
							"get-source": $,
							threshold: D(q).zebraThreshold,
							tick: Me.value
						}, null, 8, ["threshold", "tick"])) : u("", !0), l(it, {
							width: e,
							height: t,
							grid: D(q).grid,
							aspect: D(q).aspect,
							"mask-opacity": D(q).maskOpacity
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
					])) : U.value === "model3d" ? (g(), i(ht, {
						key: `3d:${D(W)}`,
						asset: V.value,
						src: D(W)
					}, null, 8, ["asset", "src"])) : (g(), C("div", un, [n[24] ||= a("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), a("span", null, b(D(B)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Z.value ? (g(), i(Zt, {
						key: 5,
						ref_key: "toolRail",
						ref: y,
						tools: D(q),
						"onUpdate:tools": n[9] ||= (e) => k(q) ? q.value = e : q = e,
						"is-video": U.value === "video",
						"can-analyse": Z.value,
						"can-compare": Pe.value,
						"compare-name": Ie.value?.filename,
						onCycleB: Je,
						onPinB: Ye,
						onSwap: Xe,
						onCopy: $e
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : u("", !0),
					Z.value && D(q).scopes !== "off" ? (g(), i(Et, {
						key: 6,
						"get-source": $,
						mode: D(q).scopes,
						tick: Me.value
					}, null, 8, ["mode", "tick"])) : u("", !0),
					Z.value && (D(q).probe || D(q).loupe) ? (g(), i(bt, {
						key: 7,
						"get-source": $,
						"get-box": Ge,
						probe: D(q).probe,
						loupe: D(q).loupe,
						"loupe-size": D(q).loupeSize,
						"loupe-zoom": D(q).loupeZoom,
						"media-filter": He.value ? "" : Ue.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : u("", !0)
				], 2), x.value && H.value ? (g(), C("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: n[13] ||= p(() => {}, ["stop"])
				}, [
					a("div", dn, [a("div", fn, [a("span", pn, b(D(B)("sidebar.rating", "Rating")), 1), (g(), i(de, {
						key: `r:${H.value.id}`,
						asset: H.value,
						"model-value": Ce.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (g(), i(me, {
						key: `t:${H.value.id}`,
						asset: H.value,
						"model-value": Te.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					a("nav", mn, [
						l(o, {
							type: "button",
							role: "tab",
							class: T({ "is-active": O.value === "generation" }),
							onClick: n[10] ||= (e) => O.value = "generation"
						}, {
							default: f(() => [S(b(D(B)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						l(o, {
							type: "button",
							role: "tab",
							class: T({ "is-active": O.value === "workflow" }),
							onClick: n[11] ||= (e) => O.value = "workflow"
						}, {
							default: f(() => [S(b(D(B)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						l(o, {
							type: "button",
							role: "tab",
							class: T({ "is-active": O.value === "file" }),
							onClick: n[12] ||= (e) => O.value = "file"
						}, {
							default: f(() => [S(b(D(B)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					a("div", hn, [O.value === "generation" ? (g(), i(ue, {
						key: `g:${H.value.id}`,
						asset: H.value
					}, null, 8, ["asset"])) : O.value === "workflow" ? (g(), i(pe, {
						key: `w:${H.value.id}`,
						asset: H.value
					}, null, 8, ["asset"])) : (g(), i(se, {
						key: `f:${H.value.id}`,
						asset: H.value
					}, null, 8, ["asset"]))])
				], 32)) : u("", !0)]),
				G.value > 1 ? (g(), C("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": D(B)("viewer.studio.filmstrip", "Filmstrip")
				}, [(g(!0), C(r, null, c(ke.value, (t) => (g(), i(o, {
					key: `${t.index}:${t.asset?.id ?? t.asset?.filename}`,
					type: "button",
					role: "option",
					class: T(["mjr-studio__thumb", { "is-current": t.index === D(Q).index }]),
					"aria-selected": t.index === D(Q).index,
					title: t.asset?.filename,
					onClick: (e) => D(ze)(t.index)
				}, {
					default: f(() => [pt(t.asset) ? e((g(), C("img", _n, null, 512)), [[D(le), pt(t.asset)]]) : (g(), C("i", vn)), D(K)(t.asset) === "video" ? (g(), C("i", yn)) : u("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, gn)) : u("", !0)
			], 10, $t)) : u("", !0)]);
		};
	}
}), xn = /* @__PURE__ */ d({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function i(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			n.length && Le(n, Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), String(t?.mode || "").trim().toLowerCase()) && (t.handled = !0);
		}
		return o(() => {
			try {
				L();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.addEventListener(N.OPEN_VIEWER, i);
			} catch (e) {
				console.debug?.(e);
			}
			n("ready");
		}), h(() => {
			try {
				window.removeEventListener(N.OPEN_VIEWER, i);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				I();
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, t) => (g(), C(r, null, [l(bn), l(q)], 64));
	}
});
export { xn as default };
