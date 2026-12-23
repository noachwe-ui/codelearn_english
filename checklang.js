// checklang.js - checks the Python and SQL courses. Run from ~/codelearn:   node checklang.js
// It reads the files in www and runs the real answers with python3 (Python) and its built-in sqlite (SQL).
const fs = require("fs");
const vm = require("vm");
const cp = require("child_process");
const dir = process.argv[2] || "www";
const read = function (f) { return fs.readFileSync(dir + "/" + f, "utf8"); };
let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log("OK   " + name); }
  else { fail++; console.log("FAIL " + name + (extra ? "\n       " + extra : "")); }
}

// ---------- 1. the files are valid JavaScript ----------
["runners.js", "lessons13.js", "lessons13b.js", "lessons14.js", "lessons14b.js", "app.js", "engine.js", "units.js"].filter(function (f) { return fs.existsSync(dir + "/" + f); }).forEach(function (f) {
  let ok = true, why = "";
  try { new vm.Script(read(f), { filename: f }); } catch (e) { ok = false; why = e.message; }
  check("syntax: " + f, ok, why);
});

// ---------- 2. start the app with every lesson, on a fake screen ----------
function makeDom(html) {
  function El(id) { this.id = id; this.children = []; this._text = ""; this.hidden = false; this.className = ""; this.disabled = false; this.value = ""; this.style = {}; this.attrs = {}; this.offsetWidth = 0; this.classList = { add: function () {}, remove: function () {} }; }
  Object.defineProperty(El.prototype, "textContent", { get: function () { return this._text + this.children.map(function (c) { return c.textContent; }).join(""); }, set: function (v) { this._text = String(v); this.children = []; } });
  Object.defineProperty(El.prototype, "innerHTML", { get: function () { return ""; }, set: function () { this._text = ""; this.children = []; } });
  El.prototype.appendChild = function (c) { this.children.push(c); return c; };
  El.prototype.setAttribute = function (k, v) { this.attrs[k] = v; };
  El.prototype.getAttribute = function (k) { return k in this.attrs ? this.attrs[k] : null; };
  const els = {};
  (html.match(/id="[^"]+"/g) || []).forEach(function (m) { const id = m.slice(4, -1); els[id] = new El(id); });
  const store = {};
  return {
    els: els,
    ctx: {
      console: console,
      document: { getElementById: function (id) { if (!els[id]) throw new Error("missing element id: " + id); return els[id]; }, createElement: function () { return new El(""); }, createTextNode: function (t) { return { textContent: t, children: [] }; }, documentElement: new El("html") },
      window: { matchMedia: function () { return { matches: false }; }, scrollTo: function () {} },
      localStorage: { getItem: function (k) { return k in store ? store[k] : null; }, setItem: function (k, v) { store[k] = String(v); } },
    },
  };
}
const html = read("index.html");
const scripts = (html.match(/<script src="[^"]+"/g) || []).map(function (m) { return m.slice(13, -1); });
const isEn = scripts.indexOf("course-en.js") > -1;
check(isEn ? "index.html loads runners.js and course-en.js" : "index.html loads runners.js and the four Python and SQL lesson files", (isEn ? ["runners.js", "course-en.js"] : ["runners.js", "lessons13.js", "lessons13b.js", "lessons14.js", "lessons14b.js"]).every(function (f) { return scripts.indexOf(f) > -1; }));
const dom = makeDom(html);
vm.createContext(dom.ctx);
let started = true, why0 = "";
try { scripts.forEach(function (f) { vm.runInContext(read(f), dom.ctx, { filename: f }); }); } catch (e) { started = false; why0 = e.message; }
check("the app starts with every script, new ones included", started, why0);
let courseList = [];
if (started) {
  const n = vm.runInContext("steps.length", dom.ctx);
  const bad = [];
  for (let i = 0; i < n; i++) { try { vm.runInContext("current = " + i + "; render();", dom.ctx); } catch (e) { bad.push(i + ": " + e.message); } }
  check("all " + n + " screens show without an error", bad.length === 0, bad.slice(0, 4).join("; "));
  courseList = vm.runInContext("course.filter(function (c) { return c.lang; }).map(function (c) { return c.title; })", dom.ctx);
  check("the course has 8 Python and 7 SQL units", courseList.length === 15, JSON.stringify(courseList));
  const langSteps = vm.runInContext("steps.filter(function (s) { return s.lang; }).length", dom.ctx);
  const langTasks = vm.runInContext("steps.filter(function (s) { return s.lang && s.kind === 'task'; }).every(function (s) { return s.setup !== undefined || s.lang === 'python'; })", dom.ctx);
  check("screens of the new units know their language (" + langSteps + " screens)", langSteps > 40 && langTasks);
  const hn = vm.runInContext("typeof showHome === 'function' ? (showHome(), 'ok') : 'no showHome'", dom.ctx);
  check("the home screen shows with the new units", hn === "ok", hn);
}

// ---------- 3. the lessons themselves ----------
const ctx2 = dom.ctx;
const lessons = vm.runInContext("course.filter(function (c) { return c.lang; })", ctx2);
check("the new lessons were found in the course", lessons.length === 15, "found " + lessons.length);
check("Python units come first, then SQL units, so each has its own group", lessons.map(function (c) { return c.lang; }).join(",") === "python,python,python,python,python,python,python,python,sql,sql,sql,sql,sql,sql,sql");
const units = vm.runInContext("[UNIT_GROUPS, UNIT_BLURBS]", ctx2);
check("every new unit has a one-sentence description", lessons.every(function (c) { return !!units[1][c.title.slice(0, c.title.indexOf(":") + 1)]; }), lessons.map(function (c) { return c.title.slice(0, 12); }).join(", "));
const firstKeys = [lessons[0], lessons[8]].map(function (c) { return c.title.slice(0, c.title.indexOf(":") + 1); });
check("the two new groups are on the home screen", firstKeys.every(function (k) { return units[0].some(function (g) { return g[0] === k; }); }), firstKeys.join(", "));
check("every lesson has pages, tasks and a quiz", lessons.every(function (c) { return c.pages.length >= 4 && c.tasks.length >= 4 && c.quiz.length >= 3; }));
check("every quiz answer is one of its options", lessons.every(function (c) { return c.quiz.every(function (q) { return q.answer >= 0 && q.answer < q.options.length && !!q.why; }); }));
check("every task has a hint (the solution) and a nudge", lessons.every(function (c) { return c.tasks.every(function (t) { return !!t.hint && !!t.nudge && !!t.start; }); }));

// text rules: Latin letters only inside code chips, and the others from checkfixes
const SKIP = { hint: 1, start: 1, example: 1, expected: 1, code: 1, when: 1, setup: 1, fn: 1, tests: 1, cols: 1, lang: 1, verify: 1, say: 0 };
const texts = [];
(function walk(v, key) {
  if (SKIP[key]) return;
  if (typeof v === "string") { texts.push(v); }
  else if (Array.isArray(v) && key === "trace") v.forEach(function (row) { texts.push(row[1]); });
  else if (Array.isArray(v)) v.forEach(function (x) { walk(x, key); });
  else if (v && typeof v === "object") Object.keys(v).forEach(function (k) { walk(v[k], k); });
})(lessons, "");
Object.keys(units[1]).forEach(function (k) { if (/^(פייתון|שאילתות|Python|Queries)/.test(k)) texts.push(units[1][k]); });
const lint = [];
texts.forEach(function (s) {
  if (isEn) { if (/[\u0590-\u05ff]/.test(s)) lint.push("Hebrew left: " + s.slice(0, 50)); if ((s.match(/`/g) || []).length % 2) lint.push("unbalanced backticks: " + s.slice(0, 50)); return; }
  if ((s.match(/`/g) || []).length % 2) lint.push("unbalanced backticks: " + s.slice(0, 50));
  const outside = s.replace(/`[^`]*`/g, "\u0001");
  if (/[A-Za-z]/.test(outside)) lint.push("Latin letters outside a code chip: " + s.slice(0, 60));
  if (/ !/.test(outside)) lint.push("bare ! after a space: " + s.slice(0, 50));
  if (/\d \d/.test(outside)) lint.push("two numbers in a row: " + s.slice(0, 50));
  if (/\u0001\d|\d\u0001/.test(outside)) lint.push("number glued to a code chip: " + s.slice(0, 50));
});
check("text rules on " + texts.length + " strings of the new lessons", lint.length === 0, lint.slice(0, 6).join("\n       "));

// code boxes: no Hebrew on the first or last line of a box with several lines
const boxes = [];
lessons.forEach(function (c) {
  c.pages.forEach(function (p) { if (p.example) boxes.push([c.title, p.example]); });
  c.quiz.forEach(function (q) { if (q.code) boxes.push([c.title, q.code]); });
  c.tasks.forEach(function (t) { boxes.push([c.title, t.hint]); });
});
const hebrew = /[\u0590-\u05FF]/;
const boxBad = boxes.filter(function (b) { if (isEn) return hebrew.test(b[1]); const L = b[1].replace(/\n+$/, "").split("\n"); return L.length > 1 && (hebrew.test(L[0]) || hebrew.test(L[L.length - 1])); });
check("no code box with several lines has Hebrew on its first or last line", boxBad.length === 0, boxBad.map(function (b) { return b[0]; }).join(", "));

// ---------- 4. run the real answers ----------
const rctx = { console: console };
vm.createContext(rctx);
vm.runInContext(read("engine.js"), rctx);
vm.runInContext(read("runners.js"), rctx);
const R = vm.runInContext("({ PY_HELPER: PY_HELPER, pyOutcome: pyOutcome, sqlOutcome: sqlOutcome })", rctx);
const jobs = [];
lessons.forEach(function (c, ci) {
  c.pages.forEach(function (p, pi) { if (p.example) jobs.push({ kind: "example", lang: c.lang, ci: ci, pi: pi, code: p.example, setup: c.setup || "" }); });
  c.tasks.forEach(function (t, ti) {
    jobs.push({ kind: "hint", lang: c.lang, ci: ci, ti: ti, code: t.hint, setup: t.setup || c.setup || "", task: { expected: t.expected, fn: t.fn, tests: t.tests, unchanged: !!t.unchanged }, verify: t.verify || null });
    jobs.push({ kind: "start", lang: c.lang, ci: ci, ti: ti, code: t.start, setup: t.setup || c.setup || "", task: { expected: t.expected, fn: t.fn, tests: t.tests, unchanged: !!t.unchanged }, verify: t.verify || null });
  });
  c.quiz.forEach(function (q, qi) { if (q.code) jobs.push({ kind: "quiz", lang: c.lang, ci: ci, qi: qi, code: q.code, setup: c.setup || "" }); });
});
const PYRUN = [
  "import sys, json, sqlite3",
  "data = json.load(sys.stdin)",
  "ns = {}",
  "exec(data['helper'], ns)",
  "def run_script(con, code):",
  "    last = None",
  "    buf = ''",
  "    for line in code.splitlines(True):",
  "        buf += line",
  "        if sqlite3.complete_statement(buf):",
  "            cur = con.cursor(); cur.execute(buf)",
  "            if cur.description:",
  "                last = (cur.description, cur.fetchall())",
  "            buf = ''",
  "    rest = ''.join(l for l in buf.splitlines(True) if l.strip() and not l.strip().startswith('--'))",
  "    if rest.strip():",
  "        cur = con.cursor(); cur.execute(buf)",
  "        if cur.description:",
  "            last = (cur.description, cur.fetchall())",
  "    return last",
  "out = []",
  "for j in data['jobs']:",
  "    if j['lang'] == 'python':",
  "        if j['kind'] in ('example', 'quiz'):",
  "            out.append(json.loads(ns['py_demo'](j['code'])))",
  "        else:",
  "            out.append(json.loads(ns['py_check'](j['code'], json.dumps(j['task']))))",
  "    else:",
  "        con = sqlite3.connect(':memory:')",
  "        try:",
  "            if j['setup']:",
  "                con.executescript(j['setup'])",
  "            res = run_script(con, j['code'])",
  "            if j.get('verify'):",
  "                res = run_script(con, j['verify'])",
  "            rows = res[1] if res else None",
  "            cols = [d[0] for d in res[0]] if res else None",
  "            out.append({'error': None, 'cols': cols, 'rows': rows})",
  "        except Exception as e:",
  "            out.append({'error': str(e), 'cols': None, 'rows': None})",
  "print(json.dumps(out))",
].join("\n");
let results = null, pyWhy = "";
try {
  const r = cp.spawnSync("python3", ["-c", PYRUN], { input: JSON.stringify({ helper: R.PY_HELPER, jobs: jobs }), encoding: "utf8", maxBuffer: 50 * 1024 * 1024 });
  if (r.status === 0) results = JSON.parse(r.stdout); else pyWhy = (r.stderr || String(r.error)).slice(-300);
} catch (e) { pyWhy = e.message; }
check("python3 is available to run the answers", !!results, pyWhy + " (install it with: pkg install python)");
if (results) {
  const bad = { example: [], hint: [], start: [], quiz: [] };
  jobs.forEach(function (j, i) {
    const r = results[i];
    const label = lessons[j.ci].title.slice(0, 14) + (j.ti !== undefined ? " task " + (j.ti + 1) : j.pi !== undefined ? " page " + (j.pi + 1) : " question " + (j.qi + 1));
    if (j.kind === "example") {
      if (j.lang === "python" ? !!r.error : !!r.error) bad.example.push(label + (r.error ? ": " + JSON.stringify(r.error) : ""));
      return;
    }
    if (j.kind === "quiz") {
      const q = lessons[j.ci].quiz[j.qi];
      if (!/^(מה יודפס|What will be printed)/.test(q.q)) return;
      const right = q.options[q.answer];
      const lines = String(r.text).replace(/\n$/, "").split("\n").filter(Boolean);
      const wrongOnes = q.options.filter(function (o, k) { return k !== q.answer; });
      const ok = !r.error ? lines.every(function (l) { return right.indexOf(l) > -1; }) && !wrongOnes.some(function (o) { return lines.every(function (l) { return o.indexOf("`" + l + "`") > -1; }) && o.indexOf("`") === 0 && o.replace(/`[^`]*`/, "").trim() === ""; }) : /שגיאה|error/i.test(right);
      if (!ok) bad.quiz.push(label + ": printed " + JSON.stringify(String(r.text).slice(0, 40)) + " but the marked answer is " + right);
      return;
    }
    const task = lessons[j.ci].tasks[j.ti];
    let outcome;
    if (j.lang === "python") outcome = R.pyOutcome(task, r);
    else {
      let set = r.rows && r.cols ? { columns: r.cols, values: r.rows } : null;
      if (!r.error && !set && /^\s*(select|with)\b/i.test(j.verify || j.code)) set = { columns: [], values: [] };
      outcome = r.error ? { ok: false } : R.sqlOutcome(task, set);
    }
    if (j.kind === "hint" && !outcome.ok) bad.hint.push(label + ": " + (outcome.message || "") + " " + (outcome.output || "").slice(0, 80));
    if (j.kind === "start" && outcome.ok) bad.start.push(label);
  });
  check("every example runs without an error (" + jobs.filter(function (j) { return j.kind === "example"; }).length + " examples)", bad.example.length === 0, bad.example.join("; "));
  check("every task hint solves its task (" + jobs.filter(function (j) { return j.kind === "hint"; }).length + " tasks)", bad.hint.length === 0, bad.hint.join("\n       "));
  check("no untouched starting code passes", bad.start.length === 0, bad.start.join("; "));
  check("every what-is-printed question: the marked answer is what the code prints", bad.quiz.length === 0, bad.quiz.join("\n       "));
}

// ---------- 5. the checkers catch wrong answers ----------
if (results) {
  const py = function (code, task) {
    const r = cp.spawnSync("python3", ["-c", "import sys,json\nns={}\nexec(sys.stdin.readline().strip() and json.loads(sys.stdin.readline()) if False else '', ns)\n"], { encoding: "utf8" });
    return r;
  };
  const t = JSON.stringify({ helper: R.PY_HELPER });
  const mini = cp.spawnSync("python3", ["-c", [
    "import sys, json",
    "d = json.load(sys.stdin)",
    "ns = {}",
    "exec(d['helper'], ns)",
    "print(json.dumps([json.loads(ns['py_check'](c, json.dumps(t))) for c, t in d['cases']]))",
  ].join("\n")], {
    input: JSON.stringify({ helper: R.PY_HELPER, cases: [
      ["def f(a):\n    return a + 1", { fn: "f", tests: [[[1], 2], [[5], 6]] }],
      ["def f(a):\n    a.append(1)\n    return a", { fn: "f", tests: [[[[1]], [1, 1]]], unchanged: true }],
      ["def f(a):\n    while True:\n        pass", { fn: "f", tests: [[[1], 1]] }],
      ["x = 1\nprint(", { expected: "1" }],
      ["print(1)", { expected: "1" }],
      ["def g(a):\n    return a", { fn: "f", tests: [[[1], 1]] }],
      ["def f(a):\n    return True", { fn: "f", tests: [[[1], 1]] }],
    ] }), encoding: "utf8",
  });
  const out = JSON.parse(mini.stdout);
  check("python checker: a correct function passes", out[0].status === "pass");
  check("python checker: a function that changes its input fails with the unchanged rule", out[1].mutated === true);
  check("python checker: a loop that never ends is stopped", out[2].status === "error" && out[2].error.type === "LoopStop");
  check("python checker: a syntax error is reported", out[3].status === "error" && out[3].error.type === "SyntaxError");
  check("python checker: a missing function is reported", out[5].status === "missing");
  check("python checker: True is not the number 1", out[6].status === "fail");
}


// ---------- 6. the practice screen ----------
if (started && typeof vm.runInContext("typeof showPractice", dom.ctx) === "string" && vm.runInContext("typeof showPractice", dom.ctx) === "function") {
  const bank = vm.runInContext("practiceBank()", dom.ctx);
  check("practice bank: " + bank.length + " questions, each with options and a valid answer", bank.length > 100 && bank.every(function (q) { return q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length && !!q.q; }));
  // every code template: made 25 times, run, and checked for enough different wrong answers
  const specs = [];
  for (let i = 0; i < 25; i++) {
    const made = vm.runInContext("GENS.map(function (g) { const s = g.make(); return { lang: g.lang, code: s.code, alts: s.alts, extra: s.extra || [], why: s.why }; })", dom.ctx);
    made.forEach(function (m, gi) { m.gi = gi; specs.push(m); });
  }
  const jobs2 = [];
  specs.forEach(function (s, si) {
    [s.code].concat(s.alts).forEach(function (code, k) { jobs2.push({ si: si, k: k, lang: s.lang, code: code }); });
  });
  const ex = vm.runInContext("(function (code) { const r = execute(code); return r.error ? { error: String(r.error) } : { text: r.text }; })", dom.ctx);
  const PYB = [
    "import sys, json, sqlite3",
    "d = json.load(sys.stdin)",
    "ns = {}",
    "exec(d['helper'], ns)",
    "def run_script(con, code):",
    "    last = None",
    "    buf = ''",
    "    for line in code.splitlines(True):",
    "        buf += line",
    "        if sqlite3.complete_statement(buf):",
    "            cur = con.cursor(); cur.execute(buf)",
    "            if cur.description:",
    "                last = (cur.description, cur.fetchall())",
    "            buf = ''",
    "    return last",
    "out = []",
    "for j in d['jobs']:",
    "    if j['lang'] == 'python':",
    "        r = json.loads(ns['py_demo'](j['code']))",
    "        out.append({'error': r['error'], 'text': r['text']})",
    "    else:",
    "        con = sqlite3.connect(':memory:')",
    "        try:",
    "            con.executescript(d['setup'])",
    "            res = run_script(con, j['code'])",
    "            rows = res[1]",
    "            cols = [x[0] for x in res[0]]",
    "            out.append({'error': None, 'text': '\\n'.join([' | '.join(cols)] + [' | '.join('NULL' if v is None else str(v) for v in row) for row in rows]) if rows else ''})",
    "        except Exception as e:",
    "            out.append({'error': str(e), 'text': ''})",
    "print(json.dumps(out))",
  ].join("\n");
  const setupSql = vm.runInContext("PRACTICE_SQL_SETUP", dom.ctx);
  const res2 = new Array(jobs2.length);
  const rest = [];
  jobs2.forEach(function (j, i) { if (j.lang === "js") res2[i] = ex(j.code); else rest.push(i); });
  const rr = cp.spawnSync("python3", ["-c", PYB], { input: JSON.stringify({ helper: R.PY_HELPER, setup: setupSql, jobs: rest.map(function (i) { return jobs2[i]; }) }), encoding: "utf8", maxBuffer: 50 * 1024 * 1024 });
  let pyOk = rr.status === 0;
  if (pyOk) JSON.parse(rr.stdout).forEach(function (r, n) { res2[rest[n]] = r; });
  check("practice templates: python3 ran the Python and SQL questions", pyOk, (rr.stderr || "").slice(-200));
  if (pyOk) {
    const perturb = vm.runInContext("pPerturb", dom.ctx);
    const problems = [];
    specs.forEach(function (s, si) {
      const mine = jobs2.map(function (j, i) { return j.si === si ? res2[i] : null; }).filter(Boolean);
      const correct = mine[0];
      if (correct.error || !correct.text) { problems.push("template " + s.gi + " (" + s.lang + ") gave no answer: " + String(correct.error || "empty") + " | " + s.code.slice(0, 60)); return; }
      if (s.lang === "sql" && correct.text.split("\n").length > 7) return;
      const wrong = [];
      mine.slice(1).forEach(function (r) { if (!r.error && r.text && r.text !== correct.text && wrong.indexOf(r.text) < 0) wrong.push(r.text); });
      s.extra.forEach(function (e) { if (e !== correct.text && wrong.indexOf(e) < 0) wrong.push(e); });
      perturb(correct.text).forEach(function (p) { if (p !== correct.text && wrong.indexOf(p) < 0) wrong.push(p); });
      if (wrong.length < 3) problems.push("template " + s.gi + " (" + s.lang + ") has only " + wrong.length + " wrong answers: " + correct.text.slice(0, 30));
      mine.slice(1).forEach(function (r) { if (r.error) problems.push("template " + s.gi + " alt error: " + String(r.error).slice(0, 80)); });
    });
    check("practice templates: " + specs.length + " generated questions all have an answer and 3 wrong answers", problems.length === 0, problems.slice(0, 5).join("\n       "));
  }
  // every concept that a unit teaches has at least 3 templates
  const conceptCounts = vm.runInContext("(function () { const n = {}; GENS.forEach(function (g) { const k = g.lang + ':' + g.c; n[k] = (n[k] || 0) + 1; }); const need = []; UNIT_CONCEPTS.forEach(function (u) { u[2].forEach(function (c) { need.push(u[1] + ':' + c); }); }); return need.filter(function (k) { return (n[k] || 0) < 3; }); })()", dom.ctx);
  check("practice templates: " + vm.runInContext("GENS.length", dom.ctx) + " templates, every taught concept has at least 3", conceptCounts.length === 0, conceptCounts.join(", "));
  // the screen itself, on the fake screen
  let shown = "";
  try {
    vm.runInContext("homeOpen = false; showPractice();", dom.ctx);
    shown = "ok";
  } catch (e) { shown = e.message; }
  check("the practice screen opens", shown === "ok", shown);
}

console.log("\n" + pass + " checks passed, " + fail + " failed.");
