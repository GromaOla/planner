const C='planer-olya-v10';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/Benzin-Regular.woff2','fonts/Benzin-Medium.woff2','fonts/Benzin-Semibold.woff2','fonts/bickhamscriptone.ttf'].concat(Array.from({length:41},(_,i)=>'stickers/s'+String(i+1).padStart(2,'0')+'.png'));
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(new Request(e.request,{cache:'no-cache'})).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))));
});
