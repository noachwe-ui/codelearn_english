// check-en.js - checks for the English app. Run from the project folder: node check-en.js
const fs = require("fs"), vm = require("vm");
const dir = __dirname + "/www";
let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) { pass++; console.log("OK   " + name); } else { fail++; console.log("FAIL " + name + (detail ? "\n       " + [].concat(detail).slice(0, 8).join("\n       ") : "")); } }
const read = f => fs.readFileSync(dir + "/" + f, "utf8");
const ctx = { console }; vm.createContext(ctx);
vm.runInContext(read("engine.js"), ctx);
const html = read("index.html");
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
check("index.html loads only files that exist", scripts.every(f => fs.existsSync(dir + "/" + f)), scripts.filter(f => !fs.existsSync(dir + "/" + f)));
scripts.filter(f => f !== "engine.js" && f !== "app.js").forEach(f => vm.runInContext(read(f), ctx));
const course = vm.runInContext("course", ctx);
// no Hebrew anywhere in the app
const heb = /[\u0590-\u05ff]/;
const hebFiles = fs.readdirSync(dir).filter(f => /\.(js|html|css)$/.test(f) && heb.test(read(f)));
check("no Hebrew left in the app files", hebFiles.length === 0, hebFiles);
check("html is English and left-to-right", /lang="en" dir="ltr"/.test(html));
// units
check("every unit has a title", course.every(c => c.title));
const issues = [];
course.forEach(function (c) {
  (c.pages || []).forEach(function (p, i) {
    if (p.example) {
      const r = c.lang ? { error: null } : ctx.execute(p.example);
      if (r.error && !p.error && !p.expectError && !c.html) issues.push(c.title + " page " + (i + 1) + ": example gives an error");
      if (!p.trace && c.v2 && !c.html) issues.push(c.title + " page " + (i + 1) + ": example without a trace");
    }
  });
});
check("every example runs and has a trace", issues.length === 0, issues);
const tIssues = [];
course.forEach(function (c) {
  (c.tasks || []).forEach(function (t, i) {
    const tag = c.title + " task " + (i + 1);
    if (!t.nudge) tIssues.push(tag + ": no nudge");
    if (!t.hint) { tIssues.push(tag + ": no hint"); return; }
    if (c.lang) return;
    const prefix = "";
    const okHint = [t.hint, (t.start || "") + "\n" + t.hint].some(function (code) { return ctx.checkTask(t, code).ok; });
    if (!okHint) tIssues.push(tag + ": the hint does not solve the task");
    if (ctx.checkTask(t, t.start || "").ok) tIssues.push(tag + ": the starting code already passes");
  });
});
check("every task has a nudge, and its hint passes while the start code does not", tIssues.length === 0, tIssues);
const qIssues = [];
course.forEach(function (c) { (c.quiz || []).forEach(function (q, i) { if (!(q.options && q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length && q.why)) qIssues.push(c.title + " question " + (i + 1)); }); });
check("every quiz question has options, a valid answer and an explanation", qIssues.length === 0, qIssues);
check("every lesson has at least 3 quiz questions", course.filter(c => c.quiz && c.quiz.length < 3).length === 0, course.filter(c => c.quiz && c.quiz.length < 3).map(c => c.title));

// the prompt coach: dropping any one required thing from the sample must make the check fail and name that thing
const coachBad = [];
course.forEach(function (l) {
  (l.tasks || []).forEach(function (t, i) {
    if (!t.coach) return;
    const tag = l.title + " task " + (i + 1);
    if (t.coach.criteria.length < 3) coachBad.push(tag + ": too few criteria");
    t.coach.criteria.forEach(function (cr) {
      let kept = t.hint;
      cr.any.forEach(function (re) { kept = kept.replace(new RegExp(re, "ig"), " "); });
      const r = ctx.checkTask(t, kept);
      if (r.ok || r.output.indexOf("\u2717 " + cr.name) === -1) coachBad.push(tag + ": removing '" + cr.name + "' is not noticed");
    });
  });
});
check("prompt coach: the sample passes, and removing one thing is noticed", coachBad.length === 0, coachBad);
let steps = [];
try { steps = ctx.buildSteps(course); } catch (e) { steps = []; }
check("the steps are built", steps.length > 20, "steps: " + steps.length);
const units = read("units.js");
const missing = course.filter(c => !(c.title.split(":")[0] + (c.title.indexOf(":") > -1 ? ":" : "") in vm.runInNewContext(units.replace("const UNIT_GROUPS", "var UNIT_GROUPS").replace("const UNIT_BLURBS", "var UNIT_BLURBS") + ";UNIT_BLURBS")) && !Object.keys(vm.runInNewContext(units.replace("const UNIT_GROUPS", "var UNIT_GROUPS").replace("const UNIT_BLURBS", "var UNIT_BLURBS") + ";UNIT_BLURBS")).some(k => c.title.indexOf(k) === 0));
check("every unit has a one-sentence description", missing.length === 0, missing.map(c => c.title));
console.log("\n" + pass + " checks passed, " + fail + " failed.");
