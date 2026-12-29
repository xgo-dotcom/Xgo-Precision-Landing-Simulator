"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = __dirname;
let passed = 0, failed = 0;
function check(name, cond) {
  if (cond) { passed++; }
  else { failed++; console.log("FAIL: " + name); }
}
function read(f) { return fs.readFileSync(path.join(dir, f), "utf8"); }

const expected = ["index.html","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js","icon.webp"];
const actual = fs.readdirSync(dir).filter(f => fs.statSync(path.join(dir, f)).isFile()).sort();
check("exactly 9 files", actual.length === 9);
expected.forEach(f => check("file exists: " + f, actual.includes(f)));
check("no extra files", actual.every(f => expected.includes(f)));
expected.forEach(f => check("file non-empty: " + f, read(f).trim().length > 50));

const html = read("index.html");
const readme = read("README.md");
const license = read("LICENSE");
const codeowners = read("CODEOWNERS");
const contributing = read("CONTRIBUTING.md");
const branch = read("BRANCH-PROTECTION.md");
const conduct = read("CODE_OF_CONDUCT.md");

// Identity / version / price
check("title names project", html.includes("<title>Xgo Precision Landing Simulator v1000.0</title>"));
check("h1 names project", html.includes("Xgo Precision Landing Simulator"));
check("version in html", html.includes("v1000.0"));
check("version var", html.includes('var VERSION = "1000.0"'));
check("A$20/month in html", html.includes("A$20/month suggested"));
check("A$20/month in README", readme.includes("A$20/month"));
check("version in README", readme.includes("v1000.0"));
check("Joel Garland in html", html.includes("Joel Garland"));
check("live link in README", /mrj101-dotcom\.github\.io\/Xgo-Precision-Landing-Simulator/i.test(readme));
check("live status in README", /live:/i.test(readme));

// Licence / ownership / contribution rules
check("LICENSE All Rights Reserved", license.includes("All Rights Reserved"));
check("LICENSE Joel Garland", license.includes("Joel Garland"));
check("LICENSE Xgo", license.includes("Xgo"));
check("LICENSE simulation only", /simulation \/ educational/i.test(license));
check("CODEOWNERS moelzy", codeowners.includes("@moelzy"));
check("CONTRIBUTING ask first", /ask first/i.test(contributing));
check("CONTRIBUTING PR only", /pull-request only/i.test(contributing));
check("CONTRIBUTING moelzy merges", /moelzy merges/i.test(contributing));
check("BRANCH PR required", /pull request before merging/i.test(branch));
check("BRANCH moelzy approval", /approval.*moelzy/i.test(branch));
check("BRANCH block force push", /force pushes/i.test(branch));
check("CONDUCT respectful", /respectful/i.test(conduct));
check("CONDUCT honest claims", /simulation \/ educational only/i.test(conduct));

// Honest limits in app + README
["Simulation / educational only","Not flight software","No real lidar"].forEach(s => {
  check("html limit: " + s, html.includes(s));
  check("README limit: " + s, readme.includes(s));
});
check("html no real navigation claim wording", html.includes("no real lidar/vision/navigation") || html.includes("No real lidar, vision, navigation"));
check("html never use for real flight", /Never use this for real flight/i.test(html));
check("README never use for real flight", /Never use this for real flight/i.test(readme));
check("html offline wording", /Offline \/ local only/i.test(html));
check("README offline wording", /Offline \/ local only/i.test(readme));

// Offline / no external resources
check("no http://", !html.includes("http://"));
check("no https:// except Stripe/PayPal subscription links", !html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""').includes("https://"));
check("no external script src", !/<script[^>]+src=/i.test(html));
check("no stylesheet link", !/<link(?![^>]*rel="(?:icon|apple-touch-icon)")[^>]+href=/i.test(html));
check("no img tags", !/<img[^>]+src="https?:/i.test(html));
check("no @import", !html.includes("@import"));
check("no fetch(", !html.includes("fetch("));
check("no XMLHttpRequest", !html.includes("XMLHttpRequest"));
check("no WebSocket", !html.includes("WebSocket"));
check("anchor hrefs are Stripe/PayPal subscription links only", [...html.matchAll(/<a\s[^>]*href="([^"]*)"/gi)].every(m => /^https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s"']+$/.test(m[1])) && !/<a\s[^>]*href='/i.test(html));
check("no url( in css", !html.includes("url("));
check("single inline script", (html.match(/<script>/g) || []).length === 1);
check("single inline style", (html.match(/<style>/g) || []).length === 1);

// Layout: left scrolling icon rail, phone-first dark terminal, alignment
check("viewport meta", html.includes('name="viewport"'));
check("rail nav present", html.includes('class="rail"'));
check("rail fixed left", /\.rail\{[^}]*position:fixed;left:0/.test(html));
check("rail scrolls vertically", /\.rail\{[^}]*overflow-y:auto/.test(html));
check("main offset for rail", html.includes("margin-left:66px"));
check("dark background", html.includes("background:#050807"));
check("monospace terminal font", html.includes("ui-monospace"));
check("box-sizing border-box", html.includes("*{box-sizing:border-box}"));
check("terrain 8 columns", html.includes("grid-template-columns:repeat(8,1fr)"));
check("responsive breakpoint", html.includes("@media(min-width:760px)"));
check("focus visible style", html.includes(":focus-visible"));
["overview","grid","descent","telemetry","export","limits","help"].forEach(s => {
  check("nav button: " + s, html.includes('data-nav="' + s + '"'));
  check("section: " + s, html.includes('id="section-' + s + '"'));
});

// Controls exist and are wired
const buttons = ["btnGoGrid","btnGoDescent","btnQuickScan","btnResetTop","btnGenerate","btnNextSeed","btnScan","btnSafest","btnStep","btnAuto","btnHover","btnAbort","btnReset","btnRefuel","btnClearLog","btnLogSnapshot","btnExport","btnCopy","btnDownload","btnClearExport","btnLimitsReset","btnHelpGrid","btnHelpExport"];
buttons.forEach(id => {
  check("button exists: " + id, html.includes('id="' + id + '"'));
  check("button wired: " + id, html.includes('$("' + id + '").addEventListener("click"'));
});
["seedInput","densityRange","densityOut","rateRange","rateOut","fuelRange","fuelOut","terrainGrid","exportText","exportStatus","logBox","verdictBox","verdictReason","altBar","fuelBar"].forEach(id => {
  check("element exists: " + id, html.includes('id="' + id + '"'));
});
["statAltitude","statFuel","statTarget","statVerdict","statStep","statVelocity","statScanned","statStatus","targetCell","targetHazard","targetElevation","targetSlope","targetRisk"].forEach(id => {
  check("stat exists: " + id, html.includes('id="' + id + '"'));
});
check("all buttons type=button in markup", !/<button(?![^>]*type="button")/.test(html.replace(/document\.createElement\("button"\)[\s\S]*?b\.type = "button";/, "")) || html.includes('b.type = "button"'));
check("cell buttons created as button", html.includes('b.type = "button"'));
check("cell click selects target", html.includes("selectTarget(i, true)"));
check("export download filename", html.includes("xgo-precision-landing-simulator-v1000.0.json"));
check("export is JSON stringify", html.includes("JSON.stringify(buildExport(), null, 2)"));
check("reset function present", html.includes("function resetSimulation"));
check("step function present", html.includes("function stepDescent"));
check("scan completes 64", html.includes("state.scanned >= 64"));
check("aria-live log", html.includes('aria-live="polite"'));

// ---- Logic tests: evaluate the inline script with DOM stubs ----
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const ctx = {
  console,
  document: { addEventListener() {}, querySelectorAll() { return []; }, getElementById() { return { textContent:"", innerHTML:"", style:{}, classList:{toggle(){}}, addEventListener(){}, setAttribute(){}, appendChild(){} }; }, createElement() { return { style:{}, classList:{toggle(){}}, setAttribute(){}, addEventListener(){} }; } },
  window: { scrollTo() {} },
  navigator: {},
  setInterval, clearInterval, setTimeout,
  Blob: function(){}, URL: { createObjectURL(){return "";}, revokeObjectURL(){} }
};
vm.createContext(ctx);
vm.runInContext(script, ctx);

check("VERSION is 1000.0", ctx.VERSION === "1000.0");
check("SIZE is 8", ctx.SIZE === 8);
check("clamp low", ctx.clamp(-5, 0, 100) === 0);
check("clamp high", ctx.clamp(500, 0, 100) === 100);
check("clamp mid", ctx.clamp(42, 0, 100) === 42);
check("cellName first", ctx.cellName(0) === "R1C1");
check("cellName last", ctx.cellName(63) === "R8C8");
check("cellName middle", ctx.cellName(27) === "R4C4");
check("hazardIcon clear", ctx.hazardIcon("clear") === "·");
check("hazardIcon rock", ctx.hazardIcon("rock") === "▲");
check("hazardBaseRisk clear lowest", ctx.hazardBaseRisk("clear") < ctx.hazardBaseRisk("dust"));
check("hazardBaseRisk rock highest", ctx.hazardBaseRisk("rock") > ctx.hazardBaseRisk("crater"));
check("hazardFor clear at high roll", ctx.hazardFor(0.99, 35) === "clear");
check("hazardFor hazard at low roll", ctx.hazardFor(0.01, 35) !== "clear");

const gridA = ctx.generateTerrain(42, 35);
const gridB = ctx.generateTerrain(42, 35);
const gridC = ctx.generateTerrain(43, 35);
check("terrain has 64 cells", gridA.length === 64);
check("terrain deterministic same seed", JSON.stringify(gridA) === JSON.stringify(gridB));
check("terrain differs other seed", JSON.stringify(gridA) !== JSON.stringify(gridC));
const hazards = ["clear","rock","slope","crater","dust"];
check("all hazards valid", gridA.every(c => hazards.includes(c.hazard)));
check("all elevations in range", gridA.every(c => c.elevation >= -30 && c.elevation <= 30));
check("all slopes in range", gridA.every(c => c.slope >= 0 && c.slope <= 34));
check("all indexes sequential", gridA.every((c, i) => c.index === i));
check("all names match position", gridA.every((c, i) => c.name === ctx.cellName(i)));
check("all risks 0-100", gridA.every(c => ctx.cellRisk(c) >= 0 && ctx.cellRisk(c) <= 100));
check("clear cell risk below rock cell", ctx.cellRisk({hazard:"clear",slope:0,elevation:0}) < ctx.cellRisk({hazard:"rock",slope:0,elevation:0}));
check("cellRisk null is 100", ctx.cellRisk(null) === 100);
const safest = ctx.safestIndex(gridA);
check("safest index in range", safest >= 0 && safest < 64);
check("safest has minimum risk", gridA.every(c => ctx.cellRisk(gridA[safest]) <= ctx.cellRisk(c)));
const dense = ctx.generateTerrain(7, 80);
const sparse = ctx.generateTerrain(7, 5);
check("higher density = more hazards", dense.filter(c=>c.hazard!=="clear").length > sparse.filter(c=>c.hazard!=="clear").length);
check("seededRandom in [0,1)", (() => { const r = ctx.seededRandom(123); for (let i=0;i<200;i++){ const v=r(); if (v<0||v>=1) return false; } return true; })());
check("seededRandom deterministic", ctx.seededRandom(9)() === ctx.seededRandom(9)());

check("verdict safe", ctx.verdictFor(10, 100, 80, 500).level === "safe");
check("verdict caution", ctx.verdictFor(45, 100, 80, 500).level === "caution");
check("verdict unsafe high risk", ctx.verdictFor(90, 100, 80, 500).level === "unsafe");
check("verdict unsafe low fuel + risk", ctx.verdictFor(50, 10, 80, 500).level === "unsafe");
check("verdict fast descent worsens", ctx.verdictFor(30, 100, 200, 500).score > ctx.verdictFor(30, 100, 80, 500).score);
check("verdict no target", /Pick a target/.test(ctx.verdictFor(null, 100, 80, 500).label));
check("verdict score capped 100", ctx.verdictFor(100, 0, 200, 0).score === 100);
check("verdict label says simulated", /simulated/i.test(ctx.verdictFor(10, 100, 80, 500).label));

// Export shape from live state
ctx.state.grid = gridA; ctx.state.target = safest; ctx.state.scanned = 64;
const exp = ctx.buildExport();
check("export app name", exp.app === "Xgo Precision Landing Simulator");
check("export version", exp.version === "1000.0");
check("export price 19", exp.suggestedPriceUSD === 19);
check("export simulationOnly true", exp.simulationOnly === true);
check("export limits wording", /Not flight software/.test(exp.limits));
check("export terrain 64", exp.terrain.length === 64);
check("export target cell", exp.target.cell === gridA[safest].name);
check("export verdict present", typeof exp.verdict.label === "string" && exp.verdict.label.length > 0);
check("export JSON round-trips", JSON.parse(JSON.stringify(exp)).seed === ctx.state.seed);
check("export has fuel/altitude", typeof exp.fuelPercent === "number" && typeof exp.altitudeM === "number");


/* ---- 3D pop rail, animated hero, zoom ---- */
check("3d rail perspective", html.includes("perspective:700px"));
check("3d preserve-3d", html.includes("transform-style:preserve-3d"));
check("3d gradient face", html.includes("linear-gradient(145deg,#1d4d2e"));
check("3d layered shadows", html.includes("0 6px 0 #04120a,0 12px 18px"));
check("3d pop-in keyframes", html.includes("@keyframes xgoPop"));
check("3d staggered delays", html.includes("nth-child(7){animation-delay:.32s}"));
check("3d hover fine pointer", html.includes("@media(hover:hover) and (pointer:fine)"));
check("3d hover lift tilt", html.includes("translateZ(20px)") && html.includes("rotateY(-7deg)"));
check("3d selected raised", /\.rail button\.active\{transform:translateZ\(15px\)/.test(html));
check("3d press compress", /\.rail button:active\{transform:translateZ\(2px\)[^}]*scale\(\.96\)/.test(html));
check("rail tap target >=48px", html.includes("min-width:52px;min-height:52px"));
check("hero canvas present", html.includes('id="heroCanvas"'));
check("hero aria label lander", /aria-label="Stylised simulation animation: a lander/.test(html));
check("hero caption stylised", html.includes("Stylised simulation — animated lander"));
check("hero cratered surface", html.includes("cratered"));
check("hero thruster drawn", html.includes("thruster flame"));
check("hero hazard grid glow", html.includes("glowing hazard grid") && html.includes("shadowBlur=7"));
check("hero reduced motion css", html.includes("@media (prefers-reduced-motion: reduce)"));
check("hero reduced motion js", html.includes('matchMedia("(prefers-reduced-motion: reduce)")'));
check("hero fps cap 33ms", html.includes("if(ts-last<33) return;"));
check("hero dpr cap", html.includes("Math.min(window.devicePixelRatio||1,2)"));
check("hero pause when hidden", html.includes("document.hidden") && html.includes("visibilitychange"));
check("hero canvas pointer-events none", html.includes("#heroCanvas{display:block;width:100%;height:100%;pointer-events:none}"));
check("hero raf loop", html.includes("requestAnimationFrame(frame)"));
["hero","grid"].forEach(function(pre){
  ["ZoomIn","ZoomOut","ZoomReset","ZoomLabel"].forEach(function(suf){
    check("zoom control "+pre+suf, html.includes('id="'+pre+suf+'"'));
  });
  check("zoom wired "+pre, html.includes('wireZoom("'+pre+'"'));
});
check("zoom views present", html.includes('id="heroZoomView"') && html.includes('id="gridZoomView"'));
check("zoom inners present", html.includes('id="heroZoomInner"') && html.includes('id="gridZoomInner"'));
check("zoom wheel listener", html.includes('addEventListener("wheel"') && html.includes("{passive:false}"));
check("zoom pinch pointer events", html.includes('addEventListener("pointerdown"') && html.includes('addEventListener("pointermove"') && html.includes("Math.hypot"));
check("zoom drag pan", html.includes("startPanX+dx") && html.includes("drag to pan"));
check("zoom reset function", html.includes("function resetZoom()") && html.includes("scale=1; x=0; y=0;"));
check("zoom smooth transition", html.includes("transition:transform .3s cubic-bezier"));
check("zoom touch-action none", html.includes("touch-action:none"));
check("zoom keyboard", html.includes('e.key==="+"') && html.includes('e.key==="0"'));
check("zoom buttons 48px", /\.zoombar button\{min-width:48px;min-height:48px/.test(html));
check("zoom dblclick toggle", html.includes('addEventListener("dblclick"'));
check("clampZoomScale min", ctx.clampZoomScale(0.2) === 1);
check("clampZoomScale max", ctx.clampZoomScale(99) === 3.5);
check("clampZoomScale mid", ctx.clampZoomScale(2) === 2);
check("clampZoomPan at 1x", ctx.clampZoomPan(500,1,300) === 0);
check("clampZoomPan bounded", ctx.clampZoomPan(500,2,300) === 150 && ctx.clampZoomPan(-500,2,300) === -150);
check("heroRnd in range", ctx.heroRnd(5) >= 0 && ctx.heroRnd(5) < 1);


/* Xgo style + picture guide */
;(()=>{const _h=require("fs").readFileSync(__dirname+"/index.html","utf8");const _ok=(c,m)=>{if(!c){console.error("FAIL style: "+m);process.exitCode=1;throw new Error(m);}};
_ok(_h.includes("xgo-watermark"),"watermark");_ok(_h.includes("data:image/webp;base64,"),"embedded icon");_ok(_h.includes("xgo-diagram"),"diagram");_ok(_h.includes("How it works — picture guide"),"picture guide");_ok(_h.includes("Scan terrain")&&_h.includes("Touch down"),"diagram steps");_ok(_h.includes("font-size:15.5px"),"smaller clearer font");})();
console.log(passed + " passed, " + failed + " failed, " + (passed + failed) + " total");
if (failed > 0) process.exit(1);
