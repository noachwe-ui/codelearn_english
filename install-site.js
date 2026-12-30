const fs = require("fs");
let h = fs.readFileSync("www/index.html", "utf8");
if (!h.includes("lessons-site.js")) h = h.replace(/(<script src="units\.js"><\/script>)/, '$1\n<script src="lessons-site.js"></script>');
if (!h.includes("lessons-site.js")) { console.log("FAILED: nothing changed"); process.exit(1); }
fs.writeFileSync("www/index.html", h); console.log("Installed");
