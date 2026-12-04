/* Estrela Negra · contador de leituras e botões de compartilhar (04/12/2026, pedido do Bruno:
   "tem como colocar contabilizador de acessos e visitas no site e nas páginas das matérias? coloque botões para as pessoas compartilharem").
   Contador: Firestore (projeto estrela--site) pela API REST, sem SDK, sem cookie e sem dado pessoal. Cada página tem um documento
   visitas/{caminho} com o campo n; o documento visitas/_site soma o site todo. Conta 1 vez por página por sessão do navegador.
   Só aparece depois que as regras de /visitas estiverem publicadas (comunidade/firestore.rules); até lá, falha em silêncio. */
(function () {
  var D = document, CFG = window.EN_FIREBASE || { apiKey: "AIzaSyDrPP2SqAd1AuzG0A4BXiGtfOUVv6ozV_w", projectId: "estrela--site" };
  var BASE = "projects/" + CFG.projectId + "/databases/(default)/documents/visitas/";
  var API = "https://firestore.googleapis.com/v1/";
  var MIN_PAG = 10; /* abaixo disso o número da página não aparece */
  var host = location.hostname;
  var real = /github\.io$/.test(host) || /estrela-negra/.test(host);

  var cam = location.pathname.replace(/index\.html$/, "").replace(/^\/+|\/+$/g, "");
  var id = cam ? cam.replace(/\//g, "|").slice(0, 200) : "inicio";

  function fmt(n) { return (+n).toLocaleString("pt-BR"); }
  function el(t, c, h) { var x = D.createElement(t); if (c) x.className = c; if (h != null) x.innerHTML = h; return x; }
  var OLHO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5C6.5 5 2.7 9.2 1.5 12c1.2 2.8 5 7 10.5 7s9.3-4.2 10.5-7C21.3 9.2 17.5 5 12 5zm0 11.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-2.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>';

  /* ---------------- botões de compartilhar ---------------- */
  var art = D.querySelector("article.art"), txt = D.querySelector("article.texto");
  var alvo = art || txt;
  var ogt = D.querySelector('meta[property="og:title"]');
  var titulo = ((ogt && ogt.content) || D.title).split(" · Estrela Negra")[0].trim();
  var url = (D.querySelector('link[rel="canonical"]') || {}).href || location.href.split("#")[0];
  var IC = {
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    tg: '<svg viewBox="0 0 24 24"><path d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13 1.4 11.5c-1-.3-1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4z"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.7-5.9 6.7H1.4l7.7-8.8L1 2.5h6.8l4.7 6.2 5.3-6.2zm-1.2 17h1.8L6.6 4.3H4.7l11.9 15.2z"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',
    in: '<svg viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    lk: '<svg viewBox="0 0 24 24"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zm-2.1 6.3a4.5 4.5 0 0 1-3.2-7.7l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a2.5 2.5 0 0 0 3.5 3.5l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a4.5 4.5 0 0 1-3.1 1.4zm7.4-5.3a1 1 0 0 1-.7-1.7l2.1-2.1a2.5 2.5 0 0 0-3.5-3.5l-2.1 2.1a1 1 0 1 1-1.4-1.4l2.1-2.1a4.5 4.5 0 0 1 6.4 6.4l-2.1 2.1a1 1 0 0 1-.8.2z"/></svg>',
    sh: '<svg viewBox="0 0 24 24"><path d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1z"/></svg>'
  };
  function barra(onde) {
    var u = encodeURIComponent(url), t = encodeURIComponent(titulo), tu = encodeURIComponent(titulo + " " + url);
    var b = el("div", "en-share en-share-" + onde);
    var h = '<span class="en-share-r">' + (onde === "fim" ? "Gostou? Compartilhe" : "Compartilhar") + "</span><div>";
    if (navigator.share) h += '<button type="button" data-sh="nat" class="nat" aria-label="Compartilhar">' + IC.sh + "<i>Compartilhar</i></button>";
    h += '<a href="https://wa.me/?text=' + tu + '" target="_blank" rel="noopener" data-sh="whatsapp" aria-label="Compartilhar no WhatsApp">' + IC.wa + "</a>";
    h += '<a href="https://t.me/share/url?url=' + u + "&text=" + t + '" target="_blank" rel="noopener" data-sh="telegram" aria-label="Compartilhar no Telegram">' + IC.tg + "</a>";
    h += '<a href="https://x.com/intent/post?text=' + t + "&url=" + u + '" target="_blank" rel="noopener" data-sh="x" aria-label="Compartilhar no X">' + IC.x + "</a>";
    h += '<a href="https://www.facebook.com/sharer/sharer.php?u=' + u + '" target="_blank" rel="noopener" data-sh="facebook" aria-label="Compartilhar no Facebook">' + IC.fb + "</a>";
    h += '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + u + '" target="_blank" rel="noopener" data-sh="linkedin" aria-label="Compartilhar no LinkedIn">' + IC.in + "</a>";
    h += '<button type="button" data-sh="copiar" aria-label="Copiar o link">' + IC.lk + "<i>Copiar link</i></button></div>";
    b.innerHTML = h;
    b.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest("[data-sh]"); if (!a) return;
      var rede = a.getAttribute("data-sh");
      if (window.gtag) gtag("event", "share", { method: rede, item_id: "/" + cam });
      if (rede === "nat") { ev.preventDefault(); navigator.share({ title: titulo, url: url }).catch(function () {}); }
      if (rede === "copiar") {
        ev.preventDefault();
        var ok = function () { var i = a.querySelector("i"); i.textContent = "Link copiado"; a.classList.add("ok"); setTimeout(function () { i.textContent = "Copiar link"; a.classList.remove("ok"); }, 2200); };
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, function () { prompt("Copie o link:", url); });
        else prompt("Copie o link:", url);
      }
    });
    return b;
  }
  if (alvo && !/privacidade|repositorio\/politica/.test(cam)) {
    if (art) {
      var meta = art.querySelector(".meta2");
      var fig = art.querySelector("figure");
      var topo = barra("topo");
      if (meta) meta.parentNode.insertBefore(topo, meta.nextSibling); else if (fig) fig.parentNode.insertBefore(topo, fig); else art.insertBefore(topo, art.firstChild);
    } else {
      txt.insertBefore(barra("topo"), txt.firstChild);
    }
    var com = D.getElementById("en-comentarios");
    var fim = barra("fim");
    if (com) com.parentNode.insertBefore(fim, com); else alvo.appendChild(fim);
  }

  /* ---------------- contador ---------------- */
  function valor(doc) { return doc && doc.fields && doc.fields.n ? +(doc.fields.n.integerValue || 0) : 0; }
  function mostra(pag, site) {
    if (alvo && pag >= MIN_PAG) {
      var s = el("span", "en-vis", OLHO + "<b>" + fmt(pag) + "</b> " + (pag === 1 ? "leitura" : "leituras"));
      var meta = art && art.querySelector(".meta2");
      if (meta) meta.appendChild(s);
      else { var bt = D.querySelector(".en-share-topo .en-share-r"); if (bt) bt.parentNode.insertBefore(s, bt.nextSibling); }
    }
    var rod = D.querySelector("footer.rod .w2 .w .sim") || D.querySelector("footer.rod .w2 .w");
    if (rod && site > 0) { var r = el("span", "en-vis-site", OLHO + fmt(site) + (site === 1 ? " visita ao site" : " visitas ao site")); rod.parentNode.insertBefore(r, rod); }
  }
  function ler() {
    var docs = ["projects/" + CFG.projectId + "/databases/(default)/documents/visitas/" + id, "projects/" + CFG.projectId + "/databases/(default)/documents/visitas/_site"];
    return fetch(API + "projects/" + CFG.projectId + "/databases/(default)/documents:batchGet?key=" + CFG.apiKey, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ documents: docs }) })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (arr) { var m = {}; arr.forEach(function (x) { if (x.found) m[x.found.name.split("/").pop()] = valor(x.found); }); return m; });
  }
  function soma() {
    var w = function (doc) { return { transform: { document: BASE + doc, fieldTransforms: [{ fieldPath: "n", increment: { integerValue: "1" } }] } }; };
    return fetch(API + "projects/" + CFG.projectId + "/databases/(default)/documents:commit?key=" + CFG.apiKey, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ writes: [w(id), w("_site")] }) })
      .then(function (r) { if (!r.ok) throw r.status; });
  }
  var visto = false, chave = "en_vis_" + id;
  try { visto = sessionStorage.getItem(chave) === "1"; } catch (e) {}
  var conta = (!real || visto) ? Promise.resolve() : soma().then(function () { try { sessionStorage.setItem(chave, "1"); } catch (e) {} });
  conta.catch(function () {}).then(ler).then(function (m) { mostra(m[id] || 0, m._site || 0); }).catch(function () {});
})();
