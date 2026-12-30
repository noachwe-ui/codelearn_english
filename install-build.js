const fs = require("fs");
const edit = (f, fn) => fs.writeFileSync(f, fn(fs.readFileSync(f, "utf8")));
edit("www/index.html", h => {
  h = h.replace(/\n?<script src="lessons-(site|build)\.js"><\/script>/g, "")
    .replace('<script src="units.js"></script>', '$&\n<script src="lessons-build.js"></script>')
    .replace(/(id="preview"[^>]*?)sandbox=""/, '$1sandbox="allow-scripts"');
  if (!h.includes("lessons-build.js")) { console.log("FAILED: nothing changed"); process.exit(1); }
  return h;
});
edit("www/engine.js", s => s.replace('<html lang="he" dir="rtl">', '<html lang="en" dir="ltr">'));
console.log("Installed");
