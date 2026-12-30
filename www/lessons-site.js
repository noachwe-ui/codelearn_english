// Build your website: every HTML tag, on one growing page
(function () {
  const P = (title, text, example, trace) => ({ title, text: [].concat(text), example, trace: trace || [] });
  // rare tags: [name, meaning] pairs
  const R = (title, list, example) => P(title, ["You will not need these often. Just know they exist."].concat(list.split(";").map(s => { const [t, m] = s.split("="); return "`<" + t.trim() + ">` " + m.trim() + "."; })), example);
  const U = (n, name, pages, desc, start, sel, hint, q, opts, why) => course.push({
    title: "Site " + n + ": " + name, html: true, v2: true, pages,
    tasks: [{ desc, start, hint, nudge: "Look back at the examples in this unit.", html: true, rules: sel.split(",").map(s => ({ sel: s, what: "The page has a `<" + s + ">`", say: "Add a `<" + s + ">` element." })) }],
    quiz: [{ q, options: opts, answer: 0, why }]
  });

  U(1, "The skeleton", [
    P("The whole page", "Every webpage has the same frame. You will keep building on this page.", "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\">\n<title>My site</title>\n</head>\n<body>\n<h1>My site</h1>\n</body>\n</html>", [["<!DOCTYPE html>", "Tells the browser this is modern HTML."], ["<html lang=\"en\">", "Holds the whole page. `lang` says the language."], ["<head>", "Information about the page, not shown on it."], ["<meta charset=\"UTF-8\">", "Lets letters of every language show correctly."], ["<title>", "The name on the browser tab."], ["<body>", "Everything you see."], ["<h1>", "The main heading."]]),
    R("Rare tags in the head", "base=sets the starting address for links;link=connects another file, such as a style sheet;style=holds CSS;script=holds or loads JavaScript;noscript=shows content when JavaScript is off", "<noscript>Please turn on JavaScript</noscript>")
  ], "Write a heading with `<h1>` and a paragraph with `<p>`.", "<body>\n\n</body>", "h1,p", "<h1>My site</h1>\n<p>Welcome</p>", "Where does visible content go?", ["In `<body>`", "In `<head>`", "In `<title>`"], "The body is what the reader sees.");

  U(2, "Text", [
    P("Headings and breaks", "There are six heading levels, from `<h1>` (most important) to `<h6>`.", "<h2>About me</h2>\n<p>I am learning.<br>Every day.</p>\n<hr>", [["<h2>", "A section heading."], ["<p>", "A paragraph."], ["<br>", "A new line. No closing tag."], ["<hr>", "A line between topics."]]),
    P("Giving words meaning", "These tags go inside a paragraph.", "<p><strong>Important</strong>, <em>stressed</em>, <mark>marked</mark>, <small>fine print</small>, H<sub>2</sub>O, x<sup>2</sup>, <code>let a</code></p>", [["<strong>", "Important, shown bold."], ["<em>", "Stressed, shown italic."], ["<mark>", "Highlighted."], ["<small>", "Fine print."], ["<sub> <sup>", "Lower and raised text."], ["<code>", "Computer code."]]),
    R("Rare text tags", "h3=heading level 3;h4=level 4;h5=level 5;h6=level 6;hgroup=a heading with its subtitle;b=bold without extra importance;i=italic, for a term or foreign word;u=underline;s=no longer true;del=removed text;ins=added text;blockquote=a long quotation;q=a short quotation;cite=the name of a work;abbr=a short form;dfn=the term being defined;pre=keeps spaces and lines;kbd=keys to press;samp=program output;var=a variable;time=a date or time;data=a value behind the text;address=contact details;wbr=a place a long word may break;bdi=isolates text of another direction;bdo=forces a direction;ruby=small reading notes over characters;rt=the note itself;rp=brackets for old browsers", "<p><abbr title=\"HyperText Markup Language\">HTML</abbr>, <kbd>Ctrl</kbd>, <del>old</del> <ins>new</ins></p>")
  ], "Add an `<h2>` and a paragraph with a `<strong>` word.", "<h1>My site</h1>\n", "h2,strong", "<h2>About me</h2>\n<p>I am <strong>new</strong>.</p>", "Which tag marks important text?", ["`<strong>`", "`<br>`", "`<hr>`"], "`<strong>` means important.");

  U(3, "Links, lists, pictures", [
    P("Links and pictures", "Attributes add details inside the opening tag: name, `=`, value in quotes.", "<a href=\"https://example.com\">Visit</a>\n<img src=\"images/cat.png\" alt=\"A cat\" width=\"120\">", [["<a>", "A link."], ["href", "Where the link goes."], ["<img>", "A picture. No closing tag."], ["src", "Where the picture file is."], ["alt", "Words for people who cannot see it."], ["width", "How wide it is."]]),
    P("Lists", "Each item is an `<li>`.", "<ul>\n<li>Music</li>\n<li>Food</li>\n</ul>\n<ol>\n<li>Wake up</li>\n</ol>", [["<ul>", "A list with dots."], ["<ol>", "A numbered list."], ["<li>", "One item."]]),
    R("Rare list and picture tags", "dl=a list of terms and meanings;dt=a term;dd=its meaning;menu=a list of commands;figure=a picture with its caption;figcaption=the caption;picture=offers several versions of a picture;source=one of those versions;map=clickable areas on a picture;area=one clickable area", "<figure><img src=\"images/sun.png\" alt=\"Sun\" width=\"80\"><figcaption>The sun</figcaption></figure>")
  ], "Add a list with two items and a link.", "<h1>My site</h1>\n", "ul,li,a", "<ul><li>One</li><li>Two</li></ul>\n<a href=\"#\">Home</a>", "What does `href` hold?", ["Where the link goes", "The picture size", "The page title"], "`href` is the link's address.");

  U(4, "Page layout", [
    P("The parts of a page", "These boxes look plain but say what each part is.", "<header><h1>My site</h1></header>\n<nav><a href=\"#about\">About</a></nav>\n<main>\n<section id=\"about\"><h2>About</h2></section>\n</main>\n<footer>2026</footer>", [["<header>", "The top part."], ["<nav>", "The menu."], ["<main>", "The main content."], ["<section>", "One topic."], ["id", "A unique name. `#about` links to it."], ["<footer>", "The bottom part."]]),
    R("Other boxes", "div=a box with no meaning, very common for styling;span=the same, inside a line;article=a piece that stands alone, such as a post;aside=side information;search=the search area", "<article><h3>A post</h3><p>Text with a <span>span</span>.</p></article>")
  ], "Add a `<header>`, `<main>` and `<footer>`.", "<h1>My site</h1>\n", "header,main,footer", "<header>Top</header>\n<main>Middle</main>\n<footer>End</footer>", "Which tag holds the menu?", ["`<nav>`", "`<main>`", "`<footer>`"], "`nav` is for navigation.");

  U(5, "Tables", [
    P("A table", "A table is built row by row.", "<table>\n<caption>My week</caption>\n<tr><th>Day</th><th>Plan</th></tr>\n<tr><td>Monday</td><td>Code</td></tr>\n</table>", [["<table>", "The table."], ["<caption>", "Its title."], ["<tr>", "A row."], ["<th>", "A heading cell."], ["<td>", "A normal cell."]]),
    R("Rare table tags", "thead=the heading rows;tbody=the main rows;tfoot=the summary rows;colgroup=a group of columns;col=one column", "<table><thead><tr><th>A</th></tr></thead><tbody><tr><td>1</td></tr></tbody></table>")
  ], "Make a table with a heading cell and a normal cell.", "<h1>My site</h1>\n", "table,tr,th,td", "<table><tr><th>A</th></tr><tr><td>1</td></tr></table>", "What is `<tr>`?", ["A row", "A cell", "A title"], "`tr` means table row.");

  U(6, "Forms", [
    P("A contact form", "Forms collect what the visitor types. Sending it somewhere needs a server.", "<form>\n<label for=\"n\">Name</label>\n<input id=\"n\" type=\"text\" name=\"n\">\n<textarea name=\"msg\"></textarea>\n<select><option>Hello</option></select>\n<button type=\"submit\">Send</button>\n</form>", [["<form>", "Holds the fields."], ["<label for>", "Names the field with that `id`."], ["<input type>", "A field. `type` can be text, email, number, date, checkbox, radio and more."], ["<textarea>", "A large text box."], ["<select> <option>", "A drop-down list."], ["<button>", "A button."]]),
    R("Rare form tags", "fieldset=groups related fields;legend=the group's name;datalist=suggestions while typing;optgroup=groups options;output=shows a result;progress=shows how far a task is;meter=shows an amount in a range", "<fieldset><legend>Level</legend><progress value=\"3\" max=\"10\"></progress></fieldset>")
  ], "Make a form with a label, an input and a button.", "<h1>My site</h1>\n", "form,label,input,button", "<form><label>Name</label><input><button>Send</button></form>", "What is `<label>` for?", ["Naming a field", "Sending a form", "Making a row"], "A label tells what to type.");

  U(7, "Media and the rest", [
    P("Sound, video, other pages", "`controls` shows the play buttons. You need your own media files.", "<audio controls src=\"song.mp3\"></audio>\n<video controls src=\"film.mp4\" width=\"200\"></video>\n<iframe src=\"https://example.com\" title=\"Example\"></iframe>", [["<audio>", "Plays sound."], ["<video>", "Plays video."], ["<iframe>", "Shows another page inside yours. Some sites refuse."]]),
    P("Pieces that open", "No JavaScript is needed.", "<details>\n<summary>More</summary>\n<p>Hidden text</p>\n</details>", [["<details>", "A box that opens."], ["<summary>", "The line you tap."]]),
    R("The most obscure", "track=subtitles for video;embed=plug in outside content;object=an older way to embed;canvas=a drawing area for JavaScript;svg=drawings made of shapes;math=formulas;dialog=a pop-up window;template=hidden HTML that JavaScript copies;slot=a gap inside a custom component", "<dialog open>Hello</dialog>")
  ], "Add a `<details>` with a `<summary>`.", "<h1>My site</h1>\n", "details,summary", "<details><summary>More</summary>Text</details>", "Which shows text when tapped?", ["`<details>`", "`<hr>`", "`<meta>`"], "`details` opens and closes.");

  if (typeof UNIT_GROUPS !== "undefined") UNIT_GROUPS.push(["Site 1:", "Build your website: all of HTML"]);
  if (typeof UNIT_BLURBS !== "undefined") for (let i = 1; i <= 7; i++) UNIT_BLURBS["Site " + i + ":"] = "Grow your own webpage and learn what each part of the code does.";
})();
