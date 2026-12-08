/* Paginação das listas longas (Bruno, 08/12/2026: "20 elementos por página, contador de páginas na parte inferior").
   Todos os itens continuam no HTML (bom para busca do Google); só a exibição é dividida. Respeita os filtros (.filtros). */
(function () {
  var POR = 20;
  var LISTAS = [".nt-g > .nt-c", "section.acervo > a", "section.lista .g4 > .it", "section.lista .g3 > .foto"];
  function iniciar(sel) {
    var els = [].slice.call(document.querySelectorAll(sel));
    if (els.length <= POR) return;
    var box = els[0].parentNode, acervo = box.matches("section.acervo");
    var nav = document.createElement("nav"); nav.className = "pg"; nav.setAttribute("aria-label", "Páginas");
    box.parentNode.insertBefore(nav, box.nextSibling);
    if (acervo) box.appendChild(nav);
    var pag = parseInt(new URLSearchParams(location.search).get("p"), 10) || 1;
    function visiveis() { return els.filter(function (e) { return e.style.display !== "none"; }); }
    function bt(txt, p, off, cls, atual) {
      var b = document.createElement(off || atual ? "span" : "button");
      b.className = "pg-b" + (cls ? " " + cls : "") + (atual ? " on" : "") + (off ? " off" : "");
      b.textContent = txt; if (!off && !atual) b.dataset.p = p;
      if (atual) b.setAttribute("aria-current", "page");
      nav.appendChild(b);
    }
    function mostrar(rolar) {
      var v = visiveis(), n = Math.max(1, Math.ceil(v.length / POR));
      if (pag > n) pag = n; if (pag < 1) pag = 1;
      els.forEach(function (e) { e.classList.remove("pg-off"); });
      v.forEach(function (e, i) { if (i < (pag - 1) * POR || i >= pag * POR) e.classList.add("pg-off"); });
      if (acervo) box.querySelectorAll("h3").forEach(function (h) {
        var x = h.nextElementSibling, tem = false;
        while (x && x.tagName !== "H3") { if (x.tagName === "A" && !x.classList.contains("pg-off") && x.style.display !== "none") { tem = true; break; } x = x.nextElementSibling; }
        h.classList.toggle("pg-off", !tem);
      });
      nav.innerHTML = "";
      if (n <= 1) { nav.hidden = true; return; }
      nav.hidden = false;
      bt("‹", pag - 1, pag === 1, "pg-s");
      var ult = 0;
      for (var p = 1; p <= n; p++) {
        if (p === 1 || p === n || Math.abs(p - pag) <= 1) {
          if (ult && p - ult > 1) { var r = document.createElement("span"); r.className = "pg-r"; r.textContent = "…"; nav.appendChild(r); }
          bt(String(p), p, false, "", p === pag); ult = p;
        }
      }
      bt("›", pag + 1, pag === n, "pg-s");
      var c = document.createElement("span"); c.className = "pg-c";
      c.textContent = "Página " + pag + " de " + n + " · " + v.length + " itens"; nav.appendChild(c);
      var u = new URL(location.href); if (pag > 1) u.searchParams.set("p", pag); else u.searchParams.delete("p");
      history.replaceState(null, "", u);
      if (rolar) { var y = box.getBoundingClientRect().top + window.pageYOffset - 120; window.scrollTo({ top: Math.max(0, y), behavior: "smooth" }); }
    }
    nav.addEventListener("click", function (ev) { var b = ev.target.closest("button[data-p]"); if (!b) return; pag = parseInt(b.dataset.p, 10); mostrar(true); });
    document.addEventListener("click", function (ev) { if (ev.target.closest(".filtros button")) setTimeout(function () { pag = 1; mostrar(false); }, 0); });
    mostrar(false);
  }
  function rodar() { LISTAS.forEach(iniciar); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", rodar); else rodar();
})();
