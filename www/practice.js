// practice.js - the practice screen: endless multiple-choice questions on the lessons.
// Questions come from: the quiz of every unit, the exam bank, extra banks (PRACTICE_EXTRA),
// and code questions made fresh every time from templates (the app runs the code to find the answer).
// Every template belongs to a concept (print, loops, ...) and every unit to its concepts, so a question never needs more than the unit teaches.

const PRACTICE_EXTRA = []; // extra banks push rows here: { unit: "title start", q, code, options, answer, why }

// PTEXT-BEGIN
const PTEXT = {
  title: "Practice",
  back: "Back to the list",
  sub: "Endless questions about what you learned. Choose a topic, and every time you get a different question.",
  topic: "Topic",
  learned: "What I have learned so far",
  all: "Everything, from all the units",
  genJs: "New code questions: JavaScript",
  genPython: "New code questions: Python",
  genSql: "New code questions: SQL",
  exam: "Questions from the final exam",
  asked: "Questions you answered: ",
  right: "Correct: ",
  submit: "Submit",
  next: "New question",
  loading: "Preparing a question...",
  engine: "Loading the engine. The first time it takes a few seconds.",
  ok: "Correct!",
  bad: "Not correct.",
  correctIs: "The correct output:",
  from: "From: ",
  codeQ: "Code question",
  qPrint: "What will be printed?",
  qQuery: "What will the query show?",
  qWhichCode: "Which code prints the following output?",
  qWhichQuery: "Which query returns the following result?",
  whichWhy: "Only one of the codes gives this output. To check, go over each code line by line, and work out what it prints.",
  whichWhyQuery: "Only one of the queries gives this result. Go over each query, and work out which rows and which columns it returns.",
  empty: "There are no questions on this topic yet. Choose another topic.",
  genFail: "We could not prepare a code question right now. Tap New question to try again.",
  whyPrint: "The code runs from top to bottom, line by line, and every print creates a new line. A line that was turned into a comment does not run.",
  whyVars: "A variable holds a value, and you can give it a new value that is worked out from the old one. The earlier value disappears. Go over the lines in order, and write down the values of the variables after each line.",
  whyArith: "In arithmetic, multiplication and division come before addition and subtraction. First the multiplication is done, and only then do you add. Parentheses change the order.",
  whyConcat: "When you join text with a number, the result is text that is stuck together. Two numbers alone add up to a sum. The order, from left to right, decides what happens in each join.",
  whyDiv: "The `//` sign gives the whole part of a division, and the `%` sign gives the remainder.",
  whyArrays: "Counting in a list or an array starts from `0`, and the length of the list is the number of values in it. The last position is the length minus one.",
  whyArrays2: "The operations `push` and `pop`, or `append` and `remove`, change the list itself, so it helps to write down what is in the list after each operation.",
  whyCond: "The conditions are checked from top to bottom, and only the code of the first condition that is true runs.",
  whyBoundary: "Notice whether the comparison also includes equal. A value that is exactly equal to the limit gets in only with `>=` or `<=`.",
  whyLogic: "`and` or `&&` requires that both conditions are met, `or` or `||` needs only one, and `not` or `!` turns true into false.",
  whyLoops: "In every round you add or print according to the current value. It helps to write down the values of the variables after each round, and to check exactly at which value the loop starts and at which it ends.",
  whyRange: "The function `range` ends before the last number written in it, so that number is not included.",
  whyWhile: "The loop repeats as long as the condition is true, and in every round something changes. The loop ends as soon as the condition is not true.",
  whyFunc: "The function receives values, calculates by the formula and returns the result. First the multiplication is done, and then you add.",
  whyNoReturn: "A function without `return` does not give back a value, so what is actually printed is `undefined` or `None`.",
  whyObj: "An object or a dictionary keeps values by name, and you can change a value or add a new one. It helps to write down what is in the object after each line.",
  whyDict: "In a dictionary every value is kept by a key. Adding a new key makes the number of items bigger, and `len` counts them.",
  whyFstring: "In an `f-string` every variable inside curly brackets is replaced by its value.",
  whyStrings: "Operations on text return new text and do not change the original. Counting positions in text starts from `0`, and spaces count as characters.",
  whyHof: "`map` changes every value, `filter` keeps only the values that pass a test, and `forEach` runs an action on every value. The result is a new list, and the original does not change.",
  whyObjlist: "In a list of objects you write first the position in the list, and then the name of the property. Counting starts from `0`.",
  whyTypes: "Text and a number are different types. A `+` between text and a number joins them, and the function `Number` turns text into a number. `typeof` tells you the type.",
  whyArrays3: "`sort` with a comparison function orders, `reduce` builds up one value from the whole list, and `find` returns the first value that passes the test.",
  whyErrors: "When there is an error inside `try`, the code after it does not run, and the program jumps to `catch`. The lines before the error already ran.",
  whySelect: "After `SELECT` you write which columns to show, and after `FROM` from which table. The order of the columns in the result is the order you wrote.",
  whyWhere: "`WHERE` keeps only the rows that meet the condition. Notice whether the comparison also includes equal, and whether there is `AND` or `OR`.",
  whyOrder: "`ORDER BY` orders the rows, and `DESC` makes the order descending. Then `LIMIT` takes only the first ones.",
  whyAgg: "Summary functions like `COUNT`, `SUM`, `MIN`, `MAX` and `AVG` squeeze many rows into one value. First `WHERE` filters, and only then do you summarize.",
  whyGroup: "`GROUP BY` groups by a column, and `HAVING` keeps only the groups that meet a condition on the summary.",
  whyJoin: "`JOIN` connects rows from two tables by the condition after `ON`. After that you can filter and order as usual.",
  whyModify: "`INSERT` adds a row, `UPDATE` changes rows by `WHERE`, and `DELETE` deletes rows by `WHERE`. The last query shows the state after the change.",
};
// PTEXT-END

// the tables the SQL code questions work on: pets and toys (small), authors and books (two tables)
const PRACTICE_SQL_SETUP = "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1); CREATE TABLE toys (name TEXT, color TEXT, price INTEGER); INSERT INTO toys VALUES ('ball', 'red', 5), ('kite', 'blue', 12), ('robot', 'green', 30), ('puzzle', 'blue', 15); CREATE TABLE authors (id INTEGER, name TEXT, country TEXT); INSERT INTO authors VALUES (1, 'Orwell', 'UK'), (2, 'Tolstoy', 'Russia'), (3, 'Austen', 'UK'), (4, 'Capek', 'Czechia'); CREATE TABLE books (id INTEGER, title TEXT, author_id INTEGER, year INTEGER, pages INTEGER); INSERT INTO books VALUES (1, '1984', 1, 1949, 328), (2, 'Animal Farm', 1, 1945, 112), (3, 'War and Peace', 2, 1869, 1225), (4, 'Emma', 3, 1815, 474), (5, 'Pride and Prejudice', 3, 1813, 432), (6, 'Anna Karenina', 2, 1877, 864);";

const PRACTICE_STATS_KEY = "practice-stats-v1";
const practice = { topic: "learned", seen: {}, recent: [], seenCode: {}, token: 0, cur: null, picked: -1, done: false };

function practiceStats() {
  try { const s = JSON.parse(localStorage.getItem(PRACTICE_STATS_KEY)); if (s && typeof s.asked === "number") return s; } catch (e) {}
  return { asked: 0, right: 0 };
}
function practiceSaveStats(wasRight) {
  const s = practiceStats();
  s.asked++;
  if (wasRight) s.right++;
  try { localStorage.setItem(PRACTICE_STATS_KEY, JSON.stringify(s)); } catch (e) {}
}

function pRand(n) { return Math.floor(Math.random() * n); }
function pRange(a, b) { return a + pRand(b - a + 1); }
function pShuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = pRand(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function pPick(list) { return list[pRand(list.length)]; }
function pL() { return Array.prototype.slice.call(arguments).join("\n"); }
function pWord() { return pPick(["hello", "coding", "phone", "robot", "apple", "banana", "window", "garden", "pencil", "jacket", "planet", "monkey"]); }
function pName() { return pPick(["Dana", "Noa", "Omer", "Maya", "Eli", "Tal", "Yoni", "Lior", "Gal", "Roni"]); }
function pNums(k, lo, hi) {
  const out = [];
  while (out.length < k) { const v = pRange(lo, hi); if (out.indexOf(v) < 0) out.push(v); }
  return out;
}

// ----- which units teach which concepts -----
// [title pattern (Hebrew or English), language, concepts]
const UNIT_CONCEPTS = [
  [/^(Lesson) 1:/, "js", ["print"]], [/^(Lesson) 2:/, "js", ["vars"]], [/^(Lesson) 3:/, "js", ["arith"]],
  [/^(Lesson) 4:/, "js", ["arrays"]], [/^(Lesson) 5:/, "js", ["cond"]], [/^(Lesson) 6:/, "js", ["loops"]],
  [/^(Lesson) 7:/, "js", ["func"]], [/^(Lesson) 8:/, "js", ["obj"]], [/^(Lesson) 9:/, "js", ["strings"]],
  [/^(Lesson) 10:/, "js", ["logic"]], [/^(Lesson) 11:/, "js", ["while"]], [/^(Lesson) 12:/, "js", ["arrays2"]],
  [/^(Lesson) 13:/, "js", ["func"]], [/^(Lesson) 14:/, "js", ["hof"]], [/^(Lesson) 15:/, "js", ["objlist"]],
  [/^(Lesson) 16:/, "js", ["types"]], [/^(Lesson) 17:/, "js", ["arrays3"]], [/^(Lesson) 18:/, "js", ["objlist"]],
  [/^(Lesson) 19:/, "js", ["errors"]],
  [/^(Python) 1:/, "python", ["print"]], [/^(Python) 2:/, "python", ["vars", "arith"]], [/^(Python) 3:/, "python", ["cond", "func"]],
  [/^(Python) 4:/, "python", ["arrays", "arrays2"]], [/^(Python) 5:/, "python", ["loops"]], [/^(Python) 6:/, "python", ["while"]],
  [/^(Python) 7:/, "python", ["strings"]], [/^(Python) 8:/, "python", ["obj"]],
  [/^(Queries) 1:/, "sql", ["select"]], [/^(Queries) 2:/, "sql", ["where"]], [/^(Queries) 3:/, "sql", ["order"]],
  [/^(Queries) 4:/, "sql", ["agg"]], [/^(Queries) 5:/, "sql", ["group"]], [/^(Queries) 6:/, "sql", ["join"]],
  [/^(Queries) 7:/, "sql", ["modify"]],
];
function practiceMap(title) {
  for (let i = 0; i < UNIT_CONCEPTS.length; i++) if (UNIT_CONCEPTS[i][0].test(title)) return { lang: UNIT_CONCEPTS[i][1], concepts: UNIT_CONCEPTS[i][2] };
  return null;
}
function practiceStatusOf(ci) {
  try { return unitStatus(unitStats(ci)); } catch (e) { return "new"; }
}
// What the learner has met so far: for each language, the concepts of every unit up to the furthest one opened.
function practiceLearned() {
  const open = {};
  course.forEach(function (c, ci) {
    const m = practiceMap(c.title);
    if (m && practiceStatusOf(ci) !== "new") open[m.lang] = Math.max(open[m.lang] === undefined ? -1 : open[m.lang], ci);
  });
  const concepts = {};
  const units = {};
  course.forEach(function (c, ci) {
    const m = practiceMap(c.title);
    if (m) {
      if (open[m.lang] !== undefined && ci <= open[m.lang]) { concepts[m.lang] = (concepts[m.lang] || []).concat(m.concepts); units[ci] = true; }
    } else if (!c.exam && practiceStatusOf(ci) !== "new") units[ci] = true;
  });
  if (!Object.keys(concepts).length) concepts.js = ["print", "vars"];
  return { concepts: concepts, units: units };
}
function practiceAllConcepts(lang) {
  const out = {};
  UNIT_CONCEPTS.forEach(function (u) { if (!lang || u[1] === lang) out[u[1]] = (out[u[1]] || []).concat(u[2]); });
  return out;
}

// ----- the question bank -----
function practiceBank() {
  const out = [];
  course.forEach(function (c, ci) {
    if (c.exam) {
      (c.bank || []).forEach(function (q, i) { out.push({ id: "e" + i, ci: ci, topic: "exam", label: q.topic, q: q.q, code: q.code, options: q.options, answer: q.answer, why: q.why }); });
    } else {
      (c.quiz || []).forEach(function (q, i) { out.push({ id: ci + ":" + i, ci: ci, topic: "u:" + ci, label: c.title, q: q.q, code: q.code, options: q.options, answer: q.answer, why: q.why }); });
    }
  });
  PRACTICE_EXTRA.forEach(function (q, i) {
    const ci = course.findIndex(function (c) { return c.title.indexOf(q.unit) === 0; });
    if (ci < 0) return;
    out.push({ id: "x" + i, ci: ci, topic: "u:" + ci, label: course[ci].title, q: q.q, code: q.code, options: q.options, answer: q.answer, why: q.why });
  });
  return out;
}
const P_POSITION_WORDS = /both|all of the|none of the|the above|answers/i;
function practiceFromBank(item) {
  let options = item.options.slice();
  let answer = item.answer;
  if (!options.some(function (o) { return P_POSITION_WORDS.test(o); })) {
    const order = pShuffle(options.map(function (o, i) { return i; }));
    options = order.map(function (i) { return item.options[i]; });
    answer = order.indexOf(item.answer);
  }
  return { id: item.id, label: item.label, q: item.q, code: item.code || "", options: options, answer: answer, why: item.why || "", mono: false };
}

// ----- code questions made fresh each time -----
// Each template: T(language, concept, function () { return { code, alts: [other codes that print something different], extra: [more wrong outputs], why: PTEXT key }; })
const GENS = [];
function T(lang, c, make) { GENS.push({ lang: lang, c: c, make: make }); }
function pCode(lang, code, setup) {
  if (lang === "js") { const r = execute(code); return Promise.resolve(r.error ? null : r.text); }
  return demoLang(lang, code, setup).then(function (r) { return r.message ? null : r.text; });
}
function pPerturb(text) {
  const out = [];
  const re = /-?\d+(\.\d+)?/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const v = Number(m[0]);
    [v + 1, v - 1, v * 2, v + 10].forEach(function (nv) {
      if (nv === v) return;
      out.push(text.slice(0, m.index) + String(nv) + text.slice(m.index + m[0].length));
    });
  }
  const lines = text.split("\n");
  if (lines.length > 1) { out.push(lines.slice(0, -1).join("\n")); out.push(lines.slice().reverse().join("\n")); }
  if (/[a-z]/.test(text)) out.push(text.toUpperCase());
  return pShuffle(out);
}

// ===== JavaScript =====
T("js", "print", function () {
  const a = pWord(), b = pWord(), c = pWord();
  const f = function (m) { return pL('console.log("' + a + '");', m, 'console.log("' + b + '");'); };
  return { code: f('// console.log("' + c + '");'), alts: [f('console.log("' + c + '");'), pL('console.log("' + b + '");', '// console.log("' + c + '");', 'console.log("' + a + '");'), pL('console.log("' + a + '");', 'console.log("' + b + '");', 'console.log("' + c + '");')], why: "whyPrint" };
});
T("js", "print", function () {
  const w = pWord(), n = pRange(2, 9), k = pRange(2, 5);
  const f = function (x) { return pL('console.log("' + w + '", ' + n + ');', 'console.log(' + x + ');'); };
  return { code: f(n + " + " + k), alts: [f(n + " * " + k), f('"' + n + '" + ' + k), f(n + " - " + k)], why: "whyPrint" };
});
T("js", "vars", function () {
  const a = pRange(2, 9), k = pRange(1, 6), m = pRange(2, 4);
  const f = function (l3) { return pL("let a = " + a + ";", "let b = a + " + k + ";", l3, "console.log(a, b);"); };
  return { code: f("a = a * " + m + ";"), alts: [f("b = b * " + m + ";"), f("a = b * " + m + ";"), f("")], why: "whyVars" };
});
T("js", "vars", function () {
  const x = pRange(5, 20), b = pRange(2, 9), c = pRange(1, 4);
  const f = function (s1, s2) { return pL("let x = " + x + ";", "x = x " + s1 + " " + b + ";", "x = x " + s2 + " " + c + ";", "console.log(x);"); };
  return { code: f("+", "-"), alts: [f("-", "+"), f("+", "+"), f("-", "-")], why: "whyVars" };
});
T("js", "arith", function () {
  const a = pRange(2, 9), b = pRange(2, 9), c = pRange(2, 9);
  const head = "let a = " + a + ";\nlet b = " + b + ";\n";
  return { code: head + "console.log(a + b * " + c + ");", alts: [head + "console.log((a + b) * " + c + ");", head + "console.log(a * b + " + c + ");", head + "console.log(a + b + " + c + ");"], why: "whyArith" };
});
T("js", "arith", function () {
  const w = pWord(), a = pRange(2, 9), b = pRange(2, 9), h = w[0];
  const f = function (p) { return pL('console.log("' + w + '" + ' + a + ");", "console.log(" + a + " + " + b + ");", "console.log(" + p + ");"); };
  return { code: f('"' + h + '" + ' + a + " + " + b), alts: [f('"' + h + '" + (' + a + " + " + b + ")"), f(a + " + " + b + ' + "' + h + '"'), f(a + ' + "' + h + '" + ' + b)], why: "whyConcat" };
});
T("js", "arith", function () {
  const a = pRange(10, 50), b = pRange(3, 9);
  const f = function (x, y) { return pL("console.log(" + a + " % " + b + ");", "console.log(Math.floor(" + x + " / " + y + "));"); };
  return { code: f(a, b), alts: [f(b, a), pL("console.log(" + a + " / " + b + ");", "console.log(Math.floor(" + a + " / " + b + "));"), pL("console.log(" + a + " % " + b + ");", "console.log(" + a + " / " + b + ");")], why: "whyArith" };
});
T("js", "arrays", function () {
  const v = [pRange(1, 9), pRange(10, 19), pRange(20, 29), pRange(30, 39)], k = pRange(0, 2);
  const head = "let nums = [" + v.join(", ") + "];\n";
  return { code: head + "console.log(nums[" + k + "]);\nconsole.log(nums.length);", alts: [head + "console.log(nums[" + (k + 1) + "]);\nconsole.log(nums.length);", head + "console.log(nums[" + (k + 1) + "]);\nconsole.log(nums.length - 1);", head + "console.log(nums[nums.length]);\nconsole.log(nums.length);"], why: "whyArrays" };
});
T("js", "arrays", function () {
  const v = pNums(4, 1, 40), k = pRange(0, 2), nv = pRange(41, 60);
  const h = "let list = [" + v.join(", ") + "];\n";
  const f = function (i) { return h + "list[" + i + "] = " + nv + ";\nconsole.log(list.length);\nconsole.log(list[" + k + "]);"; };
  return { code: f(k), alts: [f(k + 1), h + "list[" + k + "] = " + nv + ";\nconsole.log(list.length + 1);\nconsole.log(list[" + k + "]);", h + "list[" + k + "] = " + nv + ";\nconsole.log(list.length);\nconsole.log(list[" + (k + 1) + "]);"], why: "whyArrays" };
});
T("js", "arrays", function () {
  const v = pNums(5, 10, 99);
  const h = "let list = [" + v.join(", ") + "];\n";
  return { code: h + "console.log(list[list.length - 1]);\nconsole.log(list[0]);", alts: [h + "console.log(list[list.length]);\nconsole.log(list[0]);", h + "console.log(list[list.length - 2]);\nconsole.log(list[0]);", h + "console.log(list[list.length - 1]);\nconsole.log(list[1]);"], why: "whyArrays" };
});
T("js", "cond", function () {
  const t = pRange(5, 9) * 10, s = t + pPick([0, 0, -10, 10, 20]);
  const f = function (op1, op2) { return pL("let score = " + s + ";", "if (score " + op1 + " " + (t + 10) + ") {", '  console.log("A");', "} else if (score " + op2 + " " + t + ") {", '  console.log("B");', "} else {", '  console.log("C");', "}"); };
  return { code: f(">=", ">="), alts: [f(">", ">"), f(">", ">="), f(">=", ">")], extra: ["A", "B", "C", "undefined"], why: "whyBoundary" };
});
T("js", "cond", function () {
  const n = pPick([14, 16, 17, 18, 18, 19, 21, 25]);
  const f = function (op) { return pL("let age = " + n + ";", "if (age " + op + " 18) {", '  console.log("adult");', "} else {", '  console.log("minor");', "}"); };
  return { code: f(">="), alts: [f(">"), f("<"), f("<=")], extra: ["adult", "minor", "child", "undefined"], why: "whyBoundary" };
});
T("js", "cond", function () {
  const n = pRange(1, 30);
  const f = function (a, b) { return pL("let n = " + n + ";", "if (n > " + a + ") {", '  console.log("high");', "} else if (n > " + b + ") {", '  console.log("mid");', "} else {", '  console.log("low");', "}"); };
  return { code: f(20, 10), alts: [f(10, 5), f(25, 15), f(15, 5)], extra: ["high", "mid", "low", "undefined"], why: "whyCond" };
});
T("js", "loops", function () {
  const n = pRange(3, 6);
  const f = function (cond, add) { return pL("let total = 0;", "for (let i = 1; " + cond + "; i++) {", "  total += " + add + ";", "}", "console.log(total);"); };
  return { code: f("i <= " + n, "i"), alts: [f("i < " + n, "i"), f("i <= " + (n + 1), "i"), f("i <= " + n, "i * 2")], why: "whyLoops" };
});
T("js", "loops", function () {
  const n = pRange(3, 5), m = pRange(2, 5);
  const f = function (s, c, mm) { return pL("for (let i = " + s + "; i " + c + " " + n + "; i++) {", "  console.log(i * " + mm + ");", "}"); };
  return { code: f(0, "<", m), alts: [f(1, "<", m), f(0, "<=", m), f(1, "<=", m)], why: "whyLoops" };
});
T("js", "loops", function () {
  const n = pRange(10, 20), k = pRange(2, 4);
  const f = function (cmp, lim) { return pL("let count = 0;", "for (let i = 1; i " + cmp + " " + lim + "; i++) {", "  if (i % " + k + " === 0) {", "    count++;", "  }", "}", "console.log(count);"); };
  return { code: f("<=", n), alts: [f("<", n), f("<=", n + k), f("<=", n - k)], why: "whyLoops" };
});
T("js", "loops", function () {
  const n = pRange(3, 6);
  const f = function (s, c) { return pL('let text = "";', "for (let i = " + s + "; i " + c + " " + n + "; i++) {", "  text += i;", "}", "console.log(text);"); };
  return { code: f(1, "<="), alts: [f(0, "<="), f(1, "<"), f(0, "<")], why: "whyLoops" };
});
T("js", "loops", function () {
  const v = pNums(3, 1, 9);
  const list = "[" + v.join(", ") + "]";
  const f = function (init, op) { return pL("let total = " + init + ";", "for (let n of " + list + ") {", "  total " + op + " n;", "}", "console.log(total);"); };
  return { code: f(0, "+="), alts: [f(0, "-="), f(0, "="), f(1, "+=")], why: "whyLoops" };
});
T("js", "func", function () {
  const m = pRange(2, 5), k = pRange(1, 5), a = pRange(2, 6);
  const f = function (body) { return pL("function f(x) {", "  return " + body + ";", "}", "console.log(f(" + a + "));"); };
  return { code: f("x * " + m + " + " + k), alts: [f("x + " + m + " * " + k), f("(x + " + k + ") * " + m), f("x * " + m)], why: "whyFunc" };
});
T("js", "func", function () {
  const n = pName(), m = pName();
  const f = function (a, b, g) { return pL("function greet(name) {", '  return "' + g + '" + name;', "}", 'console.log(greet("' + a + '"));', 'console.log(greet("' + b + '").length);'); };
  return { code: f(n, m, "Hi "), alts: [f(m, n, "Hi "), f(n, m, "Hi, "), pL("function greet(name) {", '  return "Hi " + name;', "}", 'console.log(greet("' + n + '"));', 'console.log(greet("' + m + '"));')], why: "whyFunc" };
});
T("js", "func", function () {
  const a = pRange(2, 9), b = pRange(2, 9), c = pRange(1, 9);
  const h = pL("function area(w, h) {", "  return w * h;", "}");
  return { code: pL(h, "console.log(area(" + a + ", " + b + "));", "console.log(area(" + a + ", " + b + ") + " + c + ");"), alts: [pL(h, "console.log(area(" + a + ", " + b + "));", "console.log(area(" + a + ", " + b + ") * " + c + ");"), pL(h, "console.log(area(" + a + ", " + b + "));", "console.log(area(" + a + " + " + b + ") + " + c + ");"), pL(h, "console.log(area(" + a + ", " + b + "));", "console.log(area(" + a + ", " + b + " + " + c + "));")], why: "whyFunc" };
});
T("js", "func", function () {
  const a = pRange(2, 9), m = pRange(2, 5);
  const f = function (body) { return pL("function f(x) {", "  " + body, "}", "console.log(f(" + a + "));"); };
  return { code: f("x * " + m + ";"), alts: [f("return x * " + m + ";"), f("return x + " + m + ";"), f("return x - " + m + ";")], extra: ["undefined", "null", "NaN"], why: "whyNoReturn" };
});
T("js", "obj", function () {
  const n = pName(), a = pRange(5, 12), k = pRange(1, 4);
  const h = 'let pet = { name: "' + n + '", age: ' + a + " };\n";
  return { code: h + "pet.age = pet.age + " + k + ";\nconsole.log(pet.name, pet.age);", alts: [h + "console.log(pet.name, pet.age);", h + "pet.age = " + k + ";\nconsole.log(pet.name, pet.age);", h + "pet.age = pet.age + " + k + ";\nconsole.log(pet.age, pet.name);"], why: "whyObj" };
});
T("js", "obj", function () {
  const a = pRange(1, 9), b = pRange(10, 19), c = pRange(20, 29);
  const h = "let box = { a: " + a + ", b: " + b + " };\n";
  return { code: h + "box.c = " + c + ';\nconsole.log(box.a + box.c);\nconsole.log(box["b"]);', alts: [h + "box.c = " + c + ';\nconsole.log(box.a + box.b);\nconsole.log(box["b"]);', h + "box.c = " + c + ';\nconsole.log(box.a + box.c);\nconsole.log(box["c"]);', h + 'console.log(box.a + box.c);\nconsole.log(box["b"]);'], why: "whyObj" };
});
T("js", "strings", function () {
  const w = pWord(), L = pRange(1, 3);
  const head = "let word = \"" + w + "\";\n";
  const f = function (m, l) { return head + "console.log(word." + m + "());\nconsole.log(word.length" + l + ");"; };
  return { code: f("toUpperCase", ""), alts: [f("toLowerCase", ""), f("toUpperCase", " + " + L), f("toLowerCase", " - " + L)], why: "whyStrings" };
});
T("js", "strings", function () {
  const w = pPick(["banana", "coding", "window", "garden", "jacket", "planet"]), k = pRange(2, 4), ch = w[pRange(1, w.length - 1)];
  const f = function (a, b) { return pL('let s = "' + w + '";', "console.log(s.slice(0, " + a + "));", 'console.log(s.indexOf("' + ch + '"));', "console.log(s[" + b + "]);"); };
  return { code: f(k, "s.length - 1"), alts: [f(k + 1, "s.length - 1"), f(k, "s.length"), f(k, "0")], why: "whyStrings" };
});
T("js", "strings", function () {
  const w = pWord(), pad = " ".repeat(pRange(1, 3));
  const f = function (t) { return pL('let s = "' + pad + w + pad + '";', "console.log(" + t + ");", "console.log(s.length);"); };
  return { code: f("s.trim().length"), alts: [f("s.length"), f("s.trim().length + 1"), f("s.length - 1")], why: "whyStrings" };
});
T("js", "strings", function () {
  const ws = [pWord(), pWord(), pWord()];
  const f = function (sep, i) { return pL('let words = "' + ws.join(" ") + '".split(" ");', "console.log(words.length);", "console.log(words[" + i + "]);", 'console.log(words.join("' + sep + '"));'); };
  return { code: f("-", 1), alts: [f("-", 2), f("+", 1), f("-", 0)], why: "whyStrings" };
});
T("js", "logic", function () {
  const a = pRange(1, 9), b = pRange(1, 9);
  const f = function (t) { return pL("let a = " + a + ";", "let b = " + b + ";", "console.log(a > 5 && b > 5);", "console.log(a > 5 || b > 5);", "console.log(" + t + ");"); };
  return { code: f("!(a > 5)"), alts: [f("a > 5"), f("!(b > 5)"), f("a > 5 && !(b > 5)")], why: "whyLogic" };
});
T("js", "logic", function () {
  const age = pRange(10, 70), m = pPick([true, false]);
  const f = function (c) { return pL("let age = " + age + ";", "let member = " + m + ";", "if (" + c + ") {", '  console.log("discount");', "} else {", '  console.log("full price");', "}"); };
  return { code: f("age < 18 || member"), alts: [f("age < 18 && member"), f("age >= 18 && !member"), f("age < 18 && !member")], extra: ["discount", "full price", "free", "undefined"], why: "whyLogic" };
});
T("js", "while", function () {
  const n = pRange(5, 60);
  const f = function (c) { return pL("let n = " + n + ";", "let steps = 0;", "while (" + c + ") {", "  n = Math.floor(n / 2);", "  steps++;", "}", "console.log(steps);"); };
  return { code: f("n > 1"), alts: [f("n > 0"), f("n > 2"), f("n > 3")], why: "whyWhile" };
});
T("js", "while", function () {
  const lim = pRange(20, 100);
  const f = function (s, m) { return pL("let x = " + s + ";", "while (x < " + lim + ") {", "  x *= " + m + ";", "}", "console.log(x);"); };
  return { code: f(1, 2), alts: [f(1, 3), f(2, 2), f(1, 5)], why: "whyWhile" };
});
T("js", "while", function () {
  const n = pRange(3, 6);
  const f = function (c, d) { return pL("let i = " + n + ";", "while (i " + c + " 0) {", "  console.log(i);", "  i -= " + d + ";", "}"); };
  return { code: f(">", 1), alts: [f(">=", 1), f(">", 2), f(">=", 2)], why: "whyWhile" };
});
T("js", "arrays2", function () {
  const v = pNums(3, 1, 30), d = pRange(31, 50);
  const h = "let list = [" + v.join(", ") + "];\n";
  return { code: h + "list.push(" + d + ");\nlist.pop();\nlist.pop();\nconsole.log(list);\nconsole.log(list.length);", alts: [h + "list.push(" + d + ");\nlist.pop();\nconsole.log(list);\nconsole.log(list.length);", h + "list.push(" + d + ");\nlist.pop();\nlist.pop();\nlist.pop();\nconsole.log(list);\nconsole.log(list.length);", h + "list.push(" + d + ");\nconsole.log(list);\nconsole.log(list.length);"], why: "whyArrays2" };
});
T("js", "arrays2", function () {
  const v = pNums(4, 1, 30), k = pPick(v), miss = pRange(31, 40);
  const h = "let list = [" + v.join(", ") + "];\n";
  const f = function (a, b) { return h + "console.log(list.includes(" + a + "));\nconsole.log(list.indexOf(" + b + "));"; };
  return { code: f(k, k), alts: [f(miss, k), f(k, miss), f(miss, miss)], why: "whyArrays2" };
});
T("js", "arrays2", function () {
  const v = pNums(5, 1, 9);
  const h = "let list = [" + v.join(", ") + "];\n";
  return { code: h + 'console.log(list.slice(1, 3));\nconsole.log(list.join("-"));', alts: [h + 'console.log(list.slice(1, 4));\nconsole.log(list.join("-"));', h + 'console.log(list.slice(0, 3));\nconsole.log(list.join("-"));', h + 'console.log(list.slice(1, 3));\nconsole.log(list.join(""));'], why: "whyArrays2" };
});
T("js", "hof", function () {
  const v = pNums(3, 1, 9), m = pRange(2, 5);
  const h = "let nums = [" + v.join(", ") + "];\n";
  return { code: h + "let r = nums.map(n => n * " + m + ");\nconsole.log(r);\nconsole.log(nums);", alts: [h + "let r = nums.map(n => n + " + m + ");\nconsole.log(r);\nconsole.log(nums);", h + "let r = nums.map(n => n * " + m + ");\nconsole.log(r);\nconsole.log(r);", h + "let r = nums.map(n => n * " + m + ");\nconsole.log(nums);\nconsole.log(r);"], why: "whyHof" };
});
T("js", "hof", function () {
  const v = pNums(6, 1, 30), t = pRange(8, 22);
  const f = function (op) { return "let nums = [" + v.join(", ") + "];\nconsole.log(nums.filter(n => n " + op + " " + t + "));"; };
  return { code: f(">"), alts: [f("<"), f(">="), f("<=")], extra: ["[]"], why: "whyHof" };
});
T("js", "hof", function () {
  const v = pNums(3, 1, 9), k = pRange(1, 5);
  const f = function (e) { return "[" + v.join(", ") + "].forEach(n => console.log(" + e + "));"; };
  return { code: f("n + " + k), alts: [f("n * " + k), f("n - " + k), f("n")], why: "whyHof" };
});
T("js", "objlist", function () {
  const a = pName(), b = pName(), x = pRange(8, 14), y = pRange(8, 14);
  const h = 'let people = [\n  { name: "' + a + '", age: ' + x + ' },\n  { name: "' + b + '", age: ' + y + " }\n];\n";
  const f = function (i, j) { return h + "console.log(people[" + i + "].name);\nconsole.log(people.length);\nconsole.log(people[" + j + "].age + people[1].age);"; };
  return { code: f(1, 0), alts: [f(0, 0), f(1, 1), h + "console.log(people[1].age);\nconsole.log(people.length);\nconsole.log(people[0].age + people[1].age);"], why: "whyObjlist" };
});
T("js", "objlist", function () {
  const v = pNums(3, 10, 40);
  const h = "let items = [\n" + v.map(function (x, i) { return "  { id: " + (i + 1) + ", price: " + x + " }"; }).join(",\n") + "\n];\n";
  const f = function (line, out) { return h + "let total = 0;\nfor (let item of items) {\n  " + line + "\n}\nconsole.log(" + out + ");"; };
  return { code: f("total += item.price;", "total"), alts: [f("total += item.id;", "total"), f("total = item.price;", "total"), f("total += item.price;", "total / items.length")], why: "whyObjlist" };
});
T("js", "types", function () {
  const a = pRange(2, 9), b = pRange(2, 9);
  const l1 = 'console.log(Number("' + a + '") + ' + b + ");", l2 = 'console.log("' + a + '" + ' + b + ");";
  return { code: pL(l1, l2, 'console.log(typeof "' + a + '");'), alts: [pL(l1, l2, "console.log(typeof " + a + ");"), pL(l2, l1, 'console.log(typeof "' + a + '");'), pL('console.log(Number("' + a + '") + "' + b + '");', l2, 'console.log(typeof "' + a + '");')], why: "whyTypes" };
});
T("js", "types", function () {
  const a = pRange(10, 50), b = pRange(2, 9);
  const f = function (x, y, z) { return pL('let a = "' + a + '";', "let b = " + b + ";", "console.log(" + x + ");", "console.log(" + y + ");", "console.log(" + z + ");"); };
  return { code: f("a + b", "a * b", "Number(a) + b"), alts: [f("Number(a) + b", "a * b", "a + b"), f("a + b", "a - b", "a + b"), f("a * b", "a + b", "Number(a) + b")], why: "whyTypes" };
});
T("js", "arrays3", function () {
  const v = pNums(5, 1, 60);
  const h = "let nums = [" + v.join(", ") + "];\n";
  return { code: h + "nums.sort((a, b) => a - b);\nconsole.log(nums);", alts: [h + "nums.sort((a, b) => b - a);\nconsole.log(nums);", h + "nums.sort();\nconsole.log(nums);", h + "console.log(nums);"], why: "whyArrays3" };
});
T("js", "arrays3", function () {
  const v = pNums(4, 1, 20), s = pRange(1, 10);
  const f = function (body, init) { return "let nums = [" + v.join(", ") + "];\nconsole.log(nums.reduce((sum, n) => " + body + ", " + init + "));"; };
  return { code: f("sum + n", s), alts: [f("sum + n", 0), f("sum * n", 1), f("sum + n * 2", s)], why: "whyArrays3" };
});
T("js", "arrays3", function () {
  const v = pNums(6, 1, 40), t = pRange(10, 30);
  const f = function (m, op) { return "let nums = [" + v.join(", ") + "];\nconsole.log(nums." + m + "(n => n " + op + " " + t + "));"; };
  return { code: f("find", ">"), alts: [f("find", "<"), f("filter", ">"), f("findIndex", ">")], extra: ["undefined", "-1"], why: "whyArrays3" };
});
T("js", "errors", function () {
  const a = pWord(), b = pWord(), c = pWord(), d = pWord();
  const f = function (line) { return pL("try {", '  console.log("' + a + '");', line, '  console.log("' + b + '");', "} catch (e) {", '  console.log("' + c + '");', "}", 'console.log("' + d + '");'); };
  return { code: f('  JSON.parse("{bad");'), alts: [f('  JSON.parse("{}");'), pL('console.log("' + a + '");', 'console.log("' + b + '");', 'console.log("' + d + '");'), pL("try {", '  console.log("' + a + '");', '  JSON.parse("{bad");', "} catch (e) {", '  console.log("' + c + '");', "}")], why: "whyErrors" };
});
T("js", "errors", function () {
  const n = pRange(2, 9);
  const f = function (x) { return pL("function check(n) {", "  if (n < 0) {", '    throw new Error("bad");', "  }", "  return n * 2;", "}", "try {", "  console.log(check(" + x + "));", "} catch (e) {", '  console.log("error");', "}"); };
  return { code: f(-n), alts: [f(n), f(0), f(n + 1)], extra: ["error", "undefined"], why: "whyErrors" };
});

// ===== Python =====
T("python", "print", function () {
  const a = pWord(), b = pWord(), c = pWord();
  const f = function (m) { return pL('print("' + a + '")', m, 'print("' + b + '")'); };
  return { code: f('# print("' + c + '")'), alts: [f('print("' + c + '")'), pL('print("' + b + '")', '# print("' + c + '")', 'print("' + a + '")'), pL('print("' + a + '")', 'print("' + b + '")', 'print("' + c + '")')], why: "whyPrint" };
});
T("python", "print", function () {
  const w = pWord(), n = pRange(2, 9), k = pRange(2, 5);
  const f = function (x) { return pL('print("' + w + '", ' + n + ")", "print(" + x + ")"); };
  return { code: f(n + " + " + k), alts: [f(n + " * " + k), f('"' + n + '" + "' + k + '"'), f(n + " - " + k)], why: "whyPrint" };
});
T("python", "vars", function () {
  const x = pRange(5, 20), b = pRange(2, 9), c = pRange(2, 4);
  const f = function (s1, s2) { return pL("x = " + x, "x = x " + s1 + " " + b, "x = x " + s2 + " " + c, "print(x)"); };
  return { code: f("+", "*"), alts: [f("*", "+"), f("-", "*"), f("+", "-")], why: "whyVars" };
});
T("python", "vars", function () {
  const n = pName(), a = pRange(8, 15), k = pRange(1, 4);
  const f = function (e) { return pL('name = "' + n + '"', "age = " + a, "age = age + " + k, "print(" + e + ")"); };
  return { code: f('f"{name} is {age}"'), alts: [f('f"{name} is {age - ' + k + '}"'), f('"name is age"'), f('name + " is " + str(age + ' + k + ")")], why: "whyFstring" };
});
T("python", "arith", function () {
  const a = pRange(15, 49), b = pRange(3, 9);
  const head = "a = " + a + "\nb = " + b + "\n";
  return { code: head + "print(a // b)\nprint(a % b)", alts: [head + "print(a / b)\nprint(a % b)", head + "print(a % b)\nprint(a // b)", head + "print(a // b)\nprint(a // b)"], why: "whyDiv" };
});
T("python", "arith", function () {
  const n = pRange(2, 6);
  const f = function (a, b) { return pL("print(" + a + ")", "print(" + b + ")"); };
  return { code: f("2 ** " + n, n + " ** 2"), alts: [f("2 * " + n, n + " * 2"), f(n + " ** 2", "2 ** " + n), f("2 ** " + n, n + " * " + n + " + 1")], why: "whyArith" };
});
T("python", "arith", function () {
  const w = pWord(), a = pRange(2, 9), b = pRange(2, 9);
  const f = function (x, y) { return pL('print("' + w + '" + str(' + a + "))", "print(" + x + ")", "print(" + y + ")"); };
  return { code: f(a + " + " + b, '"' + a + '" + "' + b + '"'), alts: [f(a + " * " + b, '"' + a + '" + "' + b + '"'), f(a + " + " + b, '"' + a + '" * 2'), f('"' + a + '" + "' + b + '"', a + " + " + b)], why: "whyConcat" };
});
T("python", "cond", function () {
  const n = pRange(3, 30);
  const f = function (x, y) { return pL("n = " + n, "if n > " + x + ":", '    print("big")', "elif n > " + y + ":", '    print("medium")', "else:", '    print("small")'); };
  return { code: f(20, 10), alts: [f(10, 5), f(25, 15), f(15, 5)], extra: ["big", "medium", "small", "None"], why: "whyCond" };
});
T("python", "cond", function () {
  const n = pPick([14, 16, 17, 18, 18, 19, 21, 25]);
  const f = function (op) { return pL("age = " + n, "if age " + op + " 18:", '    print("adult")', "else:", '    print("minor")'); };
  return { code: f(">="), alts: [f(">"), f("<"), f("<=")], extra: ["adult", "minor", "child", "None"], why: "whyBoundary" };
});
T("python", "cond", function () {
  const a = pRange(1, 9), b = pRange(1, 9);
  const f = function (t) { return pL("a = " + a, "b = " + b, "print(a > 5 and b > 5)", "print(a > 5 or b > 5)", "print(" + t + ")"); };
  return { code: f("not a > 5"), alts: [f("a > 5"), f("not b > 5"), f("a > 5 and not b > 5")], why: "whyLogic" };
});
T("python", "func", function () {
  const m = pRange(2, 5), k = pRange(1, 5), a = pRange(2, 6);
  const f = function (body) { return pL("def f(x):", "    return " + body, "print(f(" + a + "))"); };
  return { code: f("x * " + m + " + " + k), alts: [f("x + " + m + " * " + k), f("(x + " + k + ") * " + m), f("x * " + m)], why: "whyFunc" };
});
T("python", "func", function () {
  const a = pRange(2, 9), b = pRange(2, 9), c = pRange(1, 9);
  const h = pL("def area(w, h):", "    return w * h", "");
  return { code: pL(h, "print(area(" + a + ", " + b + "))", "print(area(" + a + ", " + b + ") + " + c + ")"), alts: [pL(h, "print(area(" + a + ", " + b + "))", "print(area(" + a + ", " + b + ") * " + c + ")"), pL(h, "print(area(" + a + ", " + b + "))", "print(area(" + a + ", " + b + " + " + c + "))"), pL(h, "print(area(" + a + ", " + b + ") + " + c + ")", "print(area(" + a + ", " + b + "))")], why: "whyFunc" };
});
T("python", "func", function () {
  const a = pRange(2, 9), m = pRange(2, 5);
  const f = function (body) { return pL("def f(x):", "    " + body, "print(f(" + a + "))"); };
  return { code: f("x * " + m), alts: [f("return x * " + m), f("return x + " + m), f("return x - " + m)], extra: ["None", "0", "error"], why: "whyNoReturn" };
});
T("python", "func", function () {
  const n = pRange(1, 30);
  const f = function (op) { return pL("def kind(n):", "    if n % 2 == " + op + ":", '        return "even"', '    return "odd"', "print(kind(" + n + "))", "print(kind(" + (n + 1) + "))"); };
  return { code: f("0"), alts: [f("1"), pL("def kind(n):", "    if n % 3 == 0:", '        return "even"', '    return "odd"', "print(kind(" + n + "))", "print(kind(" + (n + 1) + "))"), pL("def kind(n):", "    if n % 2 == 0:", '        return "even"', '    return "odd"', "print(kind(" + n + "))", "print(kind(" + n + "))")], extra: ["even", "odd", "None"], why: "whyFunc" };
});
T("python", "arrays", function () {
  const v = pNums(5, 1, 49);
  const head = "items = [" + v.join(", ") + "]\n";
  return { code: head + "print(items[-1])\nprint(items[1])\nprint(len(items))", alts: [head + "print(items[0])\nprint(items[1])\nprint(len(items))", head + "print(items[-1])\nprint(items[2])\nprint(len(items))", head + "print(items[-1])\nprint(items[1])\nprint(len(items) - 1)"], why: "whyArrays" };
});
T("python", "arrays", function () {
  const v = pNums(4, 1, 40), k = pRange(0, 2), nv = pRange(41, 60);
  const h = "items = [" + v.join(", ") + "]\n";
  const f = function (i) { return h + "items[" + i + "] = " + nv + "\nprint(len(items))\nprint(items[" + k + "])"; };
  return { code: f(k), alts: [f(k + 1), h + "items[" + k + "] = " + nv + "\nprint(len(items) + 1)\nprint(items[" + k + "])", h + "items[" + k + "] = " + nv + "\nprint(len(items))\nprint(items[" + (k + 1) + "])"], why: "whyArrays" };
});
T("python", "arrays2", function () {
  const v = pNums(3, 1, 30), d = pRange(31, 50);
  const h = "items = [" + v.join(", ") + "]\n";
  return { code: h + "items.append(" + d + ")\nitems.remove(" + v[0] + ")\nprint(items)\nprint(len(items))", alts: [h + "items.append(" + d + ")\nprint(items)\nprint(len(items))", h + "items.remove(" + v[0] + ")\nprint(items)\nprint(len(items))", h + "items.append(" + d + ")\nitems.remove(" + v[1] + ")\nprint(items)\nprint(len(items))"], why: "whyArrays2" };
});
T("python", "arrays2", function () {
  const v = pNums(4, 1, 30), k = pPick(v), miss = pRange(31, 40);
  const h = "items = [" + v.join(", ") + "]\n";
  const f = function (a, b) { return h + "print(" + a + " in items)\nprint(" + b + " in items)\nprint(items[-1])"; };
  return { code: f(k, miss), alts: [f(miss, k), f(k, k), f(miss, miss)], why: "whyArrays2" };
});
T("python", "loops", function () {
  const n = pRange(4, 8);
  const f = function (r) { return pL("total = 0", "for i in range(" + r + "):", "    total += i", "print(total)"); };
  return { code: f("1, " + n), alts: [f("1, " + (n + 1)), f(String(n)), f("0, " + (n + 1))], why: "whyRange" };
});
T("python", "loops", function () {
  const n = pRange(3, 5), m = pRange(2, 5);
  const f = function (r, mm) { return pL("for i in range(" + r + "):", "    print(i * " + mm + ")"); };
  return { code: f(String(n), m), alts: [f("1, " + n, m), f(String(n + 1), m), f("1, " + (n + 1), m)], why: "whyRange" };
});
T("python", "loops", function () {
  const n = pRange(10, 20), k = pRange(2, 4);
  const f = function (lim) { return pL("count = 0", "for i in range(1, " + lim + "):", "    if i % " + k + " == 0:", "        count += 1", "print(count)"); };
  return { code: f(n + 1), alts: [f(n), f(n + 1 + k), f(n + 1 - k)], why: "whyRange" };
});
T("python", "loops", function () {
  const w = pPick(["robot", "planet", "garden", "monkey"]);
  const f = function (e) { return pL('text = ""', 'for ch in "' + w + '":', "    text = " + e, "print(text)"); };
  return { code: f("ch + text"), alts: [f("text + ch"), f("ch"), f('text + ch + "-"')], why: "whyLoops" };
});
T("python", "loops", function () {
  const v = pNums(3, 1, 9);
  const f = function (init, op) { return pL("total = " + init, "for n in [" + v.join(", ") + "]:", "    total " + op + " n", "print(total)"); };
  return { code: f(0, "+="), alts: [f(0, "-="), f(0, "="), f(1, "+=")], why: "whyLoops" };
});
T("python", "while", function () {
  const n = pRange(5, 60);
  const f = function (c) { return pL("n = " + n, "steps = 0", "while " + c + ":", "    n = n // 2", "    steps += 1", "print(steps)"); };
  return { code: f("n > 1"), alts: [f("n > 0"), f("n > 2"), f("n > 3")], why: "whyWhile" };
});
T("python", "while", function () {
  const lim = pRange(20, 100);
  const f = function (s, m) { return pL("x = " + s, "while x < " + lim + ":", "    x *= " + m, "print(x)"); };
  return { code: f(1, 2), alts: [f(1, 3), f(2, 2), f(1, 5)], why: "whyWhile" };
});
T("python", "while", function () {
  const n = pRange(3, 6);
  const f = function (c, d) { return pL("i = " + n, "while i " + c + " 0:", "    print(i)", "    i -= " + d); };
  return { code: f(">", 1), alts: [f(">=", 1), f(">", 2), f(">=", 2)], why: "whyWhile" };
});
T("python", "strings", function () {
  const w = pWord();
  const f = function (i, m) { return pL('word = "' + w + '"', "print(word." + m + "())", "print(word[" + i + "])", "print(len(word))"); };
  return { code: f(0, "upper"), alts: [f(-1, "upper"), f(0, "lower"), f(1, "upper")], why: "whyStrings" };
});
T("python", "strings", function () {
  const ws = [pWord(), pWord(), pWord()];
  const f = function (m) { return pL('s = "' + ws.join(" ") + '"', "print(s.split())", "print(len(s.split()))", "print(" + m + ")"); };
  return { code: f("len(s)"), alts: [f("len(s) - 1"), f("len(s.split())"), f("s.count(\" \")")], why: "whyStrings" };
});
T("python", "strings", function () {
  const w = pWord(), c = w[pRange(0, w.length - 1)], r = pPick(["x", "z", "q"]);
  const f = function (m) { return pL('s = "' + w + '"', 'print(s.replace("' + c + '", "' + r + '"))', "print(s." + m + "())"); };
  return { code: f("upper"), alts: [f("lower"), pL('s = "' + w + '"', "print(s)", "print(s.upper())"), pL('s = "' + w + '"', 'print(s.replace("' + r + '", "' + c + '"))', "print(s.upper())")], why: "whyStrings" };
});
T("python", "strings", function () {
  const w = pPick(["banana", "coding", "garden", "jacket", "planet"]), ch = w[pRange(0, w.length - 1)];
  const f = function (c, init) { return pL("count = " + init, 'for ch in "' + w + '":', '    if ch == "' + c + '":', "        count += 1", "print(count)"); };
  const other = pPick("xyzq".split(""));
  return { code: f(ch, 0), alts: [f(other, 0), f(ch, 1), f(ch, 2)], why: "whyStrings" };
});
T("python", "obj", function () {
  const x = pRange(1, 9), y = pRange(10, 19), z = pRange(20, 29);
  const head = 'd = {"a": ' + x + ', "b": ' + y + "}\n";
  return { code: head + 'd["c"] = ' + z + '\nprint(len(d))\nprint(d["b"])', alts: [head + 'print(len(d))\nprint(d["b"])', head + 'd["c"] = ' + z + '\nprint(len(d))\nprint(d["a"])', head + 'd["c"] = ' + z + '\nprint(len(d))\nprint(d["c"])'], why: "whyDict" };
});
T("python", "obj", function () {
  const x = pRange(1, 9), y = pRange(10, 19);
  const f = function (k, dflt) { return pL('d = {"a": ' + x + ', "b": ' + y + "}", 'print(d.get("' + k + '", ' + dflt + "))", 'print(d.get("z", ' + dflt + "))"); };
  return { code: f("a", 0), alts: [f("b", 0), f("a", 1), f("z", 0)], why: "whyDict" };
});
T("python", "obj", function () {
  const v = pNums(3, 1, 20), ks = ["x", "y", "z"];
  const d = "{" + ks.map(function (k, i) { return '"' + k + '": ' + v[i]; }).join(", ") + "}";
  const f = function (op, init) { return pL("prices = " + d, "total = " + init, "for v in prices.values():", "    total " + op + " v", "print(total)"); };
  return { code: f("+=", 0), alts: [f("-=", 0), f("+=", 1), f("=", 0)], why: "whyDict" };
});
T("python", "obj", function () {
  const w = pPick(["abca", "baab", "cabc", "bbca"]);
  const f = function (dflt) { return pL("counts = {}", 'for ch in "' + w + '":', "    counts[ch] = counts.get(ch, " + dflt + ") + 1", "print(counts)"); };
  return { code: f(0), alts: [f(1), f(2), pL("counts = {}", 'for ch in "' + w + '":', "    counts[ch] = 1", "print(counts)")], why: "whyDict" };
});

// ===== SQL =====
T("sql", "select", function () {
  const cols = ["name", "color", "price"], pair = pShuffle(cols).slice(0, 2), rest = cols.filter(function (c) { return pair.indexOf(c) < 0; });
  const f = function (c) { return "SELECT " + c.join(", ") + " FROM toys;"; };
  return { code: f(pair), alts: [f(pair.slice().reverse()), f([pair[0], rest[0]]), f(["*"])], why: "whySelect" };
});
T("sql", "select", function () {
  const cols = ["name", "color", "price"], c = pPick(cols), others = cols.filter(function (x) { return x !== c; });
  const f = function (x) { return "SELECT " + x + " FROM toys;"; };
  return { code: f(c), alts: [f(others[0]), f(others[1]), f(c + ", " + others[0])], why: "whySelect" };
});
T("sql", "where", function () {
  const n = pRange(2, 6);
  const f = function (op) { return pL("SELECT name FROM pets", "WHERE age " + op + " " + n + ";"); };
  return { code: f(">"), alts: [f(">="), f("<"), f("=")], why: "whyWhere" };
});
T("sql", "where", function () {
  const t = pPick(["cat", "dog"]), w = t === "cat" ? pPick([4, 5, 10]) : pPick([7, 10, 20]);
  const f = function (op, type) { return pL("SELECT name FROM pets", "WHERE type = '" + type + "' AND weight " + op + " " + w + ";"); };
  return { code: f("<", t), alts: [f(">", t), f("<", t === "cat" ? "dog" : "cat"), f("<=", t)], why: "whyWhere" };
});
T("sql", "where", function () {
  const c = pPick(["blue", "red", "green"]), p = pPick([10, 13, 20]);
  const f = function (op) { return pL("SELECT name FROM toys", "WHERE color = '" + c + "' " + op + " price < " + p + ";"); };
  return { code: f("OR"), alts: [f("AND"), pL("SELECT name FROM toys", "WHERE color = '" + c + "' OR price > " + p + ";"), pL("SELECT name FROM toys", "WHERE color <> '" + c + "' AND price < " + p + ";")], why: "whyWhere" };
});
T("sql", "order", function () {
  const k = pRange(2, 3);
  const f = function (dir, lim) { return pL("SELECT name, age FROM pets", "ORDER BY age " + dir, "LIMIT " + lim + ";"); };
  return { code: f("DESC", k), alts: [f("ASC", k), f("DESC", k + 1), f("ASC", k + 1)], why: "whyOrder" };
});
T("sql", "order", function () {
  const k = pRange(1, 3);
  const f = function (a, d, lim) { return pL("SELECT name AS " + a + " FROM toys", "ORDER BY price " + d, "LIMIT " + lim + ";"); };
  return { code: f("toy", "DESC", k), alts: [f("toy", "ASC", k), f("item", "DESC", k), f("toy", "DESC", k + 1)], why: "whyOrder" };
});
T("sql", "order", function () {
  const col = pPick(["type", "color"]), tbl = col === "type" ? "pets" : "toys";
  const f = function (d, t) { return pL("SELECT DISTINCT " + col + " FROM " + tbl, "ORDER BY " + col + " " + d + ";").replace("FROM " + tbl, "FROM " + t); };
  return { code: f("ASC", tbl), alts: [f("DESC", tbl), "SELECT " + col + " FROM " + tbl + "\nORDER BY " + col + ";", "SELECT DISTINCT " + col + " FROM " + tbl + ";"], why: "whyOrder" };
});
T("sql", "agg", function () {
  const t = pPick(["dog", "cat"]), fn = pPick(["SUM", "MAX", "MIN", "COUNT"]);
  const others = ["SUM", "MAX", "MIN", "COUNT", "AVG"].filter(function (x) { return x !== fn; });
  const f = function (x) { return pL("SELECT " + x + "(weight) FROM pets", "WHERE type = '" + t + "';"); };
  return { code: f(fn), alts: [f(others[0]), f(others[1]), f(others[2])], why: "whyAgg" };
});
T("sql", "agg", function () {
  const n = pRange(1, 5);
  const f = function (op) { return pL("SELECT COUNT(*), MAX(age) FROM pets", "WHERE age " + op + " " + n + ";"); };
  return { code: f(">"), alts: [f(">="), f("<"), f("<=")], why: "whyAgg" };
});
T("sql", "agg", function () {
  const c = pPick(["blue", "red"]);
  const f = function (e) { return pL("SELECT " + e + " FROM toys", "WHERE color <> '" + c + "';"); };
  return { code: f("ROUND(AVG(price), 1)"), alts: [f("SUM(price)"), f("COUNT(*)"), f("MAX(price)")], why: "whyAgg" };
});
T("sql", "group", function () {
  const fn = pPick(["SUM", "MAX", "MIN"]), col = pPick(["age", "weight"]);
  const others = ["SUM", "MAX", "MIN", "COUNT"].filter(function (x) { return x !== fn; });
  const f = function (a, c) { return pL("SELECT type, " + a + "(" + c + ") FROM pets", "GROUP BY type;"); };
  return { code: f(fn, col), alts: [f(others[0], col), f(others[1], col), f(fn, col === "age" ? "weight" : "age")], why: "whyGroup" };
});
T("sql", "group", function () {
  const k = pRange(1, 2);
  const f = function (having) { return pL("SELECT type, COUNT(*) FROM pets", "GROUP BY type" + having + ";"); };
  return { code: f("\nHAVING COUNT(*) > " + k), alts: [f(""), f("\nHAVING COUNT(*) >= " + k), f("\nHAVING COUNT(*) > " + (k + 1))], why: "whyGroup" };
});
T("sql", "join", function () {
  const c = pPick(["UK", "Russia"]);
  const f = function (cond, sel) { return pL("SELECT " + sel + " FROM books b", "JOIN authors a ON b.author_id = a.id", "WHERE " + cond + ";"); };
  return { code: f("a.country = '" + c + "'", "b.title"), alts: [f("a.country <> '" + c + "'", "b.title"), f("a.country = '" + c + "'", "a.name"), f("b.pages > 400", "b.title")], why: "whyJoin" };
});
T("sql", "join", function () {
  const all = ["SUM(b.pages)", "MAX(b.year)", "MIN(b.year)", "MAX(b.pages)"], fn = pPick(all);
  const f = function (x) { return pL("SELECT a.name, " + x + " FROM authors a", "JOIN books b ON b.author_id = a.id", "GROUP BY a.name;"); };
  return { code: f(fn), alts: all.filter(function (z) { return z !== fn; }).map(f), why: "whyJoin" };
});
T("sql", "modify", function () {
  const p = pRange(2, 9), c = pPick(["blue", "red"]);
  const f = function (set) { return pL("UPDATE toys SET price = " + set + " WHERE color = '" + c + "';", "SELECT name, price FROM toys;"); };
  return { code: f("price + " + p), alts: [f("price * " + p), f("price - " + p), f(String(p))], why: "whyModify" };
});
T("sql", "modify", function () {
  const n = pPick([8, 10, 13, 20]);
  const f = function (op) { return pL("DELETE FROM toys WHERE price " + op + " " + n + ";", "SELECT name FROM toys;"); };
  return { code: f(">"), alts: [f("<"), f(">="), f("<=")], why: "whyModify" };
});
T("sql", "modify", function () {
  const c = pPick(["red", "blue", "green"]), p = pRange(3, 9);
  const f = function (cc, pp) { return pL("INSERT INTO toys VALUES ('top', '" + cc + "', " + pp + ");", "SELECT COUNT(*), SUM(price) FROM toys", "WHERE color = '" + c + "';"); };
  return { code: f(c, p), alts: [f(c, p + 1), f(c === "red" ? "blue" : "red", p), pL("SELECT COUNT(*), SUM(price) FROM toys", "WHERE color = '" + c + "';")], why: "whyModify" };
});

// ===== more templates, so every taught concept has at least three =====
T("js", "print", function () {
  const a = pWord(), b = pWord(), A = '"' + a + '"', B = '"' + b + '"';
  const f = function (x, y, z) { return pL("console.log(" + x + ");", "console.log(" + y + ");", "console.log(" + z + ");"); };
  const s1 = A + " + " + B, s2 = A + ", " + B, s3 = A + ' + " " + ' + B;
  return { code: f(s1, s2, s3), alts: [f(s2, s1, s1), f(s3, s1, s2), f(s1, s3, s2)], why: "whyPrint" };
});
T("js", "vars", function () {
  const x = pRange(1, 9), y = pRange(10, 19);
  const h = pL("let a = " + x + ";", "let b = " + y + ";");
  return { code: pL(h, "let t = a;", "a = b;", "b = t;", "console.log(a, b);"), alts: [pL(h, "a = b;", "b = a;", "console.log(a, b);"), pL(h, "let t = b;", "b = a;", "a = t;", "console.log(b, a);"), pL(h, "console.log(a, b);")], why: "whyVars" };
});
T("js", "obj", function () {
  const brand = pPick(["Mazda", "Volvo", "Fiat", "Kia"]), y = pRange(2005, 2020), c = pPick(["red", "blue", "green"]);
  const h = 'let car = { brand: "' + brand + '", year: ' + y + " };\n";
  return { code: h + 'car.year = car.year + 1;\ncar.color = "' + c + '";\nconsole.log(car.brand + " " + car.year);\nconsole.log(car.color);', alts: [h + 'car.color = "' + c + '";\nconsole.log(car.brand + " " + car.year);\nconsole.log(car.color);', h + 'car.year = car.year + 1;\nconsole.log(car.brand + " " + car.year);\nconsole.log(car.color);', h + 'car.year = car.year + 1;\ncar.color = "' + c + '";\nconsole.log(car.brand + car.year);\nconsole.log(car.color);'], why: "whyObj" };
});
T("js", "logic", function () {
  const n = pRange(1, 20);
  const f = function (c) { return pL("let n = " + n + ";", "console.log(" + c + ");", "console.log(n > 5 && n < 15);"); };
  return { code: f("n % 2 === 0 || n > 10"), alts: [f("n % 2 === 0 && n > 10"), f("n % 2 !== 0 || n > 10"), f("!(n % 2 === 0 || n > 10)")], why: "whyLogic" };
});
T("js", "objlist", function () {
  const names = [pName(), pName(), pName()], ages = pNums(3, 8, 30), t = pRange(12, 20);
  const h = "let people = [\n" + names.map(function (n, i) { return '  { name: "' + n + '", age: ' + ages[i] + " }"; }).join(",\n") + "\n];\n";
  const f = function (op) { return h + "let adults = people.filter(p => p.age " + op + " " + t + ");\nconsole.log(adults.length);\nconsole.log(people.map(p => p.name).join(\", \"));"; };
  return { code: f(">="), alts: [f("<"), f(">"), f("<=")], why: "whyObjlist" };
});
T("js", "types", function () {
  const a = pRange(2, 9), b = pRange(2, 9);
  const f = function (x) { return pL("console.log(typeof " + a + ");", 'console.log(typeof "' + a + '");', "console.log(typeof true);", "console.log(" + x + ");"); };
  return { code: f('parseInt("' + a + '") + ' + b), alts: [f('"' + a + '" + ' + b), f('Number("' + a + '") * ' + b), f("String(" + a + ") + " + b)], why: "whyTypes" };
});
T("js", "errors", function () {
  const a = pWord(), b = pWord(), c = pWord();
  const f = function (t) { return pL("try {", '  console.log("' + a + '");', "  " + t, '  console.log("' + b + '");', "} catch (e) {", '  console.log("' + c + '");', "} finally {", '  console.log("done");', "}"); };
  return { code: f("null.value;"), alts: [f("1 + 1;"), pL("try {", '  console.log("' + a + '");', "} catch (e) {", '  console.log("' + c + '");', "}")], extra: [a + "\n" + b + "\ndone", a + "\n" + c, c + "\ndone"], why: "whyErrors" };
});
T("python", "print", function () {
  const a = pWord(), n = pRange(2, 9), m = pRange(2, 9);
  const f = function (l1, l2, l3, l4) { return pL(l1, l2, l3, l4); };
  const p1 = 'print("' + a + '", ' + n + ")", p2 = 'print("' + a + '" + str(' + n + "))", p3 = "print(" + n + " + " + m + ")", p4 = 'print("' + n + '" + "' + m + '")';
  return { code: f(p1, p2, p3, p4), alts: [f(p2, p1, p3, p4), f(p1, p2, p4, p3), f(p1, p2, p3, p3)], why: "whyPrint" };
});
T("python", "vars", function () {
  const x = pRange(1, 9), y = pRange(10, 19);
  const h = pL("a = " + x, "b = " + y);
  return { code: pL(h, "t = a", "a = b", "b = t", "print(a, b)"), alts: [pL(h, "a = b", "b = a", "print(a, b)"), pL(h, "t = b", "b = a", "a = t", "print(b, a)"), pL(h, "print(a, b)")], why: "whyVars" };
});
T("python", "arrays", function () {
  const v = pNums(4, 2, 30);
  const h = "items = [" + v.join(", ") + "]\n";
  return { code: h + "print(items[0] + items[-1])\nprint(items[1] * 2)", alts: [h + "print(items[0] + items[-2])\nprint(items[1] * 2)", h + "print(items[0] + items[-1])\nprint(items[2] * 2)", h + "print(items[1] + items[-1])\nprint(items[1] + 2)"], why: "whyArrays" };
});
T("python", "arrays2", function () {
  const v = pNums(2, 1, 30), d = pRange(31, 40), e = pRange(41, 50);
  const h = "items = [" + v.join(", ") + "]\n";
  return { code: h + "items.append(" + d + ")\nitems.append(" + e + ")\nprint(items)\nprint(len(items))\nprint(" + d + " in items)", alts: [h + "items.append(" + d + ")\nprint(items)\nprint(len(items))\nprint(" + d + " in items)", h + "items.append(" + d + ")\nitems.append(" + e + ")\nprint(items)\nprint(len(items))\nprint(" + (e + 1) + " in items)", h + "items.append(" + e + ")\nitems.append(" + d + ")\nprint(items)\nprint(len(items))\nprint(" + d + " in items)"], why: "whyArrays2" };
});
T("sql", "select", function () {
  const cols = pShuffle(["name", "color", "price"]);
  const f = function (c) { return "SELECT " + c.join(", ") + " FROM toys;"; };
  return { code: f(cols), alts: [f([cols[1], cols[0], cols[2]]), f([cols[0], cols[2], cols[1]]), f([cols[0], cols[1]])], why: "whySelect" };
});
T("sql", "group", function () {
  const all = ["COUNT(*)", "SUM(price)", "MAX(price)", "MIN(price)"], fn = pPick(all);
  const f = function (x) { return pL("SELECT color, " + x + " FROM toys", "GROUP BY color;"); };
  return { code: f(fn), alts: all.filter(function (z) { return z !== fn; }).map(f), why: "whyGroup" };
});
T("sql", "join", function () {
  const k = pRange(2, 3);
  const f = function (d, l) { return pL("SELECT b.title, a.name FROM books b", "JOIN authors a ON b.author_id = a.id", "ORDER BY b.year " + d, "LIMIT " + l + ";"); };
  return { code: f("ASC", k), alts: [f("DESC", k), f("ASC", k + 1), f("DESC", k + 1)], why: "whyJoin" };
});
T("js", "loops", function () {
  const n = pRange(6, 12), s = pRange(2, 3);
  const f = function (st, c) { return pL("for (let i = 0; i " + c + " " + n + "; i += " + st + ") {", "  console.log(i);", "}"); };
  return { code: f(s, "<"), alts: [f(s, "<="), f(s + 1, "<"), f(1, "<")], why: "whyLoops" };
});
T("js", "loops", function () {
  const n = pRange(3, 6);
  const f = function (s, c, m) { return pL("let result = 1;", "for (let i = " + s + "; i " + c + " " + n + "; i++) {", "  result *= i" + m + ";", "}", "console.log(result);"); };
  return { code: f(1, "<=", ""), alts: [f(2, "<=", ""), f(1, "<", ""), f(1, "<=", " + 1")], why: "whyLoops" };
});
T("js", "loops", function () {
  const n = pRange(3, 6);
  const f = function (c, d) { return pL("for (let i = " + n + "; i " + c + " 0; i" + d + ") {", "  console.log(i);", "}"); };
  return { code: f(">", "--"), alts: [f(">=", "--"), f(">", "-= 2"), f(">=", "-= 2")], why: "whyLoops" };
});

// ----- making one code question -----
function practiceCandidates(concepts, lang) {
  const out = [];
  GENS.forEach(function (g, i) { if (g.lang === lang && concepts[lang] && concepts[lang].indexOf(g.c) > -1) out.push({ g: g, i: i }); });
  return out;
}
async function practiceGenerated(scope) {
  for (let tries = 0; tries < 12; tries++) {
    // now and then, review concepts from earlier units
    const concepts = scope.review && pRand(4) === 0 ? scope.review : scope.concepts;
    const langs = Object.keys(concepts).filter(function (l) { return concepts[l] && concepts[l].length; });
    if (!langs.length) return null;
    const lang = pPick(langs);
    const cands = practiceCandidates(concepts, lang);
    if (!cands.length) continue;
    const fresh = cands.filter(function (x) { return practice.recent.indexOf(x.i) < 0; });
    const pick = pPick(fresh.length ? fresh : cands);
    const g = pick.g;
    const spec = g.make();
    if (practice.seenCode[spec.code]) continue;
    const setup = g.lang === "sql" ? PRACTICE_SQL_SETUP : "";
    const correct = await pCode(g.lang, spec.code, setup);
    if (correct === null || correct === "") continue;
    if (g.lang === "sql" && correct.split("\n").length > 7) continue;
    const wrong = [];
    const wrongCodes = [];
    for (let i = 0; i < spec.alts.length; i++) {
      const r = await pCode(g.lang, spec.alts[i], setup);
      if (r !== null && r !== "" && r !== correct && wrong.indexOf(r) < 0) { wrong.push(r); wrongCodes.push(spec.alts[i]); }
    }
    practice.recent.push(pick.i);
    if (practice.recent.length > Math.min(14, cands.length - 1)) practice.recent.shift();
    practice.seenCode[spec.code] = true;
    // sometimes ask the other way round: which code gives this output?
    if (wrongCodes.length >= 3 && pRand(10) < 3) {
      const options = pShuffle([spec.code].concat(pShuffle(wrongCodes).slice(0, 3)));
      return { id: "w" + Date.now() + ":" + tries, label: PTEXT.codeQ, q: g.lang === "sql" ? PTEXT.qWhichQuery : PTEXT.qWhichCode, code: correct, options: options, answer: options.indexOf(spec.code), why: (g.lang === "sql" ? PTEXT.whichWhyQuery : PTEXT.whichWhy) + " " + (PTEXT[spec.why] || ""), mono: true };
    }
    (spec.extra || []).forEach(function (e) { if (e !== correct && wrong.indexOf(e) < 0) wrong.push(e); });
    pPerturb(correct).forEach(function (p) { if (p !== correct && wrong.indexOf(p) < 0) wrong.push(p); });
    if (wrong.length < 3) continue;
    const options = pShuffle([correct].concat(pShuffle(wrong).slice(0, 3)));
    return { id: "g" + Date.now() + ":" + tries, label: PTEXT.codeQ, q: g.lang === "sql" ? PTEXT.qQuery : PTEXT.qPrint, code: spec.code, options: options, answer: options.indexOf(correct), why: PTEXT[spec.why] || "", mono: true, shownAnswer: correct };
  }
  return null;
}

// ----- choosing the next question -----
function practiceScope(topic) {
  if (topic === "learned") { const l = practiceLearned(); return { concepts: l.concepts, units: l.units }; }
  if (topic === "all") return { concepts: practiceAllConcepts(), units: null };
  if (topic === "exam") return { concepts: {}, units: null, examOnly: true };
  if (topic.indexOf("gen:") === 0) return { concepts: practiceAllConcepts(topic.slice(4)), units: {} };
  const ci = Number(topic.slice(2));
  const m = course[ci] ? practiceMap(course[ci].title) : null;
  const units = {};
  units[ci] = true;
  const scope = { concepts: {}, units: units };
  if (m) {
    scope.concepts[m.lang] = m.concepts;
    scope.review = {};
    scope.review[m.lang] = [];
    course.forEach(function (c, i) { const mm = practiceMap(c.title); if (mm && mm.lang === m.lang && i <= ci) scope.review[m.lang] = scope.review[m.lang].concat(mm.concepts); });
  }
  return scope;
}
function practiceBankPool(scope) {
  return practiceBank().filter(function (q) {
    if (scope.examOnly) return q.topic === "exam";
    if (scope.units === null) return true;
    return scope.units[q.ci] === true;
  });
}
async function practiceNext() {
  const my = ++practice.token;
  const box = practice.box;
  if (!box) return;
  box.innerHTML = "";
  box.appendChild(makeEl("p", "caption", PTEXT.loading));
  const topic = practice.topic;
  const scope = practiceScope(topic);
  const pool = practiceBankPool(scope);
  const unseen = pool.filter(function (q) { return !practice.seen[q.id]; });
  const canGen = Object.keys(scope.concepts).some(function (l) { return scope.concepts[l] && scope.concepts[l].length; });
  const wantBank = pool.length > 0 && (!canGen || (unseen.length > 0 && pRand(100) < 30));
  let q = null;
  let failed = false;
  if (!wantBank && canGen) { q = await practiceGenerated(scope); failed = !q; }
  if (!q && pool.length && !(failed && topic.indexOf("gen:") === 0)) {
    let from = unseen;
    if (!from.length) { pool.forEach(function (x) { delete practice.seen[x.id]; }); from = pool; }
    const item = pPick(from);
    practice.seen[item.id] = true;
    q = practiceFromBank(item);
  }
  if (my !== practice.token) return;
  practice.cur = q;
  practice.picked = -1;
  practice.done = false;
  practiceDraw(failed && !q);
}

// ----- drawing -----
function practiceDraw(failed) {
  const box = practice.box;
  box.innerHTML = "";
  const q = practice.cur;
  if (!q) {
    box.appendChild(makeEl("p", "home-sub", failed ? PTEXT.genFail : PTEXT.empty));
    const again = makeEl("button", "btn btn-primary", PTEXT.next);
    again.type = "button";
    again.onclick = function () { practiceNext(); };
    box.appendChild(again);
    return;
  }
  const card = makeEl("div", "practice-card");
  const tag = makeEl("p", "practice-tag");
  tag.textContent = PTEXT.from + plain(q.label);
  card.appendChild(tag);
  const qp = makeEl("p", "practice-q");
  fillRich(qp, q.q);
  card.appendChild(qp);
  if (q.code) {
    const pre = makeEl("pre", "practice-code", q.code);
    pre.setAttribute("dir", "ltr");
    card.appendChild(pre);
  }
  const opts = makeEl("div", "practice-opts");
  const buttons = [];
  q.options.forEach(function (o, i) {
    const b = makeEl("button", q.mono ? "opt opt-code" : "opt");
    b.type = "button";
    if (q.mono) b.textContent = o; else fillRich(b, o);
    b.onclick = function () {
      if (practice.done) return;
      practice.picked = i;
      buttons.forEach(function (x, k) { x.className = (q.mono ? "opt opt-code" : "opt") + (k === i ? " picked" : ""); });
      submit.disabled = false;
    };
    buttons.push(b);
    opts.appendChild(b);
  });
  card.appendChild(opts);
  const msg = makeEl("div", "practice-msg");
  const actions = makeEl("div", "practice-actions");
  const submit = makeEl("button", "btn btn-primary", PTEXT.submit);
  submit.type = "button";
  submit.disabled = true;
  const next = makeEl("button", "btn btn-primary", PTEXT.next);
  next.type = "button";
  next.hidden = true;
  next.onclick = function () { practiceNext(); };
  submit.onclick = function () {
    if (practice.picked < 0 || practice.done) return;
    practice.done = true;
    const right = practice.picked === q.answer;
    practiceSaveStats(right);
    buttons.forEach(function (x, k) {
      const base = q.mono ? "opt opt-code" : "opt";
      if (k === q.answer) x.className = base + " right";
      else if (k === practice.picked) x.className = base + " wrong";
      else x.className = base;
      x.disabled = true;
    });
    msg.innerHTML = "";
    msg.appendChild(makeEl("p", right ? "practice-result ok" : "practice-result bad", right ? PTEXT.ok : PTEXT.bad));
    if (q.mono && q.shownAnswer && !right) {
      msg.appendChild(makeEl("p", "caption", PTEXT.correctIs));
      const pre = makeEl("pre", "practice-code", q.shownAnswer);
      pre.setAttribute("dir", "ltr");
      msg.appendChild(pre);
    }
    if (q.why) { const w = makeEl("p", "practice-why"); fillRich(w, q.why); msg.appendChild(w); }
    submit.hidden = true;
    next.hidden = false;
    practiceDrawStats();
  };
  actions.appendChild(submit);
  actions.appendChild(next);
  card.appendChild(actions);
  card.appendChild(msg);
  box.appendChild(card);
}
function practiceDrawStats() {
  if (!practice.statsEl) return;
  const s = practiceStats();
  practice.statsEl.textContent = PTEXT.asked + s.asked + ". " + PTEXT.right + s.right;
}

function practiceTopics() {
  const list = [["learned", PTEXT.learned], ["all", PTEXT.all], ["gen:js", PTEXT.genJs], ["gen:python", PTEXT.genPython], ["gen:sql", PTEXT.genSql], ["exam", PTEXT.exam]];
  const have = {};
  practiceBank().forEach(function (q) { have[q.topic] = true; });
  course.forEach(function (c, ci) { if (!c.exam && have["u:" + ci]) list.push(["u:" + ci, plain(c.title)]); });
  return list;
}
function showPractice() {
  homeOpen = true;
  homeView = "practice";
  document.documentElement.classList.add("home-open");
  const home = $("home");
  home.innerHTML = "";
  const top = makeEl("div", "practice-top");
  const back = makeEl("button", "linkbtn", PTEXT.back);
  back.type = "button";
  back.onclick = function () { practice.token++; showHome(); };
  top.appendChild(back);
  home.appendChild(top);
  home.appendChild(makeEl("h2", "home-title", PTEXT.title));
  home.appendChild(makeEl("p", "home-sub", PTEXT.sub));
  const pick = makeEl("div", "practice-pick");
  const lab = makeEl("label", "caption", PTEXT.topic);
  pick.appendChild(lab);
  const sel = makeEl("select", "practice-select");
  practiceTopics().forEach(function (t) {
    const o = makeEl("option", "", t[1]);
    o.value = t[0];
    if (t[0] === practice.topic) o.selected = true;
    sel.appendChild(o);
  });
  sel.onchange = function () { practice.topic = sel.value; practiceNext(); };
  pick.appendChild(sel);
  home.appendChild(pick);
  practice.statsEl = makeEl("p", "caption practice-stats");
  home.appendChild(practice.statsEl);
  practiceDrawStats();
  practice.box = makeEl("div", "practice-box");
  home.appendChild(practice.box);
  nav.after();
  window.scrollTo(0, 0);
  practiceNext();
}
