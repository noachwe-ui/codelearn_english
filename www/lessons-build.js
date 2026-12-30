(function () {
  const goal = `<html lang="en">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{font-family:sans-serif;margin:0;background:#f2f4f8;color:#222}
header{background:#14656b;color:#fff;padding:20px;text-align:center}
nav a{color:#fff;margin:0 8px}
section{background:#fff;margin:12px;padding:14px;border-radius:12px}
img{width:110px}
td,th{border:1px solid #ccc;padding:6px}
input,button{font-size:16px;padding:8px;margin:4px 0}
button{background:#14656b;color:#fff;border:0;border-radius:8px}
</style>
</head>
<body>
<header><h1>Sam's Page</h1><nav><a href="#about">About</a><a href="#contact">Contact</a></nav></header>
<section id="about"><h2>About me</h2><img src="images/cat.png" alt="My cat"><p>Hi! I am learning to <strong>build websites</strong>.</p></section>
<section><h2>Things I like</h2><ul><li>Music</li><li>Walking</li><li>Cooking</li></ul></section>
<section><h2>My week</h2><table><tr><th>Day</th><th>Plan</th></tr><tr><td>Monday</td><td>Code</td></tr></table></section>
<section><button onclick="document.getElementById('hi').textContent='Hello, visitor!'">Say hello</button><p id="hi"></p></section>
<section id="contact"><h2>Contact</h2><form onsubmit="return false"><input placeholder="Your name"><br><input placeholder="Message"><br><button>Send</button></form></section>
</body>
</html>`;
  const P = (title, text, example, trace, more) => Object.assign({ title, text }, example ? { example } : {}, trace ? { trace } : {}, more || {});
  const T = (desc, start, text, hint, nudge) => ({ desc, start, hint, nudge, html: true, rules: [{ sel: "h1", text, what: "There is a heading with the text " + text, say: "Put " + text + " between `<h1>` and `</h1>`." }] });
  const Q = (q, options, answer, why) => ({ q, options, answer, why });
  course.push({
    title: "Build 1: Your first heading", html: true, v2: true,
    pages: [
      P("What you are going to build", ["This is the website you are working towards. Tap Show result, scroll it, and tap **Say hello**.", "You are not meant to understand the code yet. Each lesson builds one small piece of this page and explains all of it. The contact form is for practice and sends nothing."], goal),
      P("Today's piece: the heading", ["Look at the top of the goal page: the big words **Sam's Page**. That is a heading. It tells a visitor where they are.", "Today you build that one thing, with your own name."]),
      P("Labels for the browser", ["The browser is the program that shows websites. It reads your file and needs to know what each piece of text is.", "You tell it with labels called tags. The language of these labels is called `HTML`."]),
      P("The code, piece by piece", ["Here is a whole heading. Read the parts below, then tap Show result."], "<h1>Sam's Page</h1>", [["<", "Starts a tag."], ["h1", "h means heading. 1 means the most important level."], [">", "Ends the tag."], ["Sam's Page", "The content: the words the visitor sees."], ["</", "Starts a closing tag. The `/` means stop here."], ["h1>", "The same name as the opening tag."]]),
      P("Make it yours", ["Change `Sam` to your name and tap Show result. Change only the words between the tags.", "The tags themselves never appear on the screen. Only the content does."], "<h1>Sam's Page</h1>"),
      P("Why not just big text?", ["A heading is not only about size. It says this is the title of the page.", "Search engines use it, and programs that read pages aloud let people jump from heading to heading. So use one main `<h1>` per page."], "<h1>Sam's Page</h1>\nWelcome to my page", [["<h1>…</h1>", "Big, bold, on its own line."], ["Welcome to my page", "No tag yet, so it is plain text. Next lesson gives it one."]]),
      P("Common mistakes", ["Try fixing this one. The `/` is missing, so the browser thinks the heading never ended and makes everything big.", "Other mistakes: different names, such as `<h1>` closed by `</h2>`, and forgetting the `<` or `>`."], "<h1>Sam's Page<h1>\nThis should be small"),
      P("Habit: check the pair", ["Write `<h1></h1>` first, then type the words in the middle. You will not forget to close it."], null, null, { habit: true, tip: "An AI tool can write tags for you. Check that each opening tag has its closing partner." })
    ],
    tasks: [
      T("Write a main heading with the text `My Page`.", "<!-- write here -->\n", "My Page", "<h1>My Page</h1>", "Which tag comes before the words, and which after?"),
      T("This heading is broken. Fix it so it says `Hello`.", "<h1>Hello<h1>", "Hello", "<h1>Hello</h1>", "Compare the two tags. What does a closing tag have?"),
      T("The goal page belongs to Sam. Change the heading to `Dana's Page`.", "<h1>Sam's Page</h1>", "Dana's Page", "<h1>Dana's Page</h1>", "Change only the content.")
    ],
    quiz: [
      Q("Which line is a correct heading?", ["`<h1>Hi</h1>`", "`<h1>Hi<h1>`", "`</h1>Hi<h1>`"], 0, "Open, content, then close with `/`."),
      Q("What does the visitor see from `<h1>Cats</h1>`?", ["Only Cats", "h1 Cats", "The whole line"], 0, "Tags are instructions and are not shown."),
      Q("What does `/` mean in `</h1>`?", ["The heading ends here", "A new line", "Bigger text"], 0, "It marks a closing tag."),
      Q("How many main `<h1>` headings should a page usually have?", ["One", "Ten", "None"], 0, "It is the title of the page.")
    ]
  });
  if (typeof UNIT_GROUPS !== "undefined") UNIT_GROUPS.push(["Build 1:", "Build a website, step by step"]);
  if (typeof UNIT_BLURBS !== "undefined") UNIT_BLURBS["Build 1:"] = "See the website you will build, then make its first piece: the heading.";
})();
