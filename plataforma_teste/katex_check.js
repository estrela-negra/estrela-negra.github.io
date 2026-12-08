// Confere as fórmulas TeX de um arquivo de conteúdo: node katex_check.js conteudo/x.json  → lista as que não compilam.
var katex = require(process.env.HOME + "/.local/share/katex-build/node_modules/katex");
var MAC = { "\\sen": "\\operatorname{sen}", "\\tg": "\\operatorname{tg}", "\\cotg": "\\operatorname{cotg}", "\\cossec": "\\operatorname{cossec}", "\\arcsen": "\\operatorname{arcsen}", "\\arctg": "\\operatorname{arctg}" };
var d = JSON.parse(require("fs").readFileSync(process.argv[2], "utf8")), n = 0, bad = 0, uni = 0;
(function anda(x, onde) {
  if (typeof x === "string") {
    var re = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g, m;
    while ((m = re.exec(x))) { n++; try { katex.renderToString(m[1] || m[2], { displayMode: !!m[2], throwOnError: true, macros: MAC, strict: "ignore" }); } catch (e) { bad++; console.log("ERRO " + onde + ": " + (m[1] || m[2]).slice(0, 120) + "\n   → " + e.message.slice(0, 160)); } }
    if (/class=\\?"f\\?"/.test(x)) uni++;
  } else if (x && typeof x === "object") for (var k in x) anda(x[k], onde + "." + k);
})(d, "");
console.log(n + " fórmulas, " + bad + " com erro" + (uni ? ", " + uni + " strings ainda com <span class=\"f\"> (converter)" : ""));
