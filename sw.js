/* TAFASEEL service worker – يعمل التطبيق بدون إنترنت بعد أول فتح */
const CACHE='tafaseel-v3.0.1';
const ASSETS=[
  "./",
  "fonts.css",
  "fonts/cairo-arabic-400-normal.woff2",
  "fonts/cairo-arabic-600-normal.woff2",
  "fonts/cairo-arabic-700-normal.woff2",
  "fonts/cairo-arabic-800-normal.woff2",
  "fonts/cairo-latin-400-normal.woff2",
  "fonts/cairo-latin-600-normal.woff2",
  "fonts/cairo-latin-700-normal.woff2",
  "fonts/cairo-latin-800-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "index.html",
  "manifest.webmanifest",
  "vendor/html2canvas.min.js",
  "vendor/jspdf.umd.min.js",
  "vendor/xlsx.full.min.js"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; /* لا نعترض مزامنة GitHub */
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>hit||(r.mode==='navigate'?caches.match('./index.html'):undefined));
    return hit||net;
  }));
});
