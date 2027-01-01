const fs = require("fs");
const path = require("path");
const { bindCalculator } = require("../src/calculator");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const markup = html.replace(/^[\s\S]*?<html[^>]*>|<\/html>\s*$/g, "");

function loadPage(doc) {
  doc.documentElement.lang = "en";
  doc.documentElement.innerHTML = markup;
  bindCalculator(doc);
  return doc;
}

module.exports = { loadPage };
