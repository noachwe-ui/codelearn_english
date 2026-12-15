// runners.js - runs Python (Pyodide) and SQL (sql.js) inside the app. The engines are files in www/vendor and load the first time a Python or SQL screen opens.
// The Python checking code below is plain Python, kept in one string.
const PY_HELPER = "import sys, io, json, copy\n\nclass _LoopStop(Exception):\n    pass\n\ndef _no_input(*args):\n    raise RuntimeError(\"input() is not supported here\")\n\ndef _py_run(code, limit=300000):\n    out = io.StringIO()\n    old = sys.stdout\n    sys.stdout = out\n    count = [0]\n    def tracer(frame, event, arg):\n        if frame.f_code.co_filename != \"<student>\":\n            return None\n        if event == \"line\":\n            count[0] += 1\n            if count[0] > limit:\n                raise _LoopStop()\n        return tracer\n    ns = {\"__name__\": \"__main__\", \"input\": _no_input}\n    err = None\n    try:\n        compiled = compile(code, \"<student>\", \"exec\")\n        sys.settrace(tracer)\n        try:\n            exec(compiled, ns)\n        finally:\n            sys.settrace(None)\n    except _LoopStop:\n        err = {\"type\": \"LoopStop\", \"msg\": \"\", \"line\": 0}\n    except SyntaxError as e:\n        err = {\"type\": type(e).__name__, \"msg\": e.msg or \"\", \"line\": e.lineno or 0}\n    except BaseException as e:\n        line = 0\n        tb = e.__traceback__\n        while tb is not None:\n            if tb.tb_frame.f_code.co_filename == \"<student>\":\n                line = tb.tb_lineno\n            tb = tb.tb_next\n        err = {\"type\": type(e).__name__, \"msg\": str(e), \"line\": line}\n    finally:\n        sys.stdout = old\n    return out.getvalue(), err, ns, tracer\n\ndef _same(a, b):\n    if isinstance(a, bool) or isinstance(b, bool):\n        return isinstance(a, bool) and isinstance(b, bool) and a == b\n    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):\n        return len(a) == len(b) and all(_same(x, y) for x, y in zip(a, b))\n    if isinstance(a, dict) and isinstance(b, dict):\n        return a.keys() == b.keys() and all(_same(a[k], b[k]) for k in a)\n    if isinstance(a, (int, float)) and isinstance(b, (int, float)):\n        return a == b\n    return type(a) == type(b) and a == b\n\ndef py_demo(code):\n    out, err, ns, tr = _py_run(code)\n    return json.dumps({\"text\": out, \"error\": err})\n\ndef py_check(code, task_json):\n    task = json.loads(task_json)\n    out, err, ns, tracer = _py_run(code)\n    res = {\"status\": \"pass\", \"text\": out, \"error\": err, \"lines\": [], \"passed\": 0, \"total\": 0,\n           \"failed\": [], \"mutated\": False, \"missing\": None}\n    if err:\n        res[\"status\"] = \"error\"\n        return json.dumps(res)\n    if \"tests\" not in task:\n        ok = out.replace(\"\\r\\n\", \"\\n\").strip() == task[\"expected\"]\n        res[\"status\"] = \"pass\" if ok else \"fail\"\n        return json.dumps(res)\n    name = task[\"fn\"]\n    tests = task[\"tests\"]\n    res[\"total\"] = len(tests)\n    if not callable(ns.get(name)):\n        res[\"status\"] = \"missing\"\n        res[\"missing\"] = name\n        return json.dumps(res)\n    fn = ns[name]\n    first_error = None\n    for t in tests:\n        args = copy.deepcopy(t[0])\n        want = t[1]\n        got = None\n        failed_call = False\n        call = name + \"(\" + \", \".join(repr(a) for a in t[0]) + \")\"\n        count = [0]\n        def tr(frame, event, arg):\n            if frame.f_code.co_filename != \"<student>\":\n                return None\n            if event == \"line\":\n                count[0] += 1\n                if count[0] > 300000:\n                    raise _LoopStop()\n            return tr\n        try:\n            sys.settrace(tr)\n            try:\n                got = fn(*args)\n            finally:\n                sys.settrace(None)\n        except _LoopStop:\n            res[\"error\"] = {\"type\": \"LoopStop\", \"msg\": \"\", \"line\": 0}\n            res[\"status\"] = \"error\"\n            return json.dumps(res)\n        except BaseException as e:\n            failed_call = True\n            if first_error is None:\n                first_error = {\"type\": type(e).__name__, \"msg\": str(e), \"line\": 0}\n            got = \"Error: \" + str(e)\n        changed = bool(task.get(\"unchanged\")) and not _same(args, t[0])\n        if changed:\n            res[\"mutated\"] = True\n        ok = (not failed_call) and _same(got, want) and not changed\n        if ok:\n            res[\"passed\"] += 1\n            res[\"lines\"].append(\"\\u2713 \" + call + \" = \" + repr(want))\n        else:\n            res[\"failed\"].append({\"call\": call, \"got\": repr(got), \"none\": got is None and not failed_call})\n            if changed:\n                res[\"lines\"].append(\"\\u2717 \" + call + \" \\u2192 the input was changed\")\n            else:\n                res[\"lines\"].append(\"\\u2717 \" + call + \" \\u2192 expected \" + repr(want) + \", got \" + (got if failed_call else repr(got)))\n    if first_error:\n        res[\"error\"] = first_error\n        res[\"status\"] = \"error\"\n    else:\n        res[\"status\"] = \"pass\" if res[\"passed\"] == res[\"total\"] else \"fail\"\n    return json.dumps(res)\n";

// ----- loading the engines (only when a Python or SQL screen is opened) -----
function loadScriptOnce(src) {
  return new Promise(function (resolve, reject) {
    const s = document.createElement("script");
    s.src = src;
    s.onload = function () { resolve(); };
    s.onerror = function () { reject(new Error("could not load " + src)); };
    document.head.appendChild(s);
  });
}
let pyPromise = null;
let sqlPromise = null;
function getPython() {
  if (!pyPromise) {
    pyPromise = loadScriptOnce("vendor/pyodide/pyodide.js")
      .then(function () { return loadPyodide({ indexURL: "vendor/pyodide/" }); })
      .then(function (py) { py.runPython(PY_HELPER); return py; });
    pyPromise.catch(function () { pyPromise = null; });
  }
  return pyPromise;
}
function getSql() {
  if (!sqlPromise) {
    sqlPromise = loadScriptOnce("vendor/sql/sql-wasm.js")
      .then(function () { return initSqlJs({ locateFile: function (f) { return "vendor/sql/" + f; } }); });
    sqlPromise.catch(function () { sqlPromise = null; });
  }
  return sqlPromise;
}
function getEngine(lang) { return lang === "python" ? getPython() : getSql(); }
function preloadLang(lang) { try { getEngine(lang).catch(function () {}); } catch (e) {} }

const LOADING_TEXT = "Loading the engine. The first time it takes a few seconds.";
const ENGINE_FAIL = "We could not load the engine that runs the code. Check that the app is up to date, and try again.";

// ----- Python: friendly messages -----
function friendlyPyError(e) {
  const at = e.line ? " The error is on line " + e.line + "." : "";
  const msg = String(e.msg || "");
  let m;
  if (e.type === "LoopStop") return LOOP_MESSAGE;
  if (e.type === "NameError") {
    m = msg.match(/name '([^']+)' is not defined/);
    return "The computer does not know `" + (m ? m[1] : "the name") + "`. Check the spelling (capital and small letters matter), and that you gave it a value before using it." + at;
  }
  if (e.type === "IndentationError" || e.type === "TabError") return "There is a problem with the indentation, meaning the spaces at the start of the line. In Python every line inside an `if` or inside a function must be indented by the same amount." + at;
  if (e.type === "SyntaxError") return "There is a mistake in how the code is written. Common causes: a quotation mark or bracket that was not closed, a colon (`:`) missing at the end of an `if` line, or a typo." + at;
  if (e.type === "TypeError") return "You tried to do an operation on values that do not fit each other, for example joining text with a number. Check the types of the values." + at;
  if (e.type === "ZeroDivisionError") return "You divided by `0`, and that is not allowed." + at;
  if (e.type === "IndexError") return "You asked for a position in the list that does not exist. Check the position number." + at;
  if (e.type === "KeyError") return "You asked for a key that is not in the dictionary. Check the spelling." + at;
  if (e.type === "ValueError") return "The value does not fit the operation, for example text that cannot be turned into a number." + at;
  if (e.type === "AttributeError") return "You tried to use an operation that this value does not have. Check the name of the operation." + at;
  return "Something went wrong while running the code. Read the code line by line and check for typos." + at;
}

function pyOutcome(task, r) {
  const text = String(r.text || "").replace(/\n$/, "");
  const all = r.lines.length ? r.lines.join("\n") : text;
  if (r.status === "error") return { ok: false, output: all, message: friendlyPyError(r.error) };
  if (r.status === "missing") return { ok: false, output: "", message: "No function named `" + r.missing + "` was found. Check the spelling, and that you wrote `def` before the name." };
  if (r.mutated) return { ok: false, output: all, message: MUTATION_MESSAGE };
  if (!task.tests) {
    return r.status === "pass"
      ? { ok: true, output: text, message: "Correct! Well done" }
      : { ok: false, output: text, message: "Not yet. Compare what was printed with what you were asked to print, or tap Hint." };
  }
  if (r.status === "pass") return { ok: true, output: all, message: "Correct! All the tests passed" };
  const base = "Passed " + r.passed + " of " + r.total + " tests. The tests that failed are marked with `\u2717`. ";
  const hit = (task.whyFail || []).find(function (w) { return r.failed.some(function (f) { return f.call === w.when; }); });
  if (hit) return { ok: false, output: all, message: base + hit.say };
  if (r.failed.length && r.failed.every(function (f) { return f.none; })) return { ok: false, output: all, message: base + NOTHING_MESSAGE };
  return { ok: false, output: all, message: base + "Look at what the function actually returned." };
}

// ----- SQL: friendly messages, table text, comparison -----
function friendlySqlError(msg) {
  msg = String(msg || "");
  let m = msg.match(/no such table: (\S+)/);
  if (m) return "There is no table named `" + m[1] + "`. Check the spelling of the table name.";
  m = msg.match(/no such column: (\S+)/);
  if (m) return "There is no column named `" + m[1] + "`. Check the spelling, or look again at the column names in the table.";
  if (/incomplete input/.test(msg)) return "The query is not finished. Check that no part is missing, for example `FROM` or a table name.";
  if (/syntax error/.test(msg)) return "There is a mistake in how the query is written. Check the order of the words (`SELECT`, then the columns, then `FROM` and the table name), commas between the columns, and quotation marks that were not closed.";
  return "Something went wrong while running the query. Read it again and check for typos.";
}
function sqlCell(v) { return v === null ? "NULL" : String(v); }
function sqlTable(set) {
  if (!set) return "";
  if (!set.values.length) return "(no rows)";
  const lines = [set.columns.join(" | ")];
  set.values.slice(0, 15).forEach(function (row) { lines.push(row.map(sqlCell).join(" | ")); });
  if (set.values.length > 15) lines.push("... (" + set.values.length + " rows)");
  return lines.join("\n");
}
function sqlSame(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
// Compares the rows of a result with the expected rows. Returns { ok, why }.
function sqlCompare(set, expected, ordered) {
  const rows = set ? set.values : [];
  if (expected.length && rows.length && rows[0].length !== expected[0].length) return { ok: false, why: "cols" };
  if (rows.length !== expected.length) return { ok: false, why: "count" };
  if (sqlSame(rows, expected)) return { ok: true };
  const key = function (r) { return JSON.stringify(r); };
  const a = rows.map(key).sort();
  const b = expected.map(key).sort();
  if (sqlSame(a, b)) return ordered ? { ok: false, why: "order" } : { ok: true };
  return { ok: false, why: "values" };
}
function sqlOutcome(task, set) {
  const out = sqlTable(set);
  if (!set && !(task.expected && task.expected.length === 0)) return { ok: false, output: out, message: "The query did not return a table. To show data you write `SELECT`." };
  const expected = task.expected || [];
  if (task.cols && set && JSON.stringify(set.columns) !== JSON.stringify(task.cols)) return { ok: false, output: out, message: "The column name in the result is different from what was required. Check the alias you wrote after `AS`." };
  const c = sqlCompare(set, expected, !!task.ordered);
  if (c.ok) return { ok: true, output: out, message: "Correct! The query returned the right result" };
  const rows = set ? set.values : [];
  const hit = (task.whyFail || []).find(function (w) { return w.when === c.why; });
  const extra = hit ? " " + hit.say : "";
  if (c.why === "cols") return { ok: false, output: out, message: "The result should have " + expected[0].length + " columns, and you got " + rows[0].length + "." + extra };
  if (c.why === "count") return { ok: false, output: out, message: "The result should have " + expected.length + " rows, and you got " + rows.length + "." + extra };
  if (c.why === "order") return { ok: false, output: out, message: "All the rows are right, but their order is different from what was required." + extra };
  return { ok: false, output: out, message: "The number of rows and columns is right, but some of the values are different. Compare the table you got with what you were asked to show." + extra };
}
// Runs SQL against a fresh database built from setup. Returns { set, error }.
function sqlRunOn(SQLJS, setup, code, verify) {
  const db = new SQLJS.Database();
  try {
    if (setup) db.run(setup);
    let sets = db.exec(code);
    if (verify) sets = db.exec(verify);
    let set = sets.length ? sets[sets.length - 1] : null;
    if (!set && /^\s*(select|with)\b/i.test(verify || code)) set = { columns: [], values: [] };
    return { set: set, error: null };
  } catch (e) {
    return { set: null, error: e };
  } finally {
    db.close();
  }
}

// ----- what the screen calls -----
async function demoLang(lang, code, setup) {
  let eng;
  try { eng = await getEngine(lang); } catch (e) { return { text: "", message: ENGINE_FAIL }; }
  if (lang === "python") {
    eng.globals.set("__code", code);
    const r = JSON.parse(eng.runPython("py_demo(__code)"));
    return { text: String(r.text).replace(/\n$/, ""), message: r.error ? friendlyPyError(r.error) : "" };
  }
  const r = sqlRunOn(eng, setup, code, null);
  if (r.error) return { text: "", message: friendlySqlError(r.error.message) };
  return { text: sqlTable(r.set), message: "" };
}
async function checkLang(task, code, lang, setup) {
  let eng;
  try { eng = await getEngine(lang); } catch (e) { return { ok: false, output: "", message: ENGINE_FAIL }; }
  if (lang === "python") {
    eng.globals.set("__code", code);
    eng.globals.set("__task", JSON.stringify({ expected: task.expected, fn: task.fn, tests: task.tests, unchanged: !!task.unchanged }));
    return pyOutcome(task, JSON.parse(eng.runPython("py_check(__code, __task)")));
  }
  const r = sqlRunOn(eng, task.setup || setup, code, task.verify || null);
  if (r.error) return { ok: false, output: "", message: friendlySqlError(r.error.message) };
  return sqlOutcome(task, r.set);
}

if (typeof module !== "undefined") {
  module.exports = { PY_HELPER: PY_HELPER, friendlyPyError: friendlyPyError, pyOutcome: pyOutcome, friendlySqlError: friendlySqlError, sqlTable: sqlTable, sqlCompare: sqlCompare, sqlOutcome: sqlOutcome, sqlRunOn: sqlRunOn };
}
