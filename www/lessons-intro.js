(function () {
  const build = course.find(u => u.title.startsWith("Build 1:"));
  const goal = build.pages.shift();
  const P = (title, text, example, trace, more) => Object.assign({ title, text }, example ? { example } : {}, trace ? { trace } : {}, more || {});
  const T = (desc, start, sel, text, hint, nudge) => ({ desc, start, hint, nudge, html: true, rules: [{ sel, text, what: "The page shows " + text, say: "Write " + text + " inside a `<" + sel + ">` pair, like the examples." }] });
  const Q = (q, options, why) => ({ q, options, answer: 0, why });
  course.splice(course.indexOf(build), 0, {
    title: "Website introduction", html: true, v2: true,
    pages: [
      goal,
      P("What is a website?", ["A website is what you see when you open an address on your phone or computer: words, pictures and buttons.", "Behind it is a **file**: a saved document made of plain typed text. Someone wrote that text. In this course, that someone is you.", "Why does it matter? Once you know a page is just text, it stops being magic. You can read it and change it."]),
      P("What is a browser?", ["A **browser** is the app you use to open websites, such as Chrome.", "It reads the text in the file and draws the page. It does exactly what is written, and it cannot guess what you meant."]),
      P("What is code?", ["**Code** is text written by rules that a computer program understands. Writing code is called programming.", "You do not need math, and you do not need to type fast. You need to read slowly and change one thing at a time."]),
      P("Three languages, three jobs", ["A website usually uses three languages. Think of a house.", "**HTML** is the walls and rooms: what is there.\n**CSS** is the paint: how it looks.\n**JavaScript** is the light switch: what happens when you touch it.", "We start with HTML, because there is nothing to paint until something is there."]),
      P("Your first line", ["Below is one line of HTML. Tap Show result to see what the browser makes of it.", "`<p>` is a **tag**: a label that tells the browser what something is. `p` is short for paragraph, a piece of ordinary text."], "<p>Hello</p>", [["<p>", "A paragraph starts here. The signs `<` and `>` surround the label."], ["Hello", "The words you will see."], ["</p>", "The paragraph ends here. `/` is the slash sign, and it means the end."]]),
      P("Change it", ["Tap inside the box, erase `Hello`, type your name, and tap Show result.", "Change only the word in the middle. You cannot break your phone or the app. The reset button brings the line back."], "<p>Hello</p>"),
      P("Order matters", ["The browser reads from top to bottom. The line written first appears first.", "Swap the two lines and see what happens."], "<p>First</p>\n<p>Second</p>"),
      P("Common mistake", ["Here the slash is missing from the second tag. The browser thinks you started another paragraph instead of ending one.", "Add the `/` so it reads `</p>`."], "<p>Hello<p>"),
      P("Habit: finding a mistake", ["When something looks wrong, do not guess. 1: look at what appears. 2: find the line. 3: change one thing. 4: look again."], null, null, { habit: true, tip: "An AI tool is a program you can ask to write code. It can be wrong, so read what it gives you and check that every tag is closed." }),
      P("Summary", ["• A website is made from files of typed text.\n• A browser reads the text and draws the page.\n• HTML is what is there, CSS is the look, JavaScript is the action.\n• A tag is a label. Most come in pairs, and the closing one has `/`.\n• The page follows your order, top to bottom."])
    ],
    tasks: [
      T("Write your first paragraph with the word `Hi`.", "<!-- write here -->\n", "p", "Hi", "<p>Hi</p>", "Look at the first line example: what goes before and after the word?"),
      T("Change the word so the page says `Goodbye`.", "<p>Hello</p>", "p", "Goodbye", "<p>Goodbye</p>", "Which part is what you see?"),
      T("Finish the closing tag so the page shows `Cat`.", "<p>Cat", "p", "Cat", "<p>Cat</p>", "What tells the browser the paragraph ended?"),
      T("Fix the mistake. The paragraph should say `Sun`.", "<p>Sun<p>", "p", "Sun", "<p>Sun</p>", "Compare the two tags."),
      T("Keep the line and add a second paragraph under it: `Two`.", "<p>One</p>\n", "p", "Two", "<p>One</p>\n<p>Two</p>", "A new paragraph needs its own pair."),
      T("Add a paragraph that says `I am learning`.", "", "p", "I am learning", "<p>I am learning</p>", "Open, write, close."),
      T("An AI tool wrote this, and it is broken. Fix it so it says `Welcome`.", "<p>Welcome</h1>", "p", "Welcome", "<p>Welcome</p>", "Do both tags have the same name?")
    ],
    quiz: [
      Q("What does a browser do?", ["Reads the file and draws the page", "Writes the website for you", "Charges the phone"], "It turns text into what you see."),
      Q("Which language says how a page looks?", ["CSS", "HTML", "JavaScript"], "CSS is the paint."),
      Q("Which line is correct?", ["`<p>Yes</p>`", "`<p>Yes<p>`", "`p Yes p`"], "A pair of tags, the second with `/`."),
      Q("Which line appears first on the page?", ["The one written first", "The shortest one", "A random one"], "The browser reads top to bottom.")
    ]
  });
  const g = UNIT_GROUPS.find(x => x[0] === "Build 1:");
  if (g) g[0] = "Website introduction";
})();
