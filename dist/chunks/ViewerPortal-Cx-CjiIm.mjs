import { Gt as e, an as t, bn as n, d as r, dn as i, l as a, o, w as s } from "./client-D4e1ehEI.mjs";
import { a as c, i as l, r as u } from "./floatingViewerManager-RmLmFzhH.mjs";
import { i as d, r as f, t as p } from "./events-1iwo5blr.mjs";
import { a as ee, d as m, f as h, i as g, n as _, p as te, r as ne, t as re } from "./TagsEditor-DQn2mcbS.mjs";
import { $ as ie, A as ae, B as oe, C as v, D as y, E as b, H as x, J as se, K as S, M as C, O as w, P as T, Q as E, S as D, T as O, U as k, V as ce, W as A, X as j, Y as M, b as le, gt as N, ht as P, j as F, k as I, lt as ue, mt as L, ot as de, pt as R, q as fe, rt as pe, st as z, w as me, z as B } from "./mjr-primevue-C07IsEdU.mjs";
import { C as V, _ as H, a as he, b as ge, c as U, d as W, f as G, g as _e, h as ve, i as ye, l as be, m as xe, n as Se, o as K, p as Ce, r as we, s as Te, t as Ee, u as De, v as Oe, x as ke, y as Ae } from "./genInfo-B9bfMt2P.mjs";
// ui/vue/components/viewer/FloatingViewerHost.vue
var q = /* @__PURE__ */ T({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = z(null), n = null;
		return x(() => {
			n = c(t.value);
		}), k(() => {
			n?.(), n = null;
		}), (e, n) => (A(), I("div", {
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
var Q = de({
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
}, Je = ["exponent"], Ye = ["exponent"], Xe = ["exponent"], Ze = ["values"], Qe = /* @__PURE__ */ T({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let t = e, n = O(() => be(t.channel)), r = O(() => ve(t.exposure)), i = O(() => H(t.gamma));
		return (t, a) => (A(), I("svg", Ve, [b("defs", null, [b("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (A(), I(v, { key: 0 }, [b("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, Ue), a[0] ||= ae("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : w("", !0),
			b("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				b("feFuncR", {
					type: "linear",
					slope: r.value
				}, null, 8, $),
				b("feFuncG", {
					type: "linear",
					slope: r.value
				}, null, 8, Ge),
				b("feFuncB", {
					type: "linear",
					slope: r.value
				}, null, 8, Ke)
			], 8, We),
			b("feComponentTransfer", qe, [
				b("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Je),
				b("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ye),
				b("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Xe)
			]),
			n.value ? (A(), I("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: n.value
			}, null, 8, Ze)) : w("", !0)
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
], it = /* @__PURE__ */ T({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = O(() => Oe(t.width, t.height, t.grid)), r = O(() => U(t.width, t.height, t.aspect)), i = O(() => {
			let e = r.value;
			if (!e) return "";
			let { width: n, height: i } = t;
			return `M0 0H${n}V${i}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), a = O(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!r.value));
		return (t, o) => a.value ? (A(), I("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			i.value ? (A(), I("path", {
				key: 0,
				d: i.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, et)) : w("", !0),
			r.value ? (A(), I("rect", {
				key: 1,
				x: r.value.x,
				y: r.value.y,
				width: r.value.w,
				height: r.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, tt)) : w("", !0),
			(A(!0), I(v, null, S(n.value.lines, (e, t) => (A(), I("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, nt))), 128)),
			(A(!0), I(v, null, S(n.value.rects, (e, t) => (A(), I("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt))), 128))
		], 8, $e)) : w("", !0);
	}
}), at = ["src", "alt"], ot = ["src"], st = ["src"], ct = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, lt = { class: "is-sep" }, ut = {
	key: 1,
	class: "mjr-studio-stage__error"
}, dt = .05, ft = 32, pt = 16, mt = /* @__PURE__ */ T({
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
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = z(null), o = z(null), s = z(null), c = z({
			w: 0,
			h: 0
		}), l = z(1), u = z({
			x: 0,
			y: 0
		}), d = z(!0), f = z(!1), p = z(!1), ee = z(!1), m = null, h = null, g = O(() => !!r.compareSrc && r.compare !== "off"), _ = O(() => g.value && r.compare === "side"), te = O(() => g.value && (r.compare === "wipe" || r.compare === "wipeV")), ne = O(() => g.value ? De(r.compare) : null), re = O(() => g.value && r.compare !== "subtract");
		function ae() {
			return _.value ? c.value.w * 2 + pt : c.value.w;
		}
		function oe() {
			let e = a.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function v() {
			let { w: e, h: t } = oe();
			return !c.value.w || !c.value.h || !e || !t ? 1 : Math.min(e / ae(), t / c.value.h);
		}
		function y() {
			d.value = !0, l.value = v(), u.value = {
				x: _.value ? -((c.value.w + pt) / 2) * l.value : 0,
				y: 0
			}, i("zoom", l.value);
		}
		function se(e, t) {
			let n = Math.max(dt, Math.min(ft, e)), { w: r, h: a } = oe(), o = t ? t.x - r / 2 : 0, s = t ? t.y - a / 2 : 0, c = n / l.value;
			u.value = {
				x: o - (o - u.value.x) * c,
				y: s - (s - u.value.y) * c
			}, l.value = n, d.value = !1, i("zoom", l.value);
		}
		function S(e) {
			se(l.value * e);
		}
		function C() {
			se(1), u.value = {
				x: 0,
				y: 0
			};
		}
		function T() {
			d.value ? C() : y();
		}
		function E(e) {
			e.preventDefault();
			let t = a.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			se(l.value * n, t ? {
				x: e.clientX - t.left,
				y: e.clientY - t.top
			} : void 0);
		}
		function k(e) {
			e.button === 0 && (m = {
				x: e.clientX,
				y: e.clientY,
				ox: u.value.x,
				oy: u.value.y,
				id: e.pointerId,
				t: Date.now()
			}, p.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId));
		}
		function M(e) {
			m && (u.value = {
				x: m.ox + e.clientX - m.x,
				y: m.oy + e.clientY - m.y
			}, Math.abs(e.clientX - m.x) + Math.abs(e.clientY - m.y) > 2 && (d.value = !1));
		}
		function F(e) {
			let t = m;
			t && e.currentTarget?.releasePointerCapture?.(t.id), m = null, p.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === a.value && i("dismiss");
		}
		function ue(e) {
			let t = o.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = r.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			i("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function de(e) {
			ee.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), ue(e);
		}
		function R(e) {
			ee.value && ue(e);
		}
		function pe() {
			ee.value = !1;
		}
		function me(e) {
			let t = e.target;
			c.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, f.value = !1, i("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), y();
		}
		let B = O(() => ({
			width: `${c.value.w}px`,
			height: `${c.value.h}px`,
			transform: `translate(-50%, -50%) translate(${u.value.x}px, ${u.value.y}px) scale(${l.value})`,
			imageRendering: l.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (l.value || 1))
		})), V = O(() => r.mediaFilter ? { filter: r.mediaFilter } : {}), H = O(() => {
			if (ne.value) return { mixBlendMode: ne.value };
			if (te.value) {
				let e = Math.max(0, Math.min(100, r.wipe));
				return { clipPath: r.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), he = O(() => r.compare === "wipeV" ? { top: `${r.wipe}%` } : { left: `${r.wipe}%` });
		return j(() => r.src, () => {
			c.value = {
				w: 0,
				h: 0
			}, f.value = !1;
		}), j(_, () => {
			d.value && y();
		}), x(() => {
			try {
				h = new ResizeObserver(() => {
					d.value && y();
				}), a.value && h.observe(a.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), ce(() => h?.disconnect()), t({
			zoomBy: S,
			fit: y,
			actualSize: C,
			toggleFitActual: T,
			getSource: () => s.value && !f.value ? s.value : null,
			getBox: () => o.value,
			naturalSize: () => ({ ...c.value })
		}), (t, n) => (A(), I("div", {
			ref_key: "stage",
			ref: a,
			class: L(["mjr-studio-stage", {
				"is-checker": e.checker,
				"is-dragging": p.value
			}]),
			onWheel: E,
			onPointerdown: k,
			onPointermove: M,
			onPointerup: F,
			onPointercancel: F,
			onDblclick: T
		}, [
			ie(b("div", {
				class: "mjr-studio-stage__box",
				style: P(B.value)
			}, [
				b("div", {
					ref_key: "box",
					ref: o,
					class: "mjr-studio-stage__layers",
					style: P(V.value)
				}, [(A(), I("img", {
					ref_key: "img",
					ref: s,
					key: e.src,
					class: "mjr-studio-stage__img",
					src: e.src,
					alt: e.alt,
					draggable: "false",
					onLoad: me,
					onError: n[0] ||= (e) => f.value = !0
				}, null, 40, at)), re.value && !_.value ? (A(), I("img", {
					key: `b:${e.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false",
					style: P(H.value)
				}, null, 12, ot)) : w("", !0)], 4),
				fe(t.$slots, "overlay", {
					width: c.value.w,
					height: c.value.h
				}),
				te.value ? (A(), I("div", {
					key: 0,
					class: L(["mjr-studio-stage__divider", {
						"is-vertical": e.compare === "wipeV",
						"is-active": ee.value
					}]),
					style: P(he.value),
					onPointerdown: D(de, ["stop"]),
					onPointermove: R,
					onPointerup: pe,
					onPointercancel: pe,
					onDblclick: n[1] ||= D((e) => i("update:wipe", 50), ["stop"])
				}, [...n[2] ||= [b("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : w("", !0),
				re.value && _.value ? (A(), I("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: P({
						left: `calc(100% + ${pt}px)`,
						filter: e.mediaFilter || void 0
					})
				}, [(A(), I("img", {
					key: `side:${e.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, st))], 4)) : w("", !0)
			], 4), [[le, !f.value]]),
			g.value ? (A(), I("div", ct, [
				n[3] ||= b("span", null, "A", -1),
				b("span", lt, N(e.compare === "wipeV" ? "/" : "|"), 1),
				n[4] ||= b("span", null, "B", -1)
			])) : w("", !0),
			f.value ? (A(), I("div", ut, [n[5] ||= b("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), b("span", null, N(e.alt), 1)])) : w("", !0)
		], 34));
	}
}), ht = /* @__PURE__ */ T({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = z(null), r = null;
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
		return x(() => {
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
		}), ce(i), (e, t) => (A(), I("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= D(() => {}, ["stop"]),
			onPointerdown: t[1] ||= D(() => {}, ["stop"]),
			onContextmenu: t[2] ||= D(() => {}, ["prevent"])
		}, null, 544));
	}
}), gt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, _t = ["width", "height"], vt = { class: "is-dim" }, yt = { class: "is-dim" }, bt = /* @__PURE__ */ T({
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
		let t = e, n = z(null), r = z(null), i = ue(null), a = 0, o = null;
		function s() {
			a = 0;
			let e = o;
			o = null;
			let s = t.getBox(), c = t.getSource();
			if (!e || !s || !c) return;
			let l = s.getBoundingClientRect();
			if (!(e.clientX >= l.left && e.clientX <= l.right && e.clientY >= l.top && e.clientY <= l.bottom) || l.width <= 0 || l.height <= 0) {
				r.value = null, i.value = null;
				return;
			}
			let { w: u, h: d } = Y(c), f = (e.clientX - l.left) / l.width * u, p = (e.clientY - l.top) / l.height * d;
			if (r.value = {
				x: e.clientX,
				y: e.clientY
			}, t.loupe && n.value && Pe(n.value, c, f, p, t.loupeZoom), t.probe) {
				let e = Ne(c, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					..._e(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function c(e) {
			o = e, a ||= requestAnimationFrame(s);
		}
		return x(() => window.addEventListener("pointermove", c, { passive: !0 })), ce(() => {
			window.removeEventListener("pointermove", c), a && cancelAnimationFrame(a);
		}), (t, a) => r.value ? (A(), I("div", gt, [e.loupe ? (A(), I("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: P({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + 18}px`,
				width: `${e.loupeSize}px`,
				height: `${e.loupeSize}px`
			})
		}, [b("canvas", {
			ref_key: "loupeCanvas",
			ref: n,
			width: e.loupeSize,
			height: e.loupeSize,
			style: P(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, _t), a[0] ||= b("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : w("", !0), e.probe && i.value ? (A(), I("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: P({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			b("span", {
				class: "mjr-studio-probe__swatch",
				style: P({ background: i.value.hex })
			}, null, 4),
			b("span", null, N(i.value.hex), 1),
			b("span", vt, N(i.value.rgb), 1),
			b("span", yt, "L " + N(i.value.luma) + " · " + N(i.value.x) + "," + N(i.value.y), 1)
		], 4)) : w("", !0)])) : w("", !0);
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
}, Tt = { class: "mjr-studio-scopes__label" }, Et = /* @__PURE__ */ T({
	__name: "StudioScopes",
	props: {
		getSource: { type: Function },
		mode: {},
		tick: {}
	},
	setup(e) {
		let n = e, r = z(null), i = z(null);
		function a(e) {
			let t = r.value, n = t?.getContext("2d");
			if (!t || !n) return;
			let i = W(e);
			n.clearRect(0, 0, t.width, t.height), n.globalCompositeOperation = "lighter";
			let a = (e, r) => {
				n.fillStyle = r;
				for (let r = 0; r < 256; r++) {
					let a = Math.min(1, e[r] / i.max) * t.height;
					n.fillRect(r / 256 * t.width, t.height - a, t.width / 256 + .5, a);
				}
			};
			a(i.r, "rgba(255,70,70,0.75)"), a(i.g, "rgba(70,255,90,0.75)"), a(i.b, "rgba(80,140,255,0.75)"), n.globalCompositeOperation = "source-over", n.strokeStyle = "rgba(255,255,255,0.85)", n.beginPath();
			for (let e = 0; e < 256; e++) {
				let r = t.height - Math.min(1, i.l[e] / i.max) * t.height;
				e === 0 ? n.moveTo(0, r) : n.lineTo(e / 255 * t.width, r);
			}
			n.stroke();
		}
		function o(e, t, n) {
			let r = i.value, a = r?.getContext("2d");
			if (!r || !a) return;
			let o = G(e, t, n, 256), s = a.createImageData(o.columns, 256);
			for (let e = 0; e < o.columns; e++) for (let t = 0; t < 256; t++) {
				let n = o.bins[e * 256 + t];
				if (!n) continue;
				let r = Math.min(255, 40 + n / o.max * 1200), i = ((255 - t) * o.columns + e) * 4;
				s.data[i] = 120, s.data[i + 1] = 255, s.data[i + 2] = 150, s.data[i + 3] = r;
			}
			r.width = o.columns, r.height = 256, a.putImageData(s, 0, 0);
		}
		function s() {
			if (n.mode === "off") return;
			let e = Z(n.getSource(), 256);
			e && ((n.mode === "hist" || n.mode === "both") && a(e.data), (n.mode === "wave" || n.mode === "both") && o(e.data, e.width, e.height));
		}
		return j(() => [n.tick, n.mode], () => requestAnimationFrame(s)), x(s), (n, a) => (A(), I("div", xt, [e.mode === "hist" || e.mode === "both" ? (A(), I("div", St, [b("span", Ct, N(R(t)("viewer.studio.histogram", "Histogram")), 1), b("canvas", {
			ref_key: "hist",
			ref: r,
			width: "256",
			height: "110"
		}, null, 512)])) : w("", !0), e.mode === "wave" || e.mode === "both" ? (A(), I("div", wt, [b("span", Tt, N(R(t)("viewer.studio.waveform", "Waveform")), 1), b("canvas", {
			ref_key: "wave",
			ref: i,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : w("", !0)]));
	}
}), Dt = ["title"], Ot = { class: "mjr-studio-slider__head" }, kt = { class: "mjr-studio-slider__value" }, At = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], jt = /* @__PURE__ */ T({
	__name: "StudioSlider",
	props: /*@__PURE__*/ B({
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
		let t = e, n = M(e, "modelValue"), r = z(null), i = z(!1), a = O(() => (n.value - t.min) / (t.max - t.min) * 100), o = O(() => t.format ? t.format(n.value) : String(n.value));
		function s(e) {
			let n = Math.round((e - t.min) / t.step) * t.step + t.min;
			return Number(Math.max(t.min, Math.min(t.max, n)).toFixed(4));
		}
		function c(e) {
			let i = r.value?.getBoundingClientRect();
			if (!i || i.width <= 0) return;
			let a = Math.max(0, Math.min(1, (e.clientX - i.left) / i.width));
			n.value = s(t.min + a * (t.max - t.min));
		}
		function l(e) {
			i.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), c(e);
		}
		function u(e) {
			i.value && c(e);
		}
		function d() {
			i.value = !1;
		}
		function f(e) {
			let r = e.shiftKey ? 10 : 1;
			if (e.key === "ArrowLeft" || e.key === "ArrowDown") n.value = s(n.value - t.step * r);
			else if (e.key === "ArrowRight" || e.key === "ArrowUp") n.value = s(n.value + t.step * r);
			else return;
			e.preventDefault(), e.stopPropagation();
		}
		function p() {
			t.defaultValue != null && (n.value = t.defaultValue);
		}
		return (t, i) => (A(), I("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: p
		}, [b("div", Ot, [b("span", null, N(e.label), 1), b("span", kt, N(o.value), 1)]), b("div", {
			ref_key: "track",
			ref: r,
			class: "mjr-studio-slider__track",
			role: "slider",
			tabindex: "0",
			"aria-label": e.label,
			"aria-valuemin": e.min,
			"aria-valuemax": e.max,
			"aria-valuenow": n.value,
			onPointerdown: l,
			onPointermove: u,
			onPointerup: d,
			onPointercancel: d,
			onKeydown: f
		}, [b("div", {
			class: "mjr-studio-slider__fill",
			style: P({ width: `${a.value}%` })
		}, null, 4), b("div", {
			class: "mjr-studio-slider__knob",
			style: P({ left: `${a.value}%` })
		}, null, 4)], 40, At)], 40, Dt));
	}
}), Mt = ["aria-label"], Nt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Pt = { class: "mjr-studio-rail__title" }, Ft = { class: "mjr-studio-seg" }, It = { class: "mjr-studio-rail__title" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-seg" }, zt = { class: "mjr-studio-rail__title" }, Bt = { class: "mjr-studio-seg is-wrap" }, Vt = { class: "mjr-studio-rail__title" }, Ht = { class: "mjr-studio-seg is-wrap" }, Ut = { class: "mjr-studio-rail__title" }, Wt = { class: "mjr-studio-seg is-wrap" }, Gt = { class: "mjr-studio-rail__title" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-seg is-wrap" }, Jt = { class: "mjr-studio-rail__b" }, Yt = ["title"], Xt = { class: "mjr-studio-seg" }, Zt = /* @__PURE__ */ T({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ B({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ B([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: n, emit: r }) {
		let i = M(e, "tools"), a = e, o = r, s = z(null), c = z(0), l = z(null), u = [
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
		], d = [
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
		], f = [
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
		], p = [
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
		], ee = O(() => Te.filter((e) => !(a.isVideo && e.imageOnly))), m = O(() => Math.abs(i.value.exposure) > .001 || Math.abs(i.value.gamma - 1) > .001);
		function h(e, t) {
			if (s.value === e) {
				s.value = null;
				return;
			}
			let n = t.currentTarget, r = l.value?.getBoundingClientRect().top ?? 0;
			c.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), s.value = e;
		}
		function g() {
			let e = xe();
			i.value.exposure = e.exposure, i.value.gamma = e.gamma;
		}
		function _() {
			let e = xe();
			Object.assign(i.value, {
				...e,
				loupeSize: i.value.loupeSize,
				loupeZoom: i.value.loupeZoom
			}), s.value = null;
		}
		function te(e) {
			i.value.compare = i.value.compare === e ? "off" : e;
		}
		function ne(e) {
			s.value && (l.value?.contains(e.target) || (s.value = null));
		}
		x(() => {
			document.addEventListener("pointerdown", ne, !0);
		}), ce(() => {
			document.removeEventListener("pointerdown", ne, !0);
		});
		let re = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, ie = (e) => e.toFixed(2), ae = (e) => `${Math.round(e * 100)}%`, oe = (e) => `${e}×`, T = (e) => `${e}px`;
		function k() {
			return s.value ? (s.value = null, !0) : !1;
		}
		return n({ closePanel: k }), (n, r) => {
			let a = se("MButton");
			return A(), I("div", {
				ref_key: "rail",
				ref: l,
				class: "mjr-studio-rail",
				onPointerdown: r[24] ||= D(() => {}, ["stop"]),
				onWheel: r[25] ||= D(() => {}, ["stop"]),
				onDblclick: r[26] ||= D(() => {}, ["stop"])
			}, [b("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": R(t)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (A(), I(v, { key: 0 }, [
					C(a, {
						type: "button",
						class: L(["mjr-studio-rail__btn", {
							"is-on": i.value.channel !== "rgb",
							"is-open": s.value === "channels"
						}]),
						title: R(t)("viewer.studio.channels", "Channels"),
						onClick: r[0] ||= (e) => h("channels", e)
					}, {
						default: E(() => [r[27] ||= b("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), i.value.channel === "rgb" ? w("", !0) : (A(), I("span", Nt, N(i.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					C(a, {
						type: "button",
						class: L(["mjr-studio-rail__btn", {
							"is-on": m.value,
							"is-open": s.value === "exposure"
						}]),
						title: R(t)("viewer.studio.exposure", "Exposure / gamma"),
						onClick: r[1] ||= (e) => h("exposure", e)
					}, {
						default: E(() => [...r[28] ||= [b("i", {
							class: "pi pi-bolt",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					C(a, {
						type: "button",
						class: L(["mjr-studio-rail__btn", {
							"is-on": i.value.zebra,
							"is-open": s.value === "zebra"
						}]),
						title: R(t)("viewer.studio.zebra", "Zebra highlights (Z)"),
						onClick: r[2] ||= (e) => h("zebra", e)
					}, {
						default: E(() => [...r[29] ||= [b("i", {
							class: "pi pi-exclamation-triangle",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					C(a, {
						type: "button",
						class: L(["mjr-studio-rail__btn", {
							"is-on": i.value.scopes !== "off",
							"is-open": s.value === "scopes"
						}]),
						title: R(t)("viewer.studio.scopes", "Scopes (S)"),
						onClick: r[3] ||= (e) => h("scopes", e)
					}, {
						default: E(() => [...r[30] ||= [b("i", {
							class: "pi pi-chart-bar",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					r[31] ||= b("span", { class: "mjr-studio-rail__sep" }, null, -1)
				], 64)) : w("", !0),
				C(a, {
					type: "button",
					class: L(["mjr-studio-rail__btn", {
						"is-on": i.value.grid !== "off",
						"is-open": s.value === "grid"
					}]),
					title: R(t)("viewer.studio.grid", "Guides (G)"),
					onClick: r[4] ||= (e) => h("grid", e)
				}, {
					default: E(() => [...r[32] ||= [b("i", {
						class: "pi pi-th-large",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				C(a, {
					type: "button",
					class: L(["mjr-studio-rail__btn", {
						"is-on": i.value.aspect !== "off",
						"is-open": s.value === "aspect"
					}]),
					title: R(t)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: r[5] ||= (e) => h("aspect", e)
				}, {
					default: E(() => [...r[33] ||= [b("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (A(), I(v, { key: 1 }, [
					r[36] ||= b("span", { class: "mjr-studio-rail__sep" }, null, -1),
					C(a, {
						type: "button",
						class: L(["mjr-studio-rail__btn", { "is-on": i.value.probe }]),
						title: R(t)("viewer.studio.probe", "Pixel probe (P)"),
						onClick: r[6] ||= (e) => i.value.probe = !i.value.probe
					}, {
						default: E(() => [...r[34] ||= [b("i", {
							class: "pi pi-map-marker",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					C(a, {
						type: "button",
						class: L(["mjr-studio-rail__btn", {
							"is-on": i.value.loupe,
							"is-open": s.value === "loupe"
						}]),
						title: R(t)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
						onClick: r[7] ||= (e) => i.value.loupe = !i.value.loupe,
						onContextmenu: r[8] ||= D((e) => h("loupe", e), ["prevent"])
					}, {
						default: E(() => [...r[35] ||= [b("i", {
							class: "pi pi-search-plus",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"])
				], 64)) : w("", !0),
				e.canCompare ? (A(), I(v, { key: 2 }, [r[38] ||= b("span", { class: "mjr-studio-rail__sep" }, null, -1), C(a, {
					type: "button",
					class: L(["mjr-studio-rail__btn", {
						"is-on": i.value.compare !== "off",
						"is-open": s.value === "compare"
					}]),
					title: R(t)("viewer.studio.compareTool", "Compare A/B (C)"),
					onClick: r[9] ||= (e) => h("compare", e)
				}, {
					default: E(() => [...r[37] ||= [b("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"])], 64)) : w("", !0),
				r[41] ||= b("span", { class: "mjr-studio-rail__sep" }, null, -1),
				e.canAnalyse ? (A(), y(a, {
					key: 3,
					type: "button",
					class: "mjr-studio-rail__btn",
					title: R(t)("viewer.studio.copy", "Copy image / frame to clipboard"),
					onClick: r[10] ||= (e) => o("copy")
				}, {
					default: E(() => [...r[39] ||= [b("i", {
						class: "pi pi-copy",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])) : w("", !0),
				C(a, {
					type: "button",
					class: "mjr-studio-rail__btn",
					title: R(t)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: _
				}, {
					default: E(() => [...r[40] ||= [b("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Mt), s.value ? (A(), I("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: P({ top: `${c.value}px` }),
				role: "dialog"
			}, [s.value === "channels" ? (A(), I(v, { key: 0 }, [b("div", Pt, N(R(t)("viewer.studio.channels", "Channels")), 1), b("div", Ft, [(A(), I(v, null, S(u, (e) => C(a, {
				key: e.value,
				type: "button",
				class: L({ "is-on": i.value.channel === e.value }),
				onClick: (t) => i.value.channel = e.value
			}, {
				default: E(() => [F(N(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "exposure" ? (A(), I(v, { key: 1 }, [
				b("div", It, N(R(t)("viewer.studio.exposure", "Exposure / gamma")), 1),
				C(jt, {
					modelValue: i.value.exposure,
					"onUpdate:modelValue": r[11] ||= (e) => i.value.exposure = e,
					label: R(t)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: re
				}, null, 8, ["modelValue", "label"]),
				C(jt, {
					modelValue: i.value.gamma,
					"onUpdate:modelValue": r[12] ||= (e) => i.value.gamma = e,
					label: R(t)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: ie
				}, null, 8, ["modelValue", "label"]),
				C(a, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: g
				}, {
					default: E(() => [F(N(R(t)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : s.value === "zebra" ? (A(), I(v, { key: 2 }, [
				b("div", Lt, N(R(t)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				b("div", Rt, [C(a, {
					type: "button",
					class: L({ "is-on": !i.value.zebra }),
					onClick: r[13] ||= (e) => i.value.zebra = !1
				}, {
					default: E(() => [...r[42] ||= [F("Off", -1)]]),
					_: 1
				}, 8, ["class"]), C(a, {
					type: "button",
					class: L({ "is-on": i.value.zebra }),
					onClick: r[14] ||= (e) => i.value.zebra = !0
				}, {
					default: E(() => [...r[43] ||= [F("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				C(jt, {
					modelValue: i.value.zebraThreshold,
					"onUpdate:modelValue": r[15] ||= (e) => i.value.zebraThreshold = e,
					label: R(t)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: ae
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "scopes" ? (A(), I(v, { key: 3 }, [b("div", zt, N(R(t)("viewer.studio.scopes", "Scopes (S)")), 1), b("div", Bt, [(A(), I(v, null, S(d, (e) => C(a, {
				key: e.value,
				type: "button",
				class: L({ "is-on": i.value.scopes === e.value }),
				onClick: (t) => i.value.scopes = e.value
			}, {
				default: E(() => [F(N(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "grid" ? (A(), I(v, { key: 4 }, [b("div", Vt, N(R(t)("viewer.studio.grid", "Guides (G)")), 1), b("div", Ht, [(A(), I(v, null, S(f, (e) => C(a, {
				key: e.value,
				type: "button",
				class: L({ "is-on": i.value.grid === e.value }),
				onClick: (t) => i.value.grid = e.value
			}, {
				default: E(() => [F(N(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "aspect" ? (A(), I(v, { key: 5 }, [
				b("div", Ut, N(R(t)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				b("div", Wt, [(A(), I(v, null, S(p, (e) => C(a, {
					key: e.value,
					type: "button",
					class: L({ "is-on": i.value.aspect === e.value }),
					onClick: (t) => i.value.aspect = e.value
				}, {
					default: E(() => [F(N(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				C(jt, {
					modelValue: i.value.maskOpacity,
					"onUpdate:modelValue": r[16] ||= (e) => i.value.maskOpacity = e,
					label: R(t)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: ae
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "loupe" ? (A(), I(v, { key: 6 }, [
				b("div", Gt, N(R(t)("viewer.studio.loupeTitle", "Loupe")), 1),
				C(jt, {
					modelValue: i.value.loupeZoom,
					"onUpdate:modelValue": r[17] ||= (e) => i.value.loupeZoom = e,
					label: R(t)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: oe
				}, null, 8, ["modelValue", "label"]),
				C(jt, {
					modelValue: i.value.loupeSize,
					"onUpdate:modelValue": r[18] ||= (e) => i.value.loupeSize = e,
					label: R(t)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: T
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "compare" ? (A(), I(v, { key: 7 }, [
				b("div", Kt, N(R(t)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				b("div", qt, [(A(!0), I(v, null, S(ee.value, (e) => (A(), y(a, {
					key: e.value,
					type: "button",
					class: L({ "is-on": i.value.compare === e.value }),
					onClick: (t) => te(e.value)
				}, {
					default: E(() => [F(N(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				b("div", Jt, [
					r[46] ||= b("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					C(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: R(t)("viewer.studio.prevB", "Previous B"),
						onClick: r[19] ||= (e) => o("cycle-b", -1)
					}, {
						default: E(() => [...r[44] ||= [b("i", {
							class: "pi pi-chevron-left",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"]),
					b("span", {
						class: "mjr-studio-rail__b-name",
						title: e.compareName
					}, N(e.compareName || "—"), 9, Yt),
					C(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: R(t)("viewer.studio.nextB", "Next B"),
						onClick: r[20] ||= (e) => o("cycle-b", 1)
					}, {
						default: E(() => [...r[45] ||= [b("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				b("div", Xt, [C(a, {
					type: "button",
					title: R(t)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: r[21] ||= (e) => o("pin-b")
				}, {
					default: E(() => [r[47] ||= b("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), F(" " + N(R(t)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), C(a, {
					type: "button",
					title: R(t)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: r[22] ||= (e) => o("swap")
				}, {
					default: E(() => [r[48] ||= b("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), F(" " + N(R(t)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				i.value.compare === "wipe" || i.value.compare === "wipeV" ? (A(), y(jt, {
					key: 0,
					modelValue: i.value.wipe,
					"onUpdate:modelValue": r[23] ||= (e) => i.value.wipe = e,
					label: R(t)("viewer.studio.wipe", "Wipe"),
					min: 0,
					max: 100,
					step: 1,
					"default-value": 50,
					format: (e) => `${e}%`
				}, null, 8, [
					"modelValue",
					"label",
					"format"
				])) : w("", !0)
			], 64)) : w("", !0)], 4)) : w("", !0)], 544);
		};
	}
}), Qt = /* @__PURE__ */ T({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = z(null), r = 0;
		function i() {
			let e = n.value, i = Z(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = Ce(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return j(() => [t.tick, t.threshold], i), x(i), (e, t) => (A(), I("canvas", {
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
}, bn = /* @__PURE__ */ T({
	__name: "StudioViewer",
	setup(c) {
		let l = z(null), u = z(null), f = z(null), ae = z(null), T = z(!0), k = z("generation"), M = z(!1), le = z(1), P = ue(null), fe = ue(null), B = null, V = O(() => Q.assets[Q.index] ?? null), H = O(() => P.value ?? V.value), U = O(() => K(V.value)), W = m(() => V.value ? i(V.value) : ""), G = O(() => Q.assets.length), _e = O(() => we(H.value)), ve = O(() => he(H.value, fe.value)), be = O(() => Number(fe.value?.frame_count) || null), Ce = O(() => Number(H.value?.rating) || 0), Te = O(() => Array.isArray(H.value?.tags) ? H.value.tags : []), De = z(0), Oe = () => {
			De.value = l.value?.clientWidth || window.innerWidth;
		};
		x(() => {
			Oe(), window.addEventListener("resize", Oe);
		}), ce(() => window.removeEventListener("resize", Oe));
		let ke = O(() => {
			let e = Math.max(3, Math.ceil(De.value / 140) + 2), { start: t, end: n } = ye(G.value, Q.index, e);
			return Q.assets.slice(t, n).map((e, n) => ({
				asset: e,
				index: t + n
			}));
		}), q = de(xe()), je = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, J = z(null), Me = z(0), Y = null, X = -1, Z = O(() => U.value === "image" || U.value === "video"), Ne = O(() => {
			if (!Z.value) return null;
			let e = J.value, t = Q.assets, n = Q.index;
			return e != null && e !== n && t[e] && K(t[e]) === U.value ? e : ge(t, n, 1, (e) => K(e) === U.value);
		}), Pe = O(() => Ne.value != null), Ie = O(() => Ne.value == null ? null : Q.assets[Ne.value]), Le = O(() => q.compare !== "off" && !!Ie.value), Ve = m(() => Le.value && Ie.value ? i(Ie.value) : ""), He = O(() => Le.value && q.compare === "subtract" && U.value === "image" ? Ve.value : null), Ue = O(() => Z.value && (Ae(q) || He.value) ? `url(#${je})` : ""), We = O(() => Z.value && (q.zebra || q.scopes !== "off"));
		function $() {
			return U.value === "image" ? u.value?.getSource?.() ?? null : U.value === "video" ? f.value?.getSource?.() ?? null : null;
		}
		function Ge() {
			return U.value === "image" ? u.value?.getBox?.() ?? null : U.value === "video" ? f.value?.getBox?.() ?? null : null;
		}
		function Ke() {
			Me.value += 1;
		}
		function qe() {
			Y && clearInterval(Y), Y = null;
		}
		j([
			We,
			U,
			() => Q.open
		], ([e, t, n]) => {
			qe(), e && n && t === "video" && (X = -1, Y = setInterval(() => {
				let e = $()?.currentTime ?? -1;
				e !== X && (X = e, Ke());
			}, 120));
		}, { immediate: !0 }), j(We, (e) => {
			e && oe(Ke);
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
			let n = await Fe($()), r = window.ClipboardItem;
			if (!n || !r || !navigator.clipboard?.write) e(t("viewer.studio.copyFailed", "Could not copy this image"), "error");
			else try {
				await navigator.clipboard.write([new r({ "image/png": n })]), e(t("viewer.studio.copied", "Copied to clipboard"), "success");
			} catch (n) {
				console.debug?.(n), e(t("viewer.studio.copyFailed", "Could not copy this image"), "error");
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
		j(() => Q.session, () => {
			J.value = null, q.compare = Q.compare || "off", oe(() => {
				let e = document.activeElement;
				e && l.value?.contains(e) && dt(e) && e.blur(), l.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function rt(e) {
			if (B?.abort(), P.value = null, fe.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			B = t;
			try {
				let n = await Ee(e, {
					getAssetMetadata: o,
					getFileMetadataScoped: a,
					signal: t?.signal
				});
				B === t && V.value === e && (P.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = K(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await r(e.id, t ? { signal: t.signal } : {});
				B === t && n?.ok && (fe.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		j(V, (e) => void rt(e), { immediate: !0 });
		let at = null;
		function ot() {
			at?.isConnected && at.focus({ preventScroll: !0 }), at = null;
		}
		j(() => Q.open, async (e) => {
			if (e) {
				if (at = document.activeElement instanceof HTMLElement ? document.activeElement : null, await oe(), !Q.open) return;
				l.value?.focus?.(), window.addEventListener("keydown", ft, !0);
			} else ot(), window.removeEventListener("keydown", ft, !0), qe(), f.value?.release?.(), B?.abort(), document.fullscreenElement && l.value?.contains(document.fullscreenElement) && document.exitFullscreen?.();
		}, { immediate: !0 }), ce(() => {
			ot(), window.removeEventListener("keydown", ft, !0), qe(), B?.abort();
		});
		function st() {
			let e = V.value;
			Re(), e?.id != null && window.dispatchEvent(new CustomEvent(d, { detail: { assetId: String(e.id) } }));
		}
		function ct() {
			document.fullscreenElement ? document.exitFullscreen?.() : l.value?.requestFullscreen?.();
		}
		function lt() {
			if (!W.value) return;
			let e = document.createElement("a");
			e.href = W.value, e.download = String(V.value?.filename || ""), e.click();
		}
		async function ut(n) {
			let r = V.value;
			if (!r) return;
			let i = Math.max(0, Math.min(5, n)), a = await s(r, i);
			a?.ok ? (r.rating = i, P.value = P.value ? {
				...P.value,
				rating: i
			} : r, window.dispatchEvent(new CustomEvent(p, { detail: {
				assetId: r.id == null ? "" : String(r.id),
				rating: i
			} }))) : e(a?.error || t("toast.ratingUpdateFailed", "Rating update failed"), "error");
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
			n === "Escape" && ae.value?.closePanel?.() || (n === "Escape" ? st() : r === "c" && (e.ctrlKey || e.metaKey) && Z.value ? $e() : n === "ArrowLeft" && !e.shiftKey ? Be(-1) : n === "ArrowRight" && !e.shiftKey ? Be(1) : n === "ArrowLeft" && e.shiftKey && t ? f.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? f.value?.seekBy?.(5) : n === "Home" ? ze(0) : n === "End" ? ze(G.value - 1) : n === " " && t ? f.value?.togglePlay?.() : n === "," && t ? f.value?.stepFrame?.(-1) : n === "." && t ? f.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? f.value?.setLoopA?.() : (n === "o" || n === "O") && t ? f.value?.setLoopB?.() : (n === "u" || n === "U") && t ? f.value?.clearLoop?.() : (n === "m" || n === "M") && t ? f.value?.toggleMute?.() : n === "]" && t ? f.value?.cycleRate?.(1) : n === "[" && t ? f.value?.cycleRate?.(-1) : n === "Tab" ? T.value = !T.value : n === "f" || n === "F" ? ct() : (n === "+" || n === "=") && U.value === "image" ? u.value?.zoomBy?.(1.25) : n === "-" && U.value === "image" ? u.value?.zoomBy?.(.8) : n === "0" && U.value === "image" && e.altKey ? u.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? ut(Number(n)) : r === "c" && i && Pe.value ? Ze() : r === "b" && i && Pe.value ? Ye() : r === "x" && i && Le.value ? Xe() : r === "z" && a ? q.zebra = !q.zebra : r === "s" && a ? q.scopes = nt(et, q.scopes) : r === "g" && i && Z.value ? q.grid = nt(tt, q.grid) : r === "p" && a ? q.probe = !q.probe : r === "l" && a ? q.loupe = !q.loupe : r === "r" && a ? Object.assign(q, xe(), {
				loupeSize: q.loupeSize,
				loupeZoom: q.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function pt(e) {
			let t = Math.min(768, Math.round(320 * (globalThis.devicePixelRatio || 1))), r = n(e, t);
			return r && te.hasBlob?.(r) ? r : n(e, 192) || "";
		}
		return (e, n) => {
			let r = se("MButton");
			return A(), y(me, { to: "body" }, [R(Q).open ? (A(), I("div", {
				key: 0,
				ref_key: "overlay",
				ref: l,
				class: L(["mjr-assets-manager mjr-studio", { "is-inspector-closed": !T.value }]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": R(t)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				b("header", en, [
					b("div", tn, [
						C(r, {
							type: "button",
							class: "mjr-studio-btn",
							title: R(t)("viewer.studio.prev", "Previous (←)"),
							disabled: G.value < 2,
							onClick: n[0] ||= (e) => R(Be)(-1)
						}, {
							default: E(() => [...n[14] ||= [b("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						b("span", nn, N(R(Q).index + 1) + " / " + N(G.value), 1),
						C(r, {
							type: "button",
							class: "mjr-studio-btn",
							title: R(t)("viewer.studio.next", "Next (→)"),
							disabled: G.value < 2,
							onClick: n[1] ||= (e) => R(Be)(1)
						}, {
							default: E(() => [...n[15] ||= [b("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					b("div", rn, [b("span", {
						class: "mjr-studio__filename",
						title: H.value?.filepath || H.value?.filename
					}, N(H.value?.filename), 9, an), b("span", on, N(_e.value), 1)]),
					b("div", sn, [
						U.value === "image" ? (A(), I(v, { key: 0 }, [
							b("span", {
								class: "mjr-studio-chip",
								title: R(t)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, N(Math.round(le.value * 100)) + "%", 9, cn),
							C(r, {
								type: "button",
								class: "mjr-studio-btn",
								title: R(t)("viewer.studio.fit", "Fit"),
								onClick: n[2] ||= (e) => u.value?.fit()
							}, {
								default: E(() => [...n[16] ||= [b("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							C(r, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: R(t)("viewer.studio.actualSize", "Actual size"),
								onClick: n[3] ||= (e) => u.value?.actualSize()
							}, {
								default: E(() => [...n[17] ||= [F("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							C(r, {
								type: "button",
								class: L(["mjr-studio-btn", { "is-on": M.value }]),
								title: R(t)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: n[4] ||= (e) => M.value = !M.value
							}, {
								default: E(() => [...n[18] ||= [b("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : w("", !0),
						Pe.value ? (A(), y(r, {
							key: 1,
							type: "button",
							class: L(["mjr-studio-btn", { "is-on": Le.value }]),
							title: R(t)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: Ze
						}, {
							default: E(() => [...n[19] ||= [b("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : w("", !0),
						C(r, {
							type: "button",
							class: "mjr-studio-btn",
							title: R(t)("viewer.studio.download", "Download"),
							onClick: lt
						}, {
							default: E(() => [...n[20] ||= [b("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						C(r, {
							type: "button",
							class: L(["mjr-studio-btn", { "is-on": T.value }]),
							title: R(t)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: n[5] ||= (e) => T.value = !T.value
						}, {
							default: E(() => [...n[21] ||= [b("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						C(r, {
							type: "button",
							class: "mjr-studio-btn",
							title: R(t)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: ct
						}, {
							default: E(() => [...n[22] ||= [b("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						C(r, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: R(t)("viewer.studio.close", "Close (Esc)"),
							onClick: st
						}, {
							default: E(() => [...n[23] ||= [b("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				b("main", ln, [b("section", { class: L(["mjr-studio__stage", { "has-rail": Z.value }]) }, [
					Ue.value ? (A(), y(Qe, {
						key: 0,
						"filter-id": je,
						channel: R(q).channel,
						exposure: R(q).exposure,
						gamma: R(q).gamma,
						"subtract-src": He.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : w("", !0),
					U.value === "image" ? (A(), y(mt, {
						ref_key: "imageStage",
						ref: u,
						key: `img:${R(W)}`,
						wipe: R(q).wipe,
						"onUpdate:wipe": n[6] ||= (e) => R(q).wipe = e,
						src: R(W),
						alt: V.value?.filename,
						checker: M.value,
						"media-filter": Ue.value,
						"compare-src": R(Ve),
						compare: R(q).compare,
						class: L({ "is-probing": R(q).probe || R(q).loupe }),
						onZoom: n[7] ||= (e) => le.value = e,
						onLoaded: Ke,
						onDismiss: st
					}, {
						overlay: E(({ width: e, height: t }) => [R(q).zebra ? (A(), y(Qt, {
							key: 0,
							"get-source": $,
							threshold: R(q).zebraThreshold,
							tick: Me.value
						}, null, 8, ["threshold", "tick"])) : w("", !0), C(it, {
							width: e,
							height: t,
							grid: R(q).grid,
							aspect: R(q).aspect,
							"mask-opacity": R(q).maskOpacity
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
					])) : U.value === "video" || U.value === "audio" ? (A(), y(Se, {
						ref_key: "player",
						ref: f,
						key: `media:${R(W)}`,
						wipe: R(q).wipe,
						"onUpdate:wipe": n[8] ||= (e) => R(q).wipe = e,
						src: R(W),
						kind: U.value,
						fps: ve.value,
						"frame-count": be.value,
						filename: V.value?.filename,
						"media-filter": Ue.value,
						"compare-src": R(Ve),
						compare: R(q).compare,
						class: L({ "is-probing": R(q).probe || R(q).loupe }),
						"light-dismiss": "",
						onDismiss: st
					}, {
						overlay: E(({ width: e, height: t }) => [R(q).zebra ? (A(), y(Qt, {
							key: 0,
							"get-source": $,
							threshold: R(q).zebraThreshold,
							tick: Me.value
						}, null, 8, ["threshold", "tick"])) : w("", !0), C(it, {
							width: e,
							height: t,
							grid: R(q).grid,
							aspect: R(q).aspect,
							"mask-opacity": R(q).maskOpacity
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
					])) : U.value === "model3d" ? (A(), y(ht, {
						key: `3d:${R(W)}`,
						asset: V.value,
						src: R(W)
					}, null, 8, ["asset", "src"])) : (A(), I("div", un, [n[24] ||= b("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), b("span", null, N(R(t)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Z.value ? (A(), y(Zt, {
						key: 5,
						ref_key: "toolRail",
						ref: ae,
						tools: R(q),
						"onUpdate:tools": n[9] ||= (e) => pe(q) ? q.value = e : q = e,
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
					])) : w("", !0),
					Z.value && R(q).scopes !== "off" ? (A(), y(Et, {
						key: 6,
						"get-source": $,
						mode: R(q).scopes,
						tick: Me.value
					}, null, 8, ["mode", "tick"])) : w("", !0),
					Z.value && (R(q).probe || R(q).loupe) ? (A(), y(bt, {
						key: 7,
						"get-source": $,
						"get-box": Ge,
						probe: R(q).probe,
						loupe: R(q).loupe,
						"loupe-size": R(q).loupeSize,
						"loupe-zoom": R(q).loupeZoom,
						"media-filter": He.value ? "" : Ue.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : w("", !0)
				], 2), T.value && H.value ? (A(), I("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: n[13] ||= D(() => {}, ["stop"])
				}, [
					b("div", dn, [b("div", fn, [b("span", pn, N(R(t)("sidebar.rating", "Rating")), 1), (A(), y(_, {
						key: `r:${H.value.id}`,
						asset: H.value,
						"model-value": Ce.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (A(), y(re, {
						key: `t:${H.value.id}`,
						asset: H.value,
						"model-value": Te.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					b("nav", mn, [
						C(r, {
							type: "button",
							role: "tab",
							class: L({ "is-active": k.value === "generation" }),
							onClick: n[10] ||= (e) => k.value = "generation"
						}, {
							default: E(() => [F(N(R(t)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						C(r, {
							type: "button",
							role: "tab",
							class: L({ "is-active": k.value === "workflow" }),
							onClick: n[11] ||= (e) => k.value = "workflow"
						}, {
							default: E(() => [F(N(R(t)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						C(r, {
							type: "button",
							role: "tab",
							class: L({ "is-active": k.value === "file" }),
							onClick: n[12] ||= (e) => k.value = "file"
						}, {
							default: E(() => [F(N(R(t)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					b("div", hn, [k.value === "generation" ? (A(), y(g, {
						key: `g:${H.value.id}`,
						asset: H.value
					}, null, 8, ["asset"])) : k.value === "workflow" ? (A(), y(ne, {
						key: `w:${H.value.id}`,
						asset: H.value
					}, null, 8, ["asset"])) : (A(), y(ee, {
						key: `f:${H.value.id}`,
						asset: H.value
					}, null, 8, ["asset"]))])
				], 32)) : w("", !0)]),
				G.value > 1 ? (A(), I("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": R(t)("viewer.studio.filmstrip", "Filmstrip")
				}, [(A(!0), I(v, null, S(ke.value, (e) => (A(), y(r, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: L(["mjr-studio__thumb", { "is-current": e.index === R(Q).index }]),
					"aria-selected": e.index === R(Q).index,
					title: e.asset?.filename,
					onClick: (t) => R(ze)(e.index)
				}, {
					default: E(() => [pt(e.asset) ? ie((A(), I("img", _n, null, 512)), [[R(h), pt(e.asset)]]) : (A(), I("i", vn)), R(K)(e.asset) === "video" ? (A(), I("i", yn)) : w("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, gn)) : w("", !0)
			], 10, $t)) : w("", !0)]);
		};
	}
}), xn = /* @__PURE__ */ T({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function r(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			n.length && Le(n, Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), String(t?.mode || "").trim().toLowerCase()) && (t.handled = !0);
		}
		return x(() => {
			try {
				u();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.addEventListener(f.OPEN_VIEWER, r);
			} catch (e) {
				console.debug?.(e);
			}
			n("ready");
		}), k(() => {
			try {
				window.removeEventListener(f.OPEN_VIEWER, r);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				l();
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, t) => (A(), I(v, null, [C(bn), C(q)], 64));
	}
});
export { xn as default };
