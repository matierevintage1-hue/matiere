// سكينة — يعمل بدون إنترنت: يخزّن ملفات التطبيق، ويحدّثها عند توفر الشبكة
const CACHE = 'sakeenah-96a3371cde';
const PRECACHE = ["/matiere/sakeenah/", "/matiere/sakeenah/_expo/static/js/web/index-e2f79f2f9d2a0aad2cfae4f7cbbe6fb2.js", "/matiere/sakeenah/manifest.webmanifest", "/matiere/sakeenah/icon-192.png", "/matiere/sakeenah/apple-touch-icon.png", "/matiere/sakeenah/assets/node_modules/@expo-google-fonts/scheherazade-new/400Regular/ScheherazadeNew_400Regular.ff9314a3c6786c7df527c1c4df54a650.ttf"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sakeenah-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('/matiere/sakeenah/')) return;
  // الصفحات: الشبكة أولًا ثم المخزّن (وأي مسار داخلي يرجع للصفحة الرئيسية)
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put('/matiere/sakeenah/', c)); return r; } return caches.match('/matiere/sakeenah/'); }).catch(() => caches.match('/matiere/sakeenah/')));
    return;
  }
  // الملفات: المخزّن أولًا
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })));
});
