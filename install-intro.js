require("./install-build.js");
const fs = require("fs");
let h = fs.readFileSync("www/index.html", "utf8");
if (!h.includes("lessons-intro.js")) h = h.replace('<script src="lessons-build.js"></script>', '$&\n<script src="lessons-intro.js"></script>');
if (!h.includes("lessons-intro.js")) { console.log("FAILED: intro not added"); process.exit(1); }
fs.writeFileSync("www/index.html", h); console.log("Introduction added");
