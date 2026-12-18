// Service worker del Entrenador ATC: toda la app funciona sin conexión.
// - App, temas, inglés, exámenes y esquemas: se guardan al instalar cada versión y se sirven al momento desde el móvil.
// - Psicotécnicos (páginas del cuadernillo), fuentes y librerías: caché aparte que no se borra al actualizar;
//   se rellena sola en segundo plano cuando hay conexión.
// - Audios: se guardan al escucharlos o al tocar «Descargar».
const V = "atc-fc96ed5c4a";
const AUDIO = "atc-audio-v2";
const EXT = "atc-ext-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "audios.json", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "ingles.json.enc", "crypt.json", "app.html.enc", "temas/tema1.json.enc", "temas/tema10.json.enc", "temas/tema2.json.enc", "temas/tema3.json.enc", "temas/tema4.json.enc", "temas/tema5.json.enc", "temas/tema6.json.enc", "temas/tema7.json.enc", "temas/tema8.json.enc", "temas/tema9.json.enc", "examenes.json.enc", "videos/tema1.json.enc", "videos/tema10.json.enc", "videos/tema2.json.enc", "videos/tema3.json.enc", "videos/tema4.json.enc", "videos/tema5.json.enc", "videos/tema6.json.enc", "videos/tema7.json.enc", "videos/tema8.json.enc", "videos/tema9.json.enc", "videos/temaen.json.enc"];
const PSICO = ["psico/sim5/q01.webp.enc", "psico/sim5/q02.webp.enc", "psico/sim5/q03.webp.enc", "psico/sim5/q04.webp.enc", "psico/sim5/q05.webp.enc", "psico/sim5/q06.webp.enc", "psico/sim5/q07.webp.enc", "psico/sim5/q08.webp.enc", "psico/sim5/q09.webp.enc", "psico/sim5/q10.webp.enc", "psico/sim5/q11.webp.enc", "psico/sim5/q12.webp.enc", "psico/sim5/q13.webp.enc", "psico/sim5/q14.webp.enc", "psico/sim5/q15.webp.enc", "psico/sim5/q16.webp.enc", "psico/sim5/q17.webp.enc", "psico/sim5/q18.webp.enc", "psico/sim5/q19.webp.enc", "psico/sim5/q20.webp.enc", "psico/sim5/q21.webp.enc", "psico/sim5/q22.webp.enc", "psico/sim5/q23.webp.enc", "psico/sim5/q24.webp.enc", "psico/sim5/q25.webp.enc", "psico/sim5/q26.webp.enc", "psico/sim5/q27.webp.enc", "psico/sim5/q28.webp.enc", "psico/sim5/q29.webp.enc", "psico/sim5/q30.webp.enc", "psico/sim5/q31.webp.enc", "psico/sim5/q32.webp.enc", "psico/sim5/q33.webp.enc", "psico/sim5/q34.webp.enc", "psico/sim5/q35.webp.enc", "psico/sim5/q36.webp.enc", "psico/sim5/q37.webp.enc", "psico/sim5/q38.webp.enc", "psico/sim5/s39.webp.enc", "psico/sim5/s40.webp.enc", "psico/sim5/s41.webp.enc", "psico/sim5/s42.webp.enc", "psico/sim5/s43.webp.enc", "psico/sim5/s44.webp.enc", "psico/sim5/s45.webp.enc", "psico/sim5/s46.webp.enc", "psico/sim5/s47.webp.enc", "psico/sim5/s48.webp.enc", "psico/sim5/s49.webp.enc", "psico/sim5/s50.webp.enc", "psico/sim5/s51.webp.enc", "psico/sim5/s52.webp.enc", "psico/sim5/s53.webp.enc", "psico/sim5/s54.webp.enc", "psico/sim5/s55.webp.enc", "psico/sim5/s56.webp.enc", "psico/sim6/q01.webp.enc", "psico/sim6/q02.webp.enc", "psico/sim6/q03.webp.enc", "psico/sim6/q04.webp.enc", "psico/sim6/q05.webp.enc", "psico/sim6/q06.webp.enc", "psico/sim6/q07.webp.enc", "psico/sim6/q08.webp.enc", "psico/sim6/q09.webp.enc", "psico/sim6/q10.webp.enc", "psico/sim6/q11.webp.enc", "psico/sim6/q12.webp.enc", "psico/sim6/q13.webp.enc", "psico/sim6/q14.webp.enc", "psico/sim6/q15.webp.enc", "psico/sim6/q16.webp.enc", "psico/sim6/q17.webp.enc", "psico/sim6/q18.webp.enc", "psico/sim6/q19.webp.enc", "psico/sim6/q20.webp.enc", "psico/sim6/q21.webp.enc", "psico/sim6/q22.webp.enc", "psico/sim6/q23.webp.enc", "psico/sim6/q24.webp.enc", "psico/sim6/q25.webp.enc", "psico/sim6/q26.webp.enc", "psico/sim6/q27.webp.enc", "psico/sim6/q28.webp.enc", "psico/sim6/q29.webp.enc", "psico/sim6/q30.webp.enc", "psico/sim6/q31.webp.enc", "psico/sim6/q32.webp.enc", "psico/sim6/q33.webp.enc", "psico/sim6/q34.webp.enc", "psico/sim6/q35.webp.enc", "psico/sim6/q36.webp.enc", "psico/sim6/s37.webp.enc", "psico/sim6/s38.webp.enc", "psico/sim6/s39.webp.enc", "psico/sim6/s40.webp.enc", "psico/sim6/s41.webp.enc", "psico/sim6/s42.webp.enc", "psico/sim6/s43.webp.enc", "psico/sim6/s44.webp.enc", "psico/sim6/s45.webp.enc", "psico/sim6/s46.webp.enc", "psico/sim6/s47.webp.enc", "psico/sim6/s48.webp.enc", "psico/sim6/s49.webp.enc", "psico/sim6/s50.webp.enc", "psico/sim6/s51.webp.enc", "psico/sim6/s52.webp.enc", "psico/sim6/s53.webp.enc", "psico/sim6/s54.webp.enc", "psico/sim6/s55.webp.enc", "psico/sim6/s56.webp.enc", "psico/sim7/q01.webp.enc", "psico/sim7/q02.webp.enc", "psico/sim7/q03.webp.enc", "psico/sim7/q04.webp.enc", "psico/sim7/q05.webp.enc", "psico/sim7/q06.webp.enc", "psico/sim7/q07.webp.enc", "psico/sim7/q08.webp.enc", "psico/sim7/q09.webp.enc", "psico/sim7/q10.webp.enc", "psico/sim7/q11.webp.enc", "psico/sim7/q12.webp.enc", "psico/sim7/q13.webp.enc", "psico/sim7/q14.webp.enc", "psico/sim7/q15.webp.enc", "psico/sim7/q16.webp.enc", "psico/sim7/q17.webp.enc", "psico/sim7/q18.webp.enc", "psico/sim7/q19.webp.enc", "psico/sim7/q20.webp.enc", "psico/sim7/q21.webp.enc", "psico/sim7/q22.webp.enc", "psico/sim7/q23.webp.enc", "psico/sim7/q24.webp.enc", "psico/sim7/q25.webp.enc", "psico/sim7/q26.webp.enc", "psico/sim7/q27.webp.enc", "psico/sim7/q28.webp.enc", "psico/sim7/q29.webp.enc", "psico/sim7/q30.webp.enc", "psico/sim7/q31.webp.enc", "psico/sim7/q32.webp.enc", "psico/sim7/q33.webp.enc", "psico/sim7/q34.webp.enc", "psico/sim7/q35.webp.enc", "psico/sim7/q36.webp.enc", "psico/sim7/q37.webp.enc", "psico/sim7/s38.webp.enc", "psico/sim7/s39.webp.enc", "psico/sim7/s40.webp.enc", "psico/sim7/s41.webp.enc", "psico/sim7/s42.webp.enc", "psico/sim7/s43.webp.enc", "psico/sim7/s44.webp.enc", "psico/sim7/s45.webp.enc", "psico/sim7/s46.webp.enc", "psico/sim7/s47.webp.enc", "psico/sim7/s48.webp.enc", "psico/sim7/s49.webp.enc", "psico/sim7/s50.webp.enc", "psico/sim7/s51.webp.enc", "psico/sim7/s52.webp.enc", "psico/sim7/s53.webp.enc", "psico/sim7/s54.webp.enc", "psico/sim7/s55.webp.enc", "psico/sim7/s56.webp.enc", "psico/sim7/s57.webp.enc", "psico/sim7/s58.webp.enc", "psico/sim8/q01.webp.enc", "psico/sim8/q02.webp.enc", "psico/sim8/q03.webp.enc", "psico/sim8/q04.webp.enc", "psico/sim8/q05.webp.enc", "psico/sim8/q06.webp.enc", "psico/sim8/q07.webp.enc", "psico/sim8/q08.webp.enc", "psico/sim8/q09.webp.enc", "psico/sim8/q10.webp.enc", "psico/sim8/q11.webp.enc", "psico/sim8/q12.webp.enc", "psico/sim8/q13.webp.enc", "psico/sim8/q14.webp.enc", "psico/sim8/q15.webp.enc", "psico/sim8/q16.webp.enc", "psico/sim8/q17.webp.enc", "psico/sim8/q18.webp.enc", "psico/sim8/q19.webp.enc", "psico/sim8/q20.webp.enc", "psico/sim8/q21.webp.enc", "psico/sim8/q22.webp.enc", "psico/sim8/q23.webp.enc", "psico/sim8/q24.webp.enc", "psico/sim8/q25.webp.enc", "psico/sim8/q26.webp.enc", "psico/sim8/q27.webp.enc", "psico/sim8/q28.webp.enc", "psico/sim8/q29.webp.enc", "psico/sim8/q30.webp.enc", "psico/sim8/q31.webp.enc", "psico/sim8/q32.webp.enc", "psico/sim8/q33.webp.enc", "psico/sim8/q34.webp.enc", "psico/sim8/q35.webp.enc", "psico/sim8/q36.webp.enc", "psico/sim8/q37.webp.enc", "psico/sim8/q38.webp.enc", "psico/sim8/s39.webp.enc", "psico/sim8/s40.webp.enc", "psico/sim8/s41.webp.enc", "psico/sim8/s42.webp.enc", "psico/sim8/s43.webp.enc", "psico/sim8/s44.webp.enc", "psico/sim8/s45.webp.enc", "psico/sim8/s46.webp.enc", "psico/sim8/s47.webp.enc", "psico/sim8/s48.webp.enc", "psico/sim8/s49.webp.enc", "psico/sim8/s50.webp.enc", "psico/sim8/s51.webp.enc", "psico/sim8/s52.webp.enc", "psico/sim8/s53.webp.enc", "psico/sim8/s54.webp.enc", "psico/sim8/s55.webp.enc", "psico/sim8/s56.webp.enc", "psico/sim8/s57.webp.enc", "psico/sim8/s58.webp.enc", "psico/sim8/s59.webp.enc", "psico/sim8/s60.webp.enc", "psico/sim8/s61.webp.enc", "psico/sim8/s62.webp.enc", "psico/sim8/s63.webp.enc", "psico/sim8/s64.webp.enc", "psico/sim9/q01.webp.enc", "psico/sim9/q02.webp.enc", "psico/sim9/q03.webp.enc", "psico/sim9/q04.webp.enc", "psico/sim9/q05.webp.enc", "psico/sim9/q06.webp.enc", "psico/sim9/q07.webp.enc", "psico/sim9/q08.webp.enc", "psico/sim9/q09.webp.enc", "psico/sim9/q10.webp.enc", "psico/sim9/q11.webp.enc", "psico/sim9/q12.webp.enc", "psico/sim9/q13.webp.enc", "psico/sim9/q14.webp.enc", "psico/sim9/q15.webp.enc", "psico/sim9/q16.webp.enc", "psico/sim9/q17.webp.enc", "psico/sim9/q18.webp.enc", "psico/sim9/q19.webp.enc", "psico/sim9/q20.webp.enc", "psico/sim9/q21.webp.enc", "psico/sim9/q22.webp.enc", "psico/sim9/q23.webp.enc", "psico/sim9/q24.webp.enc", "psico/sim9/q25.webp.enc", "psico/sim9/q26.webp.enc", "psico/sim9/q27.webp.enc", "psico/sim9/q28.webp.enc", "psico/sim9/q29.webp.enc", "psico/sim9/q30.webp.enc", "psico/sim9/q31.webp.enc", "psico/sim9/q32.webp.enc", "psico/sim9/q33.webp.enc", "psico/sim9/q34.webp.enc", "psico/sim9/q35.webp.enc", "psico/sim9/q36.webp.enc", "psico/sim9/q37.webp.enc", "psico/sim9/s38.webp.enc", "psico/sim9/s39.webp.enc", "psico/sim9/s40.webp.enc", "psico/sim9/s41.webp.enc", "psico/sim9/s42.webp.enc", "psico/sim9/s43.webp.enc", "psico/sim9/s44.webp.enc", "psico/sim9/s45.webp.enc", "psico/sim9/s46.webp.enc", "psico/sim9/s47.webp.enc", "psico/sim9/s48.webp.enc", "psico/sim9/s49.webp.enc", "psico/sim9/s50.webp.enc", "psico/sim9/s51.webp.enc", "psico/sim9/s52.webp.enc", "psico/sim9/s53.webp.enc", "psico/sim9/s54.webp.enc", "psico/sim9/s55.webp.enc", "psico/sim9/s56.webp.enc", "psico/sim9/s57.webp.enc", "psico/sim9/s58.webp.enc", "psico/sim9/s59.webp.enc", "psico/sim9/s60.webp.enc", "psico/sim9/s61.webp.enc", "psico/sim9/s62.webp.enc", "psico/sim9/s63.webp.enc"];
const LIBS = ["https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Kalam:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"];
const KEEP = [V, AUDIO, EXT];
// red con tiempo máximo: con poca cobertura (metro, ascensor) no se queda esperando
const net = (req, ms) => new Promise((ok, ko) => { const t = setTimeout(() => ko(new Error("lenta")), ms); fetch(req).then(r => { clearTimeout(t); ok(r); }, e => { clearTimeout(t); ko(e); }); });
self.addEventListener("install", e => {
  // cache "reload": siempre la copia nueva del servidor, nunca una vieja de la caché del navegador
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !KEEP.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
  rellenar();
});
self.addEventListener("message", e => { if (e.data === "rellenar") e.waitUntil(rellenar()); });
// baja en segundo plano lo que falte (psicotécnicos y librerías); si se corta, sigue la próxima vez
let rellenando = null;
function rellenar(){
  if (rellenando) return rellenando;
  rellenando = (async () => {
    const c = await caches.open(EXT);
    let fallos = 0;
    for (const u of PSICO.concat(LIBS)) {
      const abs = new URL(u, self.registration.scope).href;
      if (await c.match(abs)) continue;
      try { const r = await net(abs, 30000); if (r.ok) { await c.put(abs, r); fallos = 0; } }
      catch (err) { if (++fallos >= 3) break; } // sin conexión: lo intenta la próxima vez
    }
  })().finally(() => { rellenando = null; });
  return rellenando;
}
async function deCache(req){
  return (await caches.match(req, {ignoreSearch: true})) || (req.mode === "navigate" ? (await caches.match("./")) || caches.match("index.html") : undefined);
}
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.endsWith(".mp3.enc")) return; // cifrados: la página los descifra y guarda
  if (url.origin === location.origin && url.pathname.endsWith(".mp3")) {
    // audios: primero el guardado; si no está, se baja y se guarda
    e.respondWith(caches.open(AUDIO).then(c => c.match(url.href).then(hit => hit || fetch(url.href).then(r => { if (r.status === 200) c.put(url.href, r.clone()); return r; }))));
    return;
  }
  // fuentes, librerías y psicotécnicos: lo guardado primero; si no está, se baja (con tiempo máximo) y se guarda
  const ext = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || url.hostname === "cdnjs.cloudflare.com";
  if (ext || (url.origin === location.origin && url.pathname.includes("/psico/"))) {
    e.respondWith(caches.open(EXT).then(async c => {
      const hit = (await c.match(req.url)) || (await caches.match(req.url));
      if (hit) return hit;
      try { const r = await net(req, ext ? 4000 : 20000); if (r.ok || r.type === "opaque") c.put(req.url, r.clone()); return r; }
      catch (err) { return new Response("", {status: 504}); }
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // la app: si no hay conexión, al momento desde el móvil; si la hay, la red primero (para recibir
  // actualizaciones) pero sin esperar más de 2,5 s: luego, la copia guardada
  e.respondWith((async () => {
    if (self.navigator && self.navigator.onLine === false) { const hit = await deCache(req); if (hit) return hit; }
    // temas, inglés, esquemas…: van con cada versión (se guardan al instalarla), así que se sirven al momento
    if (req.mode !== "navigate") { const hit = await (await caches.open(V)).match(req, {ignoreSearch: true}); if (hit) return hit; }
    const lejos = fetch(req.mode === "navigate" ? req.url : req, {cache: "no-cache"}).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(req, cp)); }
      return r;
    });
    const espera = new Promise(ok => setTimeout(ok, 2500));
    const r = await Promise.race([lejos.catch(() => null), espera.then(() => null)]);
    if (r && (r.ok || !(await deCache(req)))) return r;
    const hit = await deCache(req);
    if (hit) return hit;
    try { return await lejos; } catch (err) { return new Response("Sin conexión", {status: 503}); }
  })());
});
