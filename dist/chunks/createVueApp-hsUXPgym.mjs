import { _ as e, a as t, c as n, d as r, f as i, g as a, h as o, i as s, l as c, m as l, n as u, o as d, p as f, r as p, s as m, t as h, u as g } from "./mjr-primevue-C07IsEdU.mjs";
import { t as _ } from "./mjr-vue-vendor-D8RN6_Nj.mjs";
// ui/vue/majoorPrimeVue.ts
var v = {
	Button: i,
	Checkbox: r,
	InputText: g,
	Textarea: c,
	Select: m,
	ToggleButton: d,
	Badge: f,
	Tag: t,
	Dialog: s,
	Menu: p,
	Listbox: u,
	Tree: h,
	VirtualScroller: n
};
function y(e) {
	return e.use(a, {
		ripple: !1,
		unstyled: !0,
		zIndex: { overlay: 10100 }
	}), e.use(o), e.use(l), Object.entries(v).forEach(([t, n]) => {
		e.component(`M${t}`, n);
	}), e;
}
// ui/vue/createVueApp.ts
function b(t, n = void 0) {
	let r = _(), i = e(t, n);
	return i.use(r), y(i), {
		app: i,
		pinia: r
	};
}
var x = /* @__PURE__ */ new Map();
function S(e, t, n) {
	try {
		window.dispatchEvent(new CustomEvent("mjr:keepalive-attached", { detail: {
			mountKey: String(e || "_mjrVueApp"),
			host: t || null,
			container: n || null
		} }));
	} catch {}
}
function C(e) {
	let t = document.createElement("div");
	return t.dataset.mjrKeepAliveHost = String(e || "_mjrVueApp"), t.style.height = "100%", t.style.width = "100%", t.style.minHeight = "0", t.style.display = "flex", t.style.flexDirection = "column", t.style.overflow = "hidden", t;
}
function w(e, t) {
	e && t && (e.style.height = "100%", e.style.minHeight = "0", e.style.display = "flex", e.style.flexDirection = "column", e.style.overflow = "hidden", (e.firstChild !== t || e.childNodes.length !== 1) && (e.replaceChildren(t), S(t?.dataset?.mjrKeepAliveHost, t, e)));
}
function T(e, t, n = "_mjrVueApp", { attachIfExists: r = !0 } = {}) {
	if (!e) return !1;
	let i = x.get(n), a = !1;
	if (!i) {
		let e = C(n), { app: r } = b(t);
		r.mount(e), i = {
			app: r,
			host: e,
			container: null
		}, x.set(n, i), a = !0;
	}
	return (a || r) && (w(e, i.host), i.container = e), a;
}
function E(e, t = "_mjrVueApp") {
	let n = x.get(t);
	if (n?.app) {
		try {
			n.app.unmount();
		} catch {}
		try {
			n.host?.remove?.();
		} catch {}
		x.delete(t);
	}
}
export { T as n, E as r, b as t };
