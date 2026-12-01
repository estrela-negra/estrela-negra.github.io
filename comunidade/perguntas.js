/* Estrela Negra · "Pergunte ao Estrela Negra" (30/11/2026). Mesmo Firebase das Discussões (projeto estrela--site).
   Coleção perguntas/{id} + perguntas/{id}/votos/{uid}: 1 voto por pessoa, gravado no mesmo lote do contador (regras em firestore.rules). */
(function () {
  var CFG = window.EN_FIREBASE || {}, ADM = CFG.admins || [], alvo = document.getElementById("en-perguntas");
  if (!alvo) return;
  if (!CFG.apiKey) { alvo.innerHTML = '<p class="en-off">As perguntas abrem em breve.</p>'; return; }
  var V = "10.12.2", base = "https://www.gstatic.com/firebasejs/" + V + "/";
  function carrega(src) { return new Promise(function (ok, er) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = er; document.head.appendChild(s); }); }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var db, auth, eu = null, meus = {}, ordem = "votos", lista = [], ultimo = 0;
  function admin() { return eu && ADM.indexOf(eu.uid) >= 0; }
  (window.firebase && firebase.apps ? Promise.resolve() : carrega(base + "firebase-app-compat.js").then(function () { return Promise.all([carrega(base + "firebase-auth-compat.js"), carrega(base + "firebase-firestore-compat.js")]); }))
    .then(inicia).catch(function () { alvo.innerHTML = '<p class="en-off">Não foi possível carregar as perguntas agora.</p>'; });
  function inicia() {
    if (!firebase.apps.length) firebase.initializeApp(CFG);
    auth = firebase.auth(); db = firebase.firestore();
    auth.onAuthStateChanged(function (u) { eu = u; meus = {}; desenha(); ouve(); });
    alvo.addEventListener("click", clique); alvo.addEventListener("submit", envia);
  }
  var desliga = null;
  function ouve() {
    if (desliga) desliga();
    desliga = db.collection("perguntas").orderBy(ordem === "votos" ? "votos" : "criado", "desc").limit(200).onSnapshot(function (snap) {
      lista = []; snap.forEach(function (d) { var x = d.data(); x.id = d.id; if (!x.removido) lista.push(x); });
      if (eu) Promise.all(lista.map(function (x) { return db.doc("perguntas/" + x.id + "/votos/" + eu.uid).get().then(function (v) { meus[x.id] = v.exists; }); })).then(itens); else itens();
    }, function (e) { var l = alvo.querySelector(".pq-lista"); if (l) l.innerHTML = '<p class="en-off">Erro ao carregar (' + esc(e.code) + ').</p>'; });
  }
  function desenha() {
    var topo = eu ? '<div class="en-eu"><img src="' + esc(eu.photoURL) + '" alt=""><span>' + esc(eu.displayName) + '</span><button class="en-lk" data-a="sair">Sair</button></div>' +
      '<form class="en-novo pq-form"><textarea maxlength="300" minlength="10" required placeholder="Qual é a sua pergunta sobre o universo? (até 300 caracteres)"></textarea><button class="en-bt">Enviar pergunta</button></form>'
      : '<button class="en-google" data-a="entrar"><span>G</span> Entrar com Google para perguntar e votar</button>';
    alvo.innerHTML = '<div class="en-f" style="margin-top:8px">' + topo + '<div class="en-tabs"><button data-o="votos" class="' + (ordem === "votos" ? "on" : "") + '">Mais votadas</button><button data-o="novas" class="' + (ordem === "novas" ? "on" : "") + '">Mais novas</button></div><div class="pq-lista"><p class="en-off">Carregando…</p></div><p class="en-regras">Uma pergunta por envio, sem links nem dados pessoais. As mais votadas viram vídeo. <a href="../privacidade/">Privacidade e regras</a></p></div>';
  }
  function itens() {
    var l = alvo.querySelector(".pq-lista"); if (!l) return;
    if (!lista.length) { l.innerHTML = '<p class="en-off">Ainda não tem perguntas. Mande a primeira!</p>'; return; }
    l.innerHTML = lista.map(function (x) {
      var v = meus[x.id], dono = eu && x.uid === eu.uid;
      return '<div class="pq-it"><div class="pq-v"><b>' + (x.votos || 0) + '</b><button data-a="voto" data-id="' + x.id + '" class="' + (v ? "on" : "") + '" aria-pressed="' + (v ? "true" : "false") + '">' + (v ? "Votado" : "Votar") + "</button></div>" +
        '<div class="pq-c"><p>' + (x.virouVideo ? '<span class="pq-tag">' + (x.videoUrl ? '<a href="' + esc(x.videoUrl) + '" rel="nofollow">Virou vídeo</a>' : "Virou vídeo") + "</span>" : "") + esc(x.texto) + '</p><small>' + esc(x.nome || "Anônimo") + "</small>" +
        ((dono || admin()) ? ' · <button class="en-lk" data-a="remove" data-id="' + x.id + '">Remover</button>' : "") +
        (admin() ? ' · <button class="en-lk" data-a="video" data-id="' + x.id + '">' + (x.virouVideo ? "Desmarcar vídeo" : "Marcar: virou vídeo") + "</button>" : "") + "</div></div>";
    }).join("");
  }
  function entrar() { auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function (e) { if (e.code !== "auth/popup-closed-by-user") alert("Não deu para entrar: " + e.message); }); }
  function clique(ev) {
    var b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.o) { ordem = b.dataset.o; alvo.querySelectorAll(".en-tabs button").forEach(function (x) { x.classList.toggle("on", x === b); }); ouve(); return; }
    var a = b.dataset.a, id = b.dataset.id; if (!a) return;
    if (a === "entrar") return entrar();
    if (a === "sair") return auth.signOut();
    if (!eu) return entrar();
    var ref = db.doc("perguntas/" + id);
    if (a === "voto") {
      b.disabled = true; var lote = db.batch(), vref = db.doc("perguntas/" + id + "/votos/" + eu.uid), ja = meus[id];
      if (ja) { lote.delete(vref); lote.update(ref, { votos: firebase.firestore.FieldValue.increment(-1) }); }
      else { lote.set(vref, { criado: firebase.firestore.FieldValue.serverTimestamp() }); lote.update(ref, { votos: firebase.firestore.FieldValue.increment(1) }); }
      lote.commit().then(function () { meus[id] = !ja; itens(); }).catch(function (e) { alert("Não deu para votar (" + e.code + ")."); b.disabled = false; });
    } else if (a === "remove") { if (confirm("Remover esta pergunta?")) ref.update({ removido: true }); }
    else if (a === "video" && admin()) {
      var x = lista.filter(function (y) { return y.id === id; })[0];
      if (x.virouVideo) ref.update({ virouVideo: false, videoUrl: "" });
      else { var u = prompt("Link do vídeo (opcional):", "") || ""; ref.update({ virouVideo: true, videoUrl: u.slice(0, 300) }); }
    }
  }
  function envia(ev) {
    if (!ev.target.classList.contains("pq-form")) return; ev.preventDefault();
    var ta = ev.target.querySelector("textarea"), t = ta.value.trim();
    if (t.length < 10) return alert("Escreva a pergunta com pelo menos 10 caracteres.");
    if (/https?:\/\//i.test(t)) return alert("Sem links na pergunta, por favor.");
    if (Date.now() - ultimo < 30000) return alert("Espere alguns segundos antes de mandar outra.");
    ultimo = Date.now();
    db.collection("perguntas").add({ uid: eu.uid, nome: (eu.displayName || "").slice(0, 80), foto: eu.photoURL || "", texto: t.slice(0, 300), votos: 0, virouVideo: false, videoUrl: "", removido: false, criado: firebase.firestore.FieldValue.serverTimestamp() })
      .then(function () { ta.value = ""; }).catch(function (e) { alert("Não deu para enviar (" + e.code + ")."); });
  }
})();
