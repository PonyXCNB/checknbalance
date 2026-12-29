// Test 2 — Runtime smoke test: execute each page's inline scripts
// top-to-bottom with DOM stubs, cut at the first d3 usage (the map code
// needs a real browser). This is the test that catches declaration-order /
// temporal-dead-zone bugs that a parse check misses.
//
// state.html is run once per featured state plus two control states
// (TX = big non-featured state, CA = the default fallback), because the
// script's top-level code branches on the ?state= URL parameter.
//
// Run:  node tests/smoke-test.js
"use strict";
const { extractInlineScripts, cutAtD3, runScript, makeChecker } = require("./lib");

const FEATURED_ABBRS = ["AL", "FL", "NY", "DC"];
const CONTROL_ABBRS = ["CA", "AK", "MO"];   // live generic-page states (AK/MO carry the unusual data; TX is tx.html)
const { check, summary } = makeChecker();

// --- index.html and the fully built state pages: run every inline script once ---
for (const page of ["index.html", "nc.html", "sc.html", "ga.html", "va.html", "md.html", "de.html", "nj.html", "ny.html", "ri.html", "nh.html", "ct.html", "vt.html", "me.html", "ma.html", "wv.html", "oh.html", "ky.html", "in.html", "ia.html", "il.html", "ms.html", "ar.html", "ne.html", "nm.html", "co.html", "or.html", "nv.html", "sd.html", "id.html", "mt.html", "pa.html", "tn.html", "hi.html", "al.html", "wi.html", "mn.html", "nd.html", "ks.html", "ok.html", "az.html", "fl.html", "wy.html", "ut.html", "wa.html", "mi.html", "la.html", "ak.html", "tx.html", "mo.html"]) {
  extractInlineScripts(page).forEach((code, i) => {
    const { error } = runScript(cutAtD3(code));
    check(!error, `${page} script #${i + 1} runs without error${error ? ` — ${error.message}` : ""}`);
  });
}

// --- state.html: run for every featured + control state ---
const stateScripts = extractInlineScripts("state.html");
for (const abbr of [...FEATURED_ABBRS, ...CONTROL_ABBRS]) {
  stateScripts.forEach((code, i) => {
    const { sandbox, error } = runScript(cutAtD3(code), { search: `?state=${abbr}` });
    check(!error, `state.html?state=${abbr} script #${i + 1} runs without error${error ? ` — ${error.message}` : ""}`);
    if (abbr === "DC") {
      // sanity: DC must not redirect anywhere
      check(sandbox.__calls.locationReplace.length === 0, "state.html?state=DC does not redirect");
    }
  });
}

// --- fully built states must redirect to their dedicated pages ---
for (const [abbr, page] of [["NC", "nc.html"], ["SC", "sc.html"], ["GA", "ga.html"], ["VA", "va.html"], ["MD", "md.html"], ["DE", "de.html"], ["NJ", "nj.html"], ["NY", "ny.html"], ["RI", "ri.html"], ["NH", "nh.html"], ["CT", "ct.html"], ["VT", "vt.html"], ["ME", "me.html"], ["MA", "ma.html"], ["WV", "wv.html"], ["OH", "oh.html"], ["KY", "ky.html"], ["IN", "in.html"], ["IA", "ia.html"], ["IL", "il.html"], ["MS", "ms.html"], ["AR", "ar.html"], ["NE", "ne.html"], ["NM", "nm.html"], ["CO", "co.html"], ["OR", "or.html"], ["NV", "nv.html"], ["SD", "sd.html"], ["ID", "id.html"], ["MT", "mt.html"], ["PA", "pa.html"], ["TN", "tn.html"], ["HI", "hi.html"], ["AL", "al.html"], ["WI", "wi.html"], ["MN", "mn.html"], ["ND", "nd.html"], ["KS", "ks.html"], ["OK", "ok.html"], ["AZ", "az.html"], ["FL", "fl.html"], ["WY", "wy.html"], ["UT", "ut.html"], ["WA", "wa.html"], ["MI", "mi.html"], ["LA", "la.html"], ["AK", "ak.html"], ["TX", "tx.html"], ["MO", "mo.html"]]) {
  const { sandbox } = runScript(cutAtD3(stateScripts[0]), { search: `?state=${abbr}` });
  check(
    sandbox.__calls.locationReplace.includes(page),
    `state.html?state=${abbr} redirects to ${page}`
  );
}

summary("smoke-test");
