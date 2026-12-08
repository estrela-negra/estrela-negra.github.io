// Usado por novas_i.py na geração: lê {"id": [tex, display]} no stdin e devolve {"id": html}.
var katex = require(process.env.HOME + "/.local/share/katex-build/node_modules/katex");
var MAC = { "\\sen": "\\operatorname{sen}", "\\tg": "\\operatorname{tg}", "\\cotg": "\\operatorname{cotg}", "\\cossec": "\\operatorname{cossec}", "\\arcsen": "\\operatorname{arcsen}", "\\arctg": "\\operatorname{arctg}" };
var inp = JSON.parse(require("fs").readFileSync(0, "utf8")), out = {};
for (var k in inp) out[k] = katex.renderToString(inp[k][0], { displayMode: !!inp[k][1], throwOnError: false, macros: MAC, strict: "ignore", output: "html" });
process.stdout.write(JSON.stringify(out));
