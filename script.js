/* Solar1on1 application code. Needs vendor.js loaded first. Source lives in the src folder of the project. */
"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // vendor:react-dom/client
  var require_client = __commonJS({
    "vendor:react-dom/client"(exports, module) {
      module.exports = window.__V.ReactDOMClient;
    }
  });

  // vendor:react
  var require_react = __commonJS({
    "vendor:react"(exports, module) {
      module.exports = window.__V.React;
    }
  });

  // vendor:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "vendor:react/jsx-runtime"(exports, module) {
      module.exports = window.__V.jsx;
    }
  });

  // vendor:jspdf
  var require_jspdf = __commonJS({
    "vendor:jspdf"(exports, module) {
      module.exports = { jsPDF: window.__V.jsPDF };
    }
  });

  // vendor:jspdf-autotable
  var require_jspdf_autotable = __commonJS({
    "vendor:jspdf-autotable"(exports, module) {
      module.exports = window.__V.autoTable;
    }
  });

  // vendor:three
  var require_three = __commonJS({
    "vendor:three"(exports, module) {
      module.exports = window.__V.THREE;
    }
  });

  // vendor:three/addons/controls/OrbitControls.js
  var require_OrbitControls = __commonJS({
    "vendor:three/addons/controls/OrbitControls.js"(exports, module) {
      module.exports = { OrbitControls: window.__V.OrbitControls };
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client(), 1);

  // src/App.tsx
  var import_react8 = __toESM(require_react(), 1);

  // src/safe.ts
  var mem = {};
  var real = null;
  try {
    real = typeof window === "undefined" ? null : window.localStorage;
    real?.getItem("s1-probe");
  } catch {
    real = null;
  }
  var ls = {
    getItem: (k) => {
      try {
        if (real) return real.getItem(k);
      } catch {
      }
      return k in mem ? mem[k] : null;
    },
    setItem: (k, v) => {
      mem[k] = v;
      try {
        real?.setItem(k, v);
      } catch {
      }
    },
    removeItem: (k) => {
      delete mem[k];
      try {
        real?.removeItem(k);
      } catch {
      }
    }
  };

  // src/store.ts
  var DEFAULT_ASSUMPTIONS = { psh: 4.5, safety: 1.2, surgeMult: 2, invEff: 0.8, derate: 0.8, voltage: 48, chem: "LiFePO4", unitAh: 150, autonomy: 3, panelW: 550, simStarts: 1, dcAcRatio: 1.2 };
  var LIB = [
    ["LED lights", "Lighting", 10, 1, 0, 5],
    ["Television", "Entertainment", 100, 1, 4, 3],
    ["Refrigerator", "Kitchen", 150, 3, 12, 12],
    ["Deep freezer", "Kitchen", 200, 3, 12, 12],
    ["Electric fan", "Cooling", 60, 1, 4, 4],
    ["Laptop", "Computing", 60, 1, 6, 2],
    ["Desktop computer", "Computing", 200, 1, 6, 0],
    ["Wi-Fi router", "Computing", 12, 1, 12, 12],
    ["Microwave", "Kitchen", 1200, 1, 0.3, 0.2],
    ["Washing machine", "Laundry", 500, 3, 1, 0],
    ["Water pump", "Water", 750, 3, 1, 0],
    ["Electric kettle", "Kitchen", 2e3, 1, 0.3, 0.2],
    ["Iron", "Laundry", 1e3, 1, 0.5, 0],
    ["Air conditioner", "Cooling", 1200, 3, 4, 3],
    ["Electric cooker", "Kitchen", 2500, 1, 0.5, 0.5],
    ["Dishwasher", "Kitchen", 1200, 3, 1, 0],
    ["Phone charger", "Electronics", 10, 1, 2, 3],
    ["Sound system", "Entertainment", 80, 1, 2, 2]
  ].map(([name, cat, w, surge, day, night]) => ({ name, cat, qty: 1, w, surge, day, night }));
  var uid = () => Math.random().toString(36).slice(2, 10);
  function newProject(sample = true) {
    const s = sample ? [0, 1, 2, 7, 16].map((i) => ({ ...LIB[i], qty: i === 0 ? 8 : 1 })) : [];
    return { version: 1, id: uid(), name: sample ? "My home" : "New design", client: "", location: "", country: "", lat: "", lon: "", description: "", systemType: "Off-grid", acV: 230, acHz: 50, assumptions: { ...DEFAULT_ASSUMPTIONS }, loads: s, monthlyPsh: Array(12).fill(0), psSource: "", updated: (/* @__PURE__ */ new Date()).toISOString() };
  }
  var isNum = (v) => typeof v === "number" && isFinite(v) && v >= 0;
  function isProject(p) {
    if (!p || typeof p !== "object") return false;
    const o = p;
    if (o.version !== 1 || typeof o.id !== "string" || typeof o.name !== "string" || !Array.isArray(o.loads) || !o.assumptions || typeof o.assumptions !== "object") return false;
    const a = o.assumptions;
    if (!["psh", "safety", "surgeMult", "invEff", "derate", "voltage", "unitAh", "autonomy", "panelW", "simStarts"].every((k) => isNum(a[k])) || typeof a.chem !== "string") return false;
    return o.loads.every((l) => {
      const r = l;
      return r && typeof r.name === "string" && ["qty", "w", "day", "night", "surge"].every((k) => isNum(r[k]));
    });
  }
  function normalize(p) {
    const base = newProject(false), s = (v, n) => String(v ?? "").slice(0, n);
    return {
      ...base,
      ...p,
      systemType: ["Off-grid", "Grid-tied", "Hybrid"].includes(p.systemType) ? p.systemType : "Off-grid",
      name: s(p.name, 120),
      client: s(p.client, 120),
      location: s(p.location, 160),
      assumptions: { ...DEFAULT_ASSUMPTIONS, ...p.assumptions },
      loads: p.loads.map((l) => ({ ...l, name: s(l.name, 80), cat: s(l.cat, 40) })),
      monthlyPsh: Array.isArray(p.monthlyPsh) && p.monthlyPsh.length === 12 ? p.monthlyPsh.map((n) => isNum(n) ? n : 0) : Array(12).fill(0)
    };
  }
  var read = (key, ok) => {
    try {
      const v = JSON.parse(ls.getItem(key) || "[]");
      return Array.isArray(v) ? v.filter(ok) : [];
    } catch {
      return [];
    }
  };
  var listPanels = () => read("solar1on1.panels", (v) => !!v && typeof v.id === "string");
  var listInverters = () => read("solar1on1.inverters", (v) => !!v && typeof v.id === "string");
  var savePanels = (p) => ls.setItem("solar1on1.panels", JSON.stringify(p));
  var saveInverters = (p) => ls.setItem("solar1on1.inverters", JSON.stringify(p));
  function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // src/consent.ts
  var POLICY_VERSION = 1;
  var KEY = "s1-consent";
  function getConsent() {
    try {
      const c = JSON.parse(ls.getItem(KEY) || "null");
      return c && c.v === POLICY_VERSION ? c : null;
    } catch {
      return null;
    }
  }
  function setConsent(c) {
    const full = { ...c, v: POLICY_VERSION, ts: (/* @__PURE__ */ new Date()).toISOString() };
    try {
      ls.setItem(KEY, JSON.stringify(full));
    } catch {
    }
    if (!full.analytics) clearOptional();
    window.dispatchEvent(new Event("s1-consent"));
  }
  function clearOptional() {
  }

  // src/brand.ts
  var g = (k) => typeof window === "undefined" ? "" : window[k] || "";
  var logoLight = () => g("SOLAR1ON1_LOGO_LIGHT");
  var logoDark = () => g("SOLAR1ON1_LOGO_DARK");

  // src/icons.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var P = {
    sun: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
    ] }),
    moon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" }),
    monitor: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2", y: "3", width: "20", height: "14", rx: "2" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 21h8M12 17v4" })
    ] }),
    bolt: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13 2 4 14h7l-1 8 9-12h-7z" }),
    battery: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2", y: "7", width: "16", height: "10", rx: "2" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 11v2M6 11v2M10 11v2" })
    ] }),
    panel: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "4", width: "18", height: "12", rx: "1" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 4v12M15 4v12M3 10h18M12 16v4M8 20h8" })
    ] }),
    file: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 2v6h6M8 13h8M8 17h5" })
    ] }),
    pin: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "10", r: "3" })
    ] }),
    clock: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 6v6l4 2" })
    ] }),
    external: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" }),
    up: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 19V5M5 12l7-7 7 7" }),
    plus: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 5v14M5 12h14" }),
    search: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "11", cy: "11", r: "7" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m21 21-4.3-4.3" })
    ] }),
    shield: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM13 8l-3 4h4l-3 4" }),
    menu: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 7h16M4 12h16M4 17h16" }),
    close: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }),
    rotL: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" }),
    rotR: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" }),
    list: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" })
  };
  var Icon = ({ name, size = 18 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", children: P[name] });

  // src/pages/Designer.tsx
  var import_react4 = __toESM(require_react(), 1);

  // src/engine/load.ts
  var peakPower = (l) => l.w * l.qty;
  var surgePower = (l) => l.w * l.qty * l.surge;
  var ned = (l) => peakPower(l) * l.night;
  var ded = (l) => peakPower(l) * (l.day + l.night);
  function validateLoad(l) {
    const e = [];
    if (!(l.qty >= 0)) e.push("Quantity must be 0 or more");
    if (!(l.w >= 0)) e.push("Rated power must be 0 or more");
    if (!(l.day >= 0 && l.day <= 24) || !(l.night >= 0 && l.night <= 24)) e.push("Hours must be between 0 and 24");
    else if (l.day + l.night > 24) e.push("Day plus night hours exceed 24");
    if (!(l.surge >= 1)) e.push("Surge factor must be 1 or more");
    return e;
  }
  function totals(loads, simStarts) {
    const peak = loads.reduce((s, l) => s + peakPower(l), 0);
    const inc = loads.map((l) => Math.max(0, surgePower(l) - peakPower(l))).sort((a, b) => b - a);
    const add = inc.slice(0, Math.max(0, simStarts)).reduce((a, b) => a + b, 0);
    return { peak, surge: peak + add, ned: loads.reduce((s, l) => s + ned(l), 0), ded: loads.reduce((s, l) => s + ded(l), 0) };
  }

  // src/engine/sizing.ts
  var INVERTER_KW = [1, 1.5, 2, 3, 5, 6, 8, 10, 12, 15, 20, 30, 40, 50];
  var CHEMISTRY = {
    "LiFePO4": { dod: 0.8, eff: 0.95 },
    "AGM": { dod: 0.5, eff: 0.85 },
    "Gel": { dod: 0.5, eff: 0.85 },
    "Flooded lead-acid": { dod: 0.5, eff: 0.8 }
  };
  function sizeInverter(peak, surge, a) {
    const reqContinuous = peak * a.safety, reqSurge = surge / a.surgeMult;
    const need = Math.max(reqContinuous, reqSurge);
    const kw2 = INVERTER_KW.find((k) => k * 1e3 >= need);
    return { reqContinuous, reqSurge, governs: reqContinuous >= reqSurge ? "continuous" : "surge", selectedW: kw2 === void 0 ? null : kw2 * 1e3 };
  }
  function sizeBattery(ned2, a, unitVoltage = 12) {
    const { dod, eff } = CHEMISTRY[a.chem];
    const energyWh = ned2 * a.autonomy / (dod * eff * a.invEff);
    const ah = energyWh / a.voltage;
    const parallel = Math.ceil(ah / a.unitAh - 1e-9), series = Math.round(a.voltage / unitVoltage);
    const units = parallel * series, nominalWh = units * unitVoltage * a.unitAh;
    return { energyWh, ah, parallel, series, units, nominalWh, usableWh: nominalWh * dod, dod, eff };
  }
  function sizePv(ded2, a) {
    const requiredW = ded2 / (a.psh * a.derate * a.invEff);
    const panels = Math.ceil(requiredW / a.panelW - 1e-9), arrayW = panels * a.panelW;
    return { requiredW, panels, arrayW, oversizePct: requiredW > 0 ? (arrayW / requiredW - 1) * 100 : 0 };
  }
  function sizeGridTiedInverter(arrayW, dcAcRatio) {
    const reqContinuous = arrayW / dcAcRatio, kw2 = INVERTER_KW.find((k) => k * 1e3 >= reqContinuous);
    return { reqContinuous, reqSurge: 0, governs: "continuous", selectedW: kw2 === void 0 ? null : kw2 * 1e3 };
  }
  function runtime(usableWh, battEff, invEff, peakW, dedWh) {
    const deliveredWh = usableWh * battEff * invEff;
    return { deliveredWh, fullLoadH: peakW > 0 ? deliveredWh / peakW : 0, avgH: dedWh > 0 ? deliveredWh / (dedWh / 24) : 0 };
  }

  // src/engine/design.ts
  function design(loads, a, type = "Off-grid") {
    const gt = type === "Grid-tied";
    const errors = loads.flatMap((l, i) => validateLoad(l).map((e) => `Row ${i + 1}: ${e}`));
    const T = totals(loads, a.simStarts);
    const ok = errors.length === 0 && T.peak > 0 && a.psh > 0 && a.derate > 0 && a.invEff > 0 && (gt ? a.dcAcRatio > 0 : a.autonomy > 0 && a.safety > 0 && a.surgeMult > 0);
    const pv = ok ? sizePv(T.ded, a) : null;
    const inv = !ok || !pv ? null : gt ? sizeGridTiedInverter(pv.arrayW, a.dcAcRatio) : sizeInverter(T.peak, T.surge, a);
    const bat = ok && !gt ? sizeBattery(T.ned, a) : null;
    return { errors, T, ok, gt, inv, bat, pv, run: bat ? runtime(bat.usableWh, bat.eff, a.invEff, T.peak, T.ded) : null };
  }

  // src/engine/strings.ts
  var vocAt = (p, tempC) => p.voc * (1 + p.tcVocPctPerC / 100 * (tempC - 25));
  function stringConfigs(panelsWanted, p, m, minTempC) {
    const pk = ["w", "voc", "vmp", "isc", "imp", "tcVocPctPerC"];
    const mk2 = ["maxPvVoc", "mpptMinV", "mpptMaxV", "maxInputA", "maxIscA", "mppts", "maxPvW"];
    const missing = [...pk.filter((k) => typeof p[k] !== "number"), ...mk2.filter((k) => typeof m[k] !== "number")];
    if (missing.length) return { ok: false, reason: `Missing specifications: ${missing.join(", ")}. No string recommendation is made.` };
    const P2 = p, M = m;
    const vocCold = vocAt(P2, minTempC);
    const maxPar = Math.min(Math.floor(M.maxInputA / P2.imp), Math.floor(M.maxIscA / P2.isc));
    if (maxPar < 1) return { ok: false, reason: "A single string already exceeds the inverter input current limits." };
    const configs = [];
    for (let n = 1; n <= 60; n++) {
      if (n * vocCold > M.maxPvVoc || n * P2.vmp > M.mpptMaxV || n * P2.vmp < M.mpptMinV) continue;
      const strings = Math.ceil(panelsWanted / n);
      if (strings > maxPar * M.mppts || strings * n * P2.w > M.maxPvW) continue;
      const per = Array(M.mppts).fill(0);
      for (let s = 0; s < strings; s++) per[s % M.mppts]++;
      configs.push({ series: n, strings, panels: n * strings, arrayW: n * strings * P2.w, vocCold: n * vocCold, vmp: n * P2.vmp, stringsPerMppt: per });
    }
    if (!configs.length) return { ok: false, reason: `No valid series/parallel arrangement: Voc at ${minTempC} \xB0C is ${vocCold.toFixed(1)} V per panel. Check maximum PV voltage, MPPT window, current and power limits.` };
    return { ok: true, configs };
  }

  // src/logoData.ts
  var LOGO_LIGHT = "data:image/png;base64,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";
  var LOGO_RATIO = 7.7731;

  // src/report.ts
  var f = (n, d = 0) => isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d }) : "-";
  async function buildReport(p, panel, inverter, minTemp = 0) {
    const { jsPDF } = await Promise.resolve().then(() => __toESM(require_jspdf(), 1));
    const autoTable = (await Promise.resolve().then(() => __toESM(require_jspdf_autotable(), 1))).default;
    const d = design(p.loads, p.assumptions, p.systemType);
    const a = p.assumptions;
    const gt = p.systemType === "Grid-tied";
    if (!d.ok || !d.inv || !d.pv) throw new Error("Fix the load table and assumptions before generating a report.");
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const G3 = [21, 155, 104];
    const last = () => doc.lastAutoTable.finalY;
    const h = (t, y) => {
      doc.setFontSize(13);
      doc.setTextColor(8, 120, 78);
      doc.text(t, 14, y);
      doc.setTextColor(23, 43, 58);
      doc.setFontSize(10);
    };
    const kv = (t, rows) => {
      const y = doc.lastAutoTable?.finalY;
      const sy = y && y < 250 ? y + 10 : (doc.addPage(), 20);
      h(t, sy);
      autoTable(doc, { startY: sy + 3, body: rows, theme: "plain", styles: { fontSize: 9 }, columnStyles: { 0: { fontStyle: "bold", cellWidth: 65 } } });
    };
    doc.setFillColor(...G3);
    doc.rect(0, 0, 210, 12, "F");
    try {
      doc.addImage(LOGO_LIGHT, "PNG", 14, 26, 90, 90 / LOGO_RATIO);
    } catch {
      doc.setTextColor(23, 43, 58);
      doc.setFontSize(26);
      doc.text("Solar1on1", 14, 36);
    }
    ;
    doc.setTextColor(87, 87, 87);
    doc.setFontSize(13);
    doc.text("Preliminary solar system design report", 14, 56);
    doc.setTextColor(23, 43, 58);
    doc.setFontSize(18);
    doc.text(p.name, 14, 85);
    doc.setFontSize(11);
    const meta = [["Client", p.client || "-"], ["Location", [p.location, p.country].filter(Boolean).join(", ")], ["System type", `${p.systemType}, residential`], ["Date", (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB")], ["Report ID", `S1-${p.id.toUpperCase()}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "")}`]];
    autoTable(doc, { startY: 95, body: meta, theme: "plain", columnStyles: { 0: { fontStyle: "bold", cellWidth: 40 } } });
    doc.setFontSize(9);
    doc.text("Preliminary design. Not approved for installation. Verify with a qualified engineer and manufacturer datasheets.", 14, 280);
    doc.addPage();
    h("1. Project overview", 20);
    autoTable(doc, { startY: 24, body: [["Coordinates", p.lat && p.lon ? `${p.lat}, ${p.lon}` : "Not entered"], ["AC supply", `${p.acV} V, ${p.acHz} Hz`], ["Peak sun hours", `${a.psh} h/day`], ["Inverter / PV derating", `${a.invEff} / ${a.derate}`], ...gt ? [["DC/AC ratio", `${a.dcAcRatio}`]] : [["Safety factor", `${a.safety}`], ["Battery", `${a.chem}, ${a.autonomy} days autonomy, ${a.voltage} V`], ["Starting scenario", `Running load plus the largest ${a.simStarts} start increment(s)`]]], theme: "plain", styles: { fontSize: 9 }, columnStyles: { 0: { fontStyle: "bold", cellWidth: 55 } } });
    h("2. Load assessment schedule", last() + 10);
    autoTable(doc, {
      startY: last() + 13,
      head: [["Appliance", "Qty", "W", "Day h", "Night h", "Peak W", "Surge x", "Surge W", "NED Wh", "DED Wh"]],
      headStyles: { fillColor: G3 },
      body: p.loads.map((l) => [l.name, l.qty, l.w, l.day, l.night, f(peakPower(l)), l.surge, f(surgePower(l)), f(ned(l)), f(ded(l))]),
      foot: [["Totals", "", "", "", "", f(d.T.peak), "", f(p.loads.reduce((s, l) => s + surgePower(l), 0)), f(d.T.ned), f(d.T.ded)]],
      footStyles: { fillColor: [221, 245, 232], textColor: [23, 43, 58] },
      styles: { fontSize: 8 }
    });
    kv("3. Inverter specification", gt ? [["Calculated requirement", `${f(d.inv.reqContinuous)} W = array ${f(d.pv.arrayW)} W / DC-AC ratio ${a.dcAcRatio}`], ["Selected standard size", d.inv.selectedW ? `${f(d.inv.selectedW / 1e3, 1)} kW` : "Exceeds catalogue"], ["Equipment model", inverter ? `${inverter.name} (user-defined)` : "Not selected"], ["Note", "The utility supplies starting surge. Grid-connection approval and a grid-certified inverter are required."]] : [["Calculated requirement", `${f(d.inv.reqContinuous)} W (peak ${f(d.T.peak)} W x ${a.safety})`], ["Surge requirement", `${f(d.T.surge)} W; rated-equivalent ${f(d.inv.reqSurge)} W at ${a.surgeMult}x`], ["Selected standard size", d.inv.selectedW ? `${f(d.inv.selectedW / 1e3, 1)} kW (${d.inv.governs} governs)` : "Exceeds catalogue"], ["Battery voltage / AC output", `${a.voltage} V / ${p.acV} V ${p.acHz} Hz`], ["Equipment model", inverter ? `${inverter.name} (user-defined)` : "Not selected"]]);
    if (d.bat) kv("4. Battery specification", [["Chemistry", a.chem], ["Energy required", `${f(d.bat.energyWh)} Wh = (NED ${f(d.T.ned)} x ${a.autonomy}) / (${d.bat.dod} x ${d.bat.eff} x ${a.invEff})`], ["Required capacity", `${f(d.bat.ah, 1)} Ah at ${a.voltage} V`], ["Units", `${d.bat.units} x ${a.unitAh} Ah 12 V (${d.bat.series} series x ${d.bat.parallel} parallel)`], ["Nominal / usable", `${f(d.bat.nominalWh / 1e3, 2)} kWh / ${f(d.bat.usableWh / 1e3, 2)} kWh`], ["Basis", "Night energy demand (NED). Verify battery series/parallel limits with the manufacturer."]]);
    const sc = panel && inverter ? stringConfigs(d.pv.panels, panel, inverter, minTemp) : null;
    kv("5. Solar PV specification", [["Required PV", `${f(d.pv.requiredW)} W = DED ${f(d.T.ded)} / (${a.psh} x ${a.derate} x ${a.invEff})`], ["Panels", `${d.pv.panels} x ${a.panelW} W = ${f(d.pv.arrayW)} W (+${f(d.pv.oversizePct, 1)}%)`], ["String configuration", sc ? sc.ok ? sc.configs.slice(0, 3).map((c) => `${c.series}S x ${c.strings}P (${c.panels} panels, Voc cold ${f(c.vocCold, 0)} V, MPPT split ${c.stringsPerMppt.join("/")})`).join("; ") : sc.reason : "Not calculated: select user-defined panel and inverter specifications"], ["Recharge note", "Array sized for average daily demand; it does not guarantee recharge of a depleted bank in a set time."]]);
    kv("6. Protection equipment schedule (preliminary)", [["DC", "DC isolator, DC surge protection, battery fuse and breaker, PV string fuses only if required by string count and panel datasheet"], ["AC", "AC breaker, AC surge protection, automatic voltage switch where appropriate"], ["Other", "Earthing and bonding, distribution board, monitoring, cables and connectors"], ["Ratings", "Not stated. Ratings need cable, voltage-drop and standards assessment against actual equipment."]]);
    doc.addPage();
    h("7. Single-line diagram (simplified)", 20);
    const box2 = (x, y, t) => {
      doc.setDrawColor(21, 155, 104);
      doc.rect(x, y, 38, 14);
      doc.setFontSize(8);
      doc.text(t, x + 19, y + 8, { align: "center" });
    };
    const names = ["PV array", "DC protection", "Inverter / MPPT", gt ? "Utility grid" : "Battery bank", "AC distribution", "Household loads"];
    names.forEach((n, i) => {
      const x = 14 + i % 3 * 62, y = 30 + Math.floor(i / 3) * 40;
      box2(x, y, n);
      if (i % 3 < 2) doc.line(x + 38, y + 7, x + 62, y + 7);
    });
    doc.line(14 + 124 + 19, 44, 14 + 124 + 19, 70);
    doc.text(p.systemType === "Off-grid" ? "Off-grid: no utility connection." : p.systemType === "Hybrid" ? "Hybrid: utility grid connects to the AC side of the inverter, with a battery bank." : "Grid-tied: no battery; the utility grid connects to the AC side of the inverter.", 14, 90);
    doc.text("Isolators and protection shown by function only; ratings are not specified.", 14, 96);
    const m = p.monthlyPsh.some((v) => v > 0);
    h("8. Solar resource", 110);
    autoTable(doc, { startY: 114, theme: "plain", styles: { fontSize: 9 }, body: [["Location", `${p.location}, ${p.country}`], ["Design PSH", `${a.psh} h/day`], ["Source", p.psSource || "Entered manually by the user. Not retrieved from a solar-resource provider."], ["Monthly PSH", m ? p.monthlyPsh.map((v, i) => `${["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]} ${v}`).join("  ") : "Not entered"]] });
    kv("9. Engineering notes and limitations", [["Estimates", "Appliance ratings and PSH are user estimates unless stated otherwise."], ["Verification", "Equipment compatibility, battery configuration, PV strings, protection ratings, cable sizing, voltage drop, earthing and bonding must be verified against datasheets and applicable standards."], ["Review", "Final design must be reviewed by an appropriately qualified professional before installation."]]);
    const pages = doc.getNumberOfPages();
    for (let i = 2; i <= pages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(113, 128, 150);
      doc.text(`Solar1on1 - ${p.name} - page ${i} of ${pages}`, 14, 290);
    }
    return doc;
  }

  // src/pages/Other.tsx
  var import_react3 = __toESM(require_react(), 1);

  // src/pages/Scene3D.tsx
  var import_react2 = __toESM(require_react(), 1);

  // src/pages/House3D.tsx
  var import_react = __toESM(require_react(), 1);
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  var G = "var(--em)";
  var K = "var(--tx)";
  var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  var unit = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  var mid = (p) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length, p.reduce((s, q) => s + q[2], 0) / p.length];
  var PHI = 30 * Math.PI / 180;
  var SP = Math.sin(PHI);
  var CP = Math.cos(PHI);
  var SC = 1.3;
  var CX = 380;
  var CY = 288;
  var LIGHT = unit([0.55, 0.45, 0.7]);
  var rot = (p, c, s) => [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
  var near = (r) => r[1] * CP + r[2] * SP;
  var proj = (r) => [CX + r[0] * SC, CY + (r[1] * SP - r[2] * CP) * SC];
  var box = (x0, y0, z0, dx, dy, dz, fill = "var(--surf)", sw = 1.6) => {
    const x1 = x0 + dx, y1 = y0 + dy, z1 = z0 + dz, c = [x0 + dx / 2, y0 + dy / 2, z0 + dz / 2], f4 = (p, n) => ({ p, n, fill, stroke: K, sw });
    return { c, faces: [f4([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1]), f4([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0]), f4([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0]), f4([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]), f4([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])] };
  };
  var quad = (a, u, v, fill, n, o = {}) => ({ p: [a, [a[0] + u[0], a[1] + u[1], a[2] + u[2]], [a[0] + u[0] + v[0], a[1] + u[1] + v[1], a[2] + u[2] + v[2]], [a[0] + v[0], a[1] + v[1], a[2] + v[2]]], fill, n, bias: 6, ...o });
  var crown = (cx, cy, cz, r, h) => {
    const top = [cx, cy, cz + h], bot = [cx, cy, cz - h * 0.5], ring = [[cx + r, cy, cz], [cx, cy + r, cz], [cx - r, cy, cz], [cx, cy - r, cz]];
    const faces = [];
    for (let i = 0; i < 4; i++) {
      const a = ring[i], b = ring[(i + 1) % 4];
      faces.push({ p: [a, b, top], fill: G, stroke: K, sw: 1.4, op: 0.92 }, { p: [a, b, bot], fill: G, stroke: K, sw: 1.4, op: 0.92 });
    }
    return { c: [cx, cy, cz], faces };
  };
  function buildScene(s, lit) {
    const objs = [], HW = 84, RZ = 130, EZ = 78, EY = 72;
    const roofN = unit([0, 52, 72]), backN = unit([0, -52, 72]);
    const ground = box(-210, -120, -12, 450, 300, 12, "var(--soft)", 1.4);
    ground.c = [15, 30, -6];
    ground.faces.push(quad([-14, 74, 0.2], [28, 0, 0], [0, 110, 0], "var(--bd)", [0, 0, 1], { bias: 1, stroke: "none", sw: 0 }), quad([-40, 60, 0.3], [80, 0, 0], [0, 16, 0], "var(--bd)", [0, 0, 1], { bias: 2, stroke: K, sw: 1 }));
    objs.push({ ...ground, flat: true });
    const w = (pts, n2) => ({ p: pts, n: n2, fill: "var(--surf)", stroke: K, sw: 2 });
    const body = [
      w([[-100, 60, 0], [100, 60, 0], [100, 60, HW], [-100, 60, HW]], [0, 1, 0]),
      w([[-100, -60, 0], [100, -60, 0], [100, -60, HW], [-100, -60, HW]], [0, -1, 0]),
      w([[100, -60, 0], [100, 60, 0], [100, 60, HW], [100, 0, RZ], [100, -60, HW]], [1, 0, 0]),
      w([[-100, -60, 0], [-100, 60, 0], [-100, 60, HW], [-100, 0, RZ], [-100, -60, HW]], [-1, 0, 0]),
      { p: [[-112, EY, EZ], [112, EY, EZ], [112, 0, RZ], [-112, 0, RZ]], n: roofN, fill: "var(--tx2)", stroke: K, sw: 2 },
      { p: [[-112, -EY, EZ], [112, -EY, EZ], [112, 0, RZ], [-112, 0, RZ]], n: backN, fill: "var(--tx2)", stroke: K, sw: 2 },
      { p: [[-112, EY, EZ], [112, EY, EZ], [112, EY, EZ - 6], [-112, EY, EZ - 6]], n: [0, 1, 0], fill: K, stroke: K, sw: 1 },
      { p: [[-112, -EY, EZ], [112, -EY, EZ], [112, -EY, EZ - 6], [-112, -EY, EZ - 6]], n: [0, -1, 0], fill: K, stroke: K, sw: 1 }
    ];
    const n = Math.min(Math.max(s.panels, 1), 12), cols = n <= 4 ? n : Math.ceil(n / 2), rows = Math.ceil(n / cols), pw = 0.86 / cols, ph = 0.7 / rows;
    const rp = (u, v) => [-112 + 224 * u + roofN[0] * 1.6, EY - EY * v + roofN[1] * 1.6, EZ + (RZ - EZ) * v + roofN[2] * 1.6];
    const op = s.day ? 0.55 + 0.45 * s.sun / 100 : 0.35;
    for (let i = 0; i < n; i++) {
      const c = i % cols, r = Math.floor(i / cols), u0 = 0.07 + c * pw + 8e-3, u1 = 0.07 + (c + 1) * pw - 8e-3, v0 = 0.12 + r * ph + 0.015, v1 = 0.12 + (r + 1) * ph - 0.015;
      body.push({ p: [rp(u0, v0), rp(u1, v0), rp(u1, v1), rp(u0, v1)], n: roofN, fill: G, stroke: "var(--bg)", sw: 1.4, op, bias: 8 }, { p: [rp((u0 + u1) / 2, v0), rp((u0 + u1) / 2, v1), rp((u0 + u1) / 2, v1), rp((u0 + u1) / 2, v0)], n: roofN, fill: "none", stroke: "var(--bg)", sw: 1, op: 0.6, bias: 9 });
    }
    const glass = lit ? G : "var(--bd)", win = (x, y, z, nrm, uv) => {
      body.push(quad([x, y, z], uv[0], uv[1], glass, nrm, { stroke: K, sw: 1.8, bias: 7, op: lit ? 0.5 : 1 }));
    };
    [-80, 40].forEach((x) => win(x, 60.4, 34, [0, 1, 0], [[40, 0, 0], [0, 0, 36]]));
    win(-14, 60.4, 0, [0, 1, 0], [[28, 0, 0], [0, 0, 58]]);
    [-30, 10].forEach((y) => win(100.4, y, 34, [1, 0, 0], [[0, 20, 0], [0, 0, 36]]));
    win(-100.4, -20, 34, [-1, 0, 0], [[0, 40, 0], [0, 0, 36]]);
    win(-60, -60.4, 34, [0, -1, 0], [[40, 0, 0], [0, 0, 36]]);
    objs.push({ c: [0, 0, 60], faces: body });
    objs.push(box(-70, -26, 104, 18, 16, 44, "var(--surf)", 1.8));
    objs.push(box(-24, 60, 0, 48, 16, 4, "var(--bd)", 1.4));
    const inv = box(100, -22, 44, 10, 26, 40, "var(--surf)", 2);
    inv.faces.push(quad([110.4, -18, 66], [0, 18, 0], [0, 0, 12], K, [1, 0, 0], { bias: 8, stroke: K, sw: 1 }), quad([110.4, -16, 58], [0, s.pv > 0 ? 14 : 6, 0], [0, 0, 3], s.pv > 0 ? G : "var(--tx2)", [1, 0, 0], { bias: 9, stroke: "none", sw: 0 }));
    objs.push(inv);
    if (s.hasBat) [-34, -8].forEach((y) => {
      const b = box(104, y, 0, 22, 22, 28, "var(--surf)", 1.8);
      b.faces.push(quad([126.4, y + 3, 3], [0, 16, 0], [0, 0, Math.max(0.5, 22 * s.soc / 100)], G, [1, 0, 0], { bias: 8, stroke: "none", sw: 0 }));
      objs.push(b);
    });
    objs.push(box(100, 28, 52, 7, 14, 20, "var(--bd)", 1.6));
    if (s.hasGrid) {
      const pole = box(187, 31, 0, 6, 6, 150, K, 1);
      pole.faces.push(...box(187, 12, 132, 6, 44, 5, K, 1).faces, ...box(194, 26, 100, 14, 14, 24, "var(--surf)", 1.8).faces);
      pole.c = [190, 34, 75];
      objs.push(pole);
    }
    ;
    [[-170, 70], [-150, -50], [208, -104]].forEach(([x, y], i) => {
      objs.push(box(x - 3, y - 3, 0, 6, 6, 34, K, 1));
      objs.push(crown(x, y, 50 + i * 4, 26 + i * 2, 46));
    });
    [[-130, 100], [60, 120], [-60, 100]].forEach(([x, y]) => objs.push(box(x - 12, y - 8, 0, 24, 16, 14, G, 1.4)));
    return objs;
  }
  function House3D({ s }) {
    const [yaw, setYaw] = (0, import_react.useState)(35), [auto, setAuto] = (0, import_react.useState)(false), yawRef = (0, import_react.useRef)(35), drag = (0, import_react.useRef)(null), dotRefs = (0, import_react.useRef)([]), timeRef = (0, import_react.useRef)(0), runRef = (0, import_react.useRef)(s.run);
    yawRef.current = yaw;
    runRef.current = s.run;
    (0, import_react.useEffect)(() => {
      if (!auto) return;
      const t = setInterval(() => setYaw((y) => y + 0.45), 33);
      return () => clearInterval(t);
    }, [auto]);
    const lit = s.ldK > 1e-3, out = s.toLoad + s.fromBat + s.fromGrid > 0;
    const scene = (0, import_react.useMemo)(() => buildScene(s, lit), [s.panels, s.day, s.sun, s.soc, s.pv, s.hasBat, s.hasGrid, lit]);
    const wires = (0, import_react.useMemo)(() => {
      const w = [
        { pts: [[60, 60, 96], [103, 60, 96], [103, -10, 96], [103, -10, 85]], on: s.pv > 0, color: G, dash: "6 6", ns: [[0, 1, 0], [1, 0, 0], [1, 0, 0]] },
        { pts: [[103, -10, 62], [103, 66, 62], [-12, 66, 62]], on: out || s.pv > 0, color: K, dash: "6 6", ns: [[1, 0, 0], [0, 1, 0]] }
      ];
      if (s.hasBat) w.push(s.fromBat > 0 && s.chg <= 0 ? { pts: [[116, -22, 28], [116, -22, 36], [105, -10, 36], [105, -10, 44]], on: true, color: K, dash: "3 6", ns: [[1, 0, 0], [1, 0, 0], [1, 0, 0]] } : { pts: [[105, -10, 44], [105, -10, 36], [116, -22, 36], [116, -22, 28]], on: s.chg > 0, color: G, dash: "6 6", ns: [[1, 0, 0], [1, 0, 0], [1, 0, 0]] });
      if (s.hasGrid) w.push(!s.gridOn ? { pts: [[190, 34, 128], [150, 34, 118], [103, 34, 100], [103, 34, 62], [103, 4, 62]], on: false, color: K, dash: "12 4" } : s.exp > 0 ? { pts: [[103, 4, 62], [103, 34, 62], [103, 34, 100], [150, 34, 118], [190, 34, 128]], on: true, color: K, dash: "12 4" } : { pts: [[190, 34, 128], [150, 34, 118], [103, 34, 100], [103, 34, 62], [103, 4, 62]], on: s.fromGrid > 0, color: K, dash: "12 4" });
      return w;
    }, [s.pv, s.chg, s.fromBat, s.fromGrid, s.exp, s.hasBat, s.hasGrid, s.gridOn, out]);
    const dots = (0, import_react.useMemo)(() => wires.flatMap((w, wi) => {
      if (!w.on) return [];
      const L = w.pts.slice(1).reduce((a2, q, i) => a2 + Math.hypot(q[0] - w.pts[i][0], q[1] - w.pts[i][1], q[2] - w.pts[i][2]), 0), k = Math.max(2, Math.round(L / 55));
      return Array.from({ length: k }, (_, j) => ({ wi, off: j / k, L }));
    }), [wires]);
    const visible = (n, c2, sn2) => {
      if (!n) return true;
      const r = rot(n, c2, sn2);
      return r[1] * CP + r[2] * SP > 0.02;
    };
    (0, import_react.useEffect)(() => {
      let raf = 0, last = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - last) / 1e3);
        last = now;
        if (runRef.current) timeRef.current += dt;
        const a2 = yawRef.current * Math.PI / 180, c2 = Math.cos(a2), sn2 = Math.sin(a2);
        dots.forEach((d, i) => {
          const el = dotRefs.current[i];
          if (!el) return;
          const w = wires[d.wi];
          let dist = (timeRef.current * 70 + d.off * d.L) % d.L, p = w.pts[0], segIdx = 0;
          for (let k = 1; k < w.pts.length; k++) {
            const A = w.pts[k - 1], B = w.pts[k], seg = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
            segIdx = k - 1;
            if (dist <= seg) {
              const t = dist / seg;
              p = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
              break;
            }
            dist -= seg;
          }
          if (!visible(w.ns?.[segIdx], c2, sn2)) {
            el.setAttribute("visibility", "hidden");
            return;
          }
          const q = proj(rot(p, c2, sn2));
          el.setAttribute("cx", q[0].toFixed(1));
          el.setAttribute("cy", q[1].toFixed(1));
          el.setAttribute("visibility", "visible");
        });
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [dots, wires]);
    const a = yaw * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
    const order = scene.map((o) => ({ o, k: near(rot(o.c, c, sn)) })).sort((x, y) => (x.o.flat ? -1 : 0) - (y.o.flat ? -1 : 0) || x.k - y.k);
    const polys = [];
    order.forEach(({ o }, oi) => {
      const faces = o.faces.map((f4) => {
        const nn = f4.n ?? (() => {
          const v = unit(cross(sub(f4.p[1], f4.p[0]), sub(f4.p[2], f4.p[0])));
          return dot(v, sub(mid(f4.p), o.c)) < 0 ? [-v[0], -v[1], -v[2]] : v;
        })();
        return { f: f4, nn, r: f4.p.map((q) => rot(q, c, sn)) };
      }).filter(({ nn }) => visible(nn, c, sn)).map((x) => ({ ...x, k: near(mid(x.r)) + (x.f.bias ?? 0) })).sort((p, q) => p.k - q.k);
      faces.forEach(({ f: f4, nn, r }, fi) => {
        const pts = r.map((q) => proj(q).map((v) => v.toFixed(1)).join(",")).join(" "), shade = Math.max(0, dot(nn, LIGHT)), dark = Math.max(0, 0.36 * (1 - shade) - 0.02);
        polys.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("polygon", { points: pts, fill: f4.fill, fillOpacity: f4.op ?? 1, stroke: f4.stroke ?? K, strokeWidth: f4.sw ?? 1.6, strokeLinejoin: "round" }),
          dark > 0.02 && f4.fill !== "none" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("polygon", { points: pts, fill: "#000", fillOpacity: dark * (f4.op ?? 1) })
        ] }, oi + "-" + fi));
      });
    });
    const P2 = (p) => proj(rot(p, c, sn));
    const label = (p, t) => {
      const [x, y] = P2(p);
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x, y, textAnchor: "middle", fontSize: "12.5", fontWeight: "700", fill: "currentColor", stroke: "var(--bg)", strokeWidth: "3.5", paintOrder: "stroke", strokeLinejoin: "round", children: t });
    };
    const rotate = (d) => setYaw((y) => y + d);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "svg",
        {
          viewBox: "0 0 760 470",
          role: "img",
          "aria-label": `Interactive 3D model of a house with ${s.panels} roof panels, inverter and batteries. Drag to rotate.`,
          style: { width: "100%", maxWidth: 800, cursor: drag.current ? "grabbing" : "grab", touchAction: "pan-y", userSelect: "none" },
          onPointerDown: (e) => {
            drag.current = { x: e.clientX, yaw };
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setAuto(false);
          },
          onPointerMove: (e) => {
            if (drag.current) setYaw(drag.current.yaw + (e.clientX - drag.current.x) * 0.5);
          },
          onPointerUp: () => {
            drag.current = null;
          },
          onPointerCancel: () => {
            drag.current = null;
          },
          children: [
            !s.day && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "0", y: "0", width: "760", height: "470", fill: K, opacity: ".06" }),
            s.day ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { opacity: 0.45 + 0.55 * s.sun / 100, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "650", cy: "62", r: "24", fill: G }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("g", { className: s.run ? "rays" : "", stroke: G, strokeWidth: "3.5", strokeLinecap: "round", children: Array.from({ length: 12 }, (_, i) => {
                const t = i * Math.PI / 6;
                return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: 650 + 33 * Math.cos(t), y1: 62 + 33 * Math.sin(t), x2: 650 + 44 * Math.cos(t), y2: 62 + 44 * Math.sin(t) }, i);
              }) })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z", transform: "translate(620 30) scale(2.6)", fill: K }),
              [[560, 40], [700, 90], [90, 60], [300, 36]].map(([x, y]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: x, cy: y, r: "2.5", fill: K }, x))
            ] }),
            polys,
            wires.flatMap((w, wi) => w.pts.slice(1).map((q, k) => ({ w, wi, k, A: w.pts[k], B: q })).filter((x) => visible(x.w.ns?.[x.k], c, sn)).map(({ w: w2, wi: wi2, k, A, B }) => {
              const per = w2.dash.split(" ").reduce((u, v) => u + +v, 0), pts = [A, B].map((p) => P2(p).map((v) => v.toFixed(1)).join(",")).join(" ");
              return w2.on ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("polyline", { points: pts, fill: "none", stroke: w2.color, strokeWidth: "2.5", strokeDasharray: w2.dash, strokeLinecap: "round", opacity: ".55", className: "flow", style: { ["--p"]: per + "px", animationDuration: per / 85 + "s" } }, wi2 + "-" + k) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("polyline", { points: pts, fill: "none", stroke: "var(--tx2)", strokeWidth: "1.5", strokeDasharray: s.hasGrid && !s.gridOn ? "4 6" : void 0, opacity: ".6" }, wi2 + "-" + k);
            })),
            dots.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { ref: (el) => {
              dotRefs.current[i] = el;
            }, r: "4.8", cx: "-20", cy: "-20", fill: wires[d.wi].color, stroke: "var(--bg)", strokeWidth: "1.6" }, i)),
            s.hasGrid && !s.gridOn && (() => {
              const [x, y] = P2([150, 34, 118]);
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { stroke: K, strokeWidth: "3", strokeLinecap: "round", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: x, cy: y, r: "13", fill: "var(--surf)" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: `M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12` })
              ] });
            })(),
            label([0, 0, 186], `${s.panels} solar panels`),
            label([112, -10, 98], "Inverter"),
            s.hasBat && label([116, -10, -10], "Batteries"),
            s.hasGrid && label([190, 34, 164], s.gridOn ? "Utility grid" : "Grid off")
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "toggles", style: { marginTop: 4 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "sm", onClick: () => rotate(-30), "aria-label": "Rotate left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { name: "rotL", size: 16 }),
          " Rotate left"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "sm", onClick: () => rotate(30), "aria-label": "Rotate right", children: [
          "Rotate right ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { name: "rotR", size: 16 })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "sw", role: "switch", "aria-checked": auto, onClick: () => setAuto(!auto), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "track" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Auto-rotate" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "sm", onClick: () => {
          setYaw(35);
          setAuto(false);
        }, children: "Reset view" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "muted", style: { textAlign: "center", margin: "4px 0 0" }, children: "Drag the scene to look around." })
    ] });
  }

  // src/pages/world3d.ts
  var THREE = __toESM(require_three(), 1);
  var import_OrbitControls = __toESM(require_OrbitControls(), 1);
  var GREEN = 1416040;
  var root = () => typeof document !== "undefined" ? document.documentElement : void 0;
  var isDark = () => {
    const t = root()?.dataset.theme;
    return t === "dark" || !t && typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
  };
  var mk = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  var tex = (c, repeat) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    if (repeat) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repeat[0], repeat[1]);
    }
    return t;
  };
  var std = (color, rough = 0.85, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  var shadow = (o, cast = true, recv = true) => {
    o.traverse((m) => {
      if (m.isMesh) {
        m.castShadow = cast;
        m.receiveShadow = recv;
      }
    });
    return o;
  };
  function labelCanvas(text, dark) {
    const c = mk(512, 128), g2 = c.getContext("2d");
    g2.clearRect(0, 0, 512, 128);
    g2.font = "700 52px system-ui, -apple-system, Segoe UI, Roboto, sans-serif";
    g2.textAlign = "center";
    g2.textBaseline = "middle";
    g2.lineJoin = "round";
    g2.lineWidth = 14;
    g2.strokeStyle = dark ? "#0a0a0a" : "#ffffff";
    g2.strokeText(text, 256, 66);
    g2.fillStyle = dark ? "#f5f5f5" : "#0a0a0a";
    g2.fillText(text, 256, 66);
    return c;
  }
  var Label = class {
    constructor(scale = 3.4) {
      this.text = "";
      this.dark = false;
      this.sprite = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false }));
      this.sprite.scale.set(scale, scale / 4, 1);
      this.sprite.renderOrder = 10;
    }
    set(text, dark) {
      if (text === this.text && dark === this.dark) return;
      this.text = text;
      this.dark = dark;
      const m = this.sprite.material;
      m.map?.dispose();
      m.map = tex(labelCanvas(text, dark));
      m.needsUpdate = true;
    }
  };
  function createWorld(renderer, dom) {
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1.6, 0.1, 400), target = new THREE.Vector3(1.4, 2.3, 0.6);
    const DEF = { az: 40 * Math.PI / 180, polar: 66 * Math.PI / 180, dist: 22.5 };
    const place = (az, polar, dist) => {
      camera.position.set(target.x + dist * Math.sin(polar) * Math.sin(az), target.y + dist * Math.cos(polar), target.z + dist * Math.sin(polar) * Math.cos(az));
      camera.lookAt(target);
    };
    place(DEF.az, DEF.polar, DEF.dist);
    let controls = null;
    if (dom) {
      controls = new import_OrbitControls.OrbitControls(camera, dom);
      controls.target.copy(target);
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minPolarAngle = 0.35;
      controls.maxPolarAngle = 1.42;
      controls.autoRotateSpeed = 1.4;
      dom.style.touchAction = "pan-y";
      controls.update();
    }
    const hemi = new THREE.HemisphereLight(16777215, 12574924, 0.8), sunL = new THREE.DirectionalLight(16777215, 2), moonL = new THREE.DirectionalLight(14674175, 0.5), win = new THREE.PointLight(15138800, 0, 16, 1.6);
    sunL.position.set(12, 15, 8);
    sunL.castShadow = true;
    sunL.shadow.mapSize.set(1024, 1024);
    sunL.shadow.camera.left = -18;
    sunL.shadow.camera.right = 18;
    sunL.shadow.camera.top = 18;
    sunL.shadow.camera.bottom = -18;
    sunL.shadow.camera.far = 60;
    sunL.shadow.bias = -6e-4;
    moonL.position.set(-12, 14, -8);
    win.position.set(0, 2.4, 5);
    scene.add(hemi, sunL, moonL, win);
    const world = new THREE.Group();
    scene.add(world);
    const groundSide = std(13624280, 1), groundTop = std(15135980, 1), groundBot = std(10336426, 1);
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 15, 0.7, 80), [groundSide, groundTop, groundBot]);
    ground.position.y = -0.35;
    ground.receiveShadow = true;
    world.add(ground);
    const pathMat = std(15000804, 1);
    const path = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.04, 9.6), pathMat);
    path.position.set(0, 0.02, 8.2);
    path.receiveShadow = true;
    world.add(path);
    const wallC = mk(256, 256), wg = wallC.getContext("2d");
    wg.fillStyle = "#f7f7f7";
    wg.fillRect(0, 0, 256, 256);
    wg.fillStyle = "#dcdcdc";
    for (let y = 0; y < 256; y += 32) wg.fillRect(0, y, 256, 3);
    const wallMat = std(16777215, 0.9, 0, { map: tex(wallC, [4, 2]) }), roofMat = std(3815994, 0.7, 0.1), trimMat = std(16777215, 0.6), darkMat = std(2236962, 0.6), glassMat = std(11125430, 0.12, 0.2, { emissive: 14286825, emissiveIntensity: 0 });
    const house = new THREE.Group();
    world.add(house);
    house.add(shadow(new THREE.Mesh(new THREE.BoxGeometry(8, 3, 6), wallMat), true, true));
    house.children[0].position.y = 1.5;
    const gshape = new THREE.Shape();
    gshape.moveTo(-3, 0);
    gshape.lineTo(3, 0);
    gshape.lineTo(0, 2.1);
    gshape.closePath();
    const gable = new THREE.Mesh(new THREE.ExtrudeGeometry(gshape, { depth: 8, bevelEnabled: false }), wallMat);
    gable.geometry.translate(0, 0, -4);
    gable.rotation.y = Math.PI / 2;
    gable.position.y = 3;
    shadow(gable);
    house.add(gable);
    const TH = Math.atan2(2.1, 3.6), SL = Math.hypot(3.6, 2.1);
    const slab = (sign) => {
      const g2 = new THREE.Group();
      g2.position.set(0, 4.05, sign * 1.8);
      g2.rotation.x = sign * TH;
      const m = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.2, SL), roofMat);
      g2.add(shadow(m));
      house.add(g2);
      return g2;
    };
    const front = slab(1);
    slab(-1);
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(9.3, 0.18, 0.4), darkMat);
    ridge.position.set(0, 5.13, 0);
    house.add(shadow(ridge));
    const chim = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 0.9), std(15263976, 0.9));
    chim.position.set(-2.6, 5, -1.2);
    house.add(shadow(chim));
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 1.1), darkMat);
    cap.position.set(-2.6, 6.1, -1.2);
    house.add(shadow(cap));
    const frameBox = (w, h, x, y, z, ry = 0) => {
      const g2 = new THREE.Group();
      g2.position.set(x, y, z);
      g2.rotation.y = ry;
      const f4 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, h + 0.2, 0.1), trimMat);
      const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.12), glassMat);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.14), trimMat), bar2 = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, 0.14), trimMat);
      g2.add(f4, p, bar, bar2);
      house.add(shadow(g2, true, false));
      return g2;
    };
    frameBox(1.7, 1.3, -2.4, 1.7, 3.02);
    frameBox(1.7, 1.3, 2.4, 1.7, 3.02);
    frameBox(1.5, 1.2, 4.02, 1.7, -1.6, Math.PI / 2);
    frameBox(1.7, 1.3, -4.02, 1.7, 0, Math.PI / 2);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 0.12), std(2039583, 0.5));
    door.position.set(0, 1.1, 3.03);
    house.add(shadow(door));
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), std(14211288, 0.3, 0.8));
    knob.position.set(0.38, 1.05, 3.12);
    house.add(knob);
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 0.9), std(14342874, 0.9));
    step.position.set(0, 0.09, 3.5);
    house.add(shadow(step));
    const pc = mk(256, 128), pg = pc.getContext("2d");
    pg.fillStyle = "#12805a";
    pg.fillRect(0, 0, 256, 128);
    pg.strokeStyle = "#ffffff";
    pg.lineWidth = 2;
    for (let i = 1; i < 6; i++) {
      pg.beginPath();
      pg.moveTo(256 / 6 * i, 0);
      pg.lineTo(256 / 6 * i, 128);
      pg.stroke();
    }
    for (let i = 1; i < 4; i++) {
      pg.beginPath();
      pg.moveTo(0, 128 / 4 * i);
      pg.lineTo(256, 128 / 4 * i);
      pg.stroke();
    }
    pg.lineWidth = 10;
    pg.strokeRect(0, 0, 256, 128);
    pg.fillStyle = "rgba(255,255,255,0.10)";
    pg.beginPath();
    pg.moveTo(0, 128);
    pg.lineTo(110, 0);
    pg.lineTo(170, 0);
    pg.lineTo(60, 128);
    pg.fill();
    const panelMat = std(16777215, 0.3, 0.35, { map: tex(pc), emissive: GREEN, emissiveIntensity: 0.1 }), panelGroup = new THREE.Group();
    front.add(panelGroup);
    let panelsN = -1;
    const buildPanels = (n) => {
      if (n === panelsN) return;
      panelsN = n;
      panelGroup.clear();
      const N = Math.min(Math.max(n, 1), 12), cols = Math.min(4, N), rows = Math.ceil(N / cols), pw = 1.78, ph = 1.1, gap = 0.1, z0 = -SL / 2 + 0.55 + ph / 2;
      for (let i = 0; i < N; i++) {
        const c = i % cols, r = Math.floor(i / cols), inRow = r === rows - 1 ? N - r * cols : cols, x = (c - (inRow - 1) / 2) * (pw + gap), z = z0 + r * (ph + gap) * 1;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), panelMat);
        m.rotation.x = -Math.PI / 2;
        m.position.set(x, 0.165, z);
        m.castShadow = true;
        m.receiveShadow = true;
        panelGroup.add(m);
        const fr = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.06, 0.05, ph + 0.06), trimMat);
        fr.position.set(x, 0.11, z);
        fr.castShadow = true;
        panelGroup.add(fr);
      }
    };
    const inv = new THREE.Group();
    inv.position.set(4.16, 1.9, 0.9);
    inv.add(shadow(new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.3, 0.95), std(16119285, 0.5, 0.1))));
    const scr = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.4, 0.6), std(1118481, 0.3));
    scr.position.set(0.15, 0.25, 0);
    inv.add(scr);
    const ledMat = new THREE.MeshStandardMaterial({ color: 5592405, emissive: GREEN, emissiveIntensity: 0 }), led = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.34), ledMat);
    led.position.set(0.16, 0.25, 0);
    inv.add(led);
    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.7), std(13158600, 0.5));
      fin.position.set(0.15, -0.15 - i * 0.12, 0);
      inv.add(fin);
    }
    house.add(inv);
    const bats = new THREE.Group(), socBars = [];
    [0.4, 1.55].forEach((z) => {
      const g2 = new THREE.Group();
      g2.position.set(4.55, 0.5, z);
      g2.add(shadow(new THREE.Mesh(new THREE.BoxGeometry(0.6, 1, 0.95), std(15790320, 0.55, 0.1))));
      const cap2 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.97), darkMat);
      cap2.position.y = 0.5;
      g2.add(cap2);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.7, 0.14), new THREE.MeshStandardMaterial({ color: GREEN, emissive: GREEN, emissiveIntensity: 0.5 }));
      bar.position.set(0.32, -0.05, 0);
      g2.add(bar);
      socBars.push(bar);
      bats.add(g2);
    });
    world.add(bats);
    const meter = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.5, 0.36), std(14474460, 0.6));
    meter.position.set(4.12, 1.75, -1.4);
    house.add(shadow(meter));
    const pole = new THREE.Group();
    pole.position.set(9, 0, 1.2);
    world.add(pole);
    pole.add(shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 7.4, 14), std(2763306, 0.9))).translateY(3.7));
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 2.4), std(2763306, 0.9));
    arm.position.y = 6.7;
    pole.add(shadow(arm));
    const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 1.6), std(2763306, 0.9));
    arm2.position.y = 6.15;
    pole.add(arm2);
    [-1, 0, 1].forEach((k) => {
      const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.28, 10), std(16777215, 0.3));
      ins.position.set(0, 6.92, k * 1);
      pole.add(ins);
    });
    const trans = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 20), std(15987699, 0.5, 0.2));
    trans.position.set(0.5, 5.3, 0);
    pole.add(shadow(trans));
    const treeMat = std(GREEN, 0.9, 0, { flatShading: true }), treeMat2 = std(948818, 0.9, 0, { flatShading: true });
    [[-8.5, 5, 1], [-10, -3, 1.1], [10, -7, 1], [-5, -8.5, 0.9]].forEach(([x, z, k]) => {
      const g2 = new THREE.Group();
      g2.position.set(x, 0, z);
      g2.scale.setScalar(k);
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.8, 8), darkMat);
      tr.position.y = 0.9;
      g2.add(tr);
      const c1 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 0), treeMat), c2 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 0), treeMat2);
      c1.position.y = 2.9;
      c2.position.set(0.7, 3.7, 0.3);
      g2.add(c1, c2);
      world.add(shadow(g2));
    });
    [[-3.4, 3.9, 0.7], [3.4, 3.9, 0.6], [-7.5, 1.5, 0.8], [7.3, 5.5, 0.6]].forEach(([x, z, k]) => {
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(k, 0), treeMat);
      b.position.set(x, k * 0.6, z);
      b.scale.y = 0.8;
      world.add(shadow(b));
    });
    scene.add(camera);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(1.7, 24, 24), new THREE.MeshBasicMaterial({ color: GREEN, depthTest: false }));
    sun.position.set(8.5, 10.2, -46);
    sun.renderOrder = -2;
    camera.add(sun);
    const glowC = mk(128, 128), gg = glowC.getContext("2d");
    gg.fillStyle = "rgba(21,155,104,0.18)";
    gg.beginPath();
    gg.arc(64, 64, 62, 0, 7);
    gg.fill();
    gg.fillStyle = "rgba(21,155,104,0.16)";
    gg.beginPath();
    gg.arc(64, 64, 44, 0, 7);
    gg.fill();
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(glowC), transparent: true, depthWrite: false }));
    glow.scale.set(6.5, 6.5, 1);
    glow.renderOrder = -3;
    sun.add(glow);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(1.4, 24, 24), new THREE.MeshBasicMaterial({ color: 15921906, depthTest: false }));
    moon.position.set(-14, 9.5, -46);
    moon.renderOrder = -2;
    camera.add(moon);
    const sp = [];
    for (let i = 0; i < 120; i++) sp.push((Math.random() - 0.5) * 70, Math.random() * 22 - 2, -50);
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 16777215, size: 0.45, sizeAttenuation: true, depthTest: false }));
    stars.renderOrder = -2;
    camera.add(stars);
    const wires = {};
    const mkWire = (id, pts, r = 0.07) => {
      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.3), mat = new THREE.MeshStandardMaterial({ color: 10066329, roughness: 0.5, emissive: 0, transparent: true, opacity: 0.6 }), tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, r, 8, false), mat);
      world.add(tube);
      const len = curve.getLength(), n = Math.max(2, Math.round(len / 1.5)), dots = [], offs = [];
      for (let i = 0; i < n; i++) {
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), new THREE.MeshBasicMaterial({ color: 16777215 }));
        d.visible = false;
        world.add(d);
        dots.push(d);
        offs.push(i / n);
      }
      wires[id] = { curve, tube, mat, dots, offs, len, on: false, rev: false };
    };
    mkWire("pv", [[3.7, 3.12, 3.3], [4.3, 3, 2.6], [4.34, 2.9, 1.6], [4.34, 2.66, 0.9]]);
    mkWire("load", [[4.34, 1.9, 0.4], [4.34, 1.9, 1.9], [4.3, 1.9, 3.2], [3.4, 2.05, 3.16], [2.4, 2.5, 3.14]]);
    mkWire("bat", [[4.34, 1.2, 0.9], [4.45, 1.1, 0.9], [4.5, 1.02, 0.55]]);
    mkWire("grid", [[9, 6.95, 1.2], [7.3, 5.9, 0.9], [5.6, 4, -0.2], [4.4, 2.3, -1.4], [4.34, 1.9, -0.6], [4.34, 1.9, 0.3]], 0.055);
    const offMark = new THREE.Group();
    {
      const c = mk(128, 128), g2 = c.getContext("2d");
      g2.fillStyle = "#ffffff";
      g2.beginPath();
      g2.arc(64, 64, 54, 0, 7);
      g2.fill();
      g2.lineWidth = 12;
      g2.strokeStyle = "#0a0a0a";
      g2.beginPath();
      g2.arc(64, 64, 54, 0, 7);
      g2.stroke();
      g2.lineCap = "round";
      g2.beginPath();
      g2.moveTo(40, 40);
      g2.lineTo(88, 88);
      g2.moveTo(88, 40);
      g2.lineTo(40, 88);
      g2.stroke();
      const sp2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c), transparent: true, depthTest: false }));
      sp2.scale.set(1.1, 1.1, 1);
      sp2.renderOrder = 11;
      offMark.add(sp2);
      offMark.position.set(6.4, 5, 0.2);
      world.add(offMark);
    }
    const L = { panels: new Label(4.6), inv: new Label(3.4), bat: new Label(3.4), grid: new Label(3.9) };
    L.panels.sprite.position.set(0, 7.5, 1);
    L.inv.sprite.position.set(5.6, 3.7, 0.9);
    L.bat.sprite.position.set(5.8, 1.7, 1);
    L.grid.sprite.position.set(9, 8.5, 1.2);
    Object.values(L).forEach((l) => world.add(l.sprite));
    let cur = null, time = 0, running = true, tween = null;
    const palette = (dark) => ({ neutral: dark ? 15921906 : 1447446, top: dark ? 1189918 : 15135980, side: dark ? 727571 : 13624280, bot: dark ? 463116 : 10336426, path: dark ? 4013373 : 15000804 });
    const setWire = (id, on, color, rev = false, idle = 9079434) => {
      const w = wires[id];
      w.on = on;
      w.rev = rev;
      w.mat.color.setHex(on ? color : idle);
      w.mat.emissive.setHex(on ? color : 0);
      w.mat.emissiveIntensity = on ? 0.35 : 0;
      w.mat.opacity = on ? 0.9 : 0.55;
      w.dots.forEach((d) => {
        d.material.color.setHex(color);
        d.visible = on;
      });
    };
    const api = {
      scene,
      camera,
      update(s) {
        cur = s;
        const dark = isDark(), P2 = palette(dark), sunK = s.sun / 100, lit = s.ldK > 1e-3;
        groundTop.color.setHex(P2.top);
        groundSide.color.setHex(P2.side);
        groundBot.color.setHex(P2.bot);
        pathMat.color.setHex(P2.path);
        sun.visible = s.day;
        moon.visible = !s.day;
        stars.visible = !s.day;
        sunL.intensity = s.day ? 0.5 + 2.1 * sunK : 0;
        moonL.intensity = s.day ? 0 : 0.45;
        hemi.intensity = s.day ? 0.5 + 0.4 * sunK : 0.32;
        hemi.color.setHex(dark && s.day ? 14674147 : 16777215);
        hemi.groundColor.setHex(dark ? 2639418 : 12574924);
        buildPanels(s.panels);
        panelMat.emissiveIntensity = s.day ? 0.08 + 0.35 * sunK : 0;
        panelMat.color.setScalar(s.day ? 0.78 + 0.22 * sunK : 0.5);
        glassMat.emissiveIntensity = lit ? s.day ? 0.55 : 1.5 : 0;
        win.intensity = lit && !s.day ? 9 : 0;
        ledMat.emissive.setHex(s.pv > 0 ? GREEN : 3355443);
        ledMat.emissiveIntensity = s.pv > 0 ? 1.2 : 0.3;
        bats.visible = s.hasBat;
        socBars.forEach((b) => {
          b.scale.y = Math.max(0.02, s.soc / 100);
          b.position.y = -0.4 + 0.35 * Math.max(0.02, s.soc / 100);
        });
        pole.visible = s.hasGrid;
        wires.grid.tube.visible = s.hasGrid;
        wires.bat.tube.visible = s.hasBat;
        L.grid.sprite.visible = s.hasGrid;
        L.bat.sprite.visible = s.hasBat;
        offMark.visible = s.hasGrid && !s.gridOn;
        const out = s.toLoad + s.fromBat + s.fromGrid > 0;
        setWire("pv", s.pv > 0, GREEN);
        setWire("load", out || s.pv > 0, s.day ? GREEN : P2.neutral);
        if (s.hasBat) {
          if (s.fromBat > 0 && s.chg <= 0) setWire("bat", true, P2.neutral, true);
          else setWire("bat", s.chg > 0, GREEN);
        } else setWire("bat", false, GREEN);
        if (s.hasGrid) {
          if (!s.gridOn) setWire("grid", false, P2.neutral, false, 7829367);
          else if (s.exp > 0) setWire("grid", true, P2.neutral, true);
          else setWire("grid", s.fromGrid > 0, P2.neutral);
        } else setWire("grid", false, P2.neutral);
        L.panels.set(`${s.panels} solar panels`, dark);
        L.inv.set("Inverter", dark);
        L.bat.set("Batteries", dark);
        L.grid.set(s.gridOn ? "Utility grid" : "Grid off", dark);
        running = s.run;
      },
      rotateBy(deg) {
        const o = camera.position.clone().sub(target), sph = new THREE.Spherical().setFromVector3(o);
        tween = { a: sph.theta, b: sph.theta + deg * Math.PI / 180, p0: sph.phi, p1: sph.phi, d0: sph.radius, d1: sph.radius, t: 0 };
      },
      resetView() {
        const o = camera.position.clone().sub(target), sph = new THREE.Spherical().setFromVector3(o);
        let dt = DEF.az - sph.theta;
        dt = Math.atan2(Math.sin(dt), Math.cos(dt));
        tween = { a: sph.theta, b: sph.theta + dt, p0: sph.phi, p1: DEF.polar, d0: sph.radius, d1: DEF.dist, t: 0 };
      },
      setAuto(on) {
        if (controls) controls.autoRotate = on;
      },
      setAngle(az, polar, dist) {
        place(az * Math.PI / 180, polar * Math.PI / 180, dist);
        controls?.update();
      },
      resize(w, h) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      },
      refreshTheme() {
        if (cur) api.update(cur);
      },
      renderFrame(dt) {
        if (running) time += dt;
        Object.values(wires).forEach((w) => {
          if (!w.on) return;
          w.dots.forEach((d, i) => {
            const t = (time * 3.2 / w.len + w.offs[i]) % 1;
            d.position.copy(w.curve.getPointAt(w.rev ? 1 - t : t));
          });
        });
        if (tween) {
          tween.t = Math.min(1, tween.t + dt / 0.5);
          const e = tween.t < 0.5 ? 4 * tween.t ** 3 : 1 - (-2 * tween.t + 2) ** 3 / 2, th = tween.a + (tween.b - tween.a) * e, ph = tween.p0 + (tween.p1 - tween.p0) * e, rd = tween.d0 + (tween.d1 - tween.d0) * e;
          const s2 = new THREE.Spherical(rd, ph, th);
          camera.position.copy(target).add(new THREE.Vector3().setFromSpherical(s2));
          camera.lookAt(target);
          if (tween.t >= 1) tween = null;
        }
        controls?.update();
        renderer.render(scene, camera);
      },
      dispose() {
        controls?.dispose();
        scene.traverse((o) => {
          const m = o;
          m.geometry?.dispose?.();
          const mt = m.material;
          (Array.isArray(mt) ? mt : mt ? [mt] : []).forEach((x) => {
            x.map?.dispose?.();
            x.dispose();
          });
        });
        renderer.dispose();
      }
    };
    return api;
  }
  function startWorld(host, onLost) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "default" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const cv = renderer.domElement;
    cv.style.cssText = "width:100%;height:100%;display:block;cursor:grab;outline:none";
    host.appendChild(cv);
    cv.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      onLost?.();
    });
    const world = createWorld(renderer, cv);
    const fit = () => {
      const w = host.clientWidth || 600, h = host.clientHeight || 380;
      world.resize(w, h);
    };
    fit();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    ro?.observe(host);
    let last = performance.now(), visible = true;
    renderer.setAnimationLoop((now) => {
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      world.renderFrame(dt);
    });
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((e) => {
      visible = e[0]?.isIntersecting ?? true;
      last = performance.now();
    }) : null;
    io?.observe(host);
    const mo = new MutationObserver(() => world.refreshTheme());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null, mqf = () => world.refreshTheme();
    mq?.addEventListener?.("change", mqf);
    return { world, stop() {
      renderer.setAnimationLoop(null);
      ro?.disconnect();
      io?.disconnect();
      mo.disconnect();
      mq?.removeEventListener?.("change", mqf);
      world.dispose();
      cv.remove();
    } };
  }

  // src/pages/Scene3D.tsx
  var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
  var hasGL = () => {
    try {
      if (typeof window === "undefined" || !("WebGLRenderingContext" in window)) return false;
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  };
  function Scene3D({ s }) {
    const [ok] = (0, import_react2.useState)(hasGL), [failed, setFailed] = (0, import_react2.useState)(false);
    if (!ok || failed) return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(House3D, { s });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(GL, { s, onFail: () => setFailed(true) });
  }
  function GL({ s, onFail }) {
    const host = (0, import_react2.useRef)(null), world = (0, import_react2.useRef)(null), sRef = (0, import_react2.useRef)(s), [auto, setAuto] = (0, import_react2.useState)(false);
    sRef.current = s;
    (0, import_react2.useEffect)(() => {
      let h = null;
      try {
        h = startWorld(host.current, onFail);
        world.current = h.world;
        h.world.update(sRef.current);
      } catch {
        onFail();
      }
      return () => {
        h?.stop();
        world.current = null;
      };
    }, []);
    (0, import_react2.useEffect)(() => {
      try {
        world.current?.update(s);
      } catch {
        onFail();
      }
    });
    (0, import_react2.useEffect)(() => {
      world.current?.setAuto(auto);
    }, [auto]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { ref: host, className: "gl-host", role: "img", "aria-label": `Interactive 3D model of a house with ${s.panels} roof panels, inverter and batteries. Drag to look around.` }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "toggles", style: { marginTop: 6 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "sm", onClick: () => world.current?.rotateBy(-30), "aria-label": "Rotate left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "rotL", size: 16 }),
          " Rotate left"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "sm", onClick: () => world.current?.rotateBy(30), "aria-label": "Rotate right", children: [
          "Rotate right ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "rotR", size: 16 })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "sw", role: "switch", "aria-checked": auto, onClick: () => setAuto(!auto), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "track" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Auto-rotate" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "sm", onClick: () => {
          world.current?.resetView();
          setAuto(false);
        }, children: "Reset view" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "muted", style: { textAlign: "center", margin: "4px 0 0" }, children: "Drag the scene to look around." })
    ] });
  }

  // src/solar.ts
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var KEYS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  var SOURCE_LABEL = "NASA POWER climatology: all-sky surface shortwave irradiance on a horizontal plane (kWh/m\xB2/day, equal to peak sun hours)";
  var NET = "Could not reach the data service. Check your internet connection and try again, or type peak sun hours into Assumptions.";
  async function getJson(url, signal) {
    let r;
    try {
      r = await fetch(url, { signal });
    } catch {
      throw new Error(NET);
    }
    if (!r.ok) throw new Error(`The data service answered with an error (${r.status}). Try again shortly.`);
    try {
      return await r.json();
    } catch {
      throw new Error("The data service returned an unreadable reply.");
    }
  }
  async function searchPlaces(q, signal) {
    const j = await getJson(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=en&format=json`, signal);
    return (j.results || []).filter((r) => typeof r.latitude === "number" && typeof r.longitude === "number").map((r) => ({ name: String(r.name), admin: String(r.admin1 || ""), country: String(r.country || ""), lat: r.latitude, lon: r.longitude }));
  }
  function parsePower(j) {
    const p = j?.properties?.parameter?.ALLSKY_SFC_SW_DWN;
    if (!p) throw new Error("No solar data was returned for this location.");
    const v = KEYS.map((k) => p[k]);
    if (v.some((x) => typeof x !== "number" || !isFinite(x) || x < 0)) throw new Error("The solar data for this location is incomplete.");
    return v.map((x) => Math.round(x * 100) / 100);
  }
  async function fetchMonthlyPsh(lat, lon, signal) {
    if (!(lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180)) throw new Error("Latitude must be between -90 and 90, and longitude between -180 and 180.");
    return parsePower(await getJson(`https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=ALLSKY_SFC_SW_DWN&community=RE&longitude=${lon.toFixed(6)}&latitude=${lat.toFixed(6)}&format=JSON`, signal));
  }

  // src/pages/Other.tsx
  var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
  var f2 = (n, d = 0) => isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d }) : "\u2013";
  function Photo({ src, alt }) {
    const [ok, setOk] = (0, import_react3.useState)(true);
    return ok ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { className: "hero-img", src, alt, onError: () => setOk(false) }) : null;
  }
  function Home() {
    const steps = [["list", "Add your appliances", "Pick from the list or type your own."], ["pin", "Choose your location", "We fetch the sun hours for your town."], ["bolt", "See your system", "Inverter, batteries and panels, with the working shown."], ["file", "Download your report", "A clean PDF to hand to your installer."]];
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "eyebrow", children: "Solar sizing, made simple" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { children: "Your appliances in. Your solar plan out." }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "lead", children: "Off-grid, grid-tied or hybrid. Tell us what you run and where you live, and get a system size you can understand." }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "bar", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn pri big", href: "#/design", children: "Start a design" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn big", href: "#/market", children: "Explore the market" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "hero-art", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stage col", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(HeroHouse, {}) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Photo, { src: "assets/hero.jpg", alt: "Solar installation" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: "How it works" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ol", { className: "steps4", children: steps.map(([ic, t, d], i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "num", children: i + 1 }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { name: ic, size: 22 }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: t }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: d })
        ] }, t)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "cta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: "Ready to size your system?" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: "It takes a few minutes and costs nothing." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn big inv", href: "#/design", children: "Start a design" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "muted", children: [
        "Designs are preliminary and need review by a qualified professional. See the ",
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#/engineering-disclaimer", children: "engineering disclaimer" }),
        "."
      ] })
    ] });
  }
  function ResourcePanel({ proj: proj2, setProj }) {
    const [q, setQ] = (0, import_react3.useState)(proj2.location), [places, setPlaces] = (0, import_react3.useState)([]), [busy, setBusy] = (0, import_react3.useState)(false), [msg, setMsg] = (0, import_react3.useState)("");
    const m = proj2.monthlyPsh, have = m.length === 12 && m.every((v) => v > 0), min = have ? Math.min(...m) : 0, max = have ? Math.max(...m) : 0, avg = have ? m.reduce((a, b) => a + b, 0) / 12 : 0;
    const load = async (lat, lon, patch = {}) => {
      setBusy(true);
      setMsg("");
      try {
        const v = await fetchMonthlyPsh(lat, lon);
        setProj({ ...proj2, locAcc: void 0, ...patch, lat: String(Math.round(lat * 1e7) / 1e7), lon: String(Math.round(lon * 1e7) / 1e7), monthlyPsh: v, psSource: SOURCE_LABEL, assumptions: { ...proj2.assumptions, psh: Math.min(...v) } });
      } catch (e) {
        setMsg(e.message);
      } finally {
        setBusy(false);
      }
    };
    const search = async () => {
      if (q.trim().length < 2) return setMsg("Type at least two letters of a town or city.");
      setBusy(true);
      setMsg("");
      try {
        const r = await searchPlaces(q.trim());
        setPlaces(r);
        if (!r.length) setMsg("No places found. Try another spelling.");
      } catch (e) {
        setMsg(e.message);
      } finally {
        setBusy(false);
      }
    };
    const pick = (p) => {
      setPlaces([]);
      load(p.lat, p.lon, { location: p.name, country: p.country });
    };
    const coords = () => {
      const la = parseFloat(proj2.lat), lo = parseFloat(proj2.lon);
      if (isNaN(la) || isNaN(lo)) return setMsg("Enter latitude and longitude as numbers.");
      load(la, lo);
    };
    const here = () => {
      if (!navigator.geolocation) return setMsg("Location is not available in this browser.");
      setBusy(true);
      setMsg("Finding your position\u2026");
      let best = null, done = false, id = 0, timer = 0;
      const finish = () => {
        if (done) return;
        done = true;
        navigator.geolocation.clearWatch(id);
        clearTimeout(timer);
        if (best) load(best.coords.latitude, best.coords.longitude, { location: "Current location", country: "", locAcc: Math.round(best.coords.accuracy) });
        else {
          setBusy(false);
          setMsg("Could not get a position. Search for your town instead.");
        }
      };
      id = navigator.geolocation.watchPosition(
        (p) => {
          if (!best || p.coords.accuracy < best.coords.accuracy) best = p;
          setMsg(`Improving accuracy\u2026 within ${Math.round(best.coords.accuracy)} m`);
          if (best.coords.accuracy <= 5) finish();
        },
        () => {
          if (best) finish();
          else {
            done = true;
            clearTimeout(timer);
            setBusy(false);
            setMsg("Location permission was not granted. Search for your town instead.");
          }
        },
        { enableHighAccuracy: true, timeout: 15e3, maximumAge: 0 }
      );
      timer = window.setTimeout(finish, 9e3);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "panel", "aria-labelledby": "sr", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { id: "sr", children: "Location" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
          "Town or city",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { value: q, onChange: (e) => setQ(e.target.value), onKeyDown: (e) => e.key === "Enter" && search(), placeholder: "e.g. Harare" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "pri", disabled: busy, onClick: search, children: "Search" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { disabled: busy, onClick: here, children: "Use my location" })
      ] }),
      places.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "plist", "aria-label": "Search results", children: places.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { onClick: () => pick(p), children: [
        p.name,
        p.admin ? ", " + p.admin : "",
        ", ",
        p.country
      ] }) }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { children: "Enter coordinates instead" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
            "Latitude",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { value: proj2.lat, onChange: (e) => setProj({ ...proj2, lat: e.target.value }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
            "Longitude",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { value: proj2.lon, onChange: (e) => setProj({ ...proj2, lon: e.target.value }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { disabled: busy, onClick: coords, children: "Get sun hours" }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { role: "status", children: busy ? "Loading\u2026" : msg && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "err", children: msg }) }),
      have ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: [proj2.location, proj2.country].filter(Boolean).join(", ") || "Selected location" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "muted", children: [
            "(",
            proj2.lat,
            ", ",
            proj2.lon,
            proj2.locAcc ? `, within about ${proj2.locAcc} m` : "",
            ")"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 360 120", role: "img", "aria-label": "Monthly peak sun hours", style: { width: "100%", maxWidth: 560 }, children: m.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: i * 30 + 6, y: 96 - v / max * 80, width: "20", height: v / max * 80, fill: "var(--em)" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x: i * 30 + 16, y: "112", fontSize: "9", textAnchor: "middle", fill: "currentColor", children: MONTHS[i] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x: i * 30 + 16, y: 92 - v / max * 80, fontSize: "8", textAnchor: "middle", fill: "currentColor", children: v.toFixed(1) })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
            "Designing for ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("b", { children: [
              proj2.assumptions.psh,
              " sun hours"
            ] }),
            " a day."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { onClick: () => setProj({ ...proj2, assumptions: { ...proj2.assumptions, psh: min } }), children: [
            "Use worst month (",
            f2(min, 2),
            ")"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { onClick: () => setProj({ ...proj2, assumptions: { ...proj2.assumptions, psh: Math.round(avg * 100) / 100 } }), children: [
            "Use average (",
            f2(avg, 2),
            ")"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted", children: "Data: NASA POWER, flat surface. Searching sends the place name to Open-Meteo and the coordinates to NASA POWER, only when you press a button." })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted", children: "Search for your town to fetch its sun hours. If that fails, type sun hours into Settings below." })
    ] });
  }
  function EquipmentPanel({ panels, setPanels, inverters, setInverters }) {
    const [pf, setPf] = (0, import_react3.useState)({}), [inf, setInf] = (0, import_react3.useState)({});
    const P2 = ["w", "voc", "vmp", "isc", "imp", "tcVocPctPerC"], I = ["ratedW", "surgeW", "batteryV", "maxPvVoc", "mpptMinV", "mpptMaxV", "maxInputA", "maxIscA", "mppts", "maxPvW"];
    const ok = (o, keys) => !!o.name && keys.every((k) => o[k] !== void 0 && o[k] !== "" && isFinite(+o[k]));
    const add = (o, keys) => {
      const r = { id: uid(), name: o.name.slice(0, 80) };
      keys.forEach((k) => r[k] = +o[k]);
      return r;
    };
    const field = (s, set, k, label) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
      label,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { type: k === "name" ? "text" : "number", step: "any", value: s[k] ?? "", onChange: (e) => set({ ...s, [k]: e.target.value }) })
    ] }, k);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted", children: "Type in the values from the manufacturer\u2019s datasheets." }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: "Solar panel" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid", children: [["name", "Manufacturer and model"], ["w", "Rated W"], ["voc", "Voc (V)"], ["vmp", "Vmp (V)"], ["isc", "Isc (A)"], ["imp", "Imp (A)"], ["tcVocPctPerC", "Voc temp. coeff. (%/\xB0C, negative)"]].map(([k, l]) => field(pf, setPf, k, l)) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "pri", disabled: !ok(pf, P2), onClick: () => {
        setPanels([...panels, add(pf, P2)]);
        setPf({});
      }, children: "Add panel" }) }),
      panels.map((p) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
          p.name,
          ", ",
          p.w,
          " W, Voc ",
          p.voc,
          " V, Isc ",
          p.isc,
          " A"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { onClick: () => setPanels(panels.filter((x) => x.id !== p.id)), children: "Remove" })
      ] }, p.id)),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: "Inverter" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid", children: [["name", "Manufacturer and model"], ["ratedW", "Rated W"], ["surgeW", "Surge W"], ["batteryV", "Battery V"], ["maxPvVoc", "Max PV voltage (V)"], ["mpptMinV", "MPPT min (V)"], ["mpptMaxV", "MPPT max (V)"], ["maxInputA", "Max input current per MPPT (A)"], ["maxIscA", "Max short-circuit current (A)"], ["mppts", "Number of MPPTs"], ["maxPvW", "Max PV input (W)"]].map(([k, l]) => field(inf, setInf, k, l)) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "pri", disabled: !ok(inf, I), onClick: () => {
        setInverters([...inverters, add(inf, I)]);
        setInf({});
      }, children: "Add inverter" }) }),
      inverters.map((p) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
          p.name,
          ", ",
          p.ratedW,
          " W, ",
          p.batteryV,
          " V"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { onClick: () => setInverters(inverters.filter((x) => x.id !== p.id)), children: "Remove" })
      ] }, p.id))
    ] });
  }
  var G2 = "var(--em)";
  var K2 = "var(--tx)";
  var pathLen = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
  function usePause(ref, run) {
    (0, import_react3.useEffect)(() => {
      const s = ref.current;
      try {
        if (run) s?.unpauseAnimations?.();
        else s?.pauseAnimations?.();
      } catch {
      }
    });
  }
  function Wire({ pts, on, color, dash, head = true }) {
    const d = "M" + pts.map((p) => p.join(" ")).join(" L"), L = pathLen(pts), per = dash.split(" ").reduce((a2, b) => a2 + +b, 0), dur = Math.max(1.4, L / 85), n = Math.max(2, Math.round(L / 46));
    const [x2, y2] = pts[pts.length - 1], [x1, y1] = pts[pts.length - 2], a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d, fill: "none", stroke: on ? color : "var(--bd)", strokeWidth: on ? 2.5 : 1.5, strokeDasharray: on ? dash : void 0, strokeLinejoin: "round", opacity: on ? 0.5 : 1, className: on ? "flow" : "", style: { "--p": per + "px", animationDuration: per / 85 + "s" } }),
      on && Array.from({ length: n }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { r: "4.5", fill: color, stroke: "var(--bg)", strokeWidth: "1.5", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("animateMotion", { dur: `${dur.toFixed(2)}s`, begin: `${(-i * dur / n).toFixed(2)}s`, repeatCount: "indefinite", path: d }) }, i)),
      head && on && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("polygon", { points: "0,0 -11,-5.5 -11,5.5", fill: color, transform: `translate(${x2} ${y2}) rotate(${a})` })
    ] });
  }
  var Cross = ({ x, y }) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { stroke: K2, strokeWidth: "3", strokeLinecap: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { cx: x, cy: y, r: "13", fill: "var(--surf)" }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: `M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12` })
  ] });
  var kw = (n) => f2(n, 2) + " kW";
  function Schematic({ s }) {
    const ref = (0, import_react3.useRef)(null);
    usePause(ref, s.run);
    const inv = s.t === "Hybrid" ? "Hybrid Inverter" : s.t === "Grid-tied" ? "Grid-tied Inverter" : "Off-grid Inverter";
    const q = (u, v) => [90 + u * 100 + v * 40, 200 - v * 90];
    const label = (x, y, t, sub2) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x, y, textAnchor: "middle", fontSize: "16", fontWeight: "700", fill: "currentColor", children: t }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x, y: y + 20, textAnchor: "middle", fontSize: "13", fill: "var(--tx2)", children: sub2 })
    ] });
    const out = s.toLoad + s.fromBat + s.fromGrid > 0;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("svg", { ref, viewBox: "0 0 760 430", role: "img", "aria-label": `${s.t} system schematic with animated energy flows`, style: { width: "100%", maxWidth: 760 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("text", { x: "380", y: "34", textAnchor: "middle", fontSize: "20", fontWeight: "700", fill: "currentColor", children: [
        s.t,
        " solar system structure"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { opacity: s.day ? 0.5 + 0.5 * s.sun / 100 : 0.4, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("polygon", { points: [q(0, 0), q(1, 0), q(1, 1), q(0, 1)].map((p) => p.join(",")).join(" "), fill: G2 }),
        [1, 2].map((i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { stroke: "var(--bg)", strokeWidth: "2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("line", { x1: q(i / 3, 0)[0], y1: q(i / 3, 0)[1], x2: q(i / 3, 1)[0], y2: q(i / 3, 1)[1] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("line", { x1: q(0, i / 3)[0], y1: q(0, i / 3)[1], x2: q(1, i / 3)[0], y2: q(1, i / 3)[1] })
        ] }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M160 200v26M130 226h60", stroke: K2, strokeWidth: "3", fill: "none", strokeLinecap: "round" }),
      label(160, 262, "Solar Panels", kw(s.pv)),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "330", y: "85", width: "100", height: "112", rx: "10", fill: "var(--surf)", stroke: K2, strokeWidth: "3" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "352", y: "125", width: "56", height: "30", rx: "4", fill: K2 }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "362", y: "138", width: "36", height: "5", rx: "2", fill: s.pv > 0 ? G2 : "var(--tx2)" }),
      label(380, 226, inv, s.invKw),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M590 152 640 110 690 152M600 148v67h80v-67M632 215v-38h16v38M610 168h14v14h-14z", fill: "var(--surf)", stroke: K2, strokeWidth: "3", strokeLinejoin: "round" }),
      label(640, 262, "Home Loads", kw(s.ldK)),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[240, 155], [318, 155]], on: s.pv > 0, color: G2, dash: "8 6" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[442, 155], [578, 155]], on: out || s.pv > 0, color: K2, dash: "8 6" }),
      s.hasBat && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "335", y: "324", width: "90", height: "54", rx: "7", fill: "var(--surf)", stroke: K2, strokeWidth: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "350", y: "315", width: "14", height: "9", fill: K2 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "396", y: "315", width: "14", height: "9", fill: K2 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "341", y: "330", width: 78 * s.soc / 100, height: "42", rx: "3", fill: G2, opacity: ".85" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("polygon", { points: "388,336 374,356 384,356 378,372 394,350 384,350", fill: K2 }),
        label(380, 406, "Battery", s.soc + "% charged"),
        s.fromBat > 0 && s.chg <= 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[380, 312], [380, 262]], on: true, color: K2, dash: "3 6" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[380, 262], [380, 312]], on: s.chg > 0, color: G2, dash: "8 6" })
      ] }),
      s.hasGrid && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { opacity: s.gridOn ? 1 : 0.45, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M620 322 600 384M620 322 640 384M608 338h24M604 356h32M612 372h16M606 332h28M592 384h56", stroke: K2, strokeWidth: "3", fill: "none", strokeLinecap: "round" }) }),
      s.hasGrid && label(620, 406, "Utility Grid", !s.gridOn ? "disconnected" : s.exp > 0 ? "exporting" : s.fromGrid > 0 ? "importing" : "connected"),
      s.hasGrid && (!s.gridOn ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M444 215 592 316", stroke: "var(--tx2)", strokeWidth: "2", strokeDasharray: "4 6", fill: "none" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Cross, { x: 518, y: 265 })
      ] }) : s.exp > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[444, 215], [592, 316]], on: true, color: K2, dash: "14 5" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[592, 316], [444, 215]], on: s.fromGrid > 0, color: K2, dash: "14 5" }))
    ] });
  }
  function HeroHouse() {
    const ref = (0, import_react3.useRef)(null);
    usePause(ref, true);
    const [lightOn, setLightOn] = (0, import_react3.useState)(true), [day, setDay] = (0, import_react3.useState)(true), [soc, setSoc] = (0, import_react3.useState)(60);
    (0, import_react3.useEffect)(() => {
      const t = setInterval(() => setSoc((v) => day ? Math.min(100, v + 1) : lightOn ? Math.max(0, v - 2) : v), 600);
      return () => clearInterval(t);
    }, [day, lightOn]);
    const lit = lightOn && (day || soc > 0), charging = day && soc < 100, discharging = !day && lightOn && soc > 0;
    const status = lightOn ? day ? `Lights ON. Powered by solar${charging ? " while the battery charges" : ""}.` : soc > 0 ? "Lights ON. Powered by the battery." : "Battery empty, lights out. Wait for sunrise." : day ? soc >= 100 ? "Lights OFF. Battery full." : "Lights OFF. Solar is charging the battery." : "Lights OFF. Everything is resting.";
    const dx = 138, dy = 104, len = Math.hypot(dx, dy), nx = dy / len, ny = -dx / len, ang = Math.atan2(dy, dx) * 180 / Math.PI;
    const onRoof = (t) => [260 + dx * t + nx * 11, 92 + dy * t + ny * 11];
    const panels = [0.28, 0.52, 0.76].map(onRoof), start = panels[2];
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("svg", { ref, viewBox: "0 0 520 370", role: "img", "aria-label": "A house with solar panels on the roof, an inverter, a battery and a light that you can switch on and off", style: { width: "100%" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "0", y: "330", width: "520", height: "40", fill: "var(--soft)" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M10 330H510", stroke: K2, strokeWidth: "3", strokeLinecap: "round" }),
        day ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { cx: "445", cy: "62", r: "22", fill: G2 }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { className: "rays", stroke: G2, strokeWidth: "3.5", strokeLinecap: "round", children: Array.from({ length: 12 }, (_, i) => {
            const a = i * Math.PI / 6;
            return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("line", { x1: 445 + 30 * Math.cos(a), y1: 62 + 30 * Math.sin(a), x2: 445 + 40 * Math.cos(a), y2: 62 + 40 * Math.sin(a) }, i);
          }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { className: "cloud", fill: "var(--surf)", stroke: K2, strokeWidth: "2.5", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M70 78a14 14 0 0 1 26-6 16 16 0 0 1 28 8 11 11 0 0 1-2 22H80a12 12 0 0 1-10-24z" }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z", transform: "translate(418 34) scale(2.4)", fill: K2 }),
          [[90, 50], [160, 90], [320, 40], [490, 120], [60, 130]].map(([x, y], i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { className: "twinkle", style: { animationDelay: i * 0.4 + "s" }, cx: x, cy: y, r: "2.6", fill: K2 }, i))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { fill: "var(--surf)", stroke: K2, strokeWidth: "3", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "170", y: "118", width: "24", height: "60" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "150", y: "190", width: "220", height: "140", fill: "var(--surf)", stroke: K2, strokeWidth: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("polygon", { points: "122,196 260,92 398,196", fill: "var(--tx2)", stroke: K2, strokeWidth: "3", strokeLinejoin: "round" }),
        panels.map(([x, y], i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { transform: `translate(${x} ${y}) rotate(${ang})`, opacity: day ? 1 : 0.4, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "-19", y: "-12", width: "38", height: "24", rx: "2", fill: G2, stroke: "var(--bg)", strokeWidth: "2" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M-6.5-12v24M6.5-12v24M-19 0h38", stroke: "var(--bg)", strokeWidth: "1.2", opacity: ".7" })
        ] }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "185", y: "225", width: "70", height: "65", rx: "3", fill: lit ? "var(--soft)" : "var(--bd)", stroke: K2, strokeWidth: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M220 225v65M185 257h70", stroke: K2, strokeWidth: "1.5", opacity: ".35" }),
        lit && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { className: "pulse", cx: "220", cy: "262", r: "30", fill: G2, opacity: ".25" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M220 212v44", stroke: K2, strokeWidth: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { onClick: () => setLightOn(!lightOn), style: { cursor: "pointer" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { cx: "220", cy: "264", r: "9", fill: lit ? G2 : "var(--surf)", stroke: K2, strokeWidth: "2.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M214 255h12", stroke: K2, strokeWidth: "2.5" })
        ] }),
        lit && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { stroke: G2, strokeWidth: "2.5", strokeLinecap: "round", className: "pulse", children: [[220, 243, 220, 238], [200, 250, 195, 246], [240, 250, 245, 246], [199, 272, 194, 276], [241, 272, 246, 276]].map(([a, b, c, e], i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("line", { x1: a, y1: b, x2: c, y2: e }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "292", y: "252", width: "40", height: "78", rx: "2", fill: "var(--surf)", stroke: K2, strokeWidth: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { cx: "324", cy: "293", r: "2.5", fill: K2 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { onClick: () => setLightOn(!lightOn), style: { cursor: "pointer" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "262", y: "262", width: "16", height: "28", rx: "3", fill: "var(--surf)", stroke: K2, strokeWidth: "2.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "266", y: lightOn ? 266 : 276, width: "8", height: "10", rx: "2", fill: lightOn ? G2 : "var(--tx2)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "380", y: "238", width: "36", height: "46", rx: "4", fill: "var(--surf)", stroke: K2, strokeWidth: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "385", y: "246", width: "26", height: "14", rx: "2", fill: K2 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "390", y: "251", width: "16", height: "3", fill: day ? G2 : "var(--tx2)" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "380", y: "300", width: "36", height: "26", rx: "4", fill: "var(--surf)", stroke: K2, strokeWidth: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "384", y: "304", width: 28 * soc / 100, height: "18", rx: "2", fill: G2 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { x: "40", y: "288", width: "9", height: "42", fill: K2 }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { cx: "44", cy: "272", r: "26", fill: G2, opacity: ".9" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { cx: "64", cy: "288", r: "17", fill: G2, opacity: ".75" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[start[0], start[1]], [398, start[1]], [398, 238]], on: day, color: G2, dash: "6 6" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[380, 262], [364, 262], [364, 212], [220, 212], [220, 248]], on: lit, color: day ? G2 : K2, dash: "6 6", head: false }),
        charging ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[398, 284], [398, 300]], on: true, color: G2, dash: "4 4" }) : discharging ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[398, 300], [398, 284]], on: true, color: K2, dash: "3 5" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[398, 284], [398, 300]], on: false, color: K2, dash: "4 4" }),
        day && [0.3, 0.5].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Wire, { pts: [[430 - i * 14, 84], onRoof(0.35 + i * 0.3)], on: true, color: G2, dash: "5 6" }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x: "426", y: "262", fontSize: "11", fontWeight: "600", fill: "currentColor", textAnchor: "start", children: "Inverter" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("text", { x: "426", y: "318", fontSize: "11", fontWeight: "600", fill: "currentColor", textAnchor: "start", children: [
          "Battery ",
          soc,
          "%"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("text", { x: "330", y: "150", fontSize: "11", fontWeight: "600", fill: "currentColor", textAnchor: "start", opacity: "0", children: "." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "toggles", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "sw", role: "switch", "aria-checked": lightOn, onClick: () => setLightOn(!lightOn), children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "track" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
            "Light ",
            lightOn ? "ON" : "OFF"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "sw", role: "switch", "aria-checked": day, onClick: () => setDay(!day), children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "track" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: day ? "Day" : "Night" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "status", role: "status", children: status })
    ] });
  }
  function Legend({ t }) {
    const items = t === "Hybrid" ? [["sun", "Daytime", "solar powers the home and charges the battery"], ["moon", "Night", "battery and grid support the home"], ["shield", "Outage", "battery supports essential loads"]] : t === "Grid-tied" ? [["sun", "Daytime", "solar powers the home and extra goes to the grid"], ["moon", "Night", "the grid powers the home"], ["shield", "Outage", "the system switches off for safety"]] : [["sun", "Daytime", "solar powers the home and charges the battery"], ["moon", "Night", "the battery powers the home"], ["shield", "Cloudy days", "the battery covers the gap"]];
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "legend3", children: items.map(([ic, h, tx]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { name: ic, size: 26 }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("b", { children: [
          h,
          ":"
        ] }),
        " ",
        tx
      ] })
    ] }, h)) });
  }
  function Simulator({ proj: proj2 }) {
    const [view, setView] = (0, import_react3.useState)("schematic"), [sun, setSun] = (0, import_react3.useState)(70), [soc, setSoc] = (0, import_react3.useState)(60), [grid, setGrid] = (0, import_react3.useState)(true), [load, setLoad] = (0, import_react3.useState)(40), [day, setDay] = (0, import_react3.useState)(true), [run, setRun] = (0, import_react3.useState)(true);
    const t = proj2.systemType, hasBat = t !== "Grid-tied", hasGrid = t !== "Off-grid" && grid, RESERVE = 20;
    const d = design(proj2.loads, proj2.assumptions, t), pvK = d.pv ? d.pv.arrayW / 1e3 : 3, ldK = d.T.peak / 1e3 * load / 100;
    const pv = day ? pvK * sun / 100 : 0, toLoad = Math.min(pv, ldK), surplus = pv - toLoad, deficit = ldK - toLoad;
    const chg = hasBat && soc < 100 ? surplus : 0, exp = hasGrid && (t === "Grid-tied" || t === "Hybrid" && soc >= 100) ? surplus : 0, fromBat = hasBat && soc > RESERVE ? deficit : 0, fromGrid = hasGrid ? deficit - fromBat : 0, unmet = deficit - fromBat - fromGrid;
    const s = { t, hasBat, hasGrid: t !== "Off-grid", gridOn: grid, run, day, sun, soc, load, pv, ldK, toLoad, chg, fromBat, fromGrid, exp, invKw: d.inv?.selectedW ? f2(d.inv.selectedW / 1e3, 1) + " kW" : "\u2013", panels: d.pv?.panels ?? 6 };
    const now = [pv > 0 && `Solar ${kw(pv)}`, chg > 0 && `charging battery ${kw(chg)}`, fromBat > 0 && `battery supplying ${kw(fromBat)}`, fromGrid > 0 && `grid supplying ${kw(fromGrid)}`, exp > 0 && `exporting ${kw(exp)}`, t !== "Off-grid" && !grid && "grid disconnected"].filter(Boolean).join(" \xB7 ");
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "panel", "aria-labelledby": "ss", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { id: "ss", children: "Energy-flow preview" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted", children: "Moving dots show which way power flows. It is a simple illustration, not a measurement. Drag the sliders and press Day, Night or Grid to see how it changes." }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "chips", role: "group", "aria-label": "View", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { "aria-pressed": view === "schematic", onClick: () => setView("schematic"), children: "Schematic" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { "aria-pressed": view === "3d", onClick: () => setView("3d"), children: "3D view" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stage", children: view === "schematic" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Schematic, { s }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Scene3D, { s }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Legend, { t }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid", style: { marginTop: 12 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
          "Sunshine ",
          sun,
          "%",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { type: "range", min: "0", max: "100", value: sun, onChange: (e) => setSun(+e.target.value) })
        ] }),
        hasBat && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
          "Battery charge ",
          soc,
          "%",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { type: "range", min: "0", max: "100", value: soc, onChange: (e) => setSoc(+e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
          "Household load ",
          load,
          "%",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { type: "range", min: "0", max: "100", value: load, onChange: (e) => setLoad(+e.target.value) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { "aria-pressed": day, onClick: () => setDay(!day), children: day ? "Day" : "Night" }),
        t !== "Off-grid" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { "aria-pressed": grid, onClick: () => setGrid(!grid), children: [
          "Grid ",
          grid ? "on" : "off"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { "aria-pressed": run, onClick: () => setRun(!run), children: run ? "Pause" : "Play" })
      ] }),
      unmet > 0.01 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "chk err", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: "Fail" }),
        " ",
        f2(unmet, 2),
        " kW of load is not supplied with these settings",
        t !== "Off-grid" && !grid ? ". The grid is off and the battery is at or below its reserve." : "."
      ] }),
      now && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "muted", role: "status", children: [
        "Right now: ",
        now
      ] })
    ] });
  }

  // src/pages/Designer.tsx
  var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
  var f3 = (n, d = 0) => isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d }) : "\u2013";
  var csvQ = (s) => '"' + s.replace(/"/g, '""') + '"';
  function Designer({ proj: proj2, setProj, panels, setPanels, inverters, setInverters, reset }) {
    const [q, setQ] = (0, import_react4.useState)(""), [msg, setMsg] = (0, import_react4.useState)(""), [pid, setPid] = (0, import_react4.useState)(""), [iid, setIid] = (0, import_react4.useState)(""), [tmin, setTmin] = (0, import_react4.useState)(0);
    const a = proj2.assumptions, d = (0, import_react4.useMemo)(() => design(proj2.loads, a, proj2.systemType), [proj2.loads, a, proj2.systemType]), gt = d.gt;
    const upd = (patch) => setProj({ ...proj2, ...patch });
    const setA = (k, v) => upd({ assumptions: { ...a, [k]: v } });
    const setRow = (i, k, v) => upd({ loads: proj2.loads.map((l, j) => j === i ? { ...l, [k]: k === "name" || k === "cat" ? v : v === "" ? NaN : parseFloat(v) } : l) });
    const rows = proj2.loads.map((_, i) => i).filter((i) => proj2.loads[i].name.toLowerCase().includes(q.toLowerCase()));
    const val = (k) => {
      const v = a[k];
      return Number.isNaN(v) ? "" : v;
    };
    const num = (k, label, step = "any") => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
      label,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { type: "number", step, value: val(k), onChange: (e) => setA(k, e.target.value === "" ? NaN : parseFloat(e.target.value)) })
    ] });
    const panel = panels.find((p) => p.id === pid), inv = inverters.find((p) => p.id === iid);
    const sc = d.pv && panel && inv ? stringConfigs(d.pv.panels, panel, inv, tmin) : null;
    const csvIn = (file) => {
      if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        const out = [];
        let bad = 0;
        String(r.result).split(/\r?\n/).slice(1).forEach((line) => {
          if (!line.trim()) return;
          const m = (line.match(/("([^"]|"")*"|[^,]*)(,|$)/g) || []).map((s) => s.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));
          const n = m.slice(2, 7).map(parseFloat);
          const l = { name: m[0], cat: m[1], qty: n[0], w: n[1], day: n[2], night: n[3], surge: n[4] };
          if (m.length < 7 || n.some((x) => isNaN(x)) || validateLoad(l).length) bad++;
          else out.push(l);
        });
        if (!out.length) setMsg("No valid rows. Columns: Appliance, Category, Quantity, Rated W, Day h, Night h, Surge factor.");
        else {
          upd({ loads: out });
          setMsg(bad ? `${bad} invalid row(s) skipped.` : "CSV imported.");
        }
      };
      r.readAsText(file);
    };
    const report = async (print) => {
      try {
        const doc = await buildReport(proj2, panel, inv, tmin);
        if (print) {
          doc.autoPrint();
          window.open(doc.output("bloburl"));
        } else doc.save(`${proj2.name.replace(/\W+/g, "-")}-report.pdf`);
      } catch (e) {
        setMsg(e.message);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { children: "Solar designer" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "panel", "aria-labelledby": "s1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { id: "s1", children: "Project" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Project name",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { value: proj2.name, onChange: (e) => upd({ name: e.target.value }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Client",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { value: proj2.client, onChange: (e) => upd({ client: e.target.value }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "System type",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("select", { value: proj2.systemType, onChange: (e) => upd({ systemType: e.target.value }), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: "Off-grid" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: "Grid-tied" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: "Hybrid" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "AC voltage (V)",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { type: "number", value: Number.isNaN(proj2.acV) ? "" : proj2.acV, onChange: (e) => upd({ acV: parseFloat(e.target.value) }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Frequency (Hz)",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { type: "number", value: Number.isNaN(proj2.acHz) ? "" : proj2.acHz, onChange: (e) => upd({ acHz: parseFloat(e.target.value) }) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { onClick: () => confirm("Start a new design? Your current design will be cleared.") && reset(), children: "New design" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: proj2.systemType === "Off-grid" ? "Battery and solar only, no utility connection." : proj2.systemType === "Grid-tied" ? "Solar plus the utility grid, no battery." : "Solar, battery and the utility grid." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ResourcePanel, { proj: proj2, setProj }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "panel", "aria-labelledby": "s2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { id: "s2", children: "Appliances" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Add from library",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("select", { value: "", onChange: (e) => e.target.value && upd({ loads: [...proj2.loads, { ...LIB[+e.target.value] }] }), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: "Choose appliance\u2026" }),
              LIB.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("option", { value: i, children: [
                l.name,
                " (",
                l.w,
                " W)"
              ] }, l.name))
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "pri", onClick: () => upd({ loads: [...proj2.loads, { name: "Custom appliance", cat: "Custom", qty: 1, w: 100, day: 1, night: 0, surge: 1 }] }), children: "Add your own" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Search",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Filter list" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { onClick: () => download("loads.csv", "Appliance,Category,Quantity,Rated W,Day h,Night h,Surge factor\n" + proj2.loads.map((l) => [csvQ(l.name), csvQ(l.cat), l.qty, l.w, l.day, l.night, l.surge].join(",")).join("\n"), "text/csv"), children: "Export CSV" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "btn", children: [
            "Import CSV",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { type: "file", accept: ".csv", hidden: true, onChange: (e) => {
              csvIn(e.target.files?.[0]);
              e.target.value = "";
            } })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { onClick: () => confirm("Remove every appliance?") && upd({ loads: [] }), children: "Clear" })
        ] }),
        (d.errors.length > 0 || msg) && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { role: "alert", className: "err", children: [...d.errors.slice(0, 3), msg].filter(Boolean).join(" \xB7 ") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "tw", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("table", { className: "loads", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("colgroup", { children: [17, 11, 5, 7, 6, 6, 7, 6, 8, 8, 8, 11].map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("col", { style: { width: w + "%" } }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Appliance" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Category" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Qty" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Rated (W)" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Day (h)" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Night (h)" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Peak (W)" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Surge \xD7" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Surge (W)" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { title: "Night energy demand", children: "NED (Wh)" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { title: "Daily energy demand", children: "DED (Wh)" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sr", children: "Actions" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tbody", { children: [
            rows.map((i) => {
              const l = proj2.loads[i], bad = validateLoad(l).length > 0;
              return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { "aria-label": `Name row ${i + 1}`, value: l.name, onChange: (e) => setRow(i, "name", e.target.value) }) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { "aria-label": `Category row ${i + 1}`, value: l.cat, onChange: (e) => setRow(i, "cat", e.target.value) }) }),
                ["qty", "w", "day", "night"].map((k) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { "aria-label": `${k} row ${i + 1}`, "aria-invalid": bad, type: "number", step: "any", value: Number.isNaN(l[k]) ? "" : l[k], onChange: (e) => setRow(i, k, e.target.value) }) }, k)),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(peakPower(l)) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { "aria-label": `surge row ${i + 1}`, "aria-invalid": bad, type: "number", step: "any", value: Number.isNaN(l.surge) ? "" : l.surge, onChange: (e) => setRow(i, "surge", e.target.value) }) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(surgePower(l)) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(ned(l)) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(ded(l)) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("td", { className: "nw", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "sm", onClick: () => upd({ loads: [...proj2.loads.slice(0, i + 1), { ...l }, ...proj2.loads.slice(i + 1)] }), children: "Copy" }),
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "sm", onClick: () => upd({ loads: proj2.loads.filter((_, j) => j !== i) }), children: "Remove" })
                ] })
              ] }, i);
            }),
            !proj2.loads.length && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { colSpan: 12, className: "muted", children: "No appliances yet. Add one from the library." }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { colSpan: 6, children: "Totals" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(d.T.peak) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(proj2.loads.reduce((s, l) => s + surgePower(l), 0)) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(d.T.ned) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(d.T.ded) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", {})
          ] }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: "Wattages are typical estimates. Replace them with the number on the appliance label when you can. NED is night energy, DED is daily energy." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "panel", "aria-labelledby": "s3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { id: "s3", children: "Settings" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid", children: [
          num("psh", "Peak sun hours"),
          !gt && num("autonomy", "Days of autonomy", "0.5"),
          !gt && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Battery type",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("select", { value: a.chem, onChange: (e) => setA("chem", e.target.value), children: Object.keys(CHEMISTRY).map((c) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: c }, c)) })
          ] }),
          !gt && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Battery system voltage",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("select", { value: a.voltage, onChange: (e) => setA("voltage", +e.target.value), children: [12, 24, 48].map((v) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: v }, v)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Panel size (W)",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("select", { value: a.panelW, onChange: (e) => setA("panelW", +e.target.value), children: [400, 450, 500, 550, 580, 600, 650].map((v) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: v }, v)) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { children: "Advanced settings" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid", children: [
            num("invEff", "Inverter efficiency", "0.01"),
            num("derate", "PV derating factor", "0.01"),
            gt ? num("dcAcRatio", "DC/AC ratio", "0.05") : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
              num("safety", "Inverter safety factor", "0.05"),
              num("surgeMult", "Inverter surge (\xD7 rated)"),
              num("simStarts", "Motors starting at once", "1"),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
                "Battery unit (Ah, 12 V)",
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("select", { value: a.unitAh, onChange: (e) => setA("unitAh", +e.target.value), children: [100, 150, 200].map((v) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { children: v }, v)) })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "panel", "aria-labelledby": "s4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { id: "s4", children: "Results" }),
        !d.ok || !d.inv || !d.pv ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "warn", role: "status", children: "Add at least one appliance and make sure every setting is above zero to see results." }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid kp", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "k", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: d.inv.selectedW ? f3(d.inv.selectedW / 1e3, 1) + " kW" : "Too large" }),
              "Inverter"
            ] }),
            d.bat && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "k", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("b", { children: [
                d.bat.units,
                " \xD7 ",
                a.unitAh,
                " Ah"
              ] }),
              "Batteries, ",
              f3(d.bat.ah),
              " Ah at ",
              a.voltage,
              " V (",
              d.bat.series,
              "S \xD7 ",
              d.bat.parallel,
              "P)"
            ] }),
            d.run ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "k", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("b", { children: [
                "about ",
                f3(d.run.avgH),
                " h"
              ] }),
              "Battery runtime at average use, ",
              f3(d.run.fullLoadH, 1),
              " h with everything on (estimate from a full charge)"
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "k", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "No backup" }),
              "No battery, so the system stops in a power cut"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "k", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("b", { children: [
                d.pv.panels,
                " \xD7 ",
                a.panelW,
                " W"
              ] }),
              "Solar panels (",
              f3(d.pv.arrayW),
              " W)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "k", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("b", { children: [
                f3(d.T.ded / 1e3, 2),
                " kWh"
              ] }),
              "Daily energy",
              gt ? "" : `, night ${f3(d.T.ned / 1e3, 2)} kWh`
            ] })
          ] }),
          d.inv.selectedW ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "chk ok", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Pass" }),
            " Inverter ",
            f3(d.inv.selectedW / 1e3, 1),
            " kW",
            gt ? ` suits a ${f3(d.pv.arrayW)} W array.` : ` covers ${f3(d.inv.reqContinuous)} W running load and ${f3(d.inv.reqSurge)} W starting load.`
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "chk err", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Fail" }),
            " No standard inverter is large enough. Reduce loads or use parallel units, checked with the manufacturer."
          ] }),
          !gt && d.inv.selectedW && d.inv.selectedW / a.voltage > 150 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "chk warn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Warning" }),
            " About ",
            f3(d.inv.selectedW / a.voltage),
            " A flows on the battery side at ",
            a.voltage,
            " V. Consider a higher battery voltage."
          ] }),
          !gt && a.voltage === 12 && d.inv.selectedW && d.inv.selectedW > 1500 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "chk err", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Fail" }),
            " 12 V is unsuitable for an inverter this size. Choose 24 V or 48 V."
          ] }),
          !gt && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "chk warn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Warning" }),
            " Panels cover average daily use. They do not guarantee a flat battery recharges within a set time."
          ] }),
          gt && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "chk warn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Warning" }),
            " Grid-tied systems need utility approval and a grid-certified inverter, and they switch off during a power cut."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { children: "Show the calculations" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("pre", { children: gt ? `Panels = ${f3(d.T.ded)} \xF7 (${a.psh} \xD7 ${a.derate} \xD7 ${a.invEff}) = ${f3(d.pv.requiredW)} W \u2192 ${d.pv.panels} panels (rounded up)
Inverter = array ${f3(d.pv.arrayW)} W \xF7 DC/AC ratio ${a.dcAcRatio} = ${f3(d.inv.reqContinuous)} W` : `Inverter = peak ${f3(d.T.peak)} W \xD7 ${a.safety} = ${f3(d.inv.reqContinuous)} W
Starting load = ${f3(d.T.peak)} W + the largest ${a.simStarts} start increment(s) = ${f3(d.T.surge)} W; \xF7 ${a.surgeMult} = ${f3(d.inv.reqSurge)} W
Battery = (${f3(d.T.ned)} \xD7 ${a.autonomy}) \xF7 (${d.bat.dod} \xD7 ${d.bat.eff} \xD7 ${a.invEff}) = ${f3(d.bat.energyWh)} Wh \u2192 ${f3(d.bat.ah, 1)} Ah (nominal ${f3(d.bat.nominalWh / 1e3, 2)} kWh, usable ${f3(d.bat.usableWh / 1e3, 2)} kWh)
Panels = ${f3(d.T.ded)} \xF7 (${a.psh} \xD7 ${a.derate} \xD7 ${a.invEff}) = ${f3(d.pv.requiredW)} W \u2192 ${d.pv.panels} panels (rounded up)` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { children: "Protection equipment checklist" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("ul", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { children: [
                "DC isolator and DC surge protection",
                gt ? "" : ", battery fuse and breaker"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "String fuses only where the panel datasheet and string count require them" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { children: [
                "AC breakers and AC surge protection",
                gt ? "" : ", automatic voltage switch where suitable"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "Earthing and bonding, distribution board, cables and connectors" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: "No ratings are given. They depend on real equipment, cable lengths and local standards, and need an electrician or engineer to confirm." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { className: "panel", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { children: "Advanced: check solar strings (optional)" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(EquipmentPanel, { panels, setPanels, inverters, setInverters }),
        panels.length > 0 && inverters.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Panel",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("select", { value: pid, onChange: (e) => setPid(e.target.value), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: "Choose\u2026" }),
              panels.map((p) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: p.id, children: p.name }, p.id))
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Inverter",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("select", { value: iid, onChange: (e) => setIid(e.target.value), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: "Choose\u2026" }),
              inverters.map((p) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: p.id, children: p.name }, p.id))
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { children: [
            "Coldest expected temperature (\xB0C)",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { type: "number", value: tmin, onChange: (e) => setTmin(parseFloat(e.target.value)) })
          ] })
        ] }),
        sc && (sc.ok ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "tw", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("table", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Series" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Parallel" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Panels" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Array W" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "String Voc (cold)" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "String Vmp" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: "Strings per MPPT" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tbody", { children: sc.configs.map((c) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: c.series }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: c.strings }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: c.panels }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: f3(c.arrayW) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("td", { children: [
              f3(c.vocCold, 1),
              " V"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("td", { children: [
              f3(c.vmp, 1),
              " V"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: c.stringsPerMppt.join(" / ") })
          ] }, c.series)) })
        ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "chk err", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Fail" }),
          " ",
          sc.reason
        ] }))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Simulator, { proj: proj2 }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "panel", "aria-labelledby": "s6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { id: "s6", children: "Report" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "pri", disabled: !d.ok, onClick: () => report(false), children: "Download PDF" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { disabled: !d.ok, onClick: () => report(true), children: "Print" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: "This is a preliminary design. Have a qualified professional check it before installation." })
      ] })
    ] });
  }

  // src/pages/Static.tsx
  var import_react5 = __toESM(require_react(), 1);
  var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
  var DATE = "13 December 2026";
  var DOCS = {
    "privacy-policy": { title: "Privacy Policy", desc: "How Solar1on1 treats the information you enter.", body: [
      ["What we collect", 'Only what you type into Solar1on1: project and client names, your appliances and loads, design settings and the location you choose. If you press "Use my location", your device shares its position with the page. Your browser also handles the technical data it needs to show the site. None of this is sent to us.'],
      ["Why we use it", "To run your calculations, remember your current design, fetch sun hours for your location and create your PDF report."],
      ["Your location", 'Location access is optional. It starts only when you press "Use my location", and your browser asks permission first. You can always search for a town instead. Place names and coordinates leave your browser only when you press a search or sun-hours button, and only for the services listed under Third-party services.'],
      ["Where your data is kept", "Your current design, equipment values and settings are kept in your browser\u2019s local storage. They are not uploaded to an account, they are not encrypted, and they disappear if you clear your browser data. Download the PDF report or export your loads as a CSV file if you want a copy."],
      ["Third-party services", "Two services are contacted directly from your browser, and only when you use them. Open-Meteo receives the place name you search for. NASA POWER receives the latitude and longitude you request sun hours for. Both can see your IP address as part of the request and have their own privacy policies. Solar1on1 uses no analytics, maps, advertising or web-font services."],
      ["Your rights", "Depending on where you live, you may have the right to see, correct or delete your personal data, withdraw consent, take your data with you, object to how it is used and complain to a data protection authority. Because your data stays in your browser, you can do most of this yourself, and you can ask for help through Creator\u2019s Corner."],
      ["Keeping and deleting data", "Your data stays in your browser until you remove it. Use New design in the Solar designer to start again, remove saved equipment there, and clear the rest through your browser settings."],
      ["Security", "Solar1on1 runs in your browser and checks the files you import. No system is completely secure, and local storage is not a vault, so avoid entering anything sensitive."],
      ["Who to contact", `Solar1on1 is run by Munashe Walter Jojo. For privacy questions, get in touch through Creator\u2019s Corner at munaxxe.co.zw. This policy took effect on ${DATE} and was last updated on ${DATE}.`]
    ] },
    "cookie-policy": { title: "Cookie Policy", desc: "What Solar1on1 keeps in your browser, and the choices you have.", body: [
      ["What we use", "Solar1on1 does not set cookies. It does use your browser\u2019s local storage to keep your current design and equipment (so your work survives a reload), your theme and clock settings, and your cookie choice."],
      ["What is essential", "Your current design, your equipment and your cookie choice. The site cannot work as described without them, so they are always on."],
      ["Analytics and marketing", "Solar1on1 does not currently run analytics or marketing tools. If that ever changes, they will stay switched off until you agree to them."],
      ["Your choices", "Use Accept all, Reject non-essential or Customize in the banner. Your choice is saved with the date and the version of this policy, and you are asked again if the policy changes. To see the banner again, clear this site\u2019s data in your browser. Because nothing optional is in use today, your choice does not change how the site works."]
    ] },
    "terms-and-conditions": { title: "Terms and Conditions", desc: "The rules for using Solar1on1.", body: [
      ["Agreeing to these terms", "By using Solar1on1 you agree to these terms. If you do not agree, please do not use the website."],
      ["What Solar1on1 is", "Solar1on1 is a website that helps you work out a preliminary solar design for a home and produce a report. It runs in your browser."],
      ["Your responsibilities", "You are responsible for the accuracy of what you enter, for checking the results, and for using them lawfully. Please do not misuse the website or try to disrupt it."],
      ["Your content", "Your designs belong to you. They are kept in your browser, and we do not receive them."],
      ["Ownership", "The website, its design and its code belong to Munashe Walter Jojo or his licensors, subject to the open-source licences of the libraries it uses."],
      ["Outside services", "Sun hours and place search come from outside services (NASA POWER and Open-Meteo) that can be slow, unavailable or change. Their data is provided as it is."],
      ["Availability and changes", "Solar1on1 is provided as it is and may change or stop at any time. These terms may be updated, and the date below shows when they last changed."],
      ["Limit of liability", "As far as the law allows, the operator is not liable for loss that comes from using preliminary calculations, or from relying on them without a professional check."],
      ["Governing law and contact", `These terms are governed by the laws of Zimbabwe. Solar1on1 is run by Munashe Walter Jojo, who can be reached through Creator\u2019s Corner at munaxxe.co.zw. These terms took effect on ${DATE}.`]
    ] },
    "engineering-disclaimer": { title: "Engineering Disclaimer", desc: "What the preliminary designs from Solar1on1 can and cannot do.", body: [
      ["Preliminary help only", "Solar1on1 gives preliminary calculations and design help. It is a planning aid, not a substitute for a professional check, and no design it produces is approved for installation."],
      ["What you must verify", "1. Results depend on your inputs and editable assumptions. 2. Appliance ratings may be estimates. 3. Solar-resource figures vary. 4. Equipment compatibility must be verified. 5. Manufacturer datasheets override generic catalogue assumptions. 6. Battery configurations need validation. 7. PV string calculations need validation. 8. Protection ratings need proper assessment. 9. Cable sizing and voltage drop must be calculated. 10. Earthing and bonding must meet requirements. 11. Installation must follow applicable standards and regulations. 12. A qualified professional must review the final design."]
    ] },
    about: { title: "About Solar1on1", desc: "What Solar1on1 is for.", body: [["Purpose", "Solar1on1 takes you from a list of household appliances to a clear preliminary solar design: your loads, sun hours for your location, sizing with the working shown, string checks from real datasheet values, and a report you can download."], ["Approach", "Every result shows its formula and assumptions. Where information is missing, Solar1on1 says so instead of guessing."]] }
  };
  function Doc({ slug }) {
    const d = DOCS[slug], [all, setAll] = (0, import_react5.useState)(null);
    const body = (p) => /^\d+\. /.test(p) ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "plain", children: p.split(/\s(?=\d+\. )/).map((x) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("li", { children: x }, x)) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: p });
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "faq-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "eyebrow", children: slug === "about" ? "About" : "Legal" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h1", { children: d.title }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "lead", children: d.desc }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "chips", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { onClick: () => setAll(true), children: "Expand all" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { onClick: () => setAll(false), children: "Collapse all" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "faqs", children: d.body.map(([h, p], i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("details", { className: "faq", open: all === true || all === null && i === 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("summary", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtag", children: i + 1 }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qq", children: h }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "plus", size: 20 })
        ] }),
        body(p)
      ] }, h + String(all))) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "cta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { children: "Questions about this page?" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "Ask the person who built Solar1on1." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn big inv", href: "https://munaxxe.co.zw/", target: "_blank", rel: "noopener noreferrer", children: "Creator\u2019s Corner" })
      ] })
    ] });
  }
  function Contact() {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "faq-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "eyebrow", children: "Contact" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h1", { children: "Get in touch" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "lead", children: "Questions, feedback or ideas for Solar1on1? Reach the person who built it through Creator\u2019s Corner." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "cta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { children: "Talk to the creator" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "Munashe Walter Jojo, munaxxe.co.zw" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn big inv", href: "https://munaxxe.co.zw/", target: "_blank", rel: "noopener noreferrer", children: "Creator\u2019s Corner" })
      ] })
    ] });
  }

  // src/pages/Faq.tsx
  var import_react6 = __toESM(require_react(), 1);
  var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
  var CATS = ["All", "Basics", "Sizing", "Sun and data"];
  var ITEMS = [
    { cat: "Basics", q: "Off-grid, grid-tied or hybrid: which one am I?", short: "Battery only, grid only, or both.", a: "Off-grid means solar plus batteries and no utility connection. Grid-tied means solar plus the utility with no battery, so it switches off in a power cut. Hybrid means solar, batteries and the utility working together." },
    { cat: "Basics", q: "What on earth are NED and DED?", short: "Your night and daily appetite for power.", a: "NED is night energy demand: the watt-hours your appliances use after dark. DED is daily energy demand: the full 24-hour total. For each appliance it is power \xD7 quantity \xD7 hours of use." },
    { cat: "Basics", q: "Does it work without internet?", short: "Mostly.", a: "Everything works offline except looking up your town and its sun hours. If you are offline, type your peak sun hours into Settings instead." },
    { cat: "Sizing", q: "How big should my inverter be?", short: "Bigger than your running load, with room for start-ups.", a: "We take your total running load \xD7 a safety factor (1.2 by default), and separately check the starting surge against the inverter\u2019s surge ability. The next standard size above the larger of the two wins." },
    { cat: "Sizing", q: "Why does my fridge need extra juice to start?", short: "Motors gulp power for a moment when they start.", a: "Fridges, pumps and air conditioners can pull about three times their running power for a second or two. That is the surge factor. We assume only a few motors start at once, and you can change that under Advanced settings." },
    { cat: "Sizing", q: "How many batteries will I need?", short: "Enough to carry your nights, plus a cushion.", a: "We take night energy \xD7 days of autonomy, divide by how deep the battery can be drained, battery efficiency and inverter efficiency, then divide by system voltage to get amp-hours. Grid-tied systems have no battery." },
    { cat: "Sizing", q: "How many solar panels?", short: "Enough to cover a day\u2019s energy on a gloomy day.", a: "Required watts = daily energy \xF7 (peak sun hours \xD7 derating \xD7 inverter efficiency). We divide by your panel size and always round up, so you never end up one panel short." },
    { cat: "Sizing", q: "How long will my batteries last in a power cut?", short: "Check the runtime card in Results.", a: "It divides the energy that actually reaches your appliances by your load. You get two numbers: one for average use and one for everything switched on at once. They are estimates from a full charge." },
    { cat: "Sizing", q: "What are solar strings?", short: "Panels wired in chains.", a: "Panels in series add voltage, and strings in parallel add current. The optional checker tests cold-weather voltage, the inverter\u2019s working window, current and power limits, using datasheet values that you type in." },
    { cat: "Sun and data", q: "What are peak sun hours?", short: "Hours of full-strength sunshine per day.", a: "One peak sun hour is an hour of sunlight at 1 kW per square metre. We fetch monthly values for your town from NASA POWER and default to the worst month, which keeps off-grid designs safe." },
    { cat: "Sun and data", q: "Where is my data saved?", short: "In your browser, nowhere else.", a: "Your current design stays in your browser so it survives a reload. Clearing browser data deletes it, so download the PDF or export your loads as CSV to keep a copy." },
    { cat: "Sun and data", q: "How do I change cookie preferences?", short: "Right now there is nothing to change.", a: "Solar1on1 sets no cookies and runs no analytics or marketing. To see the cookie banner again, clear this site\u2019s data in your browser." },
    { cat: "Basics", q: "Who built Solar1on1?", short: "Munashe Walter Jojo.", a: "Solar1on1 was built by Munashe Walter Jojo, also known as Munashe Jojo. You can find more of his work in Creator\u2019s Corner at munaxxe.co.zw." },
    { cat: "Basics", q: "Can I install straight from this design?", short: "Please don\u2019t.", a: "It is a preliminary design. Have a qualified electrician or engineer check the equipment, cable sizes, protection and earthing before anything is installed." }
  ];
  function Faq() {
    const [q, setQ] = (0, import_react6.useState)(""), [cat, setCat] = (0, import_react6.useState)("All"), s = q.trim().toLowerCase();
    const list = ITEMS.filter((i) => (cat === "All" || i.cat === cat) && (!s || (i.q + i.short + i.a).toLowerCase().includes(s)));
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "faq-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "eyebrow", children: "Quick answers" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h1", { children: "Questions? Answered." }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "lead", children: "The short version first, the nerdy detail one click away." }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("label", { className: "search", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "sr", children: "Search questions" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "search", size: 16 }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search, e.g. battery, inverter, sun" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "chips", role: "group", "aria-label": "Filter by topic", children: CATS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { "aria-pressed": cat === c, onClick: () => setCat(c), children: c }, c)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "faqs", children: list.map((i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { className: "faq", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("summary", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtag", children: i.cat }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qq", children: i.q }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "plus", size: 20 })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "short", children: i.short }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: i.a })
      ] }, i.q)) }),
      !list.length && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "muted", children: "Nothing matches that. Try a different word." }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "cta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: "Still stuck?" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: "Ask the person who built it." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { className: "btn big inv", href: "https://munaxxe.co.zw/", target: "_blank", rel: "noopener noreferrer", children: "Creator\u2019s Corner" })
      ] })
    ] });
  }

  // src/pages/Explore.tsx
  var import_react7 = __toESM(require_react(), 1);
  var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
  var BRANDS = [
    { name: "5 Star", slug: "5-star", makes: ["Panels", "Water heaters", "Home systems"], note: "Chinese maker (Guangdong Fivestar, founded 1990) of solar water heaters, PV panels and home systems.", url: "https://www.fivestarpower.com" },
    { name: "BYD", slug: "byd", makes: ["Batteries"], note: "Battery-Box range from a major battery and electric vehicle maker." },
    { name: "Canadian Solar", slug: "canadian-solar", makes: ["Panels", "Batteries"], note: "Long-established panel maker that also sells home battery storage.", url: "https://www.canadiansolar.com" },
    { name: "Deye", slug: "deye", makes: ["Inverters", "Batteries"], note: "Value-priced hybrid inverters plus lithium batteries, widely sold across southern Africa.", url: "https://www.deyeinverter.com" },
    { name: "Dyness", slug: "dyness", makes: ["Batteries"], note: "Lithium iron phosphate home and commercial batteries, with an inverter matching list.", url: "https://www.dyness.com" },
    { name: "Felicity Solar", slug: "felicity", makes: ["Inverters", "Batteries", "Panels"], note: "Budget-friendly inverters, lithium batteries and panels, with a presence in Zimbabwe.", url: "https://www.felicitysolar.com" },
    { name: "FoxESS", slug: "foxess", makes: ["Inverters", "Batteries"], note: "Hybrid inverters and batteries. Some models are high-voltage, so check matching.", url: "https://www.fox-ess.com" },
    { name: "Freedom Won", slug: "freedom-won", makes: ["Batteries"], note: "South African lithium batteries, usually priced above imported brands.", url: "https://www.freedomwon.co.za" },
    { name: "GoodWe", slug: "goodwe", makes: ["Inverters", "Batteries"], note: "Hybrid and grid-tied inverters with matching home batteries.", url: "https://www.goodwe.com" },
    { name: "Growatt", slug: "growatt", makes: ["Inverters", "Batteries"], note: "Budget-friendly hybrid and grid-tied inverters with a large user community.", url: "https://www.growatt.com" },
    { name: "Huawei", slug: "huawei", makes: ["Inverters", "Batteries"], note: "Premium inverters. Its home battery system pairs with Huawei LUNA batteries.", url: "https://solar.huawei.com" },
    { name: "Hubble Lithium", slug: "hubble", makes: ["Batteries"], note: "Locally supported 48 V lithium batteries, popular on southern African homes." },
    { name: "Infinity", slug: "infinity", makes: ["Supplier"], note: "Zimbabwe-based solar supplier stocking panels, inverters and batteries from several makers.", url: "https://www.infinitysolar.co.zw" },
    { name: "itel Energy", slug: "itel", makes: ["Inverters", "Batteries", "Panels"], note: "Hybrid inverters, lithium batteries, panels and all-in-one units from the itel group.", url: "https://www.itel-life.com" },
    { name: "JA Solar", slug: "ja-solar", makes: ["Panels", "Batteries"], note: "High-volume panel maker with home battery packs, often a top seller in South Africa.", url: "https://www.jasolar.com" },
    { name: "JSD Solar", slug: "jsd", makes: ["Inverters", "Batteries", "Home systems"], note: "Shenzhen maker since 2005 of inverters, lithium batteries and home and commercial storage systems.", url: "https://www.jsdsolar.com" },
    { name: "Jinko Solar", slug: "jinko", makes: ["Panels"], note: "Large panel manufacturer, widely stocked by Zimbabwean suppliers.", url: "https://www.jinkosolar.com" },
    { name: "Kodak", slug: "kodak", makes: ["Inverters"], note: "The Kodak name appears on solar inverters stocked by some Zimbabwean installers." },
    { name: "Kumusha Power", slug: "kumusha", makes: ["Home systems"], note: "Zimbabwe\u2019s distributor of d.light solar home systems for small households." },
    { name: "LONGi", slug: "longi", makes: ["Panels"], note: "Major monocrystalline panel manufacturer with a global presence.", url: "https://www.longi.com" },
    { name: "Mecer", slug: "mecer", makes: ["Inverters", "UPS"], note: "South African brand of hybrid inverters and inverter-chargers, sold in Zimbabwe." },
    { name: "Microtek", slug: "microtek", makes: ["Inverters"], note: "Indian maker of inverters and solar UPS units.", url: "https://www.microtek.in" },
    { name: "Must Energy", slug: "must", makes: ["Inverters"], note: "Hybrid inverters listed by many Zimbabwean dealers, usually at low prices." },
    { name: "Nexus", slug: "nexus", makes: ["Panels", "Batteries"], note: "Indian maker of solar panels and storage, carried by a Zimbabwean wholesaler." },
    { name: "Owos", slug: "owos", makes: ["Inverters"], note: "Off-grid inverters, including single and twin units, at entry-level prices." },
    { name: "Palitron", slug: "palitron", makes: ["Inverters"], note: "Inverters stocked by Zimbabwean dealers, including 48 V units around 6 kVA." },
    { name: "Phocos", slug: "phocos", makes: ["Inverters", "Charge controllers"], note: "Inverters and solar charge controllers, stocked by several Zimbabwean sellers." },
    { name: "Pylontech", slug: "pylontech", makes: ["Batteries"], note: "48 V lithium batteries, commonly paired with Deye and Sunsynk inverters.", url: "https://en.pylontech.com.cn" },
    { name: "Rainbow Solar", slug: "rainbow", makes: ["Retailer"], note: "Solar energy, hardware and general merchandise store in the Southerton industrial area of Harare." },
    { name: "Sako", slug: "sako", makes: ["Inverters"], note: "Inverters sold by Zimbabwean dealers alongside Must and Sumry." },
    { name: "Schneider Electric", slug: "schneider", makes: ["Inverters", "Protection"], note: "Conext off-grid inverters, plus breakers and electrical protection gear.", url: "https://www.se.com" },
    { name: "Solis", slug: "solis", makes: ["Inverters"], note: "String and hybrid inverters. Has run installer training in Zimbabwe.", url: "https://solisinverters.com" },
    { name: "SolarFlex", slug: "solarflex", makes: ["Inverters"], note: "Budget-friendly hybrid inverters, often sold in 3 kVA, 5.5 kVA and 6.2 kVA sizes for home backup and solar installs." },
    { name: "SRNE", slug: "srne", makes: ["Inverters", "Storage"], note: "Hybrid and off-grid inverters plus energy storage systems.", url: "https://www.srnesolar.com" },
    { name: "Sukam", slug: "sukam", makes: ["Inverters"], note: "Indian maker of inverters, including solar hybrid models." },
    { name: "Sumry", slug: "sumry", makes: ["Inverters"], note: "Affordable hybrid and off-grid inverters for small and mid-sized systems." },
    { name: "Sungrow", slug: "sungrow", makes: ["Inverters", "Batteries"], note: "One of the largest inverter makers, strong in home and commercial storage.", url: "https://www.sungrowpower.com" },
    { name: "Sunsynk", slug: "sunsynk", makes: ["Inverters", "Batteries"], note: "Hybrid inverters with a well-rated app and wall-mount batteries, common in southern Africa.", url: "https://www.sunsynk.org" },
    { name: "Synapse", slug: "synapse", makes: ["Inverters"], note: "Off-grid and hybrid inverters in 3 kW and 5 kW sizes, sold in Zimbabwe." },
    { name: "Trina Solar", slug: "trina", makes: ["Panels"], note: "Global panel maker active in more than 100 countries and regions.", url: "https://www.trinasolar.com" },
    { name: "Victron Energy", slug: "victron", makes: ["Inverters", "Charge controllers", "Batteries"], note: "Flexible off-grid and backup systems that work with many battery brands.", url: "https://www.victronenergy.com" },
    { name: "Tesla", slug: "tesla", makes: ["Batteries", "Panels"], note: "Powerwall home batteries, plus solar panels and Solar Roof. Check local availability and support.", url: "https://www.tesla.com" },
    { name: "Luxpower", slug: "luxpower", makes: ["Inverters", "Batteries"], note: "Hybrid and off-grid inverters with an app, and matching lithium batteries." },
    { name: "Aiko Solar", slug: "aiko", makes: ["Panels"], note: "Back-contact panels, listed by some Zimbabwean dealers.", url: "https://aikosolar.com" },
    { name: "Risen Energy", slug: "risen", makes: ["Panels"], note: "Large panel manufacturer, including heterojunction (HJT) modules.", url: "https://www.risenenergy.com" },
    { name: "Svolt", slug: "svolt", makes: ["Batteries"], note: "Lithium batteries sold by many Zimbabwean dealers, popular for 48 V systems." },
    { name: "Leoch", slug: "leoch", makes: ["Batteries"], note: "Battery maker with 12 V and 24 V options, stocked by Zimbabwean dealers.", url: "https://www.leoch.com" },
    { name: "Livoltek", slug: "livoltek", makes: ["Inverters", "Batteries"], note: "Hybrid inverters and home battery systems." },
    { name: "Fronius", slug: "fronius", makes: ["Inverters"], note: "Austrian inverter maker, known for build quality, mainly grid-tied and hybrid.", url: "https://www.fronius.com" },
    { name: "SMA", slug: "sma", makes: ["Inverters"], note: "German inverter maker. Its Sunny Island battery inverters suit off-grid systems.", url: "https://www.sma.de" },
    { name: "Sigenergy", slug: "sigenergy", makes: ["Inverters", "Batteries"], note: "All-in-one hybrid inverter and battery systems for homes.", url: "https://www.sigenergy.com" },
    { name: "BSLBATT", slug: "bslbatt", makes: ["Batteries"], note: "LiFePO4 batteries for home and commercial storage, including wall-mount and rack models.", url: "https://www.bsl-battery.com" },
    { name: "Shoto", slug: "shoto", makes: ["Batteries"], note: "Lithium and lead-acid batteries for solar and backup power." },
    { name: "Trojan Battery", slug: "trojan", makes: ["Batteries"], note: "Deep-cycle lead-acid batteries built for solar and heavy daily use.", url: "https://www.trojanbattery.com" },
    { name: "Codi", slug: "codi", makes: ["Inverters"], note: "Inverters sold by Zimbabwean dealers, including hybrid models." },
    { name: "Primax", slug: "primax", makes: ["Inverters"], note: "Inverters listed by several Zimbabwean dealers." },
    { name: "Hanchu ESS", slug: "hanchu", makes: ["Batteries", "Storage"], note: "Energy storage systems for homes and businesses." },
    { name: "GenixGreen", slug: "genixgreen", makes: ["Batteries"], note: "LiFePO4 batteries, including 24 V (25.6 V) models, sold in Zimbabwe." },
    { name: "Evolt", slug: "evolt", makes: ["Batteries"], note: "Popular 48 V (51.2 V) lithium batteries in Zimbabwe, valued for price." },
    { name: "Polaris", slug: "polaris", makes: ["Batteries", "Panels"], note: "12 V and 24 V lithium batteries, and panels, from a Zimbabwean dealer brand." },
    { name: "LVTOPSUN", slug: "lvtop", makes: ["Batteries"], note: "51.2 V lithium batteries from about 5 kWh to 10 kWh, widely available." },
    { name: "Sunpro", slug: "sunpro", makes: ["Panels", "Inverters", "Batteries"], note: "Zhejiang maker of TOPCon, HJT and PERC panels, plus hybrid inverters and lithium energy storage.", url: "https://www.sunpro-smart.com" },
    { name: "Astronergy", slug: "astronergy", makes: ["Panels"], note: "Panel brand of the Chint Group.", url: "https://www.astronergy.com" },
    { name: "TW Solar", slug: "tw-solar", makes: ["Panels"], note: "Panel brand of Tongwei, a large cell and panel maker." },
    { name: "Blue Carbon", slug: "bluecarbon", makes: ["Panels", "Inverters", "Batteries"], note: "Chinese energy-storage maker with panels, LiFePO4 batteries and inverters, with projects in Zambia and Congo.", url: "https://bluecarbon.solar" }
  ].sort((a, b) => a.name.localeCompare(b.name, void 0, { numeric: true }));
  function Card({ b }) {
    const [ok, setOk] = (0, import_react7.useState)(true);
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "brand", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "blogo", children: ok ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: `assets/brands/${b.slug}.png`, alt: `${b.name} logo`, loading: "lazy", onError: () => setOk(false) }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { "aria-hidden": "true", children: b.name[0] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("strong", { children: b.name }),
      b.makes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "tags", children: b.makes.map((m) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: m }, m)) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { children: b.note }),
      b.url && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("a", { href: b.url, target: "_blank", rel: "noopener noreferrer", children: [
        "Website ",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { name: "external", size: 13 })
      ] })
    ] });
  }
  function Explore() {
    const [q, setQ] = (0, import_react7.useState)(""), s = q.trim().toLowerCase();
    const list = BRANDS.filter((b) => !s || b.name.toLowerCase().includes(s) || b.makes.some((m) => m.toLowerCase().includes(s)));
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { children: "Explore the market" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "lead", children: "The solar brands you are likely to meet on quotes in Zimbabwe and southern Africa, and what each one makes." }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("strong", { children: "Buyer beware." }),
        " A Zimbabwean investigation reported fake panels, inverters and batteries on the market. Buy from established dealers, keep the receipt and check the warranty."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "search", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "sr", children: "Search brands" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { name: "search", size: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search brands or what they make, e.g. batteries" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "muted", role: "status", children: [
        list.length,
        " ",
        list.length === 1 ? "brand" : "brands"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "brands", children: list.map((b) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Card, { b }, b.slug)) }),
      !list.length && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "muted", children: "No brands match that search." }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "muted", children: "Compiled from manufacturer websites, dealer listings and installer forums, so availability and local support vary. This is not a ranking or an endorsement. Names and logos belong to their owners. Always check that your inverter and battery are compatible before buying." })
    ] });
  }

  // src/App.tsx
  var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
  var NAV = [["home", "Home"], ["design", "Solar designer"], ["market", "Explore the Market"], ["faq", "FAQ"]];
  var TITLES = { home: "Home", design: "Solar designer", market: "Explore the Market", faq: "FAQ", contact: "Contact" };
  var useHash = () => {
    const get = () => location.hash.replace(/^#\/?/, "") || "home";
    const [h, setH] = (0, import_react8.useState)(get);
    (0, import_react8.useEffect)(() => {
      const f4 = () => setH(get());
      addEventListener("hashchange", f4);
      return () => removeEventListener("hashchange", f4);
    }, []);
    return h;
  };
  var Brand = () => {
    const l = logoLight(), d = logoDark(), [ok, setOk] = (0, import_react8.useState)(!!l && !!d);
    return ok ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("img", { className: "logo-img lg-light", src: l, alt: "Solar1on1", onError: () => setOk(false) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("img", { className: "logo-img lg-dark", src: d, alt: "", "aria-hidden": "true", onError: () => setOk(false) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "logo", children: [
      "Solar",
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "1on1" })
    ] });
  };
  var CREATOR = "https://munaxxe.co.zw/";
  var HOME_TITLE = "Solar1on1 | Solar Sizing Website by Munashe Jojo";
  var HOME_DESC = "Solar1on1 is a solar sizing website by Munashe Walter Jojo (Munashe Jojo). Size your inverter, batteries and solar panels for off-grid, grid-tied and hybrid systems in Zimbabwe.";
  function NavClock() {
    const [show, setShow] = (0, import_react8.useState)(() => ls.getItem("s1-clock") !== "off"), [now, setNow] = (0, import_react8.useState)(() => /* @__PURE__ */ new Date());
    (0, import_react8.useEffect)(() => {
      if (!show) return;
      const t = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
      return () => clearInterval(t);
    }, [show]);
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone, abbr = new Intl.DateTimeFormat(void 0, { timeZoneName: "short" }).formatToParts(now).find((p) => p.type === "timeZoneName")?.value;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "clockbtn", title: show ? `Time zone: ${tz}. Click to hide.` : "Show date and time", "aria-label": show ? "Hide date and time" : "Show date and time", onClick: () => {
      setShow(!show);
      ls.setItem("s1-clock", show ? "off" : "on");
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { name: "clock", size: 16 }),
      show && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: now.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit", second: "2-digit" }) }),
        " ",
        now.toLocaleDateString(void 0, { weekday: "short", day: "numeric", month: "short" }),
        " \xB7 ",
        abbr
      ] })
    ] });
  }
  var scrollRaf = 0;
  function glideToTop(onDone) {
    cancelAnimationFrame(scrollRaf);
    const from = window.scrollY;
    if (from <= 0) return onDone();
    const dur = Math.min(1e3, 400 + from * 0.22), t0 = performance.now(), ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const stop = () => {
      cancelAnimationFrame(scrollRaf);
      onDone();
    };
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchstart", stop, { once: true, passive: true });
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, Math.round(from * (1 - ease(p))));
      if (p < 1) scrollRaf = requestAnimationFrame(step);
      else {
        window.removeEventListener("wheel", stop);
        window.removeEventListener("touchstart", stop);
        onDone();
      }
    };
    scrollRaf = requestAnimationFrame(step);
  }
  function ToTop({ lift }) {
    const [v, setV] = (0, import_react8.useState)(false), [busy, setBusy] = (0, import_react8.useState)(false);
    (0, import_react8.useEffect)(() => {
      const f4 = () => setV(window.scrollY > 300);
      f4();
      addEventListener("scroll", f4, { passive: true });
      return () => removeEventListener("scroll", f4);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "totop" + (v ? " show" : "") + (lift ? " lift" : "") + (busy ? " busy" : ""), "aria-label": "Back to top", title: "Back to top", tabIndex: v ? 0 : -1, "aria-hidden": !v, onClick: () => {
      setBusy(true);
      glideToTop(() => setBusy(false));
    }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { name: "up", size: 20 }) });
  }
  var loadCurrent = () => {
    try {
      const j = JSON.parse(ls.getItem("solar1on1.current") || "null");
      if (isProject(j)) return normalize(j);
    } catch {
    }
    return newProject();
  };
  function Banner({ force, close }) {
    const c = getConsent(), [custom, setCustom] = (0, import_react8.useState)(force), [an, setAn] = (0, import_react8.useState)(c?.analytics ?? false), [fn, setFn] = (0, import_react8.useState)(c?.functional ?? false), [mk2, setMk] = (0, import_react8.useState)(c?.marketing ?? false);
    const done = (s, a, f4, m) => {
      setConsent({ status: s, analytics: a, functional: f4, marketing: m });
      close();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "banner", role: "dialog", "aria-label": "Cookie preferences", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { children: [
        "Solar1on1 stores only what it needs to work in your browser. There is no analytics or advertising. You can still choose your settings for anything added later. ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/cookie-policy", children: "Cookie policy" })
      ] }),
      custom && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("input", { type: "checkbox", checked: true, disabled: true }),
          " Strictly necessary (always on)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("input", { type: "checkbox", checked: an, onChange: (e) => setAn(e.target.checked) }),
          " Analytics"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("input", { type: "checkbox", checked: fn, onChange: (e) => setFn(e.target.checked) }),
          " Functional preferences"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("input", { type: "checkbox", checked: mk2, onChange: (e) => setMk(e.target.checked) }),
          " Marketing"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: () => done("accepted", true, true, true), children: "Accept all" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: () => done("rejected", false, false, false), children: "Reject non-essential" }),
        custom ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "pri", onClick: () => done("custom", an, fn, mk2), children: "Save preferences" }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: () => setCustom(true), children: "Customize preferences" }),
        force && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { onClick: close, children: "Close" })
      ] })
    ] });
  }
  function App() {
    const route = useHash();
    const [theme, setTheme] = (0, import_react8.useState)(() => ls.getItem("s1-theme") || "system");
    const [proj2, setProj] = (0, import_react8.useState)(loadCurrent);
    const [panels, setPanels] = (0, import_react8.useState)(listPanels), [invs, setInvs] = (0, import_react8.useState)(listInverters);
    const [menu, setMenu] = (0, import_react8.useState)(false);
    const [banner, setBanner] = (0, import_react8.useState)(() => !getConsent()), [force, setForce] = (0, import_react8.useState)(false);
    const pick = (t) => {
      setTheme(t);
      if (t === "system") {
        ls.removeItem("s1-theme");
        delete document.documentElement.dataset.theme;
      } else {
        ls.setItem("s1-theme", t);
        document.documentElement.dataset.theme = t;
      }
    };
    (0, import_react8.useEffect)(() => {
      const name = DOCS[route]?.title || TITLES[route] || "Page not found";
      document.title = route === "home" ? HOME_TITLE : `${name} | Solar1on1 by Munashe Jojo`;
      const m = document.querySelector("meta[name=description]");
      if (m) m.setAttribute("content", route === "home" || !DOCS[route] ? HOME_DESC : DOCS[route].desc);
      try {
        window.scrollTo(0, 0);
      } catch {
      }
    }, [route]);
    (0, import_react8.useEffect)(() => {
      setMenu(false);
    }, [route]);
    (0, import_react8.useEffect)(() => {
      ls.setItem("solar1on1.current", JSON.stringify(proj2));
    }, [proj2]);
    let page;
    if (DOCS[route]) page = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Doc, { slug: route });
    else switch (route) {
      case "home":
        page = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Home, {});
        break;
      case "design":
        page = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Designer, { proj: proj2, setProj, panels, setPanels: (p) => {
          setPanels(p);
          savePanels(p);
        }, inverters: invs, setInverters: (p) => {
          setInvs(p);
          saveInverters(p);
        }, reset: () => setProj(newProject()) });
        break;
      case "market":
        page = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Explore, {});
        break;
      case "faq":
        page = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Faq, {});
        break;
      case "contact":
        page = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Contact, {});
        break;
      default:
        page = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Page not found" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/home", children: "Go to Home" }) })
        ] });
    }
    const ext = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Creator\u2019s Corner" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { name: "external", size: 14 })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("header", { className: menu ? "menu-open" : "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "brandlink", href: "#/home", "aria-label": "Solar1on1 home", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Brand, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "seg", role: "group", "aria-label": "Appearance", children: ["system", "light", "dark"].map((t) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { "aria-pressed": theme === t, onClick: () => pick(t), title: t === "system" ? "System default" : t + " mode", "aria-label": t === "system" ? "System default theme" : t + " theme", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { name: t === "system" ? "monitor" : t === "light" ? "sun" : "moon" }) }, t)) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "menubtn", "aria-expanded": menu, "aria-controls": "main-nav", "aria-label": menu ? "Close menu" : "Open menu", onClick: () => setMenu(!menu), children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { name: menu ? "close" : "menu", size: 22 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("nav", { id: "main-nav", "aria-label": "Main", onClick: (e) => {
          if (e.target.closest("a")) setMenu(false);
        }, children: [
          NAV.map(([s, l]) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: `#/${s}`, "aria-current": route === s ? "page" : void 0, children: l }, s)),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(NavClock, {}),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "creator", href: CREATOR, target: "_blank", rel: "noopener noreferrer", children: ext })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("main", { children: page }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("footer", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Brand, {}),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("nav", { "aria-label": "Footer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/market", children: "Explore the Market" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/faq", children: "FAQ" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/privacy-policy", children: "Privacy" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/cookie-policy", children: "Cookies" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/terms-and-conditions", children: "Terms" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/engineering-disclaimer", children: "Disclaimer" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: CREATOR, target: "_blank", rel: "noopener noreferrer", children: "Creator\u2019s Corner" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "muted credit", children: [
          "\xA9 ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Solar1on1 \xB7 Built by ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: CREATOR, target: "_blank", rel: "noopener noreferrer", children: "Munashe Walter Jojo" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ToTop, { lift: banner || force }),
      (banner || force) && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Banner, { force, close: () => {
        setBanner(false);
        setForce(false);
      } })
    ] });
  }

  // src/main.tsx
  var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime10.jsx)(App, {}));
})();
