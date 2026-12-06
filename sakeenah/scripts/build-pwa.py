"""نسخة الويب القابلة للتثبيت (PWA): python3 scripts/build-pwa.py dist-pwa /matiere/sakeenah"""
import re, json, os, hashlib
from PIL import Image
import sys
D=sys.argv[1].rstrip('/')+'/'; BASE=(sys.argv[2] if len(sys.argv)>2 else '/matiere/sakeenah').rstrip('/')+'/'
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=Image.open(os.path.join(ROOT,'assets/icon.png')).convert('RGB')
for n,s in [('icon-192.png',192),('icon-512.png',512),('apple-touch-icon.png',180)]:
    src.resize((s,s),Image.LANCZOS).save(D+n,optimize=True)
html=open(D+'index.html',encoding='utf8').read()
js=re.search(r'src="('+re.escape(BASE)+r'_expo/[^"]+)"',html).group(1)
ver=hashlib.sha1(js.encode()).hexdigest()[:10]
manifest={
 "name":"سكينة","short_name":"سكينة","description":"نيتك وصلاتك وميزان يومك",
 "lang":"ar","dir":"rtl","start_url":BASE,"scope":BASE,"display":"standalone",
 "background_color":"#FFFFFF","theme_color":"#FFFFFF","orientation":"portrait",
 "icons":[{"src":BASE+"icon-192.png","sizes":"192x192","type":"image/png","purpose":"any maskable"},
          {"src":BASE+"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}
json.dump(manifest,open(D+'manifest.webmanifest','w',encoding='utf8'),ensure_ascii=False,indent=1)
font=[f for f in os.popen('cd '+D+' && find assets -name "ScheherazadeNew_400Regular*"').read().split()]
pre=[BASE,js,BASE+'manifest.webmanifest',BASE+'icon-192.png',BASE+'apple-touch-icon.png']+[BASE+f for f in font]
sw='''// سكينة — يعمل بدون إنترنت: يخزّن ملفات التطبيق، ويحدّثها عند توفر الشبكة
const CACHE = 'sakeenah-%s';
const PRECACHE = %s;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sakeenah-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('%s')) return;
  // الصفحات: الشبكة أولًا ثم المخزّن (وأي مسار داخلي يرجع للصفحة الرئيسية)
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put('%s', c)); return r; } return caches.match('%s'); }).catch(() => caches.match('%s')));
    return;
  }
  // الملفات: المخزّن أولًا
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })));
});
''' % (ver, json.dumps(pre), BASE, BASE, BASE, BASE)
open(D+'sw.js','w').write(sw)
head='''<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#101412" media="(prefers-color-scheme: dark)" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="سكينة" />
    <meta name="description" content="نيتك وصلاتك وميزان يومك — بياناتك على جهازك فقط" />
    <link rel="manifest" href="%smanifest.webmanifest" />
    <link rel="apple-touch-icon" href="%sapple-touch-icon.png" />
    <style>html,body{background:#FFFFFF}@media (prefers-color-scheme:dark){html,body{background:#101412}}</style>''' % (BASE,BASE)
html=html.replace('<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />',head)
html=html.replace('<html lang="en">','<html lang="ar" dir="rtl">')
html=html.replace('<meta httpEquiv="X-UA-Compatible" content="IE=edge" />\n','')
reg='''<script>if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('%ssw.js',{scope:'%s'}).catch(()=>{}));}</script>
</body>''' % (BASE,BASE)
html=html.replace('</body>',reg)
open(D+'index.html','w',encoding='utf8').write(html)
os.remove(D+'metadata.json') if os.path.exists(D+'metadata.json') else None
print('ok',ver,pre)
