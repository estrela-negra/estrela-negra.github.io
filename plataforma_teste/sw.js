/* Astra Academy · service worker do aplicativo (23/12/2026)
   Páginas e dados: rede primeiro, cópia guardada se estiver sem internet.
   Arquivos com ?v= e imagens: cópia guardada primeiro, atualizada em segundo plano. */
var V = "astra-app-v2", FIXO = V + "-fixo", PAG = V + "-pag";
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf("astra-app-") === 0 && k.indexOf(V) !== 0; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function guarda(nome, req, res) { if (res && res.ok && res.type === "basic") { var c = res.clone(); caches.open(nome).then(function (k) { k.put(req, c); }).catch(function () {}); } return res; }
self.addEventListener("fetch", function (e) {
  var r = e.request; if (r.method !== "GET") return;
  var u = new URL(r.url); if (u.origin !== self.location.origin || u.pathname.indexOf(self.registration.scope.replace(self.location.origin, "")) !== 0) return;
  if (/\/sw\.js$/.test(u.pathname) || /\.mp4$/i.test(u.pathname)) return; // video vai direto pela rede
  var fixo = /\.(webp|png|jpg|jpeg|svg|woff2|mp3|wav|ogg)$/i.test(u.pathname) || (/\.(css|js)$/i.test(u.pathname) && u.searchParams.has("v"));
  if (fixo) {
    e.respondWith(caches.match(r).then(function (c) {
      var rede = fetch(r).then(function (res) { return guarda(FIXO, r, res); }).catch(function () { return c; });
      return c || rede;
    }));
    return;
  }
  e.respondWith(fetch(r).then(function (res) { return guarda(PAG, r, res); }).catch(function () {
    return caches.match(r, { ignoreSearch: r.mode === "navigate" }).then(function (c) { return c || (r.mode === "navigate" ? caches.match(self.registration.scope) : Response.error()); });
  }));
});
