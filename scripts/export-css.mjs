import fs from "node:fs";
import postcss from "postcss";

const source = postcss.parse(fs.readFileSync(new URL("../app/globals.css", import.meta.url), "utf8"));
const result = postcss.root();
source.nodes.forEach(node => {
  if (node.type === "atrule" && node.name === "keyframes") result.append(node.clone());
  if (node.type === "rule" && /\.(fx-|demo-landscape|compare-)/.test(node.selector)) {
    const copy = node.clone();
    copy.selectors = copy.selectors.map(selector => ".effectary-demo " + selector.replace(/\.canvas-effect\s+/g, ""));
    result.append(copy);
  }
});
result.walkAtRules("keyframes", rule => { rule.params = "effectary-" + rule.params; });
const animationNames = [];
source.walkAtRules("keyframes", rule => animationNames.push(rule.params));
result.walkDecls(/^animation/, decl => {
  for (const name of animationNames) decl.value = decl.value.replace(new RegExp("(?<![\\w-])" + name + "(?![\\w-])", "g"), "effectary-" + name);
});
fs.writeFileSync(new URL("../lib/effect-css.json", import.meta.url), JSON.stringify(result.toString()));
fs.writeFileSync(new URL("../lib/brand-css.json", import.meta.url), JSON.stringify(fs.readFileSync(new URL("../app/systems/brand-preview.css", import.meta.url), "utf8")));
