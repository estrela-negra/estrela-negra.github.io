/* Estrela Negra · newsletter (30/11/2026): grava o e-mail no Firestore (coleção newsletter, só criação pública, leitura só admin).
   O envio dos e-mails ainda não começou: o serviço será escolhido pelo Bruno. */
(function () {
  var CFG = window.EN_FIREBASE || {}, forms = document.querySelectorAll(".nl form");
  if (!forms.length) return;
  var V = "10.12.2", base = "https://www.gstatic.com/firebasejs/" + V + "/", pronto = null;
  function carrega(src) { return new Promise(function (ok, er) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = er; document.head.appendChild(s); }); }
  function fb() {
    if (!pronto) pronto = (window.firebase && firebase.firestore ? Promise.resolve() : (window.firebase ? Promise.resolve() : carrega(base + "firebase-app-compat.js")).then(function () { return firebase.firestore ? null : carrega(base + "firebase-firestore-compat.js"); }))
      .then(function () { if (!firebase.apps.length) firebase.initializeApp(CFG); return firebase.firestore(); });
    return pronto;
  }
  forms.forEach(function (f) {
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var em = f.querySelector("input[type=email]").value.trim().toLowerCase(), ok = f.querySelector("input[type=checkbox]").checked, msg = f.querySelector(".msg"), bt = f.querySelector("button");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { msg.textContent = "Confira o e-mail."; return; }
      if (!ok) { msg.textContent = "Marque a caixa de consentimento para continuar."; return; }
      if (!CFG.apiKey) { msg.textContent = "A inscrição abre em breve."; return; }
      bt.disabled = true; msg.textContent = "Enviando…";
      fb().then(function (db) { return db.collection("newsletter").add({ email: em.slice(0, 200), consentimento: true, origem: (f.dataset.origem || "site").slice(0, 60), criado: firebase.firestore.FieldValue.serverTimestamp() }); })
        .then(function () { f.innerHTML = '<p class="msg">Pronto! Seu e-mail está na lista. Os envios começam em breve, e todo e-mail terá um link para sair da lista.</p>'; })
        .catch(function (e) { bt.disabled = false; msg.textContent = "Não deu para inscrever agora (" + (e.code || "erro") + "). Tente de novo mais tarde."; });
    });
  });
})();
